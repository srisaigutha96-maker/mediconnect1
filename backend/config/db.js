import mongoose from 'mongoose';
import { redisClient } from '../redis/redisConfig.js';
import logger from '../utils/logger.js';

class DatabaseManager {
    constructor() {
        this.mongoose = mongoose;
        this.isConnected = false;
        this.connectionAttempts = 0;
        this.maxConnectionAttempts = 5;
        this.reconnectInterval = 5000; // 5 seconds
        this.connectionTimeout = 30000; // 30 seconds
        
        this.configureMongoose();
        this.setupEventHandlers();
    }

    configureMongoose() {
        // Mongoose configuration for better performance
        this.mongoose.set('strictQuery', true);
        this.mongoose.set('bufferCommands', false);
        this.mongoose.set('bufferTimeoutMS', 30000);
        
        // Set pool size based on environment
        const poolSize = process.env.NODE_ENV === 'production' ? 10 : 5;
        
        this.connectionOptions = {
            maxPoolSize: poolSize,
            serverSelectionTimeoutMS: this.connectionTimeout,
            socketTimeoutMS: 45000,
            family: 4, // Use IPv4, skip trying IPv6
            heartbeatFrequencyMS: 10000,
            retryWrites: true,
            w: 'majority',
            readPreference: 'primary',
            compressors: ['snappy', 'zlib'],
            zlibCompressionLevel: 6
        };

        // Add retry logic for production
        if (process.env.NODE_ENV === 'production') {
            this.connectionOptions.retryReads = true;
        }
    }

    setupEventHandlers() {
        this.mongoose.connection.on('connected', () => {
            this.isConnected = true;
            this.connectionAttempts = 0;
            logger.info('✅ MongoDB connected successfully', {
                connection: this.mongoose.connection.name,
                host: this.mongoose.connection.host,
                port: this.mongoose.connection.port,
                database: this.mongoose.connection.db?.databaseName
            });
        });

        this.mongoose.connection.on('error', (error) => {
            this.isConnected = false;
            logger.error('❌ MongoDB connection error:', {
                error: error.message,
                stack: error.stack,
                connectionAttempt: this.connectionAttempts
            });
        });

        this.mongoose.connection.on('disconnected', () => {
            this.isConnected = false;
            logger.warn('⚠️ MongoDB disconnected');
            
            // Attempt reconnection if it wasn't a manual disconnect
            if (this.connectionAttempts < this.maxConnectionAttempts) {
                this.attemptReconnection();
            }
        });

        this.mongoose.connection.on('reconnected', () => {
            logger.info('🔁 MongoDB reconnected');
            this.isConnected = true;
        });

        this.mongoose.connection.on('reconnectFailed', () => {
            logger.error('💥 MongoDB reconnection failed after maximum attempts');
            process.exit(1);
        });

        // Monitor query performance in development
        if (process.env.NODE_ENV === 'development') {
            this.mongoose.set('debug', (collectionName, method, query, doc) => {
                logger.debug('MongoDB Query', {
                    collection: collectionName,
                    method: method,
                    query: JSON.stringify(query),
                    doc: doc
                });
            });
        }
    }

    async attemptReconnection() {
        this.connectionAttempts++;
        
        if (this.connectionAttempts > this.maxConnectionAttempts) {
            logger.error('Maximum reconnection attempts reached. Stopping reconnection attempts.');
            return;
        }

        logger.warn(`Attempting MongoDB reconnection (${this.connectionAttempts}/${this.maxConnectionAttempts})...`);
        
        try {
            await this.connectWithRetry();
        } catch (error) {
            logger.error(`Reconnection attempt ${this.connectionAttempts} failed:`, error);
            
            // Schedule next reconnection attempt
            if (this.connectionAttempts < this.maxConnectionAttempts) {
                setTimeout(() => this.attemptReconnection(), this.reconnectInterval);
            }
        }
    }

    async connectWithRetry() {
        const MONGODB_URI = this.getMongoURI();
        
        try {
            await this.mongoose.connect(MONGODB_URI, this.connectionOptions);
            this.isConnected = true;
            return this.mongoose.connection;
        } catch (error) {
            logger.error('Failed to connect to MongoDB:', {
                error: error.message,
                uri: this.maskURI(MONGODB_URI),
                attempt: this.connectionAttempts + 1
            });
            throw error;
        }
    }

    getMongoURI() {
        const {
            MONGODB_URI,
            DB_HOST,
            DB_PORT,
            DB_NAME,
            DB_USER,
            DB_PASS,
            DB_AUTH_SOURCE
        } = process.env;

        // If full URI is provided, use it
        if (MONGODB_URI) {
            return MONGODB_URI;
        }

        // Build URI from individual components
        if (!DB_HOST || !DB_NAME) {
            throw new Error('Database configuration incomplete. Provide either MONGODB_URI or DB_HOST/DB_NAME');
        }

        const credentials = DB_USER && DB_PASS ? `${DB_USER}:${DB_PASS}@` : '';
        const port = DB_PORT ? `:${DB_PORT}` : '';
        const authSource = DB_AUTH_SOURCE ? `?authSource=${DB_AUTH_SOURCE}` : '';

        return `mongodb://${credentials}${DB_HOST}${port}/${DB_NAME}${authSource}`;
    }

    maskURI(uri) {
        // Mask password in URI for logging
        return uri.replace(/:\/\/[^:]+:[^@]+@/, '://***:***@');
    }

    async connect() {
        try {
            // Check if already connected
            if (this.isConnected) {
                logger.info('Using existing MongoDB connection');
                return this.mongoose.connection;
            }

            // Check Redis cache for connection status
            const cacheKey = 'db:connection:status';
            const cachedStatus = await redisClient.get(cacheKey);
            
            if (cachedStatus === 'connected') {
                logger.info('Database connection status retrieved from cache');
                // Verify actual connection
                if (this.mongoose.connection.readyState === 1) {
                    this.isConnected = true;
                    return this.mongoose.connection;
                }
            }

            logger.info('Establishing new MongoDB connection...');
            const connection = await this.connectWithRetry();
            
            // Cache successful connection status
            await redisClient.setEx(cacheKey, 300, 'connected'); // Cache for 5 minutes
            
            return connection;
        } catch (error) {
            logger.error('Database connection failed:', {
                error: error.message,
                stack: error.stack
            });
            
            // Cache failure status
            await redisClient.setEx('db:connection:status', 60, 'disconnected');
            
            throw new Error(`Database connection failed: ${error.message}`);
        }
    }

    async disconnect() {
        try {
            if (this.isConnected) {
                await this.mongoose.connection.close();
                this.isConnected = false;
                logger.info('MongoDB connection closed');
                
                // Clear connection status cache
                await redisClient.del('db:connection:status');
            }
        } catch (error) {
            logger.error('Error closing MongoDB connection:', error);
            throw error;
        }
    }

    async healthCheck() {
        const health = {
            status: 'unhealthy',
            database: 'unknown',
            responseTime: 0,
            details: {}
        };

        try {
            const startTime = Date.now();
            
            // Basic ping to check connection
            await this.mongoose.connection.db.admin().ping();
            health.responseTime = Date.now() - startTime;
            
            // Get database stats
            const dbStats = await this.mongoose.connection.db.stats();
            
            health.status = 'healthy';
            health.database = {
                name: this.mongoose.connection.db.databaseName,
                collections: dbStats.collections,
                objects: dbStats.objects,
                dataSize: this.formatBytes(dbStats.dataSize),
                storageSize: this.formatBytes(dbStats.storageSize),
                indexSize: this.formatBytes(dbStats.indexSize)
            };

            // Check connection state
            health.connectionState = this.getConnectionStateString(this.mongoose.connection.readyState);
            
        } catch (error) {
            health.details.error = error.message;
            health.connectionState = this.getConnectionStateString(this.mongoose.connection.readyState);
        }

        return health;
    }

    getConnectionStateString(state) {
        const states = {
            0: 'disconnected',
            1: 'connected',
            2: 'connecting',
            3: 'disconnecting',
            99: 'uninitialized'
        };
        return states[state] || 'unknown';
    }

    formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Transaction support
    async withTransaction(operations) {
        const session = await this.mongoose.startSession();
        
        try {
            let result;
            await session.withTransaction(async () => {
                result = await operations(session);
            });
            
            return result;
        } catch (error) {
            logger.error('Transaction failed:', error);
            throw error;
        } finally {
            await session.endSession();
        }
    }

    // Connection pool monitoring
    getPoolStats() {
        const { connections } = this.mongoose.connection;
        return {
            totalConnections: connections.length,
            readyState: this.getConnectionStateString(this.mongoose.connection.readyState),
            host: this.mongoose.connection.host,
            port: this.mongoose.connection.port,
            name: this.mongoose.connection.name
        };
    }

    // Graceful shutdown
    async gracefulShutdown() {
        logger.info('Starting database graceful shutdown...');
        
        try {
            // Close MongoDB connection
            await this.disconnect();
            
            // Close Redis connection
            await redisClient.quit();
            
            logger.info('Database connections closed gracefully');
        } catch (error) {
            logger.error('Error during database graceful shutdown:', error);
            throw error;
        }
    }
}

// Create singleton instance
const databaseManager = new DatabaseManager();

// Export connect function for backward compatibility
export const connectDB = () => databaseManager.connect();

// Export the manager for advanced usage
export default databaseManager;

// Utility function for common database operations
export const dbUtils = {
    // Safe objectId conversion
    toObjectId: (id) => {
        try {
            return new mongoose.Types.ObjectId(id);
        } catch (error) {
            throw new Error(`Invalid ObjectId: ${id}`);
        }
    },

    // Pagination helper
    paginate: (query, page = 1, limit = 10) => {
        const skip = (page - 1) * limit;
        return query.skip(skip).limit(limit);
    },

    // Text search helper
    createTextSearch: (fields, searchTerm) => {
        if (!searchTerm) return {};
        
        return {
            $or: fields.map(field => ({
                [field]: { $regex: searchTerm, $options: 'i' }
            }))
        };
    },

    // Date range filter
    dateRangeFilter: (startDate, endDate, field = 'createdAt') => {
        const filter = {};
        
        if (startDate) {
            filter[field] = { ...filter[field], $gte: new Date(startDate) };
        }
        
        if (endDate) {
            filter[field] = { ...filter[field], $lte: new Date(endDate) };
        }
        
        return filter;
    }
};
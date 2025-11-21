import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton
} from '@mui/material';
import {
  Search,
  FilterList,
  CalendarToday,
  Person,
  Security,
  Settings
} from '@mui/icons-material';

const AuditLog = () => {
  const [logs, setLogs] = useState([
    {
      id: 1,
      user: 'admin@mediconnect.com',
      action: 'User Management',
      description: 'Created new user account for john.doe@example.com',
      timestamp: new Date(Date.now() - 3600000),
      ip: '192.168.1.100',
      type: 'user'
    },
    {
      id: 2,
      user: 'jane.smith@mediconnect.com',
      action: 'Patient Records',
      description: 'Accessed patient medical records for patient ID 12345',
      timestamp: new Date(Date.now() - 7200000),
      ip: '192.168.1.105',
      type: 'medical'
    },
    {
      id: 3,
      user: 'system',
      action: 'Security',
      description: 'Applied security patch v2.1.5 to the system',
      timestamp: new Date(Date.now() - 86400000),
      ip: 'N/A',
      type: 'system'
    },
    {
      id: 4,
      user: 'admin@mediconnect.com',
      action: 'System Configuration',
      description: 'Updated system settings for backup frequency',
      timestamp: new Date(Date.now() - 172800000),
      ip: '192.168.1.100',
      type: 'config'
    }
  ]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const getTypeIcon = (type) => {
    switch (type) {
      case 'user': return <Person color="primary" />;
      case 'medical': return <Person color="secondary" />;
      case 'security': return <Security color="error" />;
      case 'system': return <Settings color="warning" />;
      case 'config': return <Settings color="info" />;
      default: return <CalendarToday color="action" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'user': return 'primary';
      case 'medical': return 'secondary';
      case 'security': return 'error';
      case 'system': return 'warning';
      case 'config': return 'info';
      default: return 'default';
    }
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === 'all' || log.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Audit Log
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
          <TextField
            label="Search Logs"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'action.active' }} />
            }}
            sx={{ minWidth: 250 }}
          />
          
          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel>Filter by Type</InputLabel>
            <Select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              startAdornment={<FilterList sx={{ mr: 1, color: 'action.active' }} />}
            >
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="user">User Management</MenuItem>
              <MenuItem value="medical">Medical Records</MenuItem>
              <MenuItem value="security">Security</MenuItem>
              <MenuItem value="system">System</MenuItem>
              <MenuItem value="config">Configuration</MenuItem>
            </Select>
          </FormControl>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Timestamp</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Action</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>IP Address</TableCell>
                <TableCell>Type</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow key={log.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <CalendarToday sx={{ fontSize: 16, mr: 1, color: 'action.active' }} />
                      {log.timestamp.toLocaleString()}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{log.user}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="subtitle2">{log.action}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="textSecondary">
                      {log.description}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{log.ip}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      icon={getTypeIcon(log.type)}
                      label={log.type.charAt(0).toUpperCase() + log.type.slice(1)}
                      size="small"
                      color={getTypeColor(log.type)}
                      variant="outlined"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        
        {filteredLogs.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body1" color="textSecondary">
              No audit logs found matching your criteria
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default AuditLog;
// Performance Monitoring Utilities
// This file provides utilities for monitoring application performance

/**
 * Initialize performance monitoring
 */
export const initPerformanceMonitoring = () => {
  // Monitor page load performance
  if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
      const perfData = window.performance.timing;
      const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
      
      console.log('Page Load Time:', pageLoadTime, 'ms');
      
      // Send to analytics if available
      if (window.gtag) {
        window.gtag('event', 'page_load_time', {
          value: Math.round(pageLoadTime),
          event_category: 'Performance'
        });
      }
    });
  }

  // Monitor long tasks
  if ('PerformanceObserver' in window) {
    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > 50) {
            console.warn('Long task detected:', entry.duration, 'ms');
            
            if (window.gtag) {
              window.gtag('event', 'long_task', {
                value: Math.round(entry.duration),
                event_category: 'Performance'
              });
            }
          }
        }
      });
      
      observer.observe({ entryTypes: ['longtask'] });
    } catch (e) {
      // Long task observer not supported
      console.warn('Long task observer not supported');
    }
  }

  // Monitor memory usage (if available)
  if (performance.memory) {
    const logMemoryUsage = () => {
      const memory = performance.memory;
      console.log('Memory Usage:', {
        used: `${(memory.usedJSHeapSize / 1048576).toFixed(2)} MB`,
        total: `${(memory.totalJSHeapSize / 1048576).toFixed(2)} MB`,
        limit: `${(memory.jsHeapSizeLimit / 1048576).toFixed(2)} MB`
      });
    };

    // Log memory usage every 30 seconds
    setInterval(logMemoryUsage, 30000);
  }
};

/**
 * Measure function execution time
 */
export const measurePerformance = (fn, label = 'Function') => {
  return (...args) => {
    const start = performance.now();
    const result = fn(...args);
    const end = performance.now();
    const duration = end - start;
    
    console.log(`${label} execution time:`, duration.toFixed(2), 'ms');
    
    if (window.gtag) {
      window.gtag('event', 'function_performance', {
        value: Math.round(duration),
        event_category: 'Performance',
        event_label: label
      });
    }
    
    return result;
  };
};

/**
 * Get current performance metrics
 */
export const getPerformanceMetrics = () => {
  const metrics = {
    navigation: null,
    paint: null,
    resource: []
  };

  if (window.performance && window.performance.getEntriesByType) {
    // Navigation timing
    const navigationEntries = window.performance.getEntriesByType('navigation');
    if (navigationEntries.length > 0) {
      const nav = navigationEntries[0];
      metrics.navigation = {
        dns: nav.domainLookupEnd - nav.domainLookupStart,
        tcp: nav.connectEnd - nav.connectStart,
        request: nav.responseStart - nav.requestStart,
        response: nav.responseEnd - nav.responseStart,
        dom: nav.domContentLoadedEventEnd - nav.domContentLoadedEventStart,
        load: nav.loadEventEnd - nav.loadEventStart,
        total: nav.loadEventEnd - nav.navigationStart
      };
    }

    // Paint timing
    const paintEntries = window.performance.getEntriesByType('paint');
    paintEntries.forEach(entry => {
      metrics.paint = metrics.paint || {};
      metrics.paint[entry.name] = entry.startTime;
    });

    // Resource timing
    const resourceEntries = window.performance.getEntriesByType('resource');
    metrics.resource = resourceEntries.map(entry => ({
      name: entry.name,
      duration: entry.duration,
      size: entry.transferSize,
      type: entry.initiatorType
    }));
  }

  return metrics;
};

export default {
  initPerformanceMonitoring,
  measurePerformance,
  getPerformanceMetrics
};


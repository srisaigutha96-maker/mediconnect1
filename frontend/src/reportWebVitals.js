// Web Vitals Reporting
// This file handles reporting web vitals metrics for performance monitoring

const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry);
      getFID(onPerfEntry);
      getFCP(onPerfEntry);
      getLCP(onPerfEntry);
      getTTFB(onPerfEntry);
    }).catch((error) => {
      // Silently fail if web-vitals is not available
      console.warn('Web vitals reporting not available:', error);
    });
  }
};

export default reportWebVitals;


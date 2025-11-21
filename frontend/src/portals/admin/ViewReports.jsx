import React, { useState, useEffect, useMemo } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Alert,
  CircularProgress,
  Tabs,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  InputAdornment
} from '@mui/material';
import {
  Download,
  Analytics,
  Timeline,
  People,
  LocalPharmacy,
  MedicalServices,
  Warning,
  Search,
  FilterList,
  CalendarToday,
  Refresh,
  PictureAsPdf,
  TableChart,
  InsertChart
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { adminAPI } from '../../services/api';
import ReportChart from '../../components/ReportChart';
import ReportTable from '../../components/ReportTable';
import CustomReportBuilder from '../../components/CustomReportBuilder';
import ScheduledReports from '../../components/ScheduledReports';

const ViewReports = () => {
  const [reports, setReports] = useState([]);
  const [reportData, setReportData] = useState({});
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [dateRange, setDateRange] = useState({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
    endDate: new Date()
  });
  const [reportType, setReportType] = useState('system_overview');
  const [format, setFormat] = useState('chart');
  const [customReportOpen, setCustomReportOpen] = useState(false);

  const reportTypes = [
    { value: 'system_overview', label: 'System Overview', icon: <Analytics /> },
    { value: 'user_activity', label: 'User Activity', icon: <People /> },
    { value: 'medical_services', label: 'Medical Services', icon: <MedicalServices /> },
    { value: 'pharmacy_operations', label: 'Pharmacy Operations', icon: <LocalPharmacy /> },
    { value: 'financial_reports', label: 'Financial Reports', icon: <Timeline /> },
    { value: 'security_audit', label: 'Security Audit', icon: <Warning /> }
  ];

  useEffect(() => {
    fetchReports();
    generateReport();
  }, [reportType, dateRange]);

  const fetchReports = async () => {
    try {
      const response = await adminAPI.getAvailableReports();
      setReports(response.data);
    } catch (error) {
      console.error('Error fetching reports:', error);
    }
  };

  const generateReport = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.generateReport({
        type: reportType,
        startDate: dateRange.startDate.toISOString(),
        endDate: dateRange.endDate.toISOString(),
        format: format
      });
      setReportData(response.data);
    } catch (error) {
      console.error('Error generating report:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportReport = async (exportFormat) => {
    setGenerating(true);
    try {
      const response = await adminAPI.exportReport({
        type: reportType,
        startDate: dateRange.startDate.toISOString(),
        endDate: dateRange.endDate.toISOString(),
        format: exportFormat
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${reportType}_report_${new Date().toISOString().split('T')[0]}.${exportFormat}`);
      document.body.appendChild(link);
      link.click();
      link.remove();

      // Track export event
      window.gtag('event', 'report_exported', {
        report_type: reportType,
        format: exportFormat
      });
    } catch (error) {
      console.error('Error exporting report:', error);
    } finally {
      setGenerating(false);
    }
  };

  const handleScheduleReport = async (scheduleConfig) => {
    try {
      await adminAPI.scheduleReport({
        ...scheduleConfig,
        type: reportType,
        format: 'pdf'
      });
      // Show success message
    } catch (error) {
      console.error('Error scheduling report:', error);
    }
  };

  const getReportStats = useMemo(() => {
    if (!reportData.metrics) return {};
    
    return {
      totalUsers: reportData.metrics.totalUsers || 0,
      activeDoctors: reportData.metrics.activeDoctors || 0,
      prescriptionsProcessed: reportData.metrics.prescriptionsProcessed || 0,
      revenue: reportData.metrics.revenue || 0,
      systemUptime: reportData.metrics.systemUptime || '100%'
    };
  }, [reportData]);

  const StatCard = ({ title, value, subtitle, color, trend }) => (
    <Card>
      <CardContent>
        <Typography color="textSecondary" gutterBottom variant="h6">
          {title}
        </Typography>
        <Typography variant="h4" component="div" color={color} fontWeight="bold">
          {value}
        </Typography>
        <Typography variant="body2" color="textSecondary">
          {subtitle}
          {trend && (
            <Chip 
              label={trend > 0 ? `+${trend}%` : `${trend}%`} 
              size="small"
              color={trend > 0 ? 'success' : 'error'}
              sx={{ ml: 1 }}
            />
          )}
        </Typography>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ flexGrow: 1, py: 3 }}>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <Container maxWidth="xl">
          {/* Header */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
              System Reports & Analytics
            </Typography>
            <Typography variant="h6" color="textSecondary">
              Comprehensive reporting and analytics for system management
            </Typography>
          </Box>

          {/* Report Controls */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Report Type</InputLabel>
                  <Select
                    value={reportType}
                    label="Report Type"
                    onChange={(e) => setReportType(e.target.value)}
                  >
                    {reportTypes.map(type => (
                      <MenuItem key={type.value} value={type.value}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          {type.icon}
                          <Typography sx={{ ml: 1 }}>{type.label}</Typography>
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={2}>
                <DatePicker
                  label="Start Date"
                  value={dateRange.startDate}
                  onChange={(newValue) => setDateRange(prev => ({ ...prev, startDate: newValue }))}
                  renderInput={(params) => <TextField {...params} fullWidth />}
                />
              </Grid>

              <Grid item xs={12} md={2}>
                <DatePicker
                  label="End Date"
                  value={dateRange.endDate}
                  onChange={(newValue) => setDateRange(prev => ({ ...prev, endDate: newValue }))}
                  renderInput={(params) => <TextField {...params} fullWidth />}
                />
              </Grid>

              <Grid item xs={12} md={2}>
                <FormControl fullWidth>
                  <InputLabel>View As</InputLabel>
                  <Select
                    value={format}
                    label="View As"
                    onChange={(e) => setFormat(e.target.value)}
                  >
                    <MenuItem value="chart">
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <InsertChart sx={{ mr: 1 }} />
                        Chart
                      </Box>
                    </MenuItem>
                    <MenuItem value="table">
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <TableChart sx={{ mr: 1 }} />
                        Table
                      </Box>
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={3}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button
                    variant="contained"
                    startIcon={<Refresh />}
                    onClick={generateReport}
                    disabled={loading}
                  >
                    {loading ? <CircularProgress size={20} /> : 'Refresh'}
                  </Button>
                  <Button
                    variant="outlined"
                    startIcon={<Download />}
                    onClick={() => handleExportReport('pdf')}
                    disabled={generating}
                  >
                    {generating ? <CircularProgress size={20} /> : 'Export'}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Paper>

          {/* Quick Stats */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} sm={6} md={2.4}>
              <StatCard
                title="Total Users"
                value={getReportStats.totalUsers}
                subtitle="Registered users"
                color="primary"
                trend={12}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <StatCard
                title="Active Doctors"
                value={getReportStats.activeDoctors}
                subtitle="Medical professionals"
                color="secondary"
                trend={8}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <StatCard
                title="Prescriptions"
                value={getReportStats.prescriptionsProcessed}
                subtitle="Processed this period"
                color="success"
                trend={15}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <StatCard
                title="Revenue"
                value={`$${getReportStats.revenue}`}
                subtitle="Total revenue"
                color="warning"
                trend={22}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <StatCard
                title="System Uptime"
                value={getReportStats.systemUptime}
                subtitle="This month"
                color="info"
              />
            </Grid>
          </Grid>

          {/* Main Content */}
          <Paper sx={{ width: '100%', mb: 3 }}>
            <Tabs
              value={activeTab}
              onChange={(e, newValue) => setActiveTab(newValue)}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ borderBottom: 1, borderColor: 'divider' }}
            >
              <Tab label="Report Viewer" icon={<Analytics />} iconPosition="start" />
              <Tab label="Custom Reports" icon={<Timeline />} iconPosition="start" />
              <Tab label="Scheduled Reports" icon={<CalendarToday />} iconPosition="start" />
              <Tab label="Report History" icon={<TableChart />} iconPosition="start" />
            </Tabs>

            <Box sx={{ p: 3 }}>
              {activeTab === 0 && (
                <Box>
                  {/* Export Options */}
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3, gap: 1 }}>
                    <Tooltip title="Export as PDF">
                      <IconButton 
                        color="primary"
                        onClick={() => handleExportReport('pdf')}
                        disabled={generating}
                      >
                        <PictureAsPdf />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Export as Excel">
                      <IconButton 
                        color="success"
                        onClick={() => handleExportReport('xlsx')}
                        disabled={generating}
                      >
                        <TableChart />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Export as CSV">
                      <IconButton 
                        color="secondary"
                        onClick={() => handleExportReport('csv')}
                        disabled={generating}
                      >
                        <TableChart />
                      </IconButton>
                    </Tooltip>
                  </Box>

                  {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                      <CircularProgress />
                    </Box>
                  ) : (
                    <Box>
                      {format === 'chart' ? (
                        <ReportChart 
                          data={reportData.chartData}
                          type={reportType}
                        />
                      ) : (
                        <ReportTable 
                          data={reportData.tableData}
                          type={reportType}
                        />
                      )}
                    </Box>
                  )}

                  {/* Report Summary */}
                  {reportData.summary && (
                    <Alert severity="info" sx={{ mt: 3 }}>
                      <Typography variant="body2">
                        <strong>Report Summary:</strong> {reportData.summary}
                      </Typography>
                    </Alert>
                  )}
                </Box>
              )}

              {activeTab === 1 && (
                <CustomReportBuilder
                  onGenerate={(config) => {
                    setReportType('custom');
                    setReportData(config);
                  }}
                  onSave={() => setCustomReportOpen(true)}
                />
              )}

              {activeTab === 2 && (
                <ScheduledReports
                  onSchedule={handleScheduleReport}
                />
              )}

              {activeTab === 3 && (
                <Box>
                  <Typography variant="h5" gutterBottom>
                    Report Generation History
                  </Typography>
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Report Name</TableCell>
                          <TableCell>Generated On</TableCell>
                          <TableCell>Period</TableCell>
                          <TableCell>Format</TableCell>
                          <TableCell>Size</TableCell>
                          <TableCell>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {reports.map((report, index) => (
                          <TableRow key={index} hover>
                            <TableCell>
                              <Typography variant="subtitle2">
                                {report.name}
                              </Typography>
                              <Typography variant="caption" color="textSecondary">
                                {report.type}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              {new Date(report.generatedAt).toLocaleString()}
                            </TableCell>
                            <TableCell>
                              {new Date(report.periodStart).toLocaleDateString()} - {' '}
                              {new Date(report.periodEnd).toLocaleDateString()}
                            </TableCell>
                            <TableCell>
                              <Chip label={report.format} size="small" />
                            </TableCell>
                            <TableCell>
                              {report.size}
                            </TableCell>
                            <TableCell>
                              <Button
                                size="small"
                                startIcon={<Download />}
                                onClick={() => handleExportReport(report.format)}
                              >
                                Download
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              )}
            </Box>
          </Paper>

          {/* Custom Report Dialog */}
          <Dialog 
            open={customReportOpen} 
            onClose={() => setCustomReportOpen(false)}
            maxWidth="md"
            fullWidth
          >
            <DialogTitle>Save Custom Report</DialogTitle>
            <DialogContent>
              <TextField
                fullWidth
                label="Report Name"
                placeholder="Enter a name for this custom report"
                sx={{ mt: 1 }}
              />
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Description"
                placeholder="Describe the purpose of this report"
                sx={{ mt: 2 }}
              />
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setCustomReportOpen(false)}>Cancel</Button>
              <Button variant="contained" onClick={() => setCustomReportOpen(false)}>
                Save Report
              </Button>
            </DialogActions>
          </Dialog>
        </Container>
      </LocalizationProvider>
    </Box>
  );
};

export default ViewReports;
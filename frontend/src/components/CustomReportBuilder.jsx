import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  FormControlLabel
} from '@mui/material';

const CustomReportBuilder = ({ onGenerate }) => {
  const [reportName, setReportName] = useState('');
  const [reportType, setReportType] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [selectedFields, setSelectedFields] = useState([]);

  const fields = ['Users', 'Appointments', 'Prescriptions', 'Revenue', 'System Stats'];

  const handleFieldToggle = (field) => {
    setSelectedFields(prev =>
      prev.includes(field)
        ? prev.filter(f => f !== field)
        : [...prev, field]
    );
  };

  const handleGenerate = () => {
    if (reportName && reportType) {
      onGenerate({
        name: reportName,
        type: reportType,
        dateRange,
        fields: selectedFields
      });
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        Custom Report Builder
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          fullWidth
          label="Report Name"
          value={reportName}
          onChange={(e) => setReportName(e.target.value)}
        />
        <FormControl fullWidth>
          <InputLabel>Report Type</InputLabel>
          <Select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            label="Report Type"
          >
            <MenuItem value="summary">Summary</MenuItem>
            <MenuItem value="detailed">Detailed</MenuItem>
            <MenuItem value="analytics">Analytics</MenuItem>
          </Select>
        </FormControl>
        <Box>
          <Typography variant="subtitle2" gutterBottom>
            Select Fields
          </Typography>
          {fields.map((field) => (
            <FormControlLabel
              key={field}
              control={
                <Checkbox
                  checked={selectedFields.includes(field)}
                  onChange={() => handleFieldToggle(field)}
                />
              }
              label={field}
            />
          ))}
        </Box>
        <Button variant="contained" onClick={handleGenerate}>
          Generate Report
        </Button>
      </Box>
    </Paper>
  );
};

export default CustomReportBuilder;


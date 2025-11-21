import React from 'react';
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography
} from '@mui/material';

const TemplateSelector = ({ templates = [], onSelect, value }) => {
  return (
    <Box>
      <FormControl fullWidth>
        <InputLabel>Select Prescription Template</InputLabel>
        <Select
          value={value || ''}
          onChange={(e) => onSelect?.(e.target.value)}
          label="Select Prescription Template"
        >
          {templates.length === 0 ? (
            <MenuItem disabled>
              <Typography variant="body2" color="textSecondary">
                No templates available
              </Typography>
            </MenuItem>
          ) : (
            templates.map((template) => (
              <MenuItem key={template.id || template._id} value={template.id || template._id}>
                {template.name || 'Untitled Template'}
              </MenuItem>
            ))
          )}
        </Select>
      </FormControl>
    </Box>
  );
};

export default TemplateSelector;


import React, { useState } from 'react';
import {
  Box,
  TextField,
  List,
  ListItem,
  ListItemText,
  Paper,
  Typography
} from '@mui/material';
import { Search } from '@mui/icons-material';

const MedicineSearch = ({ onSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);

  // Mock medicine database - in real app, this would be an API call
  const medicines = [
    { id: 1, name: 'Paracetamol', composition: '500mg', type: 'Tablet' },
    { id: 2, name: 'Ibuprofen', composition: '400mg', type: 'Tablet' },
    { id: 3, name: 'Amoxicillin', composition: '250mg', type: 'Capsule' },
    { id: 4, name: 'Aspirin', composition: '100mg', type: 'Tablet' },
  ];

  const handleSearch = (value) => {
    setSearchTerm(value);
    if (value.length > 0) {
      const filtered = medicines.filter(med =>
        med.name.toLowerCase().includes(value.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  };

  const handleSelect = (medicine) => {
    onSelect?.(medicine);
    setSearchTerm('');
    setResults([]);
  };

  return (
    <Box>
      <TextField
        fullWidth
        label="Search Medicine"
        value={searchTerm}
        onChange={(e) => handleSearch(e.target.value)}
        InputProps={{
          startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
        }}
        placeholder="Type medicine name..."
      />
      {results.length > 0 && (
        <Paper sx={{ mt: 1, maxHeight: 200, overflow: 'auto' }}>
          <List>
            {results.map((medicine) => (
              <ListItem
                key={medicine.id}
                button
                onClick={() => handleSelect(medicine)}
              >
                <ListItemText
                  primary={medicine.name}
                  secondary={`${medicine.composition} - ${medicine.type}`}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
      {searchTerm.length > 0 && results.length === 0 && (
        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
          No medicines found
        </Typography>
      )}
    </Box>
  );
};

export default MedicineSearch;


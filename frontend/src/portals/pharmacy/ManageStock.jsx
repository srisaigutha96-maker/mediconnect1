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
  TextField,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Inventory,
  Warning,
  Search,
  FilterList,
  Download,
  Upload,
  LocalPharmacy,
  TrendingUp,
  TrendingDown,
  QrCode,
  QrCode as Barcode,
  Category
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { pharmacyAPI } from '../../services/api';
import StockAnalytics from '../../components/StockAnalytics';
import LowStockAlerts from '../../components/LowStockAlerts';
import BulkUpdateModal from '../../components/BulkUpdateModal';
import MedicineForm from '../../components/MedicineForm';

const ManageStock = () => {
  const [medicines, setMedicines] = useState([]);
  const [filteredMedicines, setFilteredMedicines] = useState([]);
  const [selectedMedicine, setSelectedMedicine] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [bulkUpdateOpen, setBulkUpdateOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [stockStatusFilter, setStockStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [activeTab, setActiveTab] = useState(0);

  const { control, handleSubmit, reset } = useForm();

  useEffect(() => {
    fetchMedicines();
  }, []);

  useEffect(() => {
    filterMedicines();
  }, [medicines, searchTerm, categoryFilter, stockStatusFilter]);

  const fetchMedicines = async () => {
    setLoading(true);
    try {
      const response = await pharmacyAPI.getMedicines();
      setMedicines(response.data);
    } catch (error) {
      console.error('Error fetching medicines:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterMedicines = () => {
    let filtered = medicines;

    if (searchTerm) {
      filtered = filtered.filter(medicine =>
        medicine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        medicine.composition.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (categoryFilter) {
      filtered = filtered.filter(medicine => medicine.category === categoryFilter);
    }

    if (stockStatusFilter) {
      switch (stockStatusFilter) {
        case 'low':
          filtered = filtered.filter(medicine => medicine.stockLevel === 'low');
          break;
        case 'out_of_stock':
          filtered = filtered.filter(medicine => medicine.stockLevel === 'out_of_stock');
          break;
        case 'adequate':
          filtered = filtered.filter(medicine => medicine.stockLevel === 'adequate');
          break;
        default:
          break;
      }
    }

    setFilteredMedicines(filtered);
  };

  const categories = useMemo(() => {
    return [...new Set(medicines.map(medicine => medicine.category))];
  }, [medicines]);

  const handleAddMedicine = () => {
    setSelectedMedicine(null);
    setDialogOpen(true);
  };

  const handleEditMedicine = (medicine) => {
    setSelectedMedicine(medicine);
    setDialogOpen(true);
  };

  const handleDeleteMedicine = async (medicineId) => {
    if (window.confirm('Are you sure you want to delete this medicine?')) {
      try {
        await pharmacyAPI.deleteMedicine(medicineId);
        fetchMedicines();
      } catch (error) {
        console.error('Error deleting medicine:', error);
      }
    }
  };

  const handleSaveMedicine = async (data) => {
    try {
      if (selectedMedicine) {
        await pharmacyAPI.updateMedicine(selectedMedicine.id, data);
      } else {
        await pharmacyAPI.addMedicine(data);
      }
      setDialogOpen(false);
      fetchMedicines();
      reset();
    } catch (error) {
      console.error('Error saving medicine:', error);
    }
  };

  const handleBulkUpdate = async (updates) => {
    try {
      await pharmacyAPI.bulkUpdateMedicines(updates);
      setBulkUpdateOpen(false);
      fetchMedicines();
    } catch (error) {
      console.error('Error in bulk update:', error);
    }
  };

  const handleExportStock = (format) => {
    pharmacyAPI.exportStockReport(format)
      .then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `stock-report-${new Date().toISOString().split('T')[0]}.${format}`);
        document.body.appendChild(link);
        link.click();
        link.remove();
      })
      .catch(error => {
        console.error('Export failed:', error);
      });
  };

  const getStockLevelColor = (level) => {
    const colors = {
      adequate: 'success',
      low: 'warning',
      out_of_stock: 'error'
    };
    return colors[level] || 'default';
  };

  const getStockLevelText = (medicine) => {
    if (medicine.quantity === 0) return 'Out of Stock';
    if (medicine.quantity <= medicine.minStockLevel) return 'Low Stock';
    return 'Adequate';
  };

  const lowStockItems = useMemo(() => {
    return medicines.filter(med => med.quantity <= med.minStockLevel);
  }, [medicines]);

  const outOfStockItems = useMemo(() => {
    return medicines.filter(med => med.quantity === 0);
  }, [medicines]);

  return (
    <Box sx={{ flexGrow: 1, py: 3 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
            Inventory Management
          </Typography>
          <Typography variant="h6" color="textSecondary">
            Manage medicine stock, track inventory, and handle reordering
          </Typography>
        </Box>

        {/* Critical Alerts */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          {outOfStockItems.length > 0 && (
            <Grid item xs={12} md={6}>
              <Alert 
                severity="error" 
                action={
                  <Button color="inherit" size="small" onClick={() => setStockStatusFilter('out_of_stock')}>
                    VIEW
                  </Button>
                }
              >
                {outOfStockItems.length} medicines are out of stock
              </Alert>
            </Grid>
          )}
          {lowStockItems.length > 0 && (
            <Grid item xs={12} md={6}>
              <Alert 
                severity="warning"
                action={
                  <Button color="inherit" size="small" onClick={() => setStockStatusFilter('low')}>
                    VIEW
                  </Button>
                }
              >
                {lowStockItems.length} medicines have low stock
              </Alert>
            </Grid>
          )}
        </Grid>

        <Grid container spacing={3}>
          {/* Quick Stats */}
          <Grid item xs={12}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Total Medicines
                    </Typography>
                    <Typography variant="h4" component="div">
                      {medicines.length}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Low Stock
                    </Typography>
                    <Typography variant="h4" component="div" color="warning.main">
                      {lowStockItems.length}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Out of Stock
                    </Typography>
                    <Typography variant="h4" component="div" color="error.main">
                      {outOfStockItems.length}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Card>
                  <CardContent>
                    <Typography color="textSecondary" gutterBottom>
                      Categories
                    </Typography>
                    <Typography variant="h4" component="div">
                      {categories.length}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Tabs
                value={activeTab}
                onChange={(e, newValue) => setActiveTab(newValue)}
                sx={{ mb: 3 }}
              >
                <Tab label="Stock Overview" icon={<Inventory />} iconPosition="start" />
                <Tab label="Analytics" icon={<TrendingUp />} iconPosition="start" />
                <Tab label="Alerts" icon={<Warning />} iconPosition="start" />
              </Tabs>

              {activeTab === 0 && (
                <>
                  {/* Action Bar */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={handleAddMedicine}
                      >
                        Add Medicine
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<Upload />}
                        onClick={() => setBulkUpdateOpen(true)}
                      >
                        Bulk Update
                      </Button>
                      <Button
                        variant="outlined"
                        startIcon={<Download />}
                        onClick={() => handleExportStock('pdf')}
                      >
                        Export
                      </Button>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      <TextField
                        size="small"
                        placeholder="Search medicines..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Search />
                            </InputAdornment>
                          )
                        }}
                      />
                      <FormControl size="small" sx={{ minWidth: 120 }}>
                        <InputLabel>Category</InputLabel>
                        <Select
                          value={categoryFilter}
                          label="Category"
                          onChange={(e) => setCategoryFilter(e.target.value)}
                        >
                          <MenuItem value="">All Categories</MenuItem>
                          {categories.map(category => (
                            <MenuItem key={category} value={category}>{category}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      <FormControl size="small" sx={{ minWidth: 120 }}>
                        <InputLabel>Stock</InputLabel>
                        <Select
                          value={stockStatusFilter}
                          label="Stock"
                          onChange={(e) => setStockStatusFilter(e.target.value)}
                        >
                          <MenuItem value="">All Stock</MenuItem>
                          <MenuItem value="adequate">Adequate</MenuItem>
                          <MenuItem value="low">Low Stock</MenuItem>
                          <MenuItem value="out_of_stock">Out of Stock</MenuItem>
                        </Select>
                      </FormControl>
                    </Box>
                  </Box>

                  {/* Medicines Table */}
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Medicine Name</TableCell>
                          <TableCell>Manufacturer</TableCell>
                          <TableCell>Category</TableCell>
                          <TableCell>Current Stock</TableCell>
                          <TableCell>Min Stock Level</TableCell>
                          <TableCell>Price</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Last Updated</TableCell>
                          <TableCell>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {filteredMedicines
                          .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                          .map((medicine) => (
                            <TableRow key={medicine.id} hover>
                              <TableCell>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                  <Inventory sx={{ mr: 1, color: 'primary.main' }} />
                                  <Box>
                                    <Typography variant="subtitle2">
                                      {medicine.name}
                                    </Typography>
                                    <Typography variant="caption" color="textSecondary">
                                      {medicine.composition}
                                    </Typography>
                                  </Box>
                                </Box>
                              </TableCell>
                              <TableCell>{medicine.manufacturer}</TableCell>
                              <TableCell>
                                <Chip label={medicine.category} size="small" variant="outlined" />
                              </TableCell>
                              <TableCell>
                                <Typography 
                                  variant="body2"
                                  color={
                                    medicine.quantity === 0 ? 'error' :
                                    medicine.quantity <= medicine.minStockLevel ? 'warning' : 'success'
                                  }
                                  fontWeight="bold"
                                >
                                  {medicine.quantity} units
                                </Typography>
                              </TableCell>
                              <TableCell>{medicine.minStockLevel} units</TableCell>
                              <TableCell>${medicine.price}</TableCell>
                              <TableCell>
                                <Chip 
                                  label={getStockLevelText(medicine)}
                                  color={getStockLevelColor(
                                    medicine.quantity === 0 ? 'out_of_stock' :
                                    medicine.quantity <= medicine.minStockLevel ? 'low' : 'adequate'
                                  )}
                                  size="small"
                                />
                              </TableCell>
                              <TableCell>
                                {new Date(medicine.lastUpdated).toLocaleDateString()}
                              </TableCell>
                              <TableCell>
                                <Box sx={{ display: 'flex', gap: 0.5 }}>
                                  <Tooltip title="Edit">
                                    <IconButton
                                      size="small"
                                      onClick={() => handleEditMedicine(medicine)}
                                    >
                                      <Edit />
                                    </IconButton>
                                  </Tooltip>
                                  <Tooltip title="Delete">
                                    <IconButton
                                      size="small"
                                      color="error"
                                      onClick={() => handleDeleteMedicine(medicine.id)}
                                    >
                                      <Delete />
                                    </IconButton>
                                  </Tooltip>
                                  <Tooltip title="Generate Barcode">
                                    <IconButton size="small">
                                      <Barcode />
                                    </IconButton>
                                  </Tooltip>
                                </Box>
                              </TableCell>
                            </TableRow>
                          ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25]}
                    component="div"
                    count={filteredMedicines.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={(e, newPage) => setPage(newPage)}
                    onRowsPerPageChange={(e) => {
                      setRowsPerPage(parseInt(e.target.value, 10));
                      setPage(0);
                    }}
                  />
                </>
              )}

              {activeTab === 1 && (
                <StockAnalytics medicines={medicines} />
              )}

              {activeTab === 2 && (
                <LowStockAlerts 
                  lowStockItems={lowStockItems}
                  outOfStockItems={outOfStockItems}
                  onUpdate={fetchMedicines}
                />
              )}
            </Paper>
          </Grid>
        </Grid>

        {/* Add/Edit Medicine Dialog */}
        <MedicineForm
          open={dialogOpen}
          medicine={selectedMedicine}
          onClose={() => {
            setDialogOpen(false);
            reset();
          }}
          onSave={handleSaveMedicine}
        />

        {/* Bulk Update Modal */}
        <BulkUpdateModal
          open={bulkUpdateOpen}
          onClose={() => setBulkUpdateOpen(false)}
          onUpdate={handleBulkUpdate}
          medicines={medicines}
        />
      </Container>
    </Box>
  );
};

export default ManageStock;
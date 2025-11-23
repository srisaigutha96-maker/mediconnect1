import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Badge
} from '@mui/material';
import {
  Search,
  ShoppingCart,
  LocalHospital,
  Add,
  Remove,
  FilterList
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import Footer from '../components/Footer';

const Medicines = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [cart, setCart] = useState([]);

  const medicines = [
    {
      id: 1,
      name: 'Paracetamol 500mg',
      category: 'Pain Relief',
      price: 25,
      description: 'Effective pain relief and fever reducer',
      image: '/medicines/paracetamol.jpg',
      inStock: true,
      prescription: false
    },
    {
      id: 2,
      name: 'Amoxicillin 250mg',
      category: 'Antibiotics',
      price: 120,
      description: 'Antibiotic for bacterial infections',
      image: '/medicines/amoxicillin.jpg',
      inStock: true,
      prescription: true
    },
    {
      id: 3,
      name: 'Cetrizine 10mg',
      category: 'Allergy',
      price: 35,
      description: 'Antihistamine for allergies',
      image: '/medicines/cetrizine.jpg',
      inStock: true,
      prescription: false
    },
    {
      id: 4,
      name: 'Aspirin 75mg',
      category: 'Heart Care',
      price: 40,
      description: 'Blood thinner for heart health',
      image: '/medicines/aspirin.jpg',
      inStock: true,
      prescription: false
    },
    {
      id: 5,
      name: 'Vitamin D3 60000 IU',
      category: 'Vitamins',
      price: 85,
      description: 'Vitamin D supplement',
      image: '/medicines/vitamin-d.jpg',
      inStock: true,
      prescription: false
    },
    {
      id: 6,
      name: 'Metformin 500mg',
      category: 'Diabetes',
      price: 95,
      description: 'Type 2 diabetes management',
      image: '/medicines/metformin.jpg',
      inStock: true,
      prescription: true
    },
    {
      id: 7,
      name: 'Omeprazole 20mg',
      category: 'Digestive',
      price: 55,
      description: 'Treats acid reflux and ulcers',
      image: '/medicines/omeprazole.jpg',
      inStock: true,
      prescription: false
    },
    {
      id: 8,
      name: 'Azithromycin 500mg',
      category: 'Antibiotics',
      price: 145,
      description: 'Antibiotic for respiratory infections',
      image: '/medicines/azithromycin.jpg',
      inStock: true,
      prescription: true
    },
    {
      id: 9,
      name: 'Ibuprofen 400mg',
      category: 'Pain Relief',
      price: 45,
      description: 'Anti-inflammatory pain reliever',
      image: '/medicines/ibuprofen.jpg',
      inStock: true,
      prescription: false
    },
    {
      id: 10,
      name: 'Calcium + Vitamin D',
      category: 'Vitamins',
      price: 120,
      description: 'Bone health supplement',
      image: '/medicines/calcium.jpg',
      inStock: true,
      prescription: false
    },
    {
      id: 11,
      name: 'Losartan 50mg',
      category: 'Heart Care',
      price: 110,
      description: 'Blood pressure medication',
      image: '/medicines/losartan.jpg',
      inStock: true,
      prescription: true
    },
    {
      id: 12,
      name: 'Multivitamin Tablets',
      category: 'Vitamins',
      price: 180,
      description: 'Complete daily nutrition',
      image: '/medicines/multivitamin.jpg',
      inStock: true,
      prescription: false
    }
  ];

  const categories = ['all', 'Pain Relief', 'Antibiotics', 'Allergy', 'Heart Care', 'Vitamins', 'Diabetes', 'Digestive'];

  const filteredMedicines = medicines.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         med.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === 'all' || med.category === category;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (medicine) => {
    const existing = cart.find(item => item.id === medicine.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === medicine.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...medicine, quantity: 1 }]);
    }
  };

  const getCartCount = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <Box sx={{ bgcolor: '#F5F5F5', minHeight: '100vh' }}>
      {/* Navbar */}
      <PublicNavbar />

      {/* Search and Filter Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #00A651 0%, #00D563 100%)',
        py: 4,
        color: 'white'
      }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h4" fontWeight="bold">
              Browse Medicines
            </Typography>
            <IconButton color="inherit" onClick={() => navigate('/cart')}>
              <Badge badgeContent={getCartCount()} color="error">
                <ShoppingCart sx={{ fontSize: 32 }} />
              </Badge>
            </IconButton>
          </Box>

          {/* Search and Filter */}
          <Grid container spacing={2}>
            <Grid item xs={12} md={8}>
              <TextField
                fullWidth
                placeholder="Search medicines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{ bgcolor: 'white', borderRadius: 1 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth sx={{ bgcolor: 'white', borderRadius: 1 }}>
                <InputLabel>Category</InputLabel>
                <Select
                  value={category}
                  label="Category"
                  onChange={(e) => setCategory(e.target.value)}
                  startAdornment={<FilterList sx={{ mr: 1 }} />}
                >
                  {categories.map(cat => (
                    <MenuItem key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Medicines Grid */}
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h5" gutterBottom fontWeight="bold" sx={{ mb: 3 }}>
          Available Medicines ({filteredMedicines.length})
        </Typography>

        <Grid container spacing={3}>
          {filteredMedicines.map((medicine) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={medicine.id}>
              <Card sx={{ 
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4
                }
              }}>
                <Box sx={{ 
                  bgcolor: '#E8F5E9',
                  height: 150,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  p: 2
                }}>
                  <LocalHospital sx={{ fontSize: 80, color: '#00A651' }} />
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" gutterBottom fontWeight="bold">
                    {medicine.name}
                  </Typography>
                  <Chip 
                    label={medicine.category} 
                    size="small" 
                    color="success" 
                    sx={{ mb: 1 }}
                  />
                  {medicine.prescription && (
                    <Chip 
                      label="Prescription Required" 
                      size="small" 
                      color="warning" 
                      sx={{ mb: 1, ml: 1 }}
                    />
                  )}
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {medicine.description}
                  </Typography>
                  <Typography variant="h6" color="success.main" fontWeight="bold">
                    ₹{medicine.price}
                  </Typography>
                </CardContent>
                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button 
                    fullWidth
                    variant="contained"
                    color="success"
                    startIcon={<ShoppingCart />}
                    onClick={() => addToCart(medicine)}
                    disabled={!medicine.inStock}
                  >
                    {medicine.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {filteredMedicines.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No medicines found matching your search
            </Typography>
          </Box>
        )}
      </Container>

      {/* Floating Cart Button */}
      {getCartCount() > 0 && (
        <Box sx={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          zIndex: 1000
        }}>
          <Button
            variant="contained"
            color="success"
            size="large"
            startIcon={<ShoppingCart />}
            onClick={() => navigate('/cart')}
            sx={{
              borderRadius: 50,
              px: 3,
              py: 1.5,
              boxShadow: 4
            }}
          >
            View Cart ({getCartCount()})
          </Button>
        </Box>
      )}

      <Footer />
    </Box>
  );
};

export default Medicines;

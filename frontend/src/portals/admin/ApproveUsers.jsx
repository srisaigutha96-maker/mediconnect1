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
  Avatar,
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
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment
} from '@mui/material';
import {
  CheckCircle,
  Cancel,
  Visibility,
  Person,
  MedicalServices,
  LocalPharmacy,
  AdminPanelSettings,
  Warning,
  Search,
  FilterList,
  Download,
  Email,
  Phone,
  CalendarToday,
  AssignmentInd
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { adminAPI } from '../../services/api';
import UserDetailModal from '../../components/UserDetailModal';
import BulkActionModal from '../../components/BulkActionModal';
import VerificationHistory from '../../components/VerificationHistory';

const ApproveUsers = () => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [bulkActionOpen, setBulkActionOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [pendingUsers, searchTerm, roleFilter, statusFilter]);

  const fetchPendingUsers = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getPendingUsers();
      setPendingUsers(response.data);
    } catch (error) {
      console.error('Error fetching pending users:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    let filtered = pendingUsers;

    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.phone.includes(searchTerm)
      );
    }

    if (roleFilter) {
      filtered = filtered.filter(user => user.role === roleFilter);
    }

    if (statusFilter) {
      filtered = filtered.filter(user => user.verificationStatus === statusFilter);
    }

    setFilteredUsers(filtered);
  };

  const handleApproveUser = async (userId, notes = '') => {
    try {
      await adminAPI.approveUser(userId, { notes });
      fetchPendingUsers();
      
      // Track approval event
      window.gtag('event', 'user_approved', {
        user_id: userId,
        role: pendingUsers.find(u => u.id === userId)?.role
      });
    } catch (error) {
      console.error('Error approving user:', error);
    }
  };

  const handleRejectUser = async (userId, reason) => {
    try {
      await adminAPI.rejectUser(userId, { reason });
      fetchPendingUsers();
      
      // Track rejection event
      window.gtag('event', 'user_rejected', {
        user_id: userId,
        role: pendingUsers.find(u => u.id === userId)?.role,
        reason: reason
      });
    } catch (error) {
      console.error('Error rejecting user:', error);
    }
  };

  const handleBulkAction = async (userIds, action, data) => {
    try {
      await adminAPI.bulkUserAction(userIds, action, data);
      fetchPendingUsers();
    } catch (error) {
      console.error('Error performing bulk action:', error);
    }
  };

  const getRoleIcon = (role) => {
    const icons = {
      patient: <Person color="primary" />,
      doctor: <MedicalServices color="secondary" />,
      pharmacy: <LocalPharmacy color="success" />,
      admin: <AdminPanelSettings color="error" />
    };
    return icons[role] || <Person />;
  };

  const getRoleColor = (role) => {
    const colors = {
      patient: 'primary',
      doctor: 'secondary',
      pharmacy: 'success',
      admin: 'error'
    };
    return colors[role] || 'default';
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      approved: 'success',
      rejected: 'error',
      suspended: 'default'
    };
    return colors[status] || 'default';
  };

  const UserCard = ({ user }) => (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <Avatar src={user.avatar} sx={{ width: 60, height: 60 }}>
              {user.name.charAt(0)}
            </Avatar>
            <Box>
              <Typography variant="h6" gutterBottom>
                {user.name}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Email sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="body2" color="textSecondary">
                  {user.email}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Phone sx={{ fontSize: 16, color: 'text.secondary' }} />
                <Typography variant="body2" color="textSecondary">
                  {user.phone}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip 
                  icon={getRoleIcon(user.role)}
                  label={user.role}
                  color={getRoleColor(user.role)}
                  size="small"
                />
                <Chip 
                  label={user.verificationStatus}
                  color={getStatusColor(user.verificationStatus)}
                  size="small"
                  variant="outlined"
                />
                {user.priority === 'high' && (
                  <Chip 
                    label="HIGH PRIORITY" 
                    color="error" 
                    size="small" 
                  />
                )}
              </Box>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
            <Typography variant="caption" color="textSecondary">
              Registered: {new Date(user.createdAt).toLocaleDateString()}
            </Typography>
            {user.documentsCount > 0 && (
              <Chip 
                label={`${user.documentsCount} documents`} 
                size="small" 
                variant="outlined" 
              />
            )}
          </Box>
        </Box>

        {user.role === 'doctor' && user.specialization && (
          <Typography variant="body2" sx={{ mb: 2 }}>
            <strong>Specialization:</strong> {user.specialization}
          </Typography>
        )}

        {user.role === 'pharmacy' && user.pharmacyName && (
          <Typography variant="body2" sx={{ mb: 2 }}>
            <strong>Pharmacy:</strong> {user.pharmacyName} • License: {user.licenseNumber}
          </Typography>
        )}

        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button
            size="small"
            startIcon={<Visibility />}
            onClick={() => {
              setSelectedUser(user);
              setDetailOpen(true);
            }}
          >
            View Details
          </Button>
          <Button
            size="small"
            variant="contained"
            color="success"
            startIcon={<CheckCircle />}
            onClick={() => handleApproveUser(user.id)}
          >
            Approve
          </Button>
          <Button
            size="small"
            variant="outlined"
            color="error"
            startIcon={<Cancel />}
            onClick={() => {
              const reason = prompt('Please provide rejection reason:');
              if (reason) handleRejectUser(user.id, reason);
            }}
          >
            Reject
          </Button>
          {user.requiresVerification && (
            <Chip 
              icon={<Warning />}
              label="Verification Required"
              color="warning"
              size="small"
            />
          )}
        </Box>
      </CardContent>
    </Card>
  );

  const pendingCounts = useMemo(() => {
    return {
      total: pendingUsers.length,
      patients: pendingUsers.filter(u => u.role === 'patient').length,
      doctors: pendingUsers.filter(u => u.role === 'doctor').length,
      pharmacies: pendingUsers.filter(u => u.role === 'pharmacy').length,
      highPriority: pendingUsers.filter(u => u.priority === 'high').length
    };
  }, [pendingUsers]);

  return (
    <Box sx={{ flexGrow: 1, py: 3 }}>
      <Container maxWidth="xl">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
            User Approval Management
          </Typography>
          <Typography variant="h6" color="textSecondary">
            Review and approve user registrations with comprehensive verification
          </Typography>
        </Box>

        {/* Quick Stats */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography color="textSecondary" gutterBottom>
                  Total Pending
                </Typography>
                <Typography variant="h4" component="div" color="warning.main">
                  {pendingCounts.total}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography color="textSecondary" gutterBottom>
                  Patients
                </Typography>
                <Typography variant="h4" component="div" color="primary.main">
                  {pendingCounts.patients}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography color="textSecondary" gutterBottom>
                  Doctors
                </Typography>
                <Typography variant="h4" component="div" color="secondary.main">
                  {pendingCounts.doctors}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography color="textSecondary" gutterBottom>
                  Pharmacies
                </Typography>
                <Typography variant="h4" component="div" color="success.main">
                  {pendingCounts.pharmacies}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography color="textSecondary" gutterBottom>
                  High Priority
                </Typography>
                <Typography variant="h4" component="div" color="error.main">
                  {pendingCounts.highPriority}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Button
                  variant="contained"
                  startIcon={<CheckCircle />}
                  onClick={() => setBulkActionOpen(true)}
                  fullWidth
                >
                  Bulk Actions
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {/* Filters Sidebar */}
          <Grid item xs={12} md={3}>
            <Paper sx={{ p: 3, position: 'sticky', top: 100 }}>
              <Typography variant="h6" gutterBottom>
                Filters & Actions
              </Typography>
              
              <TextField
                fullWidth
                size="small"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  )
                }}
                sx={{ mb: 2 }}
              />

              <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                <InputLabel>Role</InputLabel>
                <Select
                  value={roleFilter}
                  label="Role"
                  onChange={(e) => setRoleFilter(e.target.value)}
                >
                  <MenuItem value="">All Roles</MenuItem>
                  <MenuItem value="patient">Patients</MenuItem>
                  <MenuItem value="doctor">Doctors</MenuItem>
                  <MenuItem value="pharmacy">Pharmacies</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth size="small" sx={{ mb: 2 }}>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  label="Status"
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <MenuItem value="">All Status</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="under_review">Under Review</MenuItem>
                  <MenuItem value="requires_verification">Verification Required</MenuItem>
                </Select>
              </FormControl>

              <Button
                variant="outlined"
                fullWidth
                startIcon={<Download />}
                sx={{ mb: 2 }}
                onClick={() => adminAPI.exportUserApprovals()}
              >
                Export Report
              </Button>

              <Alert severity="info" sx={{ mt: 2 }}>
                <Typography variant="body2">
                  <strong>Note:</strong> High priority users require immediate attention due to urgent medical needs.
                </Typography>
              </Alert>
            </Paper>
          </Grid>

          {/* Main Content */}
          <Grid item xs={12} md={9}>
            <Paper sx={{ p: 3 }}>
              <Tabs
                value={activeTab}
                onChange={(e, newValue) => setActiveTab(newValue)}
                sx={{ mb: 3 }}
              >
                <Tab 
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <AssignmentInd sx={{ mr: 1 }} />
                      Pending Approval
                      <Chip 
                        label={pendingCounts.total} 
                        size="small" 
                        color="warning"
                        sx={{ ml: 1 }}
                      />
                    </Box>
                  } 
                />
                <Tab 
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <CheckCircle sx={{ mr: 1 }} />
                      Approval History
                    </Box>
                  } 
                />
                <Tab 
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Warning sx={{ mr: 1 }} />
                      Verification Required
                      <Chip 
                        label={pendingUsers.filter(u => u.requiresVerification).length} 
                        size="small" 
                        color="error"
                        sx={{ ml: 1 }}
                      />
                    </Box>
                  } 
                />
              </Tabs>

              {activeTab === 0 && (
                <>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h5">
                      Users Pending Approval ({filteredUsers.length})
                    </Typography>
                    <Chip 
                      icon={<Warning />}
                      label="High Priority First"
                      color="error"
                      variant="outlined"
                    />
                  </Box>

                  {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                      <CircularProgress />
                    </Box>
                  ) : filteredUsers.length === 0 ? (
                    <Alert severity="success">
                      All users have been processed! No pending approvals.
                    </Alert>
                  ) : (
                    <Box>
                      {/* High Priority First */}
                      {filteredUsers
                        .filter(user => user.priority === 'high')
                        .map(user => (
                          <UserCard key={user.id} user={user} />
                        ))
                      }
                      
                      {/* Normal Priority */}
                      {filteredUsers
                        .filter(user => user.priority !== 'high')
                        .map(user => (
                          <UserCard key={user.id} user={user} />
                        ))
                      }
                    </Box>
                  )}
                </>
              )}

              {activeTab === 1 && (
                <VerificationHistory />
              )}

              {activeTab === 2 && (
                <Box>
                  <Typography variant="h5" gutterBottom>
                    Users Requiring Additional Verification
                  </Typography>
                  {pendingUsers
                    .filter(user => user.requiresVerification)
                    .map(user => (
                      <UserCard key={user.id} user={user} />
                    ))
                  }
                </Box>
              )}
            </Paper>
          </Grid>
        </Grid>

        {/* User Detail Modal */}
        <UserDetailModal
          open={detailOpen}
          user={selectedUser}
          onClose={() => setDetailOpen(false)}
          onApprove={handleApproveUser}
          onReject={handleRejectUser}
        />

        {/* Bulk Action Modal */}
        <BulkActionModal
          open={bulkActionOpen}
          onClose={() => setBulkActionOpen(false)}
          onAction={handleBulkAction}
          users={pendingUsers}
        />
      </Container>
    </Box>
  );
};

export default ApproveUsers;
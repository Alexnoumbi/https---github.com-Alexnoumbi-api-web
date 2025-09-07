import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Chip,
  Avatar,
  Grid
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  Person,
  Email,
  Phone,
  Business
} from '@mui/icons-material';
import { getUsers, createUser, updateUser, deleteUser, User } from '../../services/userService';
import ArgonTable from '../../components/Argon/ArgonTable';
import ArgonForm from '../../components/Argon/ArgonForm';
import ArgonCard from '../../components/Argon/ArgonCard';
import ArgonPageHeader from '../../components/Argon/ArgonPageHeader';

const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [viewingUser, setViewingUser] = useState<User | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des utilisateurs');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (userData: any) => {
    try {
      await createUser(userData);
      await fetchUsers();
      setOpenDialog(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la création de l\'utilisateur');
    }
  };

  const handleUpdateUser = async (userData: any) => {
    try {
      if (editingUser) {
        await updateUser(editingUser.id, userData);
        await fetchUsers();
        setOpenDialog(false);
        setEditingUser(null);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la mise à jour de l\'utilisateur');
    }
  };

  const handleDeleteUser = async (userId: string) => {
    try {
      await deleteUser(userId);
      await fetchUsers();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la suppression de l\'utilisateur');
    }
  };

  const columns = [
    { id: 'avatar', label: '', minWidth: 60 },
    { id: 'name', label: 'Nom', minWidth: 150 },
    { id: 'email', label: 'Email', minWidth: 200 },
    { id: 'role', label: 'Rôle', minWidth: 100 },
    { id: 'status', label: 'Statut', minWidth: 100 },
    { id: 'lastLogin', label: 'Dernière connexion', minWidth: 150 },
  ];

  const formFields = [
    { name: 'name', label: 'Nom complet', required: true, xs: 12, md: 6 },
    { name: 'email', label: 'Email', type: 'email' as const, required: true, xs: 12, md: 6 },
    { name: 'phone', label: 'Téléphone', type: 'text' as const, xs: 12, md: 6 },
    { name: 'role', label: 'Rôle', type: 'select' as const, required: true, xs: 12, md: 6, options: [
      { value: 'admin', label: 'Administrateur' },
      { value: 'user', label: 'Utilisateur' },
      { value: 'manager', label: 'Gestionnaire' }
    ]},
    { name: 'password', label: 'Mot de passe', type: 'password' as const, required: !editingUser, xs: 12, md: 6 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'inactive': return 'error';
      case 'pending': return 'warning';
      default: return 'default';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'error';
      case 'manager': return 'warning';
      case 'user': return 'primary';
      default: return 'default';
    }
  };

  const tableData = users.map(user => ({
    ...user,
    avatar: user.avatar || '',
    name: user.name || 'N/A',
    email: user.email || 'N/A',
    role: user.role || 'user',
    status: user.status || 'active',
    lastLogin: user.lastLogin ? new Date(user.lastLogin).toLocaleDateString('fr-FR') : 'Jamais',
  }));

  const actions = (row: any) => (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <IconButton
        size="small"
        onClick={() => setViewingUser(row)}
        sx={{ color: 'primary.main' }}
      >
        <Visibility />
      </IconButton>
      <IconButton
        size="small"
        onClick={() => {
          setEditingUser(row);
          setOpenDialog(true);
        }}
        sx={{ color: 'warning.main' }}
      >
        <Edit />
      </IconButton>
      <IconButton
        size="small"
        onClick={() => handleDeleteUser(row.id)}
        sx={{ color: 'error.main' }}
      >
        <Delete />
      </IconButton>
    </Box>
  );

  // Statistiques des utilisateurs
  const userStats = [
    {
      title: 'Total Utilisateurs',
      value: users.length,
      icon: <Person />,
      color: 'primary' as const,
      change: '+5%'
    },
    {
      title: 'Utilisateurs Actifs',
      value: users.filter(u => u.status === 'active').length,
      icon: <Email />,
      color: 'success' as const,
      change: '+12%'
    },
    {
      title: 'Nouveaux ce mois',
      value: users.filter(u => {
        const userDate = new Date(u.createdAt || '');
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return userDate > monthAgo;
      }).length,
      icon: <Phone />,
      color: 'info' as const,
      change: '+8%'
    },
    {
      title: 'Administrateurs',
      value: users.filter(u => u.role === 'admin').length,
      icon: <Business />,
      color: 'warning' as const,
      change: '0%'
    }
  ];

  const breadcrumbs = [
    { label: 'Administration', href: '/admin' },
    { label: 'Utilisateurs' }
  ];

  const headerActions = [
    {
      label: 'Nouvel Utilisateur',
      icon: <Add />,
      onClick: () => {
        setEditingUser(null);
        setOpenDialog(true);
      },
      variant: 'contained' as const,
      color: 'primary' as const
    }
  ];

  return (
    <Box>
      <ArgonPageHeader
        title="Gestion des Utilisateurs"
        subtitle="Gérez les utilisateurs et leurs permissions"
        breadcrumbs={breadcrumbs}
        actions={headerActions}
        onRefresh={fetchUsers}
        loading={loading}
      />

      {/* Statistiques */}
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, 
        gap: 3, 
        mb: 4 
      }}>
        {userStats.map((stat, index) => (
          <ArgonCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            change={stat.change}
          />
        ))}
      </Box>

      {/* Tableau des utilisateurs */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Liste des Utilisateurs
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => {
            setEditingUser(null);
            setOpenDialog(true);
          }}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
            },
          }}
        >
          Nouvel Utilisateur
        </Button>
      </Box>

      <ArgonTable
        columns={columns}
        data={tableData}
        loading={loading}
        actions={actions}
        onRowClick={setViewingUser}
      />

      {/* Dialog de création/édition */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingUser ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}
        </DialogTitle>
        <DialogContent>
          <ArgonForm
            title=""
            fields={formFields}
            onSubmit={editingUser ? handleUpdateUser : handleCreateUser}
            onCancel={() => setOpenDialog(false)}
            initialData={editingUser || {}}
          />
        </DialogContent>
      </Dialog>

      {/* Dialog de visualisation */}
      <Dialog open={!!viewingUser} onClose={() => setViewingUser(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Détails de l'utilisateur</DialogTitle>
        <DialogContent>
          {viewingUser && (
            <Box sx={{ pt: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar
                  src={viewingUser.avatar}
                  sx={{ width: 64, height: 64, mr: 2 }}
                >
                  {viewingUser.name?.charAt(0)}
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {viewingUser.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {viewingUser.email}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                    <Chip
                      label={viewingUser.role}
                      color={getRoleColor(viewingUser.role) as any}
                      size="small"
                    />
                    <Chip
                      label={viewingUser.status || 'active'}
                      color={getStatusColor(viewingUser.status || 'active') as any}
                      size="small"
                    />
                  </Box>
                </Box>
              </Box>
              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Téléphone
                  </Typography>
                  <Typography variant="body1">
                    {viewingUser.phone || 'Non renseigné'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Dernière connexion
                  </Typography>
                  <Typography variant="body1">
                    {viewingUser.lastLogin ? new Date(viewingUser.lastLogin).toLocaleString('fr-FR') : 'Jamais'}
                  </Typography>
                </Box>
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewingUser(null)}>Fermer</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminUsers;


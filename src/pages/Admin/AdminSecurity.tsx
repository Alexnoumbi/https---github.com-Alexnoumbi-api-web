import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import {
  Security,
  Warning,
  CheckCircle,
  Error,
  Shield,
  Lock,
  Public,
  Refresh,
  Settings,
  Add
} from '@mui/icons-material';
import { getSecurityAlerts, SecurityAlert } from '../../services/adminService';
import ArgonPageHeader from '../../components/Argon/ArgonPageHeader';
import ArgonCard from '../../components/Argon/ArgonCard';
import ArgonTable from '../../components/Argon/ArgonTable';

const AdminSecurity: React.FC = () => {
  const [alerts, setAlerts] = useState<SecurityAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSecurityAlerts();
  }, []);

  const fetchSecurityAlerts = async () => {
    try {
      setLoading(true);
      const data = await getSecurityAlerts();
      setAlerts(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des alertes de sécurité');
    } finally {
      setLoading(false);
    }
  };

  const breadcrumbs = [
    { label: 'Administration', href: '/admin' },
    { label: 'Sécurité' }
  ];

  const headerActions = [
    {
      label: 'Actualiser',
      icon: <Refresh />,
      onClick: fetchSecurityAlerts,
      variant: 'outlined' as const,
      color: 'primary' as const
    },
    {
      label: 'Paramètres',
      icon: <Settings />,
      onClick: () => console.log('Ouvrir paramètres sécurité'),
      variant: 'contained' as const,
      color: 'primary' as const
    }
  ];

  const columns = [
    { id: 'timestamp', label: 'Date/Heure', minWidth: 150 },
    { id: 'type', label: 'Type', minWidth: 120 },
    { id: 'severity', label: 'Sévérité', minWidth: 100 },
    { id: 'description', label: 'Description', minWidth: 300 },
    { id: 'source', label: 'Source', minWidth: 150 },
    { id: 'status', label: 'Statut', minWidth: 100 },
  ];

  const tableData = alerts.map(alert => ({
    ...alert,
    timestamp: new Date(alert.timestamp).toLocaleString('fr-FR'),
  }));

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'error';
      case 'high': return 'warning';
      case 'medium': return 'info';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <Error />;
      case 'high': return <Warning />;
      case 'medium': return <Shield />;
      case 'low': return <CheckCircle />;
      default: return <Security />;
    }
  };

  // Statistiques de sécurité
  const securityStats = [
    {
      title: 'Alertes Actives',
      value: alerts.filter(a => a.status === 'active').length,
      icon: <Warning />,
      color: 'error' as const,
      change: '+2'
    },
    {
      title: 'Tentatives de Connexion',
      value: alerts.filter(a => a.type === 'login_attempt').length,
      icon: <Lock />,
      color: 'warning' as const,
      change: '+5'
    },
    {
      title: 'Accès Non Autorisés',
      value: alerts.filter(a => a.type === 'unauthorized_access').length,
      icon: <Public />,
      color: 'error' as const,
      change: '+1'
    },
    {
      title: 'Résolu Aujourd\'hui',
      value: alerts.filter(a => a.status === 'resolved').length,
      icon: <CheckCircle />,
      color: 'success' as const,
      change: '+3'
    }
  ];

  if (error) {
    return (
      <Box>
        <ArgonPageHeader
          title="Sécurité"
          subtitle="Surveillance et gestion de la sécurité"
          breadcrumbs={breadcrumbs}
          actions={headerActions}
        />
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box>
      <ArgonPageHeader
        title="Sécurité"
        subtitle="Surveillance et gestion de la sécurité"
        breadcrumbs={breadcrumbs}
        actions={headerActions}
        onRefresh={fetchSecurityAlerts}
        loading={loading}
      />

      {/* Statistiques de sécurité */}
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, 
        gap: 3, 
        mb: 4 
      }}>
        {securityStats.map((stat, index) => (
          <ArgonCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            change={stat.change}
            loading={loading}
            gradient={stat.color === 'error'}
          />
        ))}
      </Box>

      {/* Tableau des alertes */}
      <ArgonTable
        title="Alertes de Sécurité"
        columns={columns}
        data={tableData}
        loading={loading}
      />
    </Box>
  );
};

export default AdminSecurity;

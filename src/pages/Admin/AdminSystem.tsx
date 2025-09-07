import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Button,
  Chip
} from '@mui/material';
import {
  Memory,
  Storage,
  Speed,
  Security,
  Refresh,
  Settings,
  Warning,
  CheckCircle,
  Error
} from '@mui/icons-material';
import { getSystemInfo, SystemInfo } from '../../services/adminService';
import ArgonPageHeader from '../../components/Argon/ArgonPageHeader';
import ArgonCard from '../../components/Argon/ArgonCard';
import ArgonMetricsWidget from '../../components/Argon/ArgonMetricsWidget';
import ArgonRealtimeWidget from '../../components/Argon/ArgonRealtimeWidget';

const AdminSystem: React.FC = () => {
  const [systemInfo, setSystemInfo] = useState<SystemInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSystemInfo();
  }, []);

  const fetchSystemInfo = async () => {
    try {
      setLoading(true);
      const data = await getSystemInfo();
      setSystemInfo(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des informations système');
    } finally {
      setLoading(false);
    }
  };

  const breadcrumbs = [
    { label: 'Administration', href: '/admin' },
    { label: 'Système' }
  ];

  const headerActions = [
    {
      label: 'Actualiser',
      icon: <Refresh />,
      onClick: fetchSystemInfo,
      variant: 'outlined' as const,
      color: 'primary' as const
    },
    {
      label: 'Paramètres',
      icon: <Settings />,
      onClick: () => console.log('Ouvrir paramètres'),
      variant: 'contained' as const,
      color: 'primary' as const
    }
  ];

  // Données de démonstration pour les métriques
  const systemMetrics = [
    {
      id: 'cpu',
      label: 'Utilisation CPU',
      value: systemInfo?.cpuUsage || 45,
      target: 80,
      unit: '%',
      color: 'primary' as const,
      trend: 'up' as const,
      trendValue: 5,
      description: 'Charge processeur moyenne',
      lastUpdated: new Date().toISOString()
    },
    {
      id: 'memory',
      label: 'Utilisation Mémoire',
      value: systemInfo?.memoryUsage || 62,
      target: 85,
      unit: '%',
      color: 'warning' as const,
      trend: 'stable' as const,
      trendValue: 0,
      description: 'Utilisation RAM système',
      lastUpdated: new Date().toISOString()
    },
    {
      id: 'disk',
      label: 'Espace Disque',
      value: systemInfo?.diskUsage || 38,
      target: 90,
      unit: '%',
      color: 'success' as const,
      trend: 'down' as const,
      trendValue: -2,
      description: 'Espace disque utilisé',
      lastUpdated: new Date().toISOString()
    },
    {
      id: 'network',
      label: 'Trafic Réseau',
      value: systemInfo?.networkIO || 25,
      target: 70,
      unit: 'MB/s',
      color: 'info' as const,
      trend: 'up' as const,
      trendValue: 8,
      description: 'Débit réseau actuel',
      lastUpdated: new Date().toISOString()
    }
  ];

  // Données temps réel pour démonstration
  const realtimeData = [
    { timestamp: Date.now() - 5000, value: 45, label: 'CPU' },
    { timestamp: Date.now() - 4000, value: 47, label: 'CPU' },
    { timestamp: Date.now() - 3000, value: 43, label: 'CPU' },
    { timestamp: Date.now() - 2000, value: 49, label: 'CPU' },
    { timestamp: Date.now() - 1000, value: 46, label: 'CPU' },
  ];

  const getStatusColor = (value: number, threshold: number) => {
    if (value >= threshold) return 'error';
    if (value >= threshold * 0.8) return 'warning';
    return 'success';
  };

  const getStatusIcon = (value: number, threshold: number) => {
    if (value >= threshold) return <Error />;
    if (value >= threshold * 0.8) return <Warning />;
    return <CheckCircle />;
  };

  if (error) {
    return (
      <Box>
        <ArgonPageHeader
          title="État du Système"
          subtitle="Surveillance et maintenance du système"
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
        title="État du Système"
        subtitle="Surveillance et maintenance du système"
        breadcrumbs={breadcrumbs}
        actions={headerActions}
        onRefresh={fetchSystemInfo}
        loading={loading}
      />

      {/* Cartes de statut système */}
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, 
        gap: 3, 
        mb: 4 
      }}>
        <ArgonCard
          title="CPU"
          value={`${systemInfo?.cpuUsage || 0}%`}
          icon={getStatusIcon(systemInfo?.cpuUsage || 0, 80)}
          color={getStatusColor(systemInfo?.cpuUsage || 0, 80)}
          change="+2%"
          loading={loading}
          gradient={Boolean(systemInfo?.cpuUsage && systemInfo.cpuUsage > 80)}
        />
        <ArgonCard
          title="Mémoire"
          value={`${systemInfo?.memoryUsage || 0}%`}
          icon={getStatusIcon(systemInfo?.memoryUsage || 0, 85)}
          color={getStatusColor(systemInfo?.memoryUsage || 0, 85)}
          change="+1%"
          loading={loading}
          gradient={Boolean(systemInfo?.memoryUsage && systemInfo.memoryUsage > 85)}
        />
        <ArgonCard
          title="Stockage"
          value={`${systemInfo?.diskUsage || 0}%`}
          icon={getStatusIcon(systemInfo?.diskUsage || 0, 90)}
          color={getStatusColor(systemInfo?.diskUsage || 0, 90)}
          change="0%"
          loading={loading}
          gradient={Boolean(systemInfo?.diskUsage && systemInfo.diskUsage > 90)}
        />
        <ArgonCard
          title="Réseau"
          value={`${systemInfo?.networkIO || 0} MB/s`}
          icon={getStatusIcon(systemInfo?.networkIO || 0, 70)}
          color={getStatusColor(systemInfo?.networkIO || 0, 70)}
          change="+5%"
          loading={loading}
          gradient={Boolean(systemInfo?.networkIO && systemInfo.networkIO > 70)}
        />
      </Box>

      {/* Widget de métriques */}
      <Box sx={{ mb: 4 }}>
        <ArgonMetricsWidget
          title="Métriques Système"
          metrics={systemMetrics}
          showTrends={true}
          showTargets={true}
          onRefresh={fetchSystemInfo}
          loading={loading}
        />
      </Box>

      {/* Widget temps réel */}
      <Box sx={{ mb: 4 }}>
        <ArgonRealtimeWidget
          title="Performance CPU en Temps Réel"
          data={realtimeData}
          color="#667eea"
          unit="%"
          threshold={{ warning: 80, critical: 95 }}
        />
      </Box>

      {/* Informations détaillées */}
      {systemInfo && !loading && (
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
          gap: 3 
        }}>
          <ArgonCard
            title="Informations Système"
            value=""
            icon={<Settings />}
            color="info"
          />
          <Box sx={{ mt: 2, p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Version OS
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {systemInfo.osVersion || 'Windows 10'}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Architecture
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {systemInfo.architecture || 'x64'}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Uptime
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {systemInfo.uptime || '2 jours, 14h 32m'}
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Dernière mise à jour
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {systemInfo.lastUpdate || 'Il y a 2 heures'}
              </Typography>
            </Box>
          </Box>

          <ArgonCard
            title="Services"
            value=""
            icon={<Security />}
            color="success"
          />
          <Box sx={{ mt: 2, p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Base de données
              </Typography>
              <Chip
                label="Actif"
                size="small"
                sx={{ backgroundColor: '#4caf50', color: '#ffffff' }}
              />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                API Server
              </Typography>
              <Chip
                label="Actif"
                size="small"
                sx={{ backgroundColor: '#4caf50', color: '#ffffff' }}
              />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Cache Redis
              </Typography>
              <Chip
                label="Actif"
                size="small"
                sx={{ backgroundColor: '#4caf50', color: '#ffffff' }}
              />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                File d'attente
              </Typography>
              <Chip
                label="Actif"
                size="small"
                sx={{ backgroundColor: '#4caf50', color: '#ffffff' }}
              />
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default AdminSystem;

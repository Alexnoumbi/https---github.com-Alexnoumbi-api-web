import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  CircularProgress,
} from '@mui/material';
import SystemStats from '../../components/Admin/Monitoring/SystemStats';
import UsageStats from '../../components/Admin/Monitoring/UsageStats';
import SecurityAlerts from '../../components/Admin/Monitoring/SecurityAlerts';
import StorageStatus from '../../components/Admin/Monitoring/StorageStatus';
import monitoringService, {
  SystemStats as SystemStatsType,
  StorageStats,
  SecurityAlert,
  BackupStatus,
} from '../../services/monitoringService';

const AdminMonitoring = () => {
  const [systemStats, setSystemStats] = useState<SystemStatsType | null>(null);
  const [storageStats, setStorageStats] = useState<StorageStats | null>(null);
  const [securityAlerts, setSecurityAlerts] = useState<SecurityAlert[]>([]);
  const [backupStatus, setBackupStatus] = useState<BackupStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [stats, storage, alerts, backups] = await Promise.all([
          monitoringService.getSystemStats(),
          monitoringService.getStorageStats(),
          monitoringService.getSecurityAlerts(),
          monitoringService.getBackupStatus(),
        ]);

        setSystemStats(stats);
        setStorageStats(storage);
        setSecurityAlerts(alerts);
        setBackupStatus(backups);
      } catch (err) {
        setError("Erreur lors de la récupération des données de monitoring");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    // Rafraîchir les données toutes les 30 secondes
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box py={4}>
        <Typography variant="h4" gutterBottom>
          Monitoring du Système
        </Typography>

        <Grid container spacing={3}>
          {/* Statistiques système */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <SystemStats stats={systemStats} />
            </Paper>
          </Grid>

          {/* Statistiques d'utilisation */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <UsageStats stats={systemStats?.usage} />
            </Paper>
          </Grid>

          {/* Alertes de sécurité */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <SecurityAlerts alerts={securityAlerts} />
            </Paper>
          </Grid>

          {/* État du stockage et des sauvegardes */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, height: '100%' }}>
              <StorageStatus
                storageStats={storageStats}
                backupStatus={backupStatus}
              />
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AdminMonitoring;

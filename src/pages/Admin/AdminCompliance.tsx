import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Alert,
  Button,
  Chip,
  LinearProgress
} from '@mui/material';
import {
  Gavel,
  CheckCircle,
  Warning,
  Error,
  Assignment,
  Timeline,
  Refresh,
  Settings,
  Assessment
} from '@mui/icons-material';
import { getComplianceStatus, ComplianceStatus } from '../../services/adminService';
import ArgonPageHeader from '../../components/Argon/ArgonPageHeader';
import ArgonCard from '../../components/Argon/ArgonCard';
import ArgonChartWidget from '../../components/Argon/ArgonChartWidget';

const AdminCompliance: React.FC = () => {
  const [compliance, setCompliance] = useState<ComplianceStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchComplianceStatus();
  }, []);

  const fetchComplianceStatus = async () => {
    try {
      setLoading(true);
      const data = await getComplianceStatus();
      setCompliance(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors du chargement du statut de conformité');
    } finally {
      setLoading(false);
    }
  };

  const breadcrumbs = [
    { label: 'Administration', href: '/admin' },
    { label: 'Conformité' }
  ];

  const headerActions = [
    {
      label: 'Actualiser',
      icon: <Refresh />,
      onClick: fetchComplianceStatus,
      variant: 'outlined' as const,
      color: 'primary' as const
    },
    {
      label: 'Rapport',
      icon: <Assessment />,
      onClick: () => console.log('Générer rapport conformité'),
      variant: 'contained' as const,
      color: 'primary' as const
    }
  ];

  // Données pour les graphiques
  const complianceData = [
    { label: 'Conforme', value: 75, color: '#4caf50' },
    { label: 'En cours', value: 20, color: '#ff9800' },
    { label: 'Non conforme', value: 5, color: '#f44336' }
  ];

  const regulationData = [
    { label: 'RGPD', value: 90, color: '#2196f3' },
    { label: 'ISO 27001', value: 85, color: '#9c27b0' },
    { label: 'SOX', value: 78, color: '#ff5722' },
    { label: 'PCI DSS', value: 92, color: '#607d8b' }
  ];

  // Statistiques de conformité
  const complianceStats = [
    {
      title: 'Score Global',
      value: `${compliance?.overallScore || 0}%`,
      icon: <Assessment />,
      color: compliance?.overallScore && compliance.overallScore >= 80 ? 'success' : 
             compliance?.overallScore && compliance.overallScore >= 60 ? 'warning' : 'error',
      change: '+5%'
    },
    {
      title: 'Règlements Actifs',
      value: compliance?.activeRegulations || 0,
      icon: <Gavel />,
      color: 'info' as const,
      change: '+1'
    },
    {
      title: 'Audits Réussis',
      value: compliance?.passedAudits || 0,
      icon: <CheckCircle />,
      color: 'success' as const,
      change: '+2'
    },
    {
      title: 'Actions Requises',
      value: compliance?.requiredActions || 0,
      icon: <Warning />,
      color: 'warning' as const,
      change: '-1'
    }
  ];

  if (error) {
    return (
      <Box>
        <ArgonPageHeader
          title="Conformité"
          subtitle="Gestion de la conformité réglementaire"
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
        title="Conformité"
        subtitle="Gestion de la conformité réglementaire"
        breadcrumbs={breadcrumbs}
        actions={headerActions}
        onRefresh={fetchComplianceStatus}
        loading={loading}
      />

      {/* Statistiques de conformité */}
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, 
        gap: 3, 
        mb: 4 
      }}>
        {complianceStats.map((stat, index) => (
          <ArgonCard
            key={index}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color as 'primary' | 'success' | 'warning' | 'error' | 'info'}
            change={stat.change}
            loading={loading}
            gradient={stat.color === 'error'}
          />
        ))}
      </Box>

      {/* Graphiques de conformité */}
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
        gap: 3, 
        mb: 4 
      }}>
        <ArgonChartWidget
          title="État de Conformité Global"
          data={complianceData}
          type="pie"
          height={300}
        />
        
        <ArgonChartWidget
          title="Conformité par Règlement"
          data={regulationData}
          type="bar"
          height={300}
        />
      </Box>

      {/* Détails de conformité */}
      {compliance && !loading && (
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
          gap: 3 
        }}>
          <ArgonCard
            title="Progression Mensuelle"
            value=""
            icon={<Timeline />}
            color="primary"
          />
          <Box sx={{ mt: 2, p: 3 }}>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  RGPD
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  90%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={90}
                sx={{ height: 8, borderRadius: 4 }}
              />
            </Box>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  ISO 27001
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  85%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={85}
                sx={{ height: 8, borderRadius: 4 }}
              />
            </Box>
            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">
                  SOX
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  78%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={78}
                sx={{ height: 8, borderRadius: 4 }}
              />
            </Box>
          </Box>

          <ArgonCard
            title="Actions Requises"
            value=""
            icon={<Assignment />}
            color="warning"
          />
          <Box sx={{ mt: 2, p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Mise à jour politique RGPD
              </Typography>
              <Chip
                label="Urgent"
                size="small"
                sx={{ backgroundColor: '#f44336', color: '#ffffff' }}
              />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Audit sécurité Q1
              </Typography>
              <Chip
                label="En cours"
                size="small"
                sx={{ backgroundColor: '#ff9800', color: '#ffffff' }}
              />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Formation équipe
              </Typography>
              <Chip
                label="Planifié"
                size="small"
                sx={{ backgroundColor: '#2196f3', color: '#ffffff' }}
              />
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Documentation SOX
              </Typography>
              <Chip
                label="En attente"
                size="small"
                sx={{ backgroundColor: '#9e9e9e', color: '#ffffff' }}
              />
            </Box>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default AdminCompliance;


import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Add,
  Assessment,
  TrendingUp,
  TrendingDown,
  TrendingFlat,
  Edit,
  Delete,
  Visibility
} from '@mui/icons-material';
import { getKPIs, createKPI, updateKPI, deleteKPI, KPI } from '../../services/kpiService';
import ArgonCard from '../../components/Argon/ArgonCard';
import ArgonDataTable from '../../components/Argon/ArgonDataTable';
import ArgonForm from '../../components/Argon/ArgonForm';
import ArgonMetricsWidget from '../../components/Argon/ArgonMetricsWidget';
import ArgonRealtimeWidget from '../../components/Argon/ArgonRealtimeWidget';

const AdminKPIs: React.FC = () => {
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingKPI, setEditingKPI] = useState<KPI | null>(null);

  useEffect(() => {
    fetchKPIs();
  }, []);

  const fetchKPIs = async () => {
    try {
      setLoading(true);
      const data = await getKPIs();
      setKpis(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des KPI');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateKPI = async (kpiData: any) => {
    try {
      await createKPI(kpiData);
      await fetchKPIs();
      setOpenDialog(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la création du KPI');
    }
  };

  const handleUpdateKPI = async (kpiData: any) => {
    try {
      if (editingKPI) {
        await updateKPI(editingKPI.id, kpiData);
        await fetchKPIs();
        setOpenDialog(false);
        setEditingKPI(null);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la mise à jour du KPI');
    }
  };

  const handleDeleteKPI = async (kpiId: string) => {
    try {
      await deleteKPI(kpiId);
      await fetchKPIs();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la suppression du KPI');
    }
  };

  const columns = [
    { id: 'name', label: 'Nom du KPI', minWidth: 200, sortable: true },
    { id: 'category', label: 'Catégorie', minWidth: 150, sortable: true, filterable: true },
    { id: 'currentValue', label: 'Valeur Actuelle', minWidth: 120, sortable: true },
    { id: 'targetValue', label: 'Objectif', minWidth: 120, sortable: true },
    { id: 'unit', label: 'Unité', minWidth: 100 },
    { id: 'status', label: 'Statut', minWidth: 120, sortable: true, filterable: true },
    { id: 'lastUpdated', label: 'Mis à jour', minWidth: 150, sortable: true },
  ];

  const formFields = [
    { name: 'name', label: 'Nom du KPI', required: true, xs: 12, md: 6 },
    { name: 'category', label: 'Catégorie', type: 'select' as const, required: true, xs: 12, md: 6, options: [
      { value: 'performance', label: 'Performance' },
      { value: 'quality', label: 'Qualité' },
      { value: 'efficiency', label: 'Efficacité' },
      { value: 'satisfaction', label: 'Satisfaction' }
    ]},
    { name: 'currentValue', label: 'Valeur Actuelle', type: 'number' as const, required: true, xs: 12, md: 6 },
    { name: 'targetValue', label: 'Objectif', type: 'number' as const, required: true, xs: 12, md: 6 },
    { name: 'unit', label: 'Unité', type: 'text' as const, xs: 12, md: 6 },
    { name: 'description', label: 'Description', type: 'textarea' as const, xs: 12 },
  ];

  const filters = {
    category: {
      type: 'select' as const,
      options: [
        { value: 'performance', label: 'Performance' },
        { value: 'quality', label: 'Qualité' },
        { value: 'efficiency', label: 'Efficacité' },
        { value: 'satisfaction', label: 'Satisfaction' }
      ]
    },
    status: {
      type: 'select' as const,
      options: [
        { value: 'achieved', label: 'Atteint' },
        { value: 'in_progress', label: 'En cours' },
        { value: 'not_achieved', label: 'Non atteint' }
      ]
    }
  };

  const tableData = kpis.map(kpi => ({
    ...kpi,
    lastUpdated: new Date(kpi.lastUpdated).toLocaleDateString('fr-FR'),
    status: kpi.currentValue >= kpi.targetValue ? 'achieved' : 
            kpi.currentValue >= kpi.targetValue * 0.8 ? 'in_progress' : 'not_achieved'
  }));

  const actions = (row: any) => (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <Button
        size="small"
        startIcon={<Visibility />}
        onClick={() => console.log('Voir KPI:', row.id)}
        sx={{ color: 'primary.main' }}
      >
        Voir
      </Button>
      <Button
        size="small"
        startIcon={<Edit />}
        onClick={() => {
          setEditingKPI(row);
          setOpenDialog(true);
        }}
        sx={{ color: 'warning.main' }}
      >
        Modifier
      </Button>
      <Button
        size="small"
        startIcon={<Delete />}
        onClick={() => handleDeleteKPI(row.id)}
        sx={{ color: 'error.main' }}
      >
        Supprimer
      </Button>
    </Box>
  );

  // Statistiques des KPI
  const kpiStats = [
    {
      title: 'Total KPI',
      value: kpis.length,
      icon: <Assessment />,
      color: 'primary' as const,
      change: '+3'
    },
    {
      title: 'Objectifs Atteints',
      value: kpis.filter(k => k.currentValue >= k.targetValue).length,
      icon: <TrendingUp />,
      color: 'success' as const,
      change: '+5'
    },
    {
      title: 'En Cours',
      value: kpis.filter(k => k.currentValue < k.targetValue && k.currentValue >= k.targetValue * 0.8).length,
      icon: <TrendingFlat />,
      color: 'warning' as const,
      change: '+2'
    },
    {
      title: 'Non Atteints',
      value: kpis.filter(k => k.currentValue < k.targetValue * 0.8).length,
      icon: <TrendingDown />,
      color: 'error' as const,
      change: '-1'
    }
  ];

  // Données pour les métriques
  const metricsData = kpis.map(kpi => ({
    id: kpi.id,
    label: kpi.name,
    value: kpi.currentValue,
    target: kpi.targetValue,
    unit: kpi.unit,
    color: (kpi.currentValue >= kpi.targetValue ? 'success' : 
           kpi.currentValue >= kpi.targetValue * 0.8 ? 'warning' : 'error') as 'primary' | 'success' | 'warning' | 'error' | 'info',
    trend: (kpi.trend || 'stable') as 'stable' | 'up' | 'down',
    trendValue: Math.round(((kpi.currentValue - (kpi.previousValue || 0)) / (kpi.previousValue || 1)) * 100),
    description: kpi.description,
    lastUpdated: kpi.lastUpdated
  }));

  // Données en temps réel pour démonstration
  const realtimeData = [
    { timestamp: Date.now() - 5000, value: 85, label: 'Performance' },
    { timestamp: Date.now() - 4000, value: 87, label: 'Performance' },
    { timestamp: Date.now() - 3000, value: 89, label: 'Performance' },
    { timestamp: Date.now() - 2000, value: 91, label: 'Performance' },
    { timestamp: Date.now() - 1000, value: 88, label: 'Performance' },
  ];

  if (error) {
    return (
      <Box>
        <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
          Gestion des KPI
        </Typography>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
        Gestion des KPI
      </Typography>

      {/* Statistiques */}
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, 
        gap: 3, 
        mb: 4 
      }}>
        {kpiStats.map((stat, index) => (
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

      {/* Widget de métriques */}
      <Box sx={{ mb: 4 }}>
        <ArgonMetricsWidget
          title="Métriques de Performance"
          metrics={metricsData}
          showTrends={true}
          showTargets={true}
          onRefresh={fetchKPIs}
          loading={loading}
        />
      </Box>

      {/* Widget temps réel */}
      <Box sx={{ mb: 4 }}>
        <ArgonRealtimeWidget
          title="Performance en Temps Réel"
          data={realtimeData}
          color="#667eea"
          unit="%"
          threshold={{ warning: 80, critical: 95 }}
        />
      </Box>

      {/* Tableau des KPI */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Liste des KPI
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => {
            setEditingKPI(null);
            setOpenDialog(true);
          }}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
            },
          }}
        >
          Nouveau KPI
        </Button>
      </Box>

      <ArgonDataTable
        title=""
        columns={columns}
        data={tableData}
        loading={loading}
        searchable={true}
        filterable={true}
        sortable={true}
        pagination={true}
        actions={actions}
        filters={filters}
        onExport={() => console.log('Export KPI')}
      />

      {/* Dialog de création/édition */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingKPI ? 'Modifier le KPI' : 'Nouveau KPI'}
        </DialogTitle>
        <DialogContent>
          <ArgonForm
            title=""
            fields={formFields}
            onSubmit={editingKPI ? handleUpdateKPI : handleCreateKPI}
            onCancel={() => setOpenDialog(false)}
            initialData={editingKPI || {}}
            submitLabel={editingKPI ? 'Mettre à jour' : 'Créer'}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default AdminKPIs;


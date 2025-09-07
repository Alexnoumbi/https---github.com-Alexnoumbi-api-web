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
  Download,
  PictureAsPdf,
  TableChart,
  Assessment,
  Add,
  Visibility
} from '@mui/icons-material';
import { getReports, generateReport, Report } from '../../services/reportService';
import ArgonCard from '../../components/Argon/ArgonCard';
import ArgonTable from '../../components/Argon/ArgonTable';
import ArgonForm from '../../components/Argon/ArgonForm';

const AdminReports: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const data = await getReports();
      setReports(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des rapports');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateReport = async (reportData: any) => {
    try {
      setGenerating(true);
      await generateReport(reportData);
      await fetchReports();
      setOpenDialog(false);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Erreur lors de la génération du rapport');
    } finally {
      setGenerating(false);
    }
  };

  const handleDownload = (reportId: string) => {
    // Logique de téléchargement
    console.log('Téléchargement du rapport:', reportId);
  };

  const columns = [
    { id: 'name', label: 'Nom du rapport', minWidth: 200 },
    { id: 'type', label: 'Type', minWidth: 100 },
    { id: 'createdAt', label: 'Créé le', minWidth: 150 },
    { id: 'status', label: 'Statut', minWidth: 100 },
    { id: 'size', label: 'Taille', minWidth: 100 },
  ];

  const formFields = [
    { name: 'name', label: 'Nom du rapport', required: true, xs: 12 },
    { name: 'type', label: 'Type de rapport', type: 'select' as const, required: true, xs: 12, options: [
      { value: 'pdf', label: 'PDF' },
      { value: 'excel', label: 'Excel' },
      { value: 'csv', label: 'CSV' }
    ]},
    { name: 'period', label: 'Période', type: 'select' as const, required: true, xs: 12, options: [
      { value: 'daily', label: 'Quotidien' },
      { value: 'weekly', label: 'Hebdomadaire' },
      { value: 'monthly', label: 'Mensuel' },
      { value: 'yearly', label: 'Annuel' }
    ]},
    { name: 'description', label: 'Description', type: 'textarea' as const, xs: 12 },
  ];

  const tableData = reports.map(report => ({
    ...report,
    createdAt: new Date(report.createdAt).toLocaleDateString('fr-FR'),
    size: (report as any).size ? `${(report as any).size} KB` : 'N/A',
  }));

  const actions = (row: any) => (
    <Box sx={{ display: 'flex', gap: 1 }}>
      <Button
        size="small"
        startIcon={<Visibility />}
        onClick={() => console.log('Voir rapport:', row.id)}
        sx={{ color: 'primary.main' }}
      >
        Voir
      </Button>
      <Button
        size="small"
        startIcon={<Download />}
        onClick={() => handleDownload(row.id)}
        sx={{ color: 'success.main' }}
      >
        Télécharger
      </Button>
    </Box>
  );

  // Statistiques des rapports
  const reportStats = [
    {
      title: 'Total Rapports',
      value: reports.length,
      icon: <Assessment />,
      color: 'primary' as const,
      change: '+3'
    },
    {
      title: 'Rapports PDF',
      value: reports.filter(r => r.type === 'pdf').length,
      icon: <PictureAsPdf />,
      color: 'error' as const,
      change: '+1'
    },
    {
      title: 'Rapports Excel',
      value: reports.filter(r => r.type === 'excel').length,
      icon: <TableChart />,
      color: 'success' as const,
      change: '+2'
    },
    {
      title: 'Générés ce mois',
      value: reports.filter(r => {
        const reportDate = new Date(r.createdAt);
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        return reportDate > monthAgo;
      }).length,
      icon: <Add />,
      color: 'info' as const,
      change: '+5'
    }
  ];

  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
        Gestion des Rapports
      </Typography>

      {/* Statistiques */}
      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, 
        gap: 3, 
        mb: 4 
      }}>
        {reportStats.map((stat, index) => (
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

      {/* Actions et tableau */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Liste des Rapports
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
            },
          }}
        >
          Nouveau Rapport
        </Button>
      </Box>

      <ArgonTable
        columns={columns}
        data={tableData}
        loading={loading}
        actions={actions}
      />

      {/* Dialog de génération de rapport */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Générer un nouveau rapport</DialogTitle>
        <DialogContent>
          <ArgonForm
            title=""
            fields={formFields}
            onSubmit={handleGenerateReport}
            onCancel={() => setOpenDialog(false)}
            submitLabel={generating ? 'Génération...' : 'Générer'}
            loading={generating}
          />
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default AdminReports;

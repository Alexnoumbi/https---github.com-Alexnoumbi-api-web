import React, { useEffect, useState } from 'react';
import { Box, Paper, Typography, Grid, CircularProgress, Button, Stack } from '@mui/material';
import KPIWidget from '../components/EntrepriseDashboard/KPIWidget';
import ComplianceTrafficLight from '../components/EntrepriseDashboard/ComplianceTrafficLight';
import ChartWrapper from '../components/EntrepriseDashboard/ChartWrapper';
import VisitsCalendar from '../components/EntrepriseDashboard/VisitsCalendar';
import entrepriseService, { EnterpriseOverview } from '../services/entrepriseService';
import { useAuth } from '../hooks/useAuth';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import AssessmentIcon from '@mui/icons-material/Assessment';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const EntrepriseOverview: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [overview, setOverview] = useState<EnterpriseOverview | null>(null);
  const { user } = useAuth();

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        if (user?.entrepriseId) {
          const data = await entrepriseService.getEnterpriseOverview(user.entrepriseId);
          setOverview(data);
        }
      } catch (error) {
        console.error('Error fetching overview:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, [user]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={3}>
        {/* Compliance Status */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant="h5">État de conformité</Typography>
              <ComplianceTrafficLight status={overview?.complianceStatus || 'yellow'} />
            </Box>
          </Paper>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12}>
          <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
            <Button
              variant="contained"
              startIcon={<UploadFileIcon />}
              onClick={() => window.location.href = '/documents'}
            >
              Télécharger un document
            </Button>
            <Button
              variant="contained"
              startIcon={<AssessmentIcon />}
              onClick={() => window.location.href = '/kpi-history'}
            >
              Déclarer un indicateur
            </Button>
            <Button
              variant="contained"
              startIcon={<CalendarMonthIcon />}
              onClick={() => window.location.href = '/controls'}
            >
              Planifier une visite
            </Button>
          </Stack>
        </Grid>

        {/* KPI Widgets */}
        <Grid item xs={12} md={4}>
          <KPIWidget
            title="Investissement actuel"
            value={overview?.currentInvestment?.toLocaleString('fr-FR', { style: 'currency', currency: 'XAF' }) || '--'}
            trend={overview?.investmentTrend}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <KPIWidget
            title="Employés"
            value={overview?.employeeCount?.toString() || '--'}
            trend={overview?.employeeTrend}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <KPIWidget
            title="Exportations"
            value={overview?.exportsValue?.toLocaleString('fr-FR', { style: 'currency', currency: 'XAF' }) || '--'}
            trend={overview?.exportsTrend}
          />
        </Grid>

        {/* Charts */}
        <Grid item xs={12} md={8}>
          <ChartWrapper title="Tendances des 12 derniers mois">
            {/* Chart content will be implemented in ChartWrapper component */}
          </ChartWrapper>
        </Grid>

        {/* Calendar Preview */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>Prochaines visites</Typography>
            <VisitsCalendar compact />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default EntrepriseOverview;

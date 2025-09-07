        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
import React, { useEffect, useState } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  CircularProgress,
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import axios from 'axios';

interface KPIData {
  _id: string;
  nom: string;
  valeur: number;
  date: string;
  entrepriseId: string;
}

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [kpis, setKpis] = useState<KPIData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchKPIs = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/kpis`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setKpis(response.data);
        setLoading(false);
      } catch (err) {
        setError('Erreur lors du chargement des KPIs');
        setLoading(false);
      }
    };

    fetchKPIs();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Typography variant="h4" gutterBottom>
        Tableau de bord
      </Typography>

      <Grid container spacing={3}>
        {/* KPIs Summary */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              Aperçu des KPIs
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={kpis}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nom" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="valeur" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Recent KPIs List */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" gutterBottom>
              KPIs Récents
            </Typography>
            {kpis.map((kpi) => (
              <Box key={kpi._id} sx={{ mb: 2, p: 1, bgcolor: 'background.default' }}>
                <Typography variant="subtitle1">
                  {kpi.nom}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Valeur: {kpi.valeur}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Date: {new Date(kpi.date).toLocaleDateString()}
                </Typography>
              </Box>
            ))}
          </Paper>

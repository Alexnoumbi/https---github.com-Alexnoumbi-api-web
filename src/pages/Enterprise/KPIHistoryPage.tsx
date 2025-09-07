import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { useAuth } from '../hooks/useAuth';
import kpiService, { KPIHistory } from '../services/kpiService';

const KPIHistoryPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [kpiHistory, setKpiHistory] = useState<KPIHistory[]>([]);
  const [selectedKPI, setSelectedKPI] = useState<string>('');
  const { user } = useAuth();

  useEffect(() => {
    const fetchKPIHistory = async () => {
      if (user?.entrepriseId) {
        try {
          const data = await kpiService.getKPIHistory(user.entrepriseId);
          setKpiHistory(data);
          if (data.length > 0) {
            setSelectedKPI(data[0].indicatorId);
          }
        } catch (error) {
          console.error('Error fetching KPI history:', error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchKPIHistory();
  }, [user]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
        <CircularProgress />
      </Box>
    );
  }

  const selectedKPIData = kpiHistory.find(k => k.indicatorId === selectedKPI);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Historique des Indicateurs
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <FormControl fullWidth sx={{ mb: 3 }}>
              <InputLabel>Sélectionner un indicateur</InputLabel>
              <Select
                value={selectedKPI}
                onChange={(e) => setSelectedKPI(e.target.value)}
                label="Sélectionner un indicateur"
              >
                {kpiHistory.map((kpi) => (
                  <MenuItem key={kpi.indicatorId} value={kpi.indicatorId}>
                    {kpi.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {selectedKPIData && (
              <>
                <Typography variant="h6" gutterBottom>
                  {selectedKPIData.name}
                </Typography>

                <Box sx={{ height: 400, mb: 4 }}>
                  <ResponsiveContainer>
                    <LineChart data={selectedKPIData.history}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#8884d8"
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Box>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Date</TableCell>
                        <TableCell>Valeur</TableCell>
                        <TableCell>Statut</TableCell>
                        <TableCell>Soumis par</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {selectedKPIData.history.map((entry, index) => (
                        <TableRow key={index}>
                          <TableCell>{new Date(entry.date).toLocaleDateString()}</TableCell>
                          <TableCell>{entry.value}</TableCell>
                          <TableCell>
                            <Chip
                              label={entry.status}
                              color={entry.status === 'VALIDATED' ? 'success' : 'warning'}
                              size="small"
                            />
                          </TableCell>
                          <TableCell>{entry.submittedBy}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default KPIHistoryPage;

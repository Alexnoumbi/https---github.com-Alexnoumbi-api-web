import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
  Alert,
} from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import reportService from '../../../services/reportService';
import { fr } from 'date-fns/locale';

const ReportGenerator: React.FC = () => {
  const [reportTypes, setReportTypes] = useState<any[]>([]);
  const [selectedType, setSelectedType] = useState<string>('');
  const [format, setFormat] = useState<string>('pdf');
  const [dateDebut, setDateDebut] = useState<Date | null>(null);
  const [dateFin, setDateFin] = useState<Date | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  useEffect(() => {
    loadReportTypes();
  }, []);

  const loadReportTypes = async () => {
    try {
      const types = await reportService.getReportTypes();
      setReportTypes(types);
    } catch (err) {
      setError('Erreur lors du chargement des types de rapports');
    }
  };

  const handleGenerateReport = async () => {
    if (!selectedType || !format) {
      setError('Veuillez sélectionner un type de rapport et un format');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await reportService.generateReport({
        type: selectedType as "entreprises" | "kpis" | "performance",
        format: format as "pdf" | "xlsx",
        dateDebut: dateDebut?.toISOString(),
        dateFin: dateFin?.toISOString(),
      });

      const blob = await reportService.downloadReport(response.data.reportUrl);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = response.data.filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      setSuccess('Rapport généré avec succès');
    } catch (err) {
      setError('Erreur lors de la génération du rapport');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Générateur de Rapports
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
          <Box>
            <FormControl fullWidth>
              <InputLabel>Type de Rapport</InputLabel>
              <Select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as string)}
                label="Type de Rapport"
              >
                {reportTypes.map((type: any) => (
                  <MenuItem key={type.id} value={type.id}>
                    {type.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box>
            <FormControl fullWidth>
              <InputLabel>Format</InputLabel>
              <Select
                value={format}
                onChange={(e) => setFormat(e.target.value as string)}
                label="Format"
              >
                <MenuItem value="pdf">PDF</MenuItem>
                <MenuItem value="xlsx">Excel</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box>
            <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={fr}>
              <DatePicker
                label="Date de début"
                value={dateDebut}
                onChange={(newValue) => setDateDebut(newValue)}
                slotProps={{
                  textField: {
                    fullWidth: true,
                  },
                }}
              />
            </LocalizationProvider>
          </Box>

          <Box>
            <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={fr}>
              <DatePicker
                label="Date de fin"
                value={dateFin}
                onChange={(newValue) => setDateFin(newValue)}
                slotProps={{
                  textField: {
                    fullWidth: true,
                  },
                }}
              />
            </LocalizationProvider>
          </Box>
        </Box>

        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            variant="contained"
            onClick={handleGenerateReport}
            disabled={loading}
          >
            {loading ? 'Génération...' : 'Générer le rapport'}
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ReportGenerator;

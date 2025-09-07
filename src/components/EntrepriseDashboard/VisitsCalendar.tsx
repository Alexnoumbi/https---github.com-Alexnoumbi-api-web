import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button
} from '@mui/material';
import DescriptionIcon from '@mui/icons-material/Description';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface Visit {
  id: string;
  scheduledAt: string;
  status: 'PLANNED' | 'COMPLETED' | 'CANCELLED';
  report?: {
    content: string;
    attachments: Array<{ name: string; url: string }>;
  };
}

const statusColors = {
  PLANNED: 'info',
  COMPLETED: 'success',
  CANCELLED: 'error'
};

const statusLabels = {
  PLANNED: 'Planifiée',
  COMPLETED: 'Terminée',
  CANCELLED: 'Annulée'
};

const VisitsCalendar: React.FC = () => {
  const [visits, setVisits] = useState<Visit[]>([]);
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);
  const [reportDialogOpen, setReportDialogOpen] = useState(false);

  useEffect(() => {
    // TODO: Fetch visits from API
    const fetchVisits = async () => {
      // Implementation pending
    };
    fetchVisits();
  }, []);

  const handleViewReport = (visit: Visit) => {
    setSelectedVisit(visit);
    setReportDialogOpen(true);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <CalendarTodayIcon />
          Calendrier des Visites
        </Typography>

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {visits.map((visit) => (
            <Grid item xs={12} md={6} key={visit.id}>
              <Card>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6">
                      {format(new Date(visit.scheduledAt), 'PPP', { locale: fr })}
                    </Typography>
                    <Chip
                      label={statusLabels[visit.status]}
                      color={statusColors[visit.status] as any}
                      size="small"
                    />
                  </Box>

                  {visit.report && (
                    <Box sx={{ mt: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                      <IconButton
                        color="primary"
                        onClick={() => handleViewReport(visit)}
                      >
                        <DescriptionIcon />
                      </IconButton>
                      <Typography variant="body2">
                        Rapport disponible
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Dialog
          open={reportDialogOpen}
          onClose={() => setReportDialogOpen(false)}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            Rapport de visite - {selectedVisit && format(new Date(selectedVisit.scheduledAt), 'PPP', { locale: fr })}
          </DialogTitle>
          <DialogContent dividers>
            {selectedVisit?.report && (
              <>
                <Typography variant="body1" paragraph>
                  {selectedVisit.report.content}
                </Typography>
                {selectedVisit.report.attachments.length > 0 && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle1" gutterBottom>
                      Pièces jointes:
                    </Typography>
                    {selectedVisit.report.attachments.map((attachment, index) => (
                      <Button
                        key={index}
                        startIcon={<DescriptionIcon />}
                        href={attachment.url}
                        target="_blank"
                        sx={{ mr: 1, mb: 1 }}
                      >
                        {attachment.name}
                      </Button>
                    ))}
                  </Box>
                )}
              </>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setReportDialogOpen(false)}>
              Fermer
            </Button>
          </DialogActions>
        </Dialog>
      </Paper>
    </Box>
  );
};

export default VisitsCalendar;

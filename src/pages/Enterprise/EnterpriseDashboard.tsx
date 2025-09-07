import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import ComplianceTrafficLight from '../../components/EntrepriseDashboard/ComplianceTrafficLight';
import KPIWidget from '../../components/EntrepriseDashboard/KPIWidget';
import VisitsCalendar from '../../components/EntrepriseDashboard/VisitsCalendar';
import DocumentsGallery from '../../components/Documents/DocumentsGallery';

const EnterpriseDashboard = () => {
  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Enterprise Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <ComplianceTrafficLight />
        </Grid>

        <Grid item xs={12} md={8}>
          <KPIWidget />
        </Grid>

        <Grid item xs={12} md={6}>
          <VisitsCalendar />
        </Grid>

        <Grid item xs={12} md={6}>
          <DocumentsGallery />
        </Grid>
      </Grid>
    </Box>
  );
};

export default EnterpriseDashboard;

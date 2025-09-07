import React from 'react';
import { Box, Container, Typography, Grid } from '@mui/material';
import ReportGenerator from '../../components/Admin/Reports/ReportGenerator';

const AdminReports = () => {
  return (
    <Container maxWidth="lg">
      <Box sx={{ pt: 4, pb: 4 }}>
        <Typography variant="h4" gutterBottom>
          Rapports et Exports
        </Typography>

        <Typography variant="body1" color="text.secondary" paragraph>
          Générez des rapports détaillés sur les entreprises, les KPIs et les performances. Les rapports peuvent être exportés en PDF ou Excel.
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12}>
            <ReportGenerator />
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AdminReports;

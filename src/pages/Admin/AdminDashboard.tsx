import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import ComplianceTrafficLight from '../../components/EntrepriseDashboard/ComplianceTrafficLight';

const AdminDashboard = () => {
  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Administration Dashboard
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={4}>
          <ComplianceTrafficLight />
        </Grid>
        {/* Add more admin-specific widgets */}
      </Grid>
    </Box>
  );
};

export default AdminDashboard;

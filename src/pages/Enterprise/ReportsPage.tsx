import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

const ReportsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Reports</Typography>
        <Typography variant="body2" color="textSecondary">Exported reports and PDF generation (placeholder).</Typography>
      </Paper>
    </Box>
  );
};

export default ReportsPage;


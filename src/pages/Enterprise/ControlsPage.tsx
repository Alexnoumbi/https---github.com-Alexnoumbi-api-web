import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

const ControlsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Controls / Visits</Typography>
        <Typography variant="body2" color="textSecondary">
          List of scheduled and past controls (placeholder). Inspector assignments and visit reports will appear here.
        </Typography>
      </Paper>
    </Box>
  );
};

export default ControlsPage;


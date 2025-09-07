import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

const MessagesPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Messages</Typography>
        <Typography variant="body2" color="textSecondary">Secure messaging with API contacts (placeholder).</Typography>
      </Paper>
    </Box>
  );
};

export default MessagesPage;


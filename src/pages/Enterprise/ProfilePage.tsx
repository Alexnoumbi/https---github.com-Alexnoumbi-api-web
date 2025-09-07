import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

const ProfilePage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Profile</Typography>
        <Typography variant="body2" color="textSecondary">Edit your user profile and contact details (placeholder).</Typography>
      </Paper>
    </Box>
  );
};

export default ProfilePage;


import React from 'react';
import { Box, Typography } from '@mui/material';
import DocumentsGallery from '../components/Documents/DocumentsGallery';

const DocumentsPage: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Gestion des Documents
      </Typography>
      <Typography variant="subtitle1" color="textSecondary" paragraph>
        Gérez vos documents requis et suivez leur statut de validation
      </Typography>

      <DocumentsGallery />
    </Box>
  );
};

export default DocumentsPage;

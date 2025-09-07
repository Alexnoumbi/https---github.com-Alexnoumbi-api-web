import React from 'react';
import { Box, Typography } from '@mui/material';

interface Props {
  status: 'green' | 'orange' | 'red' | 'unknown';
}

const colorMap: Record<string, string> = {
  green: '#2e7d32',
  orange: '#ed6c02',
  red: '#d32f2f',
  unknown: '#9e9e9e'
};

const ComplianceTrafficLight: React.FC<Props> = ({ status }) => {
  const color = colorMap[status] || colorMap.unknown;
  return (
    <Box>
      <Typography variant="subtitle2" color="textSecondary">Statut de conformité</Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
        <Box sx={{ width: 18, height: 18, bgcolor: color, borderRadius: '50%' }} />
        <Typography variant="body1">{status === 'unknown' ? 'Inconnu' : status === 'green' ? 'Conforme' : status === 'orange' ? 'Attention' : 'Non conforme'}</Typography>
      </Box>
    </Box>
  );
};

export default ComplianceTrafficLight;


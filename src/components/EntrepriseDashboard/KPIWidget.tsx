import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

interface Props {
  title: string;
  value: string | number;
  subtitle?: string;
}

const KPIWidget: React.FC<Props> = ({ title, value, subtitle }) => {
  return (
    <Card elevation={1}>
      <CardContent>
        <Typography variant="subtitle2" color="textSecondary">{title}</Typography>
        <Typography variant="h5">{value}</Typography>
        {subtitle && <Typography variant="caption" color="textSecondary">{subtitle}</Typography>}
      </CardContent>
    </Card>
  );
};

export default KPIWidget;


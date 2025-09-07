import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

interface Props {
  title?: string;
  children?: React.ReactNode;
}

const ChartWrapper: React.FC<Props> = ({ title, children }) => {
  return (
    <Card elevation={1}>
      <CardContent>
        {title && <Typography variant="subtitle2" color="textSecondary">{title}</Typography>}
        <div style={{ height: 260 }}>{children || <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100%',color:'#888'}}>Graph placeholder</div>}</div>
      </CardContent>
    </Card>
  );
};

export default ChartWrapper;


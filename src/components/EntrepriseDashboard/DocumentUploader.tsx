import React, { useState } from 'react';
import { Box, Button, LinearProgress, Typography } from '@mui/material';

const DocumentUploader: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState<number | null>(null);

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
  };

  const handleUpload = async () => {
    if (!file) return;
    setProgress(10);
    // TODO: implement real upload with entrepriseService / documents API
    await new Promise(res => setTimeout(res, 700));
    setProgress(100);
    setTimeout(() => setProgress(null), 600);
  };

  return (
    <Box>
      <Typography variant="body2">Téléverser un document requis</Typography>
      <input accept="application/pdf,image/*" style={{ display: 'block', margin: '12px 0' }} type="file" onChange={handleSelect} />
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Button variant="contained" onClick={handleUpload} disabled={!file || progress !== null}>Téléverser</Button>
        <Button variant="outlined" onClick={() => setFile(null)}>Annuler</Button>
      </Box>
      {progress !== null && <Box sx={{ mt: 2 }}><LinearProgress variant="determinate" value={progress} /></Box>}
    </Box>
  );
};

export default DocumentUploader;


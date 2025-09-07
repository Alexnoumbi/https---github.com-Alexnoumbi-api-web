import React from 'react';
import { Box, Paper, Typography, List, ListItem, ListItemText, Divider } from '@mui/material';

const EntrepriseAffiliations: React.FC = () => {
  // TODO: fetch public list from entrepriseService.getAffiliations()
  const mock = [
    { id: '1', name: 'Entreprise A', secteur: 'Tertiaire', ville: 'Douala' },
    { id: '2', name: 'Entreprise B', secteur: 'Secondaire', ville: 'Yaoundé' }
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Entreprises affiliées (informations publiques)</Typography>
        <List>
          {mock.map(e => (
            <React.Fragment key={e.id}>
              <ListItem button component="a" href={`#/entreprises/${e.id}`}>
                <ListItemText primary={e.name} secondary={`${e.secteur} — ${e.ville}`} />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default EntrepriseAffiliations;


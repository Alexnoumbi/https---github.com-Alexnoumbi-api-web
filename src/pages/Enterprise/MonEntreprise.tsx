import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import entrepriseService from '../services/entrepriseService';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  CircularProgress,
  Alert,
  Snackbar
} from '@mui/material';

const regions = [
  'Adamaoua', 'Centre', 'Est', 'Extrême-Nord', 'Littoral',
  'Nord', 'Nord-Ouest', 'Ouest', 'Sud', 'Sud-Ouest'
];
const secteurs = ['Primaire', 'Secondaire', 'Tertiaire'];

const MonEntreprise: React.FC = () => {
  const auth = useSelector((state: RootState) => state.auth);
  const entrepriseId = auth.user?.entrepriseId as string | undefined;
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['mon-entreprise', entrepriseId],
    queryFn: async () => {
      if (!entrepriseId) throw new Error('Aucune entreprise associée.');
      const res = await entrepriseService.getById(entrepriseId);
      return res.data || res;
    },
    enabled: !!entrepriseId
  });

  const [formValues, setFormValues] = useState<Record<string, any>>({
    nomEntreprise: '',
    raisonSociale: '',
    region: '',
    ville: '',
    dateCreation: '',
    secteurActivite: '',
    telephone: '',
    email: '',
    siteWeb: '',
    adresse_rue: '',
    adresse_ville: '',
    adresse_codePostal: '',
    adresse_pays: 'Cameroun',
    description: ''
  });

  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [snack, setSnack] = useState<{ open: boolean; severity: 'success' | 'error' | 'info'; message: string }>({ open: false, severity: 'info', message: '' });

  useEffect(() => {
    if (!data) return;
    const entreprise = (data.entreprise || data) as any;
    const ident = entreprise?.identification || {};
    const contact = entreprise?.contact || {};

    setFormValues({
      nomEntreprise: ident.nomEntreprise || '',
      raisonSociale: ident.raisonSociale || '',
      region: ident.region || '',
      ville: ident.ville || '',
      dateCreation: ident.dateCreation ? new Date(ident.dateCreation).toISOString().split('T')[0] : '',
      secteurActivite: ident.secteurActivite || '',

      telephone: contact.telephone || '',
      email: contact.email || '',
      siteWeb: contact.siteWeb || '',
      adresse_rue: contact.adresse?.rue || '',
      adresse_ville: contact.adresse?.ville || '',
      adresse_codePostal: contact.adresse?.codePostal || '',
      adresse_pays: contact.adresse?.pays || 'Cameroun',

      description: entreprise.description || ''
    });
  }, [data]);

  const validate = (): boolean => {
    const e: Record<string, string | undefined> = {};
    if (!formValues.nomEntreprise || String(formValues.nomEntreprise).trim().length < 2) e.nomEntreprise = 'Nom requis (>=2)';
    if (!formValues.region) e.region = 'Région requise';
    if (!formValues.ville || String(formValues.ville).trim().length < 2) e.ville = 'Ville requise (>=2)';

    if (formValues.email) {
      const re = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/;
      if (!re.test(String(formValues.email))) e.email = 'Email invalide';
    }

    if (formValues.telephone) {
      const pre = /^[0-9+\-\s()]+$/;
      if (!pre.test(String(formValues.telephone))) e.telephone = 'Téléphone invalide';
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const updateMutation = useMutation({
    mutationFn: async (payload: any) => {
      if (!entrepriseId) throw new Error('Aucune entreprise associée.');
      return entrepriseService.update(entrepriseId, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mon-entreprise', entrepriseId] });
      setSnack({ open: true, severity: 'success', message: "Entreprise mise à jour avec succès" });
    },
    onError: (err: any) => {
      setSnack({ open: true, severity: 'error', message: err?.response?.data?.message || err.message || 'Erreur lors de la mise à jour' });
    }
  });

  const handleChange = (name: string, value: any) => {
    setFormValues(v => ({ ...v, [name]: value }));
    setErrors(e => ({ ...e, [name]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return setSnack({ open: true, severity: 'error', message: 'Corrigez les erreurs du formulaire.' });

    const payload = {
      identification: {
        nomEntreprise: formValues.nomEntreprise,
        raisonSociale: formValues.raisonSociale,
        region: formValues.region,
        ville: formValues.ville,
        dateCreation: formValues.dateCreation,
        secteurActivite: formValues.secteurActivite
      },
      contact: {
        telephone: formValues.telephone || undefined,
        email: formValues.email || undefined,
        siteWeb: formValues.siteWeb || undefined,
        adresse: {
          rue: formValues.adresse_rue || undefined,
          ville: formValues.adresse_ville || undefined,
          codePostal: formValues.adresse_codePostal || undefined,
          pays: formValues.adresse_pays || undefined
        }
      },
      description: formValues.description || undefined
    };

    updateMutation.mutate(payload);
  };

  if (!entrepriseId) {
    return (
      <Box sx={{ p: 3 }}>
        <Paper sx={{ p: 3 }}>
          <Alert severity="info">Aucun compte entreprise associé à votre profil.</Alert>
        </Paper>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>Mon entreprise</Typography>

        {isLoading ? (
          <CircularProgress />
        ) : (
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Typography variant="h6" sx={{ mt: 1 }}>Identification</Typography>
            <TextField label="Nom de l'entreprise" name="nomEntreprise" value={formValues.nomEntreprise} onChange={e => handleChange('nomEntreprise', e.target.value)} error={!!errors.nomEntreprise} helperText={errors.nomEntreprise} fullWidth margin="normal" />
            <TextField label="Raison sociale" name="raisonSociale" value={formValues.raisonSociale} onChange={e => handleChange('raisonSociale', e.target.value)} fullWidth margin="normal" />

            <TextField select label="Région" name="region" value={formValues.region} onChange={e => handleChange('region', e.target.value)} fullWidth margin="normal">
              {regions.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
            </TextField>

            <TextField label="Ville" name="ville" value={formValues.ville} onChange={e => handleChange('ville', e.target.value)} error={!!errors.ville} helperText={errors.ville} fullWidth margin="normal" />
            <TextField label="Date de création" name="dateCreation" type="date" value={formValues.dateCreation} onChange={e => handleChange('dateCreation', e.target.value)} fullWidth margin="normal" InputLabelProps={{ shrink: true }} />

            <TextField select label="Secteur d'activité" name="secteurActivite" value={formValues.secteurActivite} onChange={e => handleChange('secteurActivite', e.target.value)} fullWidth margin="normal">
              {secteurs.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
            </TextField>

            <Typography variant="h6" sx={{ mt: 2 }}>Contact</Typography>
            <TextField label="Téléphone" name="telephone" value={formValues.telephone} onChange={e => handleChange('telephone', e.target.value)} error={!!errors.telephone} helperText={errors.telephone} fullWidth margin="normal" />
            <TextField label="Email" name="email" value={formValues.email} onChange={e => handleChange('email', e.target.value)} error={!!errors.email} helperText={errors.email} fullWidth margin="normal" />
            <TextField label="Site web" name="siteWeb" value={formValues.siteWeb} onChange={e => handleChange('siteWeb', e.target.value)} fullWidth margin="normal" />

            <Typography variant="h6" sx={{ mt: 2 }}>Adresse</Typography>
            <TextField label="Rue" name="adresse_rue" value={formValues.adresse_rue} onChange={e => handleChange('adresse_rue', e.target.value)} fullWidth margin="normal" />
            <TextField label="Ville" name="adresse_ville" value={formValues.adresse_ville} onChange={e => handleChange('adresse_ville', e.target.value)} fullWidth margin="normal" />
            <TextField label="Code postal" name="adresse_codePostal" value={formValues.adresse_codePostal} onChange={e => handleChange('adresse_codePostal', e.target.value)} fullWidth margin="normal" />
            <TextField label="Pays" name="adresse_pays" value={formValues.adresse_pays} onChange={e => handleChange('adresse_pays', e.target.value)} fullWidth margin="normal" />

            <TextField label="Description" name="description" value={formValues.description} onChange={e => handleChange('description', e.target.value)} fullWidth margin="normal" multiline rows={4} />

            <Box sx={{ mt: 2 }}>
              <Button type="submit" variant="contained" disabled={updateMutation.status === 'loading'}>
                {updateMutation.status === 'loading' ? <CircularProgress size={20} color="inherit" /> : 'Enregistrer'}
              </Button>
            </Box>
          </Box>
        )}

        <Snackbar open={snack.open} autoHideDuration={5000} onClose={() => setSnack(s => ({ ...s, open: false }))}>
          <Alert onClose={() => setSnack(s => ({ ...s, open: false }))} severity={snack.severity} sx={{ width: '100%' }}>
            {snack.message}
          </Alert>
        </Snackbar>
      </Paper>
    </Box>
  );
};

export default MonEntreprise;

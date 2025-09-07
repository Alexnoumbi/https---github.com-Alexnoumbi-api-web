import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  FormHelperText,
} from '@mui/material';
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import api from '../services/api';
import { User } from '../types/auth';

const validationSchema = Yup.object({
  nom: Yup.string().required('Le nom est requis'),
  email: Yup.string().email('Email invalide').required("L'email est requis"),
  password: Yup.string().min(6, '6 caractères minimum').required('Le mot de passe est requis'),
  role: Yup.string().required('Le rôle est requis'),
});

const Users: React.FC = () => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: users } = useQuery<User[]>('users', async () => {
    const { data } = await api.get('/users');
    return data;
  });

  const createMutation = useMutation(
    (newUser: any) => api.post('/users', newUser),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('users');
        setOpen(false);
      },
    }
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Utilisateurs</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Ajouter un utilisateur
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nom</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Rôle</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users?.map((user) => (
              <TableRow key={user._id}>
                <TableCell>{user.nom}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.role}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Ajouter un utilisateur</DialogTitle>
        <Formik
          initialValues={{ nom: '', email: '', password: '', role: '' }}
          validationSchema={validationSchema}
          onSubmit={(values) => {
            createMutation.mutate(values);
          }}
        >
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <DialogContent>
                <TextField
                  fullWidth
                  margin="normal"
                  name="nom"
                  label="Nom"
                  value={values.nom}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.nom && Boolean(errors.nom)}
                  helperText={touched.nom && errors.nom}
                />
                <TextField
                  fullWidth
                  margin="normal"
                  name="email"
                  label="Email"
                  type="email"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.email && Boolean(errors.email)}
                  helperText={touched.email && errors.email}
                />
                <TextField
                  fullWidth
                  margin="normal"
                  name="password"
                  label="Mot de passe"
                  type="password"
                  value={values.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.password && Boolean(errors.password)}
                  helperText={touched.password && errors.password}
                />
                <FormControl fullWidth margin="normal" error={touched.role && Boolean(errors.role)}>
                  <InputLabel>Rôle</InputLabel>
                  <Select
                    name="role"
                    value={values.role}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <MenuItem value="admin">Administrateur</MenuItem>
                    <MenuItem value="user">Utilisateur</MenuItem>
                  </Select>
                  {touched.role && errors.role && (
                    <FormHelperText>{errors.role}</FormHelperText>
                  )}
                </FormControl>
              </DialogContent>
              <DialogActions>
                <Button onClick={() => setOpen(false)}>Annuler</Button>
                <Button type="submit" variant="contained">
                  Ajouter
                </Button>
              </DialogActions>
            </Form>
          )}
        </Formik>
      </Dialog>
    </Box>
  );
};

export default Users;

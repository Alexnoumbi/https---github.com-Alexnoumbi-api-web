import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { createUser, updateUser } from '../../store/slices/userSlice';
import { AppDispatch } from '../../store/store';

interface UserFormProps {
  user?: {
    _id?: string;
    name: string;
    email: string;
    role: string;
  };
  onClose?: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ user, onClose }) => {
  const dispatch = useDispatch<AppDispatch>();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || 'user',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user?._id) {
      await dispatch(updateUser({ id: user._id, userData: formData }));
    } else {
      await dispatch(createUser(formData));
    }
    if (onClose) onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name as string]: value
    }));
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <TextField
          required
          name="name"
          label="Nom"
          value={formData.name}
          onChange={handleChange}
        />
        <TextField
          required
          name="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={handleChange}
        />
        {!user?._id && (
          <TextField
            required
            name="password"
            label="Mot de passe"
            type="password"
            value={formData.password}
            onChange={handleChange}
          />
        )}
        <FormControl>
          <InputLabel>Rôle</InputLabel>
          <Select
            name="role"
            value={formData.role}
            label="Rôle"
            onChange={handleChange}
          >
            <MenuItem value="user">Utilisateur</MenuItem>
            <MenuItem value="admin">Administrateur</MenuItem>
          </Select>
        </FormControl>
        <Button type="submit" variant="contained" color="primary">
          {user?._id ? 'Modifier' : 'Créer'}
        </Button>
      </Box>
    </Paper>
  );
};

export default UserForm;

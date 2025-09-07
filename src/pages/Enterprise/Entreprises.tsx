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
} from '@mui/material';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../services/api';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  nom: Yup.string().required('Le nom est requis'),
  adresse: Yup.string().required("L'adresse est requise"),
  telephone: Yup.string().required('Le téléphone est requis'),
});

interface Entreprise {
  _id: string;
  nom: string;
  adresse: string;
  telephone: string;
  email: string;
}

const Entreprises: React.FC = () => {
  const [open, setOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: entreprises } = useQuery<Entreprise[]>({
    queryKey: ['entreprises'],
    queryFn: async () => {
      const { data } = await api.get('/entreprises');
      return data;
    },
  });

    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );
    {
      onSuccess: () => {
        queryClient.invalidateQueries(['entreprises']);
        setOpen(false);
      },
    }
  );

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Entreprises</Typography>
        <Button variant="contained" onClick={() => setOpen(true)}>
          Ajouter une entreprise
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Nom</TableCell>
              <TableCell>Adresse</TableCell>
              <TableCell>Téléphone</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {entreprises?.map((entreprise: Entreprise) => (
              <TableRow key={entreprise._id}>
                <TableCell>{entreprise.nom}</TableCell>
                <TableCell>{entreprise.adresse}</TableCell>
                <TableCell>{entreprise.telephone}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Ajouter une entreprise</DialogTitle>
        <Formik
          initialValues={{ nom: '', adresse: '', telephone: '' }}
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
                  name="adresse"
                  label="Adresse"
                  value={values.adresse}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.adresse && Boolean(errors.adresse)}
                  helperText={touched.adresse && errors.adresse}
                />
                <TextField
                  fullWidth
                  margin="normal"
                  name="telephone"
                  label="Téléphone"
                  value={values.telephone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.telephone && Boolean(errors.telephone)}
                  helperText={touched.telephone && errors.telephone}
                />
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

export default Entreprises;

import React, { useState } from 'react';
import { Box, Drawer, AppBar, Toolbar, Typography, IconButton, useMediaQuery, useTheme } from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Business as BusinessIcon,
  Assessment as KPIIcon,
  Description as DocumentIcon,
  People as PeopleIcon,
  History as HistoryIcon,
  Menu as MenuIcon,
  Notifications,
  AccountCircle,
  Logout
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import ArgonSidebar from '../components/Argon/ArgonSidebar';

const drawerWidth = 280;

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: '#ffffff',
  color: '#1f2937',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  borderBottom: '1px solid #e5e7eb',
  zIndex: theme.zIndex.drawer + 1,
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  minHeight: 64,
  padding: '0 24px',
  justifyContent: 'space-between',
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

const UserActions = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const EnterpriseLayout = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { 
      id: 'dashboard',
      label: 'Dashboard', 
      icon: <DashboardIcon />, 
      path: '/enterprise/dashboard' 
    },
    { 
      id: 'mon-entreprise',
      label: 'Mon Entreprise', 
      icon: <BusinessIcon />, 
      path: '/enterprise/mon-entreprise' 
    },
    { 
      id: 'kpis',
      label: 'KPIs', 
      icon: <KPIIcon />, 
      path: '/enterprise/kpis' 
    },
    { 
      id: 'documents',
      label: 'Documents', 
      icon: <DocumentIcon />, 
      path: '/enterprise/documents' 
    },
    { 
      id: 'users',
      label: 'Utilisateurs', 
      icon: <PeopleIcon />, 
      path: '/enterprise/users' 
    },
    { 
      id: 'history',
      label: 'Historique', 
      icon: <HistoryIcon />, 
      path: '/enterprise/history' 
    },
  ];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    // Logique de déconnexion
    console.log('Déconnexion entreprise');
    navigate('/login');
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <StyledAppBar position="fixed">
        <StyledToolbar>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            
            <LogoContainer>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 700, color: '#ffffff' }}>
                  E
                </Typography>
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Portail Entreprise
              </Typography>
            </LogoContainer>
          </Box>

          <UserActions>
            <IconButton color="inherit" sx={{ color: 'text.primary' }}>
              <Notifications />
            </IconButton>
            <IconButton color="inherit" sx={{ color: 'text.primary' }}>
              <AccountCircle />
            </IconButton>
            <IconButton 
              color="inherit" 
              onClick={handleLogout}
              sx={{ color: 'text.primary' }}
            >
              <Logout />
            </IconButton>
          </UserActions>
        </StyledToolbar>
      </StyledAppBar>

      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 }, zIndex: 1 }}
      >
        <ArgonSidebar
          open={isMobile ? mobileOpen : true}
          onClose={() => setMobileOpen(false)}
          menuItems={menuItems}
          user={{
            name: 'Entreprise User',
            role: 'Gestionnaire',
            avatar: undefined
          }}
        />
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
          marginLeft: { md: `${drawerWidth}px` },
          backgroundColor: '#f8fafc',
          minHeight: '100vh'
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default EnterpriseLayout;

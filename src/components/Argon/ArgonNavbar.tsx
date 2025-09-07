import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Avatar,
  Box,
  Divider
} from '@mui/material';
import {
  Notifications,
  AccountCircle,
  Settings,
  Logout,
  Menu as MenuIcon,
  Search
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

interface ArgonNavbarProps {
  title?: string;
  onMenuClick?: () => void;
  notifications?: number;
  user?: {
    name: string;
    avatar?: string;
    role: string;
  };
  onLogout?: () => void;
}

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  backgroundColor: '#ffffff',
  color: '#1f2937',
  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
  borderBottom: '1px solid #e5e7eb',
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  minHeight: 64,
  padding: '0 24px',
}));

const SearchBox = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  backgroundColor: '#f8fafc',
  borderRadius: 12,
  padding: '8px 16px',
  margin: '0 24px',
  flex: 1,
  maxWidth: 400,
  border: '1px solid #e2e8f0',
  transition: 'all 0.3s ease',
  '&:focus-within': {
    borderColor: '#667eea',
    boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
  },
}));

const UserMenu = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: 12,
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
    border: '1px solid #e2e8f0',
    minWidth: 200,
  },
}));

const ArgonNavbar: React.FC<ArgonNavbarProps> = ({
  title = 'Dashboard',
  onMenuClick,
  notifications = 0,
  user,
  onLogout
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [notificationAnchor, setNotificationAnchor] = useState<null | HTMLElement>(null);

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNotificationMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setNotificationAnchor(null);
  };

  const handleLogout = () => {
    onLogout?.();
    handleMenuClose();
  };

  return (
    <StyledAppBar position="static">
      <StyledToolbar>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={onMenuClick}
          sx={{ mr: 2 }}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" component="div" sx={{ fontWeight: 600, mr: 3 }}>
          {title}
        </Typography>

        <SearchBox>
          <Search sx={{ color: 'text.secondary', mr: 1 }} />
          <Typography variant="body2" color="text.secondary">
            Rechercher...
          </Typography>
        </SearchBox>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            size="large"
            aria-label="notifications"
            onClick={handleNotificationMenuOpen}
            sx={{ color: 'text.primary' }}
          >
            <Badge badgeContent={notifications} color="error">
              <Notifications />
            </Badge>
          </IconButton>

          <IconButton
            size="large"
            edge="end"
            aria-label="account"
            onClick={handleProfileMenuOpen}
            sx={{ color: 'text.primary' }}
          >
            <Avatar
              src={user?.avatar}
              sx={{ width: 32, height: 32 }}
            >
              {user?.name?.charAt(0)}
            </Avatar>
          </IconButton>
        </Box>
      </StyledToolbar>

      {/* Menu de profil */}
      <UserMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            {user?.name || 'Utilisateur'}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {user?.role || 'Utilisateur'}
          </Typography>
        </Box>
        <Divider />
        <MenuItem onClick={handleMenuClose}>
          <AccountCircle sx={{ mr: 2 }} />
          Profil
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <Settings sx={{ mr: 2 }} />
          Paramètres
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <Logout sx={{ mr: 2 }} />
          Déconnexion
        </MenuItem>
      </UserMenu>

      {/* Menu de notifications */}
      <UserMenu
        anchorEl={notificationAnchor}
        open={Boolean(notificationAnchor)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            Notifications
          </Typography>
        </Box>
        <Divider />
        <MenuItem onClick={handleMenuClose}>
          <Typography variant="body2" color="text.secondary">
            Aucune nouvelle notification
          </Typography>
        </MenuItem>
      </UserMenu>
    </StyledAppBar>
  );
};

export default ArgonNavbar; 
import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
  Divider,
  Avatar
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate, useLocation } from 'react-router-dom';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
  children?: MenuItem[];
}

interface ArgonSidebarProps {
  open: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
  user?: {
    name: string;
    avatar?: string;
    role: string;
  };
}

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: 280,
    backgroundColor: '#1f2937',
    color: '#ffffff',
    borderRight: 'none',
  },
}));

const LogoContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

const UserContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  backgroundColor: 'rgba(255, 255, 255, 0.05)',
  margin: theme.spacing(2),
  borderRadius: 12,
}));

const StyledListItemButton = styled(ListItemButton)<{ active?: boolean }>(({ theme, active }) => ({
  margin: '4px 12px',
  borderRadius: 12,
  color: active ? '#ffffff' : 'rgba(255, 255, 255, 0.7)',
  backgroundColor: active ? 'rgba(102, 126, 234, 0.2)' : 'transparent',
  '&:hover': {
    backgroundColor: active ? 'rgba(102, 126, 234, 0.3)' : 'rgba(255, 255, 255, 0.1)',
  },
  '& .MuiListItemIcon-root': {
    color: active ? '#667eea' : 'rgba(255, 255, 255, 0.7)',
  },
}));

const Badge = styled(Box)(({ theme }) => ({
  backgroundColor: '#ef4444',
  color: '#ffffff',
  borderRadius: '50%',
  minWidth: 20,
  height: 20,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.75rem',
  fontWeight: 600,
  marginLeft: theme.spacing(1),
}));

const ArgonSidebar: React.FC<ArgonSidebarProps> = ({
  open,
  onClose,
  menuItems,
  user
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleItemClick = (path: string) => {
    navigate(path);
    onClose();
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <StyledDrawer
      variant="persistent"
      anchor="left"
      open={open}
      onClose={onClose}
      ModalProps={{
        keepMounted: true,
      }}
    >
      <Box>
        <LogoContainer>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: 2,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#ffffff' }}>
              A
            </Typography>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Argon Admin
          </Typography>
        </LogoContainer>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

        {user && (
          <>
            <UserContainer>
              <Avatar
                src={user.avatar}
                sx={{ width: 40, height: 40 }}
              >
                {user.name?.charAt(0)}
              </Avatar>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  {user.name}
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                  {user.role}
                </Typography>
              </Box>
            </UserContainer>
            <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />
          </>
        )}

        <List>
          {menuItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <StyledListItemButton
                active={isActive(item.path)}
                onClick={() => handleItemClick(item.path)}
              >
                <ListItemIcon>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} />
                {item.badge && item.badge > 0 && (
                  <Badge>{item.badge}</Badge>
                )}
              </StyledListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </StyledDrawer>
  );
};

export default ArgonSidebar; 
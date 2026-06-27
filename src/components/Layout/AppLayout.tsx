import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box, Drawer, AppBar, Toolbar, Typography, IconButton,
  List, ListItemButton, ListItemIcon, ListItemText,
  Avatar, Menu, MenuItem, Divider, BottomNavigation,
  BottomNavigationAction, useMediaQuery, useTheme, Tooltip,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  LocationOn as AreaIcon,
  Route as RoadIcon,
  Store as ShopIcon,
  AccountBalance as LoanIcon,
  Assessment as ReportIcon,
  Menu as MenuIcon,
  ChevronLeft as ChevronLeftIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const DRAWER_WIDTH = 240;
const COLLAPSED_WIDTH = 64;

const NAV_ITEMS = [
  { label: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { label: 'Areas',     icon: <AreaIcon />,      path: '/areas' },
  { label: 'Roads',     icon: <RoadIcon />,       path: '/roads' },
  { label: 'Shops',     icon: <ShopIcon />,       path: '/shops' },
  { label: 'Loans',     icon: <LoanIcon />,       path: '/loans' },
  { label: 'Reports',   icon: <ReportIcon />,     path: '/reports' },
];

const AppLayout: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = useState(!isMobile);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const activeTab = NAV_ITEMS.findIndex(n => location.pathname.startsWith(n.path));

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo */}
      <Box
        sx={{
          display: 'flex', alignItems: 'center', gap: 1.5,
          px: drawerOpen ? 2.5 : 1.5, py: 2.5, minHeight: 64,
          borderBottom: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <Box
          sx={{
            width: 36, height: 36, borderRadius: 2, flexShrink: 0,
            background: 'rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <LoanIcon sx={{ color: '#FFB300', fontSize: 20 }} />
        </Box>
        {drawerOpen && (
          <Box>
            <Typography variant="subtitle2" sx={{ color: '#fff', lineHeight: 1.2 }}>
              LoanCollect
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', fontSize: 10 }}>
              Management System
            </Typography>
          </Box>
        )}
      </Box>

      {/* Navigation */}
      <List sx={{ flex: 1, pt: 1.5, px: 0.5 }}>
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Tooltip
              key={item.path}
              title={!drawerOpen ? item.label : ''}
              placement="right"
              arrow
            >
              <ListItemButton
                selected={isActive}
                onClick={() => { navigate(item.path); if (isMobile) setDrawerOpen(false); }}
                sx={{
                  minHeight: 44,
                  px: drawerOpen ? 2 : 1.5,
                  justifyContent: drawerOpen ? 'flex-start' : 'center',
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? '#FFB300' : 'rgba(255,255,255,0.7)',
                    minWidth: drawerOpen ? 40 : 'auto',
                    justifyContent: 'center',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                {drawerOpen && (
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      fontSize: 14,
                      fontWeight: isActive ? 700 : 400,
                      color: isActive ? '#fff' : 'rgba(255,255,255,0.8)',
                    }}
                  />
                )}
              </ListItemButton>
            </Tooltip>
          );
        })}
      </List>

      {/* User section */}
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)' }} />
      <Box sx={{ p: 1.5 }}>
        <ListItemButton
          onClick={(e) => setAnchorEl(e.currentTarget)}
          sx={{
            borderRadius: 2, px: drawerOpen ? 1.5 : 1,
            justifyContent: drawerOpen ? 'flex-start' : 'center',
          }}
        >
          <Avatar
            src={user?.avatarUrl}
            sx={{ width: 32, height: 32, mr: drawerOpen ? 1.5 : 0 }}
          >
            {user?.name?.[0]}
          </Avatar>
          {drawerOpen && (
            <Box sx={{ overflow: 'hidden' }}>
              <Typography noWrap variant="caption" fontWeight={600} sx={{ color: '#fff', display: 'block' }}>
                {user?.name}
              </Typography>
              <Typography noWrap variant="caption" sx={{ color: 'rgba(255,255,255,0.55)', fontSize: 10 }}>
                {user?.email}
              </Typography>
            </Box>
          )}
        </ListItemButton>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Sidebar — desktop */}
      {!isMobile && (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerOpen ? DRAWER_WIDTH : COLLAPSED_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: drawerOpen ? DRAWER_WIDTH : COLLAPSED_WIDTH,
              transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.leavingScreen,
              }),
              overflowX: 'hidden',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      {/* Sidebar — mobile overlay */}
      {isMobile && (
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          sx={{ '& .MuiDrawer-paper': { width: DRAWER_WIDTH } }}
        >
          {drawerContent}
        </Drawer>
      )}

      {/* Main area */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* Top bar */}
        <AppBar position="sticky" elevation={0}>
          <Toolbar sx={{ gap: 1 }}>
            <IconButton
              onClick={() => setDrawerOpen(o => !o)}
              size="small"
              sx={{ color: 'text.secondary' }}
            >
              {drawerOpen && !isMobile ? <ChevronLeftIcon /> : <MenuIcon />}
            </IconButton>

            <Typography variant="h6" sx={{ flex: 1, fontWeight: 700, fontSize: 17 }}>
              {NAV_ITEMS.find(n => location.pathname.startsWith(n.path))?.label ?? 'LoanCollect'}
            </Typography>

            <Tooltip title="Account">
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} size="small">
                <Avatar src={user?.avatarUrl} sx={{ width: 34, height: 34 }}>
                  {user?.name?.[0]}
                </Avatar>
              </IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>

        {/* Account menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          PaperProps={{ sx: { minWidth: 180, mt: 0.5 } }}
        >
          <Box sx={{ px: 2, py: 1 }}>
            <Typography variant="subtitle2">{user?.name}</Typography>
            <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
          </Box>
          <Divider />
          <MenuItem onClick={handleLogout} sx={{ gap: 1.5, color: 'error.main' }}>
            <LogoutIcon fontSize="small" />
            Logout
          </MenuItem>
        </Menu>

        {/* Page content */}
        <Box
          component="main"
          sx={{
            flex: 1, p: { xs: 2, sm: 3 },
            pb: isMobile ? 9 : 3,
            overflowY: 'auto',
          }}
        >
          <Outlet />
        </Box>

        {/* Bottom nav — mobile */}
        {isMobile && (
          <BottomNavigation
            value={activeTab}
            onChange={(_, v) => navigate(NAV_ITEMS[v].path)}
            sx={{
              position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 1100,
              boxShadow: '0 -2px 12px rgba(0,0,0,0.12)',
              borderTop: '1px solid',
              borderColor: 'divider',
              '& .MuiBottomNavigationAction-root': { minWidth: 'auto', py: 0.5 },
            }}
          >
            {NAV_ITEMS.map(item => (
              <BottomNavigationAction
                key={item.path}
                label={item.label}
                icon={item.icon}
                sx={{ '&.Mui-selected': { color: 'primary.main' } }}
              />
            ))}
          </BottomNavigation>
        )}
      </Box>
    </Box>
  );
};

export default AppLayout;

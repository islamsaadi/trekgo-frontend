import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Box,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  AccountCircle,
  ExitToApp,
  Menu as MenuIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import logoGif from '../../assets/trip-logo.gif';
import './Navigation.css';
import { useTrip } from '../../contexts/TripContext';

const Navigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { clearCurrentTrip } = useTrip();
  const { user, logout, isAuthenticated } = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMobileMenuAnchor(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    handleMenuClose();
  };

  const navigateTo = (path) => {
    navigate(path);
    clearCurrentTrip();
    handleMenuClose();
  };

  const isActivePath = (path) => {
    return location.pathname === path;
  };

  const renderDesktopMenu = () => (
    <Box className="top-nav-actions">
      {isAuthenticated ? (
        <>
          <Button
            color="inherit"
            onClick={() => navigateTo('/plan-trip')}
            className={`nav-link ${isActivePath('/plan-trip') ? 'active' : ''}`}
          >
            Plan Trip
          </Button>
          <Button
            color="inherit"
            onClick={() => navigateTo('/trip-history')}
            className={`nav-link ${isActivePath('/trip-history') ? 'active' : ''}`}
          >
            Trip History
          </Button>
          <IconButton
            size="large"
            edge="end"
            aria-label="account of current user"
            aria-controls="primary-search-account-menu"
            aria-haspopup="true"
            onClick={handleProfileMenuOpen}
            color="inherit"
            className="profile-icon"
          >
            <Avatar sx={{ width: 32, height: 32, bgcolor: 'secondary.main' }}>
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </Avatar>
          </IconButton>
        </>
      ) : (
        <>
          <Button
            color="inherit"
            onClick={() => navigateTo('/login')}
            sx={{
              fontWeight: isActivePath('/login') ? 'bold' : 'normal'
            }}
          >
            Login
          </Button>
          <Button
            color="inherit"
            onClick={() => navigateTo('/register')}
            sx={{
              fontWeight: isActivePath('/register') ? 'bold' : 'normal'
            }}
          >
            Register
          </Button>
        </>
      )}
    </Box>
  );

  const renderMobileMenu = () => (
    <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
      <IconButton
        size="large"
        aria-label="show more"
        aria-controls="primary-search-account-menu-mobile"
        aria-haspopup="true"
        onClick={handleMobileMenuOpen}
        color="inherit"
      >
        <MenuIcon />
      </IconButton>
    </Box>
  );

  const renderMenu = () => {
    return (
      <>
        {isMobile ? renderMobileMenu() : renderDesktopMenu()}
        {renderProfileMenu()}
        {renderMobileMenuItems()}
      </>
    );
  }
  const renderProfileMenu = () => (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      id="primary-search-account-menu"
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      className="profile-menu"
      open={Boolean(anchorEl)}
      onClose={handleMenuClose}
    >
      <MenuItem onClick={handleMenuClose}>
        <AccountCircle sx={{ mr: 1 }} />
        {user?.name || 'Profile'}
      </MenuItem>
      <MenuItem onClick={handleLogout}>
        <ExitToApp sx={{ mr: 1 }} />
        Logout
      </MenuItem>
    </Menu>
  );

  const renderMobileMenuItems = () => (
    <Menu
      anchorEl={mobileMenuAnchor}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      id="primary-search-account-menu-mobile"
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      open={Boolean(mobileMenuAnchor)}
      onClose={handleMenuClose}
    >
      {isAuthenticated ? (
        [
          <MenuItem key="plan-trip" onClick={() => navigateTo('/plan-trip')}>
            Plan Trip
          </MenuItem>,
          <MenuItem key="trip-history" onClick={() => navigateTo('/trip-history')}>
            Trip History
          </MenuItem>,
          <MenuItem key="profile" onClick={handleMenuClose}>
            <AccountCircle sx={{ mr: 1 }} />
            {user?.name || 'Profile'}
          </MenuItem>,
          <MenuItem key="logout" onClick={handleLogout}>
            <ExitToApp sx={{ mr: 1 }} />
            Logout
          </MenuItem>
        ]
      ) : (
        [
          <MenuItem key="login" onClick={() => navigateTo('/login')}>
            Login
          </MenuItem>,
          <MenuItem key="register" onClick={() => navigateTo('/register')}>
            Register
          </MenuItem>
        ]
      )}
    </Menu>
  );

  return (
    <AppBar position="relative" elevation={4}>
      <Toolbar sx={{ justifyContent: 'space-between', display: 'flex', alignItems: 'center' }}>
        <Box
          component="img"
          src={logoGif}
          alt="Trekgo"
          width={60}
          height={60}
          sx={{ cursor: 'pointer' }}
          onClick={() => navigateTo('/')} />
        {renderMenu()}
      </Toolbar>
    </AppBar>
  );
};

export default Navigation;
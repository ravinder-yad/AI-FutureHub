import React, { useState } from 'react';
import {
  Home,
  Info,
  Work,
  Description,
  Article,
  WorkOutline,
  ContactMail,
  Person,
  Build,
  Security,
  Favorite,
  AccountBalance,
  Summarize,
  Code,
  Timeline,
  Login,
  KeyboardArrowDown,
  Menu as MenuIcon,
  Close
} from '@mui/icons-material';
import {
  AppBar,
  Toolbar,
  Button,
  Menu,
  MenuItem,
  Box,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Collapse
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

// Import your logo image
import logoImage from '../assets/AI_FutureHub_Logo_with_Circuit_Pattern_and_White_Accents-removebg-preview.png';

const Navbar = () => {
  const navigate = useNavigate();
  const [servicesAnchor, setServicesAnchor] = useState(null);
  const [toolsAnchor, setToolsAnchor] = useState(null);
  const [blogAnchor, setBlogAnchor] = useState(null);
  const [mobileDrawer, setMobileDrawer] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [mobileBlogOpen, setMobileBlogOpen] = useState(false);

  // Handle logo click - navigate to home
  const handleLogoClick = () => {
    navigate('/');
    setMobileDrawer(false);
  };

  // Desktop hover handlers
  const handleServicesHover = (event) => {
    setServicesAnchor(event.currentTarget);
  };

  const handleToolsHover = (event) => {
    setToolsAnchor(event.currentTarget);
  };

  const handleBlogHover = (event) => {
    setBlogAnchor(event.currentTarget);
  };

  const handleClose = () => {
    setServicesAnchor(null);
    setToolsAnchor(null);
    setBlogAnchor(null);
  };

  // Mobile drawer handlers
  const handleDrawerOpen = () => {
    setMobileDrawer(true);
  };

  const handleDrawerClose = () => {
    setMobileDrawer(false);
    setMobileServicesOpen(false);
    setMobileToolsOpen(false);
    setMobileBlogOpen(false);
  };

  // Mobile dropdown handlers
  const handleMobileServicesToggle = () => {
    setMobileServicesOpen(!mobileServicesOpen);
  };

  const handleMobileToolsToggle = () => {
    setMobileToolsOpen(!mobileToolsOpen);
  };

  const handleMobileBlogToggle = () => {
    setMobileBlogOpen(!mobileBlogOpen);
  };

  // Navigation handler
  const handleNavigation = (path) => {
    navigate(path);
    handleDrawerClose();
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        background: 'linear-gradient(135deg, rgba(20, 0, 40, 0.98) 0%, rgba(10, 0, 30, 0.98) 100%)',
        borderBottom: '1px solid rgba(138, 43, 226, 0.3)',
        py: { xs: 0.5, md: 1 }
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 4 }, minHeight: { xs: 60, md: 70 } }}>

        {/* Logo Section - CLICKABLE - No Box, No Shadow */}
        <Box
          sx={{ display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer' }}
          onClick={handleLogoClick}
        >
          <Box
            component="img"
            src={logoImage}
            alt="AI FutureHub"
            sx={{
              height: { xs: 35, md: 45 },
              width: 'auto'
            }}
          />
        </Box>

        {/* Desktop Navigation - Hidden on mobile */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 4 }}>
          <Button
            className="hover-underline"
            sx={{
              color: '#e0e0e0',
              fontWeight: 600,
              fontSize: '1rem',
              textTransform: 'none',
              position: 'relative',
              '&:hover': {
                color: '#8a2be2',
                background: 'transparent',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              },
              '& .MuiSvgIcon-root': { color: '#8a2be2', transition: 'all 0.3s ease' },
              '&:hover .MuiSvgIcon-root': { color: '#e0e0e0', transform: 'scale(1.1)' }
            }}
            startIcon={<Home />}
            onClick={() => navigate('/')}
          >
            Home
          </Button>

          <Button
            className="hover-underline"
            sx={{
              color: '#e0e0e0',
              fontWeight: 600,
              fontSize: '1rem',
              textTransform: 'none',
              position: 'relative',
              '&:hover': {
                color: '#8a2be2',
                background: 'transparent',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              },
              '& .MuiSvgIcon-root': { color: '#8a2be2', transition: 'all 0.3s ease' },
              '&:hover .MuiSvgIcon-root': { color: '#e0e0e0', transform: 'scale(1.1)' }
            }}
            startIcon={<Info />}
            onClick={() => navigate('/about')}
          >
            About Us
          </Button>

          {/* Services Dropdown */}
          <Button
            className="hover-underline"
            sx={{
              color: '#e0e0e0',
              fontWeight: 600,
              fontSize: '1rem',
              textTransform: 'none',
              position: 'relative',
              '&:hover': {
                color: '#8a2be2',
                background: 'transparent',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              },
              '& .MuiSvgIcon-root': { color: '#8a2be2', transition: 'all 0.3s ease' },
              '&:hover .MuiSvgIcon-root': { color: '#e0e0e0', transform: 'scale(1.1)' }
            }}
            startIcon={<Work />}
            endIcon={<KeyboardArrowDown sx={{ transition: 'transform 0.3s ease' }} />}
            onMouseEnter={handleServicesHover}
          >
            Services
          </Button>

          <Menu
            anchorEl={servicesAnchor}
            open={Boolean(servicesAnchor)}
            onClose={handleClose}
            MenuListProps={{ onMouseLeave: handleClose }}
            sx={{
              mt: 2,
              '& .MuiPaper-root': {
                background: 'linear-gradient(135deg, rgba(20, 0, 40, 0.95) 0%, rgba(10, 0, 30, 0.95) 100%)',
                border: '1px solid rgba(138, 43, 226, 0.4)',
                borderRadius: 3,
                minWidth: 280
              }
            }}
          >
            <MenuItem 
              onClick={() => { handleClose(); navigate('/ai-career-mentor'); }} 
              sx={{ 
                color: '#e0e0e0', 
                gap: 2, 
                py: 2, 
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                '&:hover': { 
                  background: 'rgba(138, 43, 226, 0.2)',
                  transform: 'translateX(5px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              <Person sx={{ fontSize: 24 }} />
              <Typography variant="body1" fontWeight={500}>AI Career Mentor</Typography>
            </MenuItem>
            <MenuItem 
              onClick={() => { handleClose(); navigate('/ai-resume-builder'); }} 
              sx={{ 
                color: '#e0e0e0', 
                gap: 2, 
                py: 2, 
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                '&:hover': { 
                  background: 'rgba(138, 43, 226, 0.2)',
                  transform: 'translateX(5px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              <Description sx={{ fontSize: 24 }} />
              <Typography variant="body1" fontWeight={500}>AI Resume Builder</Typography>
            </MenuItem>
            <MenuItem 
              onClick={() => { handleClose(); navigate('/ai-cyber-guard'); }} 
              sx={{ 
                color: '#e0e0e0', 
                gap: 2, 
                py: 2, 
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                '&:hover': { 
                  background: 'rgba(138, 43, 226, 0.2)',
                  transform: 'translateX(5px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              <Security sx={{ fontSize: 24 }} />
              <Typography variant="body1" fontWeight={500}>AI Cyber Guard</Typography>
            </MenuItem>
            <MenuItem 
              onClick={() => { handleClose(); navigate('/ai-health-assistant'); }} 
              sx={{ 
                color: '#e0e0e0', 
                gap: 2, 
                py: 2, 
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                '&:hover': { 
                  background: 'rgba(138, 43, 226, 0.2)',
                  transform: 'translateX(5px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              <Favorite sx={{ fontSize: 24 }} />
              <Typography variant="body1" fontWeight={500}>AI Health Assistant</Typography>
            </MenuItem>
            <MenuItem 
              onClick={() => { handleClose(); navigate('/ai-finance-manager'); }} 
              sx={{ 
                color: '#e0e0e0', 
                gap: 2, 
                py: 2, 
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                '&:hover': { 
                  background: 'rgba(138, 43, 226, 0.2)',
                  transform: 'translateX(5px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              <AccountBalance sx={{ fontSize: 24 }} />
              <Typography variant="body1" fontWeight={500}>AI Finance Manager</Typography>
            </MenuItem>
          </Menu>

          {/* Tools Dropdown */}
          <Button
            className="hover-underline"
            sx={{
              color: '#e0e0e0',
              fontWeight: 600,
              fontSize: '1rem',
              textTransform: 'none',
              position: 'relative',
              '&:hover': {
                color: '#8a2be2',
                background: 'transparent',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              },
              '& .MuiSvgIcon-root': { color: '#8a2be2', transition: 'all 0.3s ease' },
              '&:hover .MuiSvgIcon-root': { color: '#e0e0e0', transform: 'scale(1.1)' }
            }}
            startIcon={<Build />}
            endIcon={<KeyboardArrowDown sx={{ transition: 'transform 0.3s ease' }} />}
            onMouseEnter={handleToolsHover}
          >
            Tools
          </Button>

          <Menu
            anchorEl={toolsAnchor}
            open={Boolean(toolsAnchor)}
            onClose={handleClose}
            MenuListProps={{ onMouseLeave: handleClose }}
            sx={{
              mt: 2,
              '& .MuiPaper-root': {
                background: 'linear-gradient(135deg, rgba(20, 0, 40, 0.95) 0%, rgba(10, 0, 30, 0.95) 100%)',
                border: '1px solid rgba(138, 43, 226, 0.4)',
                borderRadius: 3,
                minWidth: 280
              }
            }}
          >
            <MenuItem 
              onClick={() => { handleClose(); navigate('/ai-text-summarizer'); }} 
              sx={{ 
                color: '#e0e0e0', 
                gap: 2, 
                py: 2, 
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                '&:hover': { 
                  background: 'rgba(138, 43, 226, 0.2)',
                  transform: 'translateX(5px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              <Summarize sx={{ fontSize: 24 }} />
              <Typography variant="body1" fontWeight={500}>AI Text Summarizer</Typography>
            </MenuItem>
            <MenuItem 
              onClick={() => { handleClose(); navigate('/ai-code-helper'); }} 
              sx={{ 
                color: '#e0e0e0', 
                gap: 2, 
                py: 2, 
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                '&:hover': { 
                  background: 'rgba(138, 43, 226, 0.2)',
                  transform: 'translateX(5px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              <Code sx={{ fontSize: 24 }} />
              <Typography variant="body1" fontWeight={500}>AI Code Helper</Typography>
            </MenuItem>
            <MenuItem 
              onClick={() => { handleClose(); navigate('/ai-learning-path'); }} 
              sx={{ 
                color: '#e0e0e0', 
                gap: 2, 
                py: 2, 
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                '&:hover': { 
                  background: 'rgba(138, 43, 226, 0.2)',
                  transform: 'translateX(5px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              <Timeline sx={{ fontSize: 24 }} />
              <Typography variant="body1" fontWeight={500}>AI Learning Path Generator</Typography>
            </MenuItem>
          </Menu>

          {/* Blog Dropdown */}
          <Button
            className="hover-underline"
            sx={{
              color: '#e0e0e0',
              fontWeight: 600,
              fontSize: '1rem',
              textTransform: 'none',
              position: 'relative',
              '&:hover': {
                color: '#8a2be2',
                background: 'transparent',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              },
              '& .MuiSvgIcon-root': { color: '#8a2be2', transition: 'all 0.3s ease' },
              '&:hover .MuiSvgIcon-root': { color: '#e0e0e0', transform: 'scale(1.1)' }
            }}
            startIcon={<Article />}
            endIcon={<KeyboardArrowDown sx={{ transition: 'transform 0.3s ease' }} />}
            onMouseEnter={handleBlogHover}
          >
            Blog
          </Button>

          <Menu
            anchorEl={blogAnchor}
            open={Boolean(blogAnchor)}
            onClose={handleClose}
            MenuListProps={{ onMouseLeave: handleClose }}
            sx={{
              mt: 2,
              '& .MuiPaper-root': {
                background: 'linear-gradient(135deg, rgba(20, 0, 40, 0.95) 0%, rgba(10, 0, 30, 0.95) 100%)',
                border: '1px solid rgba(138, 43, 226, 0.4)',
                borderRadius: 3,
                minWidth: 240
              }
            }}
          >
            <MenuItem 
              onClick={() => { handleClose(); navigate('/blog'); }} 
              sx={{ 
                color: '#e0e0e0', 
                gap: 2, 
                py: 2, 
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                '&:hover': { 
                  background: 'rgba(138, 43, 226, 0.2)',
                  transform: 'translateX(5px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              <Article sx={{ fontSize: 24 }} />
              <Typography variant="body1" fontWeight={500}>Blog Listing</Typography>
            </MenuItem>
            <MenuItem 
              onClick={() => { handleClose(); navigate('/blog-detail'); }} 
              sx={{ 
                color: '#e0e0e0', 
                gap: 2, 
                py: 2, 
                borderRadius: 2,
                mx: 1,
                my: 0.5,
                '&:hover': { 
                  background: 'rgba(138, 43, 226, 0.2)',
                  transform: 'translateX(5px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              <Description sx={{ fontSize: 24 }} />
              <Typography variant="body1" fontWeight={500}>Blog Detail</Typography>
            </MenuItem>
          </Menu>

          <Button
            className="hover-underline"
            sx={{
              color: '#e0e0e0',
              fontWeight: 600,
              fontSize: '1rem',
              textTransform: 'none',
              position: 'relative',
              '&:hover': {
                color: '#8a2be2',
                background: 'transparent',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              },
              '& .MuiSvgIcon-root': { color: '#8a2be2', transition: 'all 0.3s ease' },
              '&:hover .MuiSvgIcon-root': { color: '#e0e0e0', transform: 'scale(1.1)' }
            }}
            startIcon={<WorkOutline />}
            onClick={() => navigate('/careers')}
          >
            Careers
          </Button>

          <Button
            className="hover-underline"
            sx={{
              color: '#e0e0e0',
              fontWeight: 600,
              fontSize: '1rem',
              textTransform: 'none',
              position: 'relative',
              '&:hover': {
                color: '#8a2be2',
                background: 'transparent',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              },
              '& .MuiSvgIcon-root': { color: '#8a2be2', transition: 'all 0.3s ease' },
              '&:hover .MuiSvgIcon-root': { color: '#e0e0e0', transform: 'scale(1.1)' }
            }}
            startIcon={<ContactMail />}
            onClick={() => navigate('/contact')}
          >
            Contact Us
          </Button>
        </Box>

        {/* Desktop Login Button - Simple, No Box */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2 }}>
          <Button
            variant="text"
            startIcon={<Login />}
            onClick={() => navigate('/login')}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '1rem',
              color: '#e0e0e0',
              border: '1px solid transparent',
              '&:hover': {
                color: '#8a2be2',
                border: '1px solid #8a2be2',
                background: 'transparent',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              },
              '& .MuiSvgIcon-root': { color: '#8a2be2' }
            }}
          >
            Login / Signup
          </Button>
        </Box>

        {/* Mobile Menu Button - Visible only on mobile */}
        <IconButton
          sx={{
            display: { xs: 'flex', md: 'none' },
            color: '#e0e0e0',
            background: 'rgba(138, 43, 226, 0.2)',
            borderRadius: 2,
            '&:hover': { 
              background: 'rgba(138, 43, 226, 0.4)',
              transform: 'rotate(90deg)',
              transition: 'all 0.3s ease'
            },
            '& .MuiSvgIcon-root': { fontSize: 28 }
          }}
          onClick={handleDrawerOpen}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileDrawer}
        onClose={handleDrawerClose}
        sx={{
          '& .MuiDrawer-paper': {
            background: 'linear-gradient(180deg, rgba(20, 0, 40, 0.98) 0%, rgba(10, 0, 30, 0.98) 100%)',
            borderLeft: '2px solid rgba(138, 43, 226, 0.5)',
            width: 320,
            color: '#e0e0e0'
          }
        }}
      >
        <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(138, 43, 226, 0.3)', mb: 2 }}>
          <Typography variant="h5" sx={{ fontFamily: "'Orbitron', sans-serif", color: '#8a2be2', fontWeight: 700 }}>
            Navigation
          </Typography>
          <IconButton onClick={handleDrawerClose} sx={{ color: '#e0e0e0', '&:hover': { color: '#8a2be2' } }}>
            <Close sx={{ fontSize: 28 }} />
          </IconButton>
        </Box>

        <List sx={{ px: 2 }}>
          {/* Home */}
          <ListItem button onClick={() => handleNavigation('/')} sx={{ py: 2, borderRadius: 2, mb: 1, '&:hover': { background: 'rgba(138, 43, 226, 0.1)', transform: 'translateX(5px)' } }}>
            <ListItemIcon sx={{ color: '#8a2be2', minWidth: 50 }}>
              <Home sx={{ fontSize: 26 }} />
            </ListItemIcon>
            <ListItemText primary="Home" sx={{ '& .MuiTypography-root': { fontSize: '1.1rem', fontWeight: 500 } }} />
          </ListItem>

          {/* About Us */}
          <ListItem button onClick={() => handleNavigation('/about')} sx={{ py: 2, borderRadius: 2, mb: 1, '&:hover': { background: 'rgba(138, 43, 226, 0.1)', transform: 'translateX(5px)' } }}>
            <ListItemIcon sx={{ color: '#8a2be2', minWidth: 50 }}>
              <Info sx={{ fontSize: 26 }} />
            </ListItemIcon>
            <ListItemText primary="About Us" sx={{ '& .MuiTypography-root': { fontSize: '1.1rem', fontWeight: 500 } }} />
          </ListItem>

          {/* Services with Dropdown */}
          <ListItem button onClick={handleMobileServicesToggle} sx={{ py: 2, borderRadius: 2, mb: 1, '&:hover': { background: 'rgba(138, 43, 226, 0.1)' } }}>
            <ListItemIcon sx={{ color: '#8a2be2', minWidth: 50 }}>
              <Work sx={{ fontSize: 26 }} />
            </ListItemIcon>
            <ListItemText primary="Services" sx={{ '& .MuiTypography-root': { fontSize: '1.1rem', fontWeight: 500 } }} />
            <KeyboardArrowDown sx={{ 
              transform: mobileServicesOpen ? 'rotate(180deg)' : 'none', 
              transition: 'transform 0.3s ease',
              color: '#8a2be2',
              ml: 1
            }} />
          </ListItem>
          <Collapse in={mobileServicesOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItem button onClick={() => handleNavigation('/ai-career-mentor')} sx={{ py: 1.5, pl: 6, borderRadius: 2, mx: 1, mb: 0.5, '&:hover': { background: 'rgba(138, 43, 226, 0.05)' } }}>
                <ListItemIcon sx={{ color: '#8a2be2', minWidth: 40 }}>
                  <Person fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="AI Career Mentor" sx={{ '& .MuiTypography-root': { fontSize: '1rem' } }} />
              </ListItem>
              <ListItem button onClick={() => handleNavigation('/ai-resume-builder')} sx={{ py: 1.5, pl: 6, borderRadius: 2, mx: 1, mb: 0.5, '&:hover': { background: 'rgba(138, 43, 226, 0.05)' } }}>
                <ListItemIcon sx={{ color: '#8a2be2', minWidth: 40 }}>
                  <Description fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="AI Resume Builder" sx={{ '& .MuiTypography-root': { fontSize: '1rem' } }} />
              </ListItem>
              <ListItem button onClick={() => handleNavigation('/ai-cyber-guard')} sx={{ py: 1.5, pl: 6, borderRadius: 2, mx: 1, mb: 0.5, '&:hover': { background: 'rgba(138, 43, 226, 0.05)' } }}>
                <ListItemIcon sx={{ color: '#8a2be2', minWidth: 40 }}>
                  <Security fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="AI Cyber Guard" sx={{ '& .MuiTypography-root': { fontSize: '1rem' } }} />
              </ListItem>
              <ListItem button onClick={() => handleNavigation('/ai-health-assistant')} sx={{ py: 1.5, pl: 6, borderRadius: 2, mx: 1, mb: 0.5, '&:hover': { background: 'rgba(138, 43, 226, 0.05)' } }}>
                <ListItemIcon sx={{ color: '#8a2be2', minWidth: 40 }}>
                  <Favorite fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="AI Health Assistant" sx={{ '& .MuiTypography-root': { fontSize: '1rem' } }} />
              </ListItem>
              <ListItem button onClick={() => handleNavigation('/ai-finance-manager')} sx={{ py: 1.5, pl: 6, borderRadius: 2, mx: 1, mb: 0.5, '&:hover': { background: 'rgba(138, 43, 226, 0.05)' } }}>
                <ListItemIcon sx={{ color: '#8a2be2', minWidth: 40 }}>
                  <AccountBalance fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="AI Finance Manager" sx={{ '& .MuiTypography-root': { fontSize: '1rem' } }} />
              </ListItem>
            </List>
          </Collapse>

          {/* Tools with Dropdown */}
          <ListItem button onClick={handleMobileToolsToggle} sx={{ py: 2, borderRadius: 2, mb: 1, '&:hover': { background: 'rgba(138, 43, 226, 0.1)' } }}>
            <ListItemIcon sx={{ color: '#8a2be2', minWidth: 50 }}>
              <Build sx={{ fontSize: 26 }} />
            </ListItemIcon>
            <ListItemText primary="Tools" sx={{ '& .MuiTypography-root': { fontSize: '1.1rem', fontWeight: 500 } }} />
            <KeyboardArrowDown sx={{ 
              transform: mobileToolsOpen ? 'rotate(180deg)' : 'none', 
              transition: 'transform 0.3s ease',
              color: '#8a2be2',
              ml: 1
            }} />
          </ListItem>
          <Collapse in={mobileToolsOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItem button onClick={() => handleNavigation('/ai-text-summarizer')} sx={{ py: 1.5, pl: 6, borderRadius: 2, mx: 1, mb: 0.5, '&:hover': { background: 'rgba(138, 43, 226, 0.05)' } }}>
                <ListItemIcon sx={{ color: '#8a2be2', minWidth: 40 }}>
                  <Summarize fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="AI Text Summarizer" sx={{ '& .MuiTypography-root': { fontSize: '1rem' } }} />
              </ListItem>
              <ListItem button onClick={() => handleNavigation('/ai-code-helper')} sx={{ py: 1.5, pl: 6, borderRadius: 2, mx: 1, mb: 0.5, '&:hover': { background: 'rgba(138, 43, 226, 0.05)' } }}>
                <ListItemIcon sx={{ color: '#8a2be2', minWidth: 40 }}>
                  <Code fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="AI Code Helper" sx={{ '& .MuiTypography-root': { fontSize: '1rem' } }} />
              </ListItem>
              <ListItem button onClick={() => handleNavigation('/ai-learning-path')} sx={{ py: 1.5, pl: 6, borderRadius: 2, mx: 1, mb: 0.5, '&:hover': { background: 'rgba(138, 43, 226, 0.05)' } }}>
                <ListItemIcon sx={{ color: '#8a2be2', minWidth: 40 }}>
                  <Timeline fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="AI Learning Path" sx={{ '& .MuiTypography-root': { fontSize: '1rem' } }} />
              </ListItem>
            </List>
          </Collapse>

          {/* Blog with Dropdown */}
          <ListItem button onClick={handleMobileBlogToggle} sx={{ py: 2, borderRadius: 2, mb: 1, '&:hover': { background: 'rgba(138, 43, 226, 0.1)' } }}>
            <ListItemIcon sx={{ color: '#8a2be2', minWidth: 50 }}>
              <Article sx={{ fontSize: 26 }} />
            </ListItemIcon>
            <ListItemText primary="Blog" sx={{ '& .MuiTypography-root': { fontSize: '1.1rem', fontWeight: 500 } }} />
            <KeyboardArrowDown sx={{ 
              transform: mobileBlogOpen ? 'rotate(180deg)' : 'none', 
              transition: 'transform 0.3s ease',
              color: '#8a2be2',
              ml: 1
            }} />
          </ListItem>
          <Collapse in={mobileBlogOpen} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItem button onClick={() => handleNavigation('/blog')} sx={{ py: 1.5, pl: 6, borderRadius: 2, mx: 1, mb: 0.5, '&:hover': { background: 'rgba(138, 43, 226, 0.05)' } }}>
                <ListItemIcon sx={{ color: '#8a2be2', minWidth: 40 }}>
                  <Article fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="Blog Listing" sx={{ '& .MuiTypography-root': { fontSize: '1rem' } }} />
              </ListItem>
              <ListItem button onClick={() => handleNavigation('/blog-detail')} sx={{ py: 1.5, pl: 6, borderRadius: 2, mx: 1, mb: 0.5, '&:hover': { background: 'rgba(138, 43, 226, 0.05)' } }}>
                <ListItemIcon sx={{ color: '#8a2be2', minWidth: 40 }}>
                  <Description fontSize="large" />
                </ListItemIcon>
                <ListItemText primary="Blog Detail" sx={{ '& .MuiTypography-root': { fontSize: '1rem' } }} />
              </ListItem>
            </List>
          </Collapse>

          {/* Careers */}
          <ListItem button onClick={() => handleNavigation('/careers')} sx={{ py: 2, borderRadius: 2, mb: 1, '&:hover': { background: 'rgba(138, 43, 226, 0.1)', transform: 'translateX(5px)' } }}>
            <ListItemIcon sx={{ color: '#8a2be2', minWidth: 50 }}>
              <WorkOutline sx={{ fontSize: 26 }} />
            </ListItemIcon>
            <ListItemText primary="Careers" sx={{ '& .MuiTypography-root': { fontSize: '1.1rem', fontWeight: 500 } }} />
          </ListItem>

          {/* Contact Us */}
          <ListItem button onClick={() => handleNavigation('/contact')} sx={{ py: 2, borderRadius: 2, mb: 2, '&:hover': { background: 'rgba(138, 43, 226, 0.1)', transform: 'translateX(5px)' } }}>
            <ListItemIcon sx={{ color: '#8a2be2', minWidth: 50 }}>
              <ContactMail sx={{ fontSize: 26 }} />
            </ListItemIcon>
            <ListItemText primary="Contact Us" sx={{ '& .MuiTypography-root': { fontSize: '1.1rem', fontWeight: 500 } }} />
          </ListItem>

          {/* Mobile Login Button - Simple, No Box */}
          <ListItem 
            button 
            onClick={() => handleNavigation('/login')} 
            sx={{ 
              py: 2, 
              mt: 1, 
              borderRadius: 2, 
              border: '1px solid #8a2be2',
              color: '#e0e0e0',
              '&:hover': {
                border: '1px solid #8a2be2',
                background: 'rgba(138, 43, 226, 0.1)',
                transform: 'translateY(-1px)',
                transition: 'all 0.3s ease'
              }
            }}
          >
            <ListItemIcon sx={{ color: '#8a2be2', minWidth: 50 }}>
              <Login sx={{ fontSize: 26 }} />
            </ListItemIcon>
            <ListItemText primary="Login / Signup" sx={{ color: '#e0e0e0', '& .MuiTypography-root': { fontSize: '1.1rem', fontWeight: 500 } }} />
          </ListItem>
        </List>
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
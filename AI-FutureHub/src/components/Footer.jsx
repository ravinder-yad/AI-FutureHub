import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Grid, 
  Typography, 
  TextField, 
  Button,
  Link,
  Divider,
  IconButton,
  Snackbar,
  Alert
} from '@mui/material';
import {
  LinkedIn,
  GitHub,
  Twitter,
  YouTube,
  Instagram,
  Facebook,
  Send,
  Security,
  Code,
  School,
  Summarize,
  Work,
  Favorite,
  AccountBalance
} from '@mui/icons-material';

// Import your logo image
import logoImage from '../assets/AI_FutureHub_Logo_with_Circuit_Pattern_and_White_Accents-removebg-preview.png';

const Footer = () => {
  const [open, setOpen] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setOpen(true); // show success message
    e.target.reset(); // clear input after submit
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Box
      component="footer"
      sx={{
        background: 'linear-gradient(135deg, rgba(20, 0, 40, 0.98) 0%, rgba(10, 0, 30, 0.98) 100%)',
        borderTop: '1px solid rgba(138, 43, 226, 0.3)',
        py: 6,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        {/* Main Footer Content */}
        <Grid container spacing={4}>
          
          {/* Logo and Description */}
          <Grid item xs={12} md={3}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Box 
                component="img"
                src={logoImage}
                alt="AI FutureHub"
                sx={{ height: 40, width: 'auto', mr: 2 }}
              />
              <Typography variant="h6" sx={{ color: '#e0e0e0', fontWeight: 'bold' }}>
                AI FutureHub
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'rgba(224, 224, 224, 0.7)', mb: 2 }}>
              Shaping the Future with AI –  tools, knowledge and innovation 🚀
            </Typography>
            
            {/* Social Media Links */}
            <Typography variant="h6" sx={{ color: '#e0e0e0', mb: 2, fontWeight: 'bold', fontSize: '1rem' }}>
              Follow Us
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {[
                { icon: <LinkedIn />, name: 'LinkedIn' },
                { icon: <GitHub />, name: 'GitHub' },
                { icon: <Twitter />, name: 'Twitter' },
                { icon: <YouTube />, name: 'YouTube' },
                { icon: <Instagram />, name: 'Instagram' },
                { icon: <Facebook />, name: 'Facebook' }
              ].map((social) => (
                <IconButton
                  key={social.name}
                  sx={{
                    color: 'rgba(224, 224, 224, 0.85)',
                    background: 'rgba(224, 224, 224, 0.08)',
                    '&:hover': {
                      background: '#8a2be2',
                      color: 'white',
                      transform: 'translateY(-2px)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                  aria-label={social.name}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={6} sm={6} md={2}>
            <Typography variant="h6" sx={{ color: '#e0e0e0', mb: 2, fontWeight: 'bold', fontSize: '1rem' }}>
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {['Home', 'About Us', 'Services', 'Tools', 'Blog', 'Careers', 'Contact Us'].map((item) => (
                <Link
                  key={item}
                  href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                  className="hover-underline"
                  sx={{
                    color: 'rgba(224, 224, 224, 0.7)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    position: 'relative',
                    transition: 'color 0.3s ease',
                    '&:hover': { 
                      color: '#8a2be2',
                      background: 'transparent',
                      transform: 'translateY(-2px)',
                      transition: 'all 0.3s ease'
                    }
                  }}
                >
                  {item}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* AI Tools Shortcut */}
          <Grid item xs={6} sm={6} md={3}>
            <Typography variant="h6" sx={{ color: '#e0e0e0', mb: 2, fontWeight: 'bold', fontSize: '1rem' }}>
              AI Tools
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                { icon: <Work />, text: 'AI Career Mentor' },
                { icon: <Code />, text: 'AI Resume Builder' },
                { icon: <Security />, text: 'AI Cyber Guard' },
                { icon: <Summarize />, text: 'AI Text Summarizer' },
                { icon: <School />, text: 'AI Learning Path' },
                { icon: <Favorite />, text: 'AI Health Assistant' },
                { icon: <AccountBalance />, text: 'AI Finance Manager' }
              ].map((tool) => (
                <Box key={tool.text} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {React.cloneElement(tool.icon, { sx: { color: '#8a2be2', fontSize: 18 } })}
                  <Link href={`/${tool.text.toLowerCase().replace(/\s+/g, '-')}`} className="hover-underline" sx={{
                    color: 'rgba(224, 224, 224, 0.7)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    position: 'relative',
                    '&:hover': { 
                      color: '#8a2be2',
                      background: 'transparent',
                      transform: 'translateY(-2px)',
                      transition: 'all 0.3s ease'
                    }
                  }}>
                    {tool.text}
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Newsletter */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" sx={{ color: '#e0e0e0', mb: 2, fontWeight: 'bold', fontSize: '1rem' }}>
              Stay Updated
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(224, 224, 224, 0.7)', mb: 2 }}>
              Subscribe to get updates on new AI tools and features.
            </Typography>
            
            <Box component="form" onSubmit={handleNewsletterSubmit}>
              <TextField
                fullWidth
                size="small"
                placeholder="Enter your email"
                type="email"
                required
                sx={{
                  mb: 2,
                  input: { color: '#e0e0e0' },
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: 'rgba(224, 224, 224, 0.3)' },
                    '&:hover fieldset': { borderColor: 'rgba(224, 224, 224, 0.5)' },
                    '&.Mui-focused fieldset': { borderColor: '#8a2be2' },
                  },
                  '& .MuiInputLabel-root': {
                    color: 'rgba(224, 224, 224, 0.7)',
                    '&.Mui-focused': { color: '#8a2be2' }
                  }
                }}
              />
              <Button
                type="submit"
                fullWidth
                variant="text"
                startIcon={<Send />}
                sx={{
                  borderRadius: 2,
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
                Subscribe
              </Button>
            </Box>
          </Grid>
        </Grid>

        {/* Divider */}
        <Divider sx={{ my: 4, borderColor: 'rgba(138, 43, 226, 0.3)' }} />

        {/* Copyright */}
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between', 
          alignItems: 'center',
          gap: 3
        }}>
          <Typography variant="body2" sx={{ color: 'rgba(224, 224, 224, 0.7)', textAlign: 'center' }}>
            © {new Date().getFullYear()} AI FutureHub. All rights reserved.
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 3 }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((policy) => (
              <Link 
                key={policy}
                href={`/${policy.toLowerCase().replace(/\s+/g, '-')}`}
                className="hover-underline"
                sx={{ 
                  color: 'rgba(224, 224, 224, 0.7)', 
                  textDecoration: 'none', 
                  fontSize: '0.8rem',
                  position: 'relative',
                  '&:hover': { 
                    color: '#8a2be2',
                    background: 'transparent',
                    transform: 'translateY(-2px)',
                    transition: 'all 0.3s ease'
                  }
                }}
              >
                {policy}
              </Link>
            ))}
          </Box>
        </Box>
      </Container>

      {/* Snackbar for Newsletter */}
      <Snackbar open={open} autoHideDuration={3000} onClose={handleClose}>
        <Alert severity="success" onClose={handleClose} sx={{ width: '100%' }}>
          🎉 Thanks for subscribing to AI FutureHub!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Footer;
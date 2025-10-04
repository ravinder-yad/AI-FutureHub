import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  TextField,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
  Divider,
  IconButton,
  InputAdornment,
  Tabs,
  Tab,
  Paper,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  Google,
  ArrowBack
} from '@mui/icons-material';

// Tab Panel Component
function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`auth-tabpanel-${index}`}
      aria-labelledby={`auth-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

const AuthTabs = () => {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  // Login State
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  // Signup State
  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
  });

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleLoginChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSignupChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSignupData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  const handleGoogleAuth = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  // Forgot Password Functions
  const handleForgotPasswordOpen = () => {
    setForgotPasswordOpen(true);
    setResetSuccess(false);
    setResetEmail('');
  };

  const handleForgotPasswordClose = () => {
    setForgotPasswordOpen(false);
    setResetSuccess(false);
    setResetEmail('');
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setResetLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setResetLoading(false);
      setResetSuccess(true);
    }, 1500);
  };

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, rgba(20, 0, 40, 0.98) 0%, rgba(10, 0, 30, 0.98) 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      py: 4
    }}>
      
      <Paper elevation={0} sx={{
        width: '100%',
        maxWidth: 450,
        background: 'linear-gradient(135deg, rgba(20, 0, 40, 0.95) 0%, rgba(10, 0, 30, 0.95) 100%)',
        border: '1px solid rgba(138, 43, 226, 0.4)',
        borderRadius: 3,
        overflow: 'hidden'
      }}>
        
        {/* Header */}
        <Box sx={{ 
          textAlign: 'center', 
          py: 3,
          borderBottom: '1px solid rgba(138, 43, 226, 0.3)'
        }}>
          <Typography variant="h4" sx={{
            color: '#e0e0e0',
            fontWeight: 'bold'
          }}>
            AI FutureHub
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(224, 224, 224, 0.7)', mt: 1 }}>
            {tabValue === 0 ? 'Welcome Back' : 'Join the Community'}
          </Typography>
        </Box>

        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'rgba(138, 43, 226, 0.3)' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange}
            textColor="secondary"
            indicatorColor="secondary"
            centered
          >
            <Tab 
              label="Login" 
              sx={{ 
                color: tabValue === 0 ? '#e0e0e0' : 'rgba(224, 224, 224, 0.7)',
                fontWeight: 'bold',
                flex: 1
              }} 
            />
            <Tab 
              label="Sign Up" 
              sx={{ 
                color: tabValue === 1 ? '#e0e0e0' : 'rgba(224, 224, 224, 0.7)',
                fontWeight: 'bold',
                flex: 1
              }} 
            />
          </Tabs>
        </Box>

        {/* Login Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box component="form" onSubmit={handleLogin} sx={{ px: 4 }}>
            <TextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              value={loginData.email}
              onChange={handleLoginChange}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: '#8a2be2' }} />
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                sx: { color: 'rgba(224, 224, 224, 0.7)' }
              }}
              slotProps={{
                input: {
                  sx: {
                    color: '#e0e0e0',
                    '&::placeholder': { color: 'rgba(224, 224, 224, 0.5)' },
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.3)'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.5)'
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#8a2be2'
                    }
                  }
                }
              }}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={loginData.password}
              onChange={handleLoginChange}
              sx={{ mb: 3 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: '#8a2be2' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: '#e0e0e0' }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                sx: { color: 'rgba(224, 224, 224, 0.7)' }
              }}
              slotProps={{
                input: {
                  sx: {
                    color: '#e0e0e0',
                    '&::placeholder': { color: 'rgba(224, 224, 224, 0.5)' },
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.3)'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.5)'
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#8a2be2'
                    }
                  }
                }
              }}
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <FormControlLabel
                control={
                  <Checkbox 
                    name="rememberMe"
                    checked={loginData.rememberMe}
                    onChange={handleLoginChange}
                    sx={{ color: '#8a2be2', '&.Mui-checked': { color: '#8a2be2' } }}
                  />
                }
                label="Remember me"
                sx={{ color: 'rgba(224, 224, 224, 0.7)' }}
              />
              <Button 
                variant="text" 
                sx={{ 
                  color: '#e0e0e0', 
                  textTransform: 'none',
                  border: '1px solid #e0e0e0',
                  borderRadius: 1,
                  px: 1,
                  '&:hover': {
                    color: '#8a2be2',
                    border: '1px solid #8a2be2',
                    textDecoration: 'none',
                    background: 'transparent',
                    transform: 'translateY(-2px)',
                    transition: 'all 0.3s ease'
                  }
                }}
                onClick={handleForgotPasswordOpen}
              >
                Forgot Password?
              </Button>
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="outlined"
              disabled={loading}
              sx={{
                py: 1.5,
                mb: 3,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '1rem',
                color: '#e0e0e0',
                border: '1px solid #e0e0e0',
                '&:hover': {
                  color: '#8a2be2',
                  border: '1px solid #8a2be2',
                  background: 'transparent',
                  transform: 'translateY(-2px)',
                  transition: 'all 0.3s ease'
                }
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Login to Your Account'}
            </Button>

            <Divider sx={{ my: 3, color: 'rgba(138, 43, 226, 0.3)' }}>
              <Typography variant="body2" sx={{ color: 'rgba(224, 224, 224, 0.5)' }}>
                Or continue with
              </Typography>
            </Divider>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<Google />}
              onClick={handleGoogleAuth}
              disabled={loading}
              sx={{
                py: 1.5,
                borderColor: '#e0e0e0',
                color: '#e0e0e0',
                borderRadius: 2,
                '&:hover': {
                  borderColor: '#8a2be2',
                  background: 'rgba(138, 43, 226, 0.1)',
                  color: '#8a2be2',
                  transform: 'translateY(-2px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              Sign in with Google
            </Button>
          </Box>
        </TabPanel>

        {/* Signup Tab */}
        <TabPanel value={tabValue} index={1}>
          <Box component="form" onSubmit={handleSignup} sx={{ px: 4 }}>
            <TextField
              fullWidth
              label="Full Name"
              name="name"
              value={signupData.name}
              onChange={handleSignupChange}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person sx={{ color: '#8a2be2' }} />
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                sx: { color: 'rgba(224, 224, 224, 0.7)' }
              }}
              slotProps={{
                input: {
                  sx: {
                    color: '#e0e0e0',
                    '&::placeholder': { color: 'rgba(224, 224, 224, 0.5)' },
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.3)'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.5)'
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#8a2be2'
                    }
                  }
                }
              }}
            />

            <TextField
              fullWidth
              label="Email Address"
              name="email"
              type="email"
              value={signupData.email}
              onChange={handleSignupChange}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Email sx={{ color: '#8a2be2' }} />
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                sx: { color: 'rgba(224, 224, 224, 0.7)' }
              }}
              slotProps={{
                input: {
                  sx: {
                    color: '#e0e0e0',
                    '&::placeholder': { color: 'rgba(224, 224, 224, 0.5)' },
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.3)'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.5)'
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#8a2be2'
                    }
                  }
                }
              }}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={signupData.password}
              onChange={handleSignupChange}
              sx={{ mb: 2 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: '#8a2be2' }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      sx={{ color: '#e0e0e0' }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                sx: { color: 'rgba(224, 224, 224, 0.7)' }
              }}
              slotProps={{
                input: {
                  sx: {
                    color: '#e0e0e0',
                    '&::placeholder': { color: 'rgba(224, 224, 224, 0.5)' },
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.3)'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.5)'
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#8a2be2'
                    }
                  }
                }
              }}
            />

            <TextField
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type={showPassword ? 'text' : 'password'}
              value={signupData.confirmPassword}
              onChange={handleSignupChange}
              sx={{ mb: 3 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock sx={{ color: '#8a2be2' }} />
                  </InputAdornment>
                ),
              }}
              InputLabelProps={{
                sx: { color: 'rgba(224, 224, 224, 0.7)' }
              }}
              slotProps={{
                input: {
                  sx: {
                    color: '#e0e0e0',
                    '&::placeholder': { color: 'rgba(224, 224, 224, 0.5)' },
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.3)'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(224, 224, 224, 0.5)'
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#8a2be2'
                    }
                  }
                }
              }}
            />

            <FormControlLabel
              control={
                <Checkbox 
                  name="acceptTerms"
                  checked={signupData.acceptTerms}
                  onChange={handleSignupChange}
                  sx={{ color: '#8a2be2', '&.Mui-checked': { color: '#8a2be2' } }}
                />
              }
              label={
                <Typography variant="body2" sx={{ color: 'rgba(224, 224, 224, 0.7)' }}>
                  I agree to the Terms of Service and Privacy Policy
                </Typography>
              }
              sx={{ mb: 3 }}
            />

            <Button
              type="submit"
              fullWidth
              variant="outlined"
              disabled={loading}
              sx={{
                py: 1.5,
                mb: 3,
                borderRadius: 2,
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '1rem',
                color: '#e0e0e0',
                border: '1px solid #e0e0e0',
                '&:hover': {
                  color: '#8a2be2',
                  border: '1px solid #8a2be2',
                  background: 'transparent',
                  transform: 'translateY(-2px)',
                  transition: 'all 0.3s ease'
                }
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
            </Button>

            <Divider sx={{ my: 3, color: 'rgba(138, 43, 226, 0.3)' }}>
              <Typography variant="body2" sx={{ color: 'rgba(224, 224, 224, 0.5)' }}>
                Or continue with
              </Typography>
            </Divider>

            <Button
              fullWidth
              variant="outlined"
              startIcon={<Google />}
              onClick={handleGoogleAuth}
              disabled={loading}
              sx={{
                py: 1.5,
                borderColor: '#e0e0e0',
                color: '#e0e0e0',
                borderRadius: 2,
                '&:hover': {
                  borderColor: '#8a2be2',
                  background: 'rgba(138, 43, 226, 0.1)',
                  color: '#8a2be2',
                  transform: 'translateY(-2px)',
                  transition: 'all 0.3s ease'
                },
                '& .MuiSvgIcon-root': { color: '#8a2be2' }
              }}
            >
              Sign up with Google
            </Button>
          </Box>
        </TabPanel>
      </Paper>

      {/* Forgot Password Dialog */}
      <Dialog 
        open={forgotPasswordOpen} 
        onClose={handleForgotPasswordClose}
        PaperProps={{
          sx: {
            background: 'linear-gradient(135deg, rgba(20, 0, 40, 0.95) 0%, rgba(10, 0, 30, 0.95) 100%)',
            border: '1px solid rgba(138, 43, 226, 0.4)',
            borderRadius: 3,
            minWidth: 400
          }
        }}
      >
        <DialogTitle sx={{ 
          color: '#e0e0e0', 
          borderBottom: '1px solid rgba(138, 43, 226, 0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}>
          <ArrowBack 
            sx={{ 
              cursor: 'pointer', 
              mr: 1,
              color: '#e0e0e0',
              '&:hover': { color: '#8a2be2' }
            }} 
            onClick={handleForgotPasswordClose}
          />
          Reset Your Password
        </DialogTitle>
        
        <DialogContent sx={{ py: 3 }}>
          {!resetSuccess ? (
            <Box component="form" onSubmit={handleResetPassword}>
              <Typography variant="body2" sx={{ color: 'rgba(224, 224, 224, 0.7)', mb: 3 }}>
                Enter your email address and we'll send you a link to reset your password.
              </Typography>
              
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: '#8a2be2' }} />
                    </InputAdornment>
                  ),
                }}
                InputLabelProps={{
                  sx: { color: 'rgba(224, 224, 224, 0.7)' }
                }}
                slotProps={{
                  input: {
                    sx: {
                      color: '#e0e0e0',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(224, 224, 224, 0.3)'
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(224, 224, 224, 0.5)'
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#8a2be2'
                      }
                    }
                  }
                }}
              />
            </Box>
          ) : (
            <Alert 
              severity="success" 
              sx={{ 
                background: 'rgba(138, 43, 226, 0.1)',
                color: '#8a2be2',
                border: '1px solid rgba(138, 43, 226, 0.3)'
              }}
            >
              <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 1 }}>
                Check Your Email
              </Typography>
              <Typography variant="body2">
                We've sent a password reset link to <strong>{resetEmail}</strong>. 
                Please check your inbox and follow the instructions.
              </Typography>
            </Alert>
          )}
        </DialogContent>
        
        <DialogActions sx={{ px: 3, pb: 3, borderTop: resetSuccess ? 'none' : '1px solid rgba(138, 43, 226, 0.3)' }}>
          {!resetSuccess ? (
            <>
              <Button 
                onClick={handleForgotPasswordClose}
                sx={{ 
                  color: 'rgba(224, 224, 224, 0.7)',
                  border: '1px solid #e0e0e0',
                  borderRadius: 1,
                  px: 2,
                  '&:hover': { 
                    color: '#8a2be2',
                    border: '1px solid #8a2be2',
                    background: 'transparent',
                    transform: 'translateY(-2px)',
                    transition: 'all 0.3s ease'
                  }
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleResetPassword}
                variant="outlined"
                disabled={resetLoading || !resetEmail}
                sx={{
                  borderRadius: 2,
                  py: 1,
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '1rem',
                  color: '#e0e0e0',
                  border: '1px solid #e0e0e0',
                  '&:hover': {
                    color: '#8a2be2',
                    border: '1px solid #8a2be2',
                    background: 'transparent',
                    transform: 'translateY(-2px)',
                    transition: 'all 0.3s ease'
                  }
                }}
              >
                {resetLoading ? <CircularProgress size={24} color="white" /> : 'Send Reset Link'}
              </Button>
            </>
          ) : (
            <Button
              onClick={handleForgotPasswordClose}
              variant="outlined"
              fullWidth
              sx={{
                borderRadius: 2,
                py: 1,
                fontWeight: 600,
                textTransform: 'none',
                fontSize: '1rem',
                color: '#e0e0e0',
                border: '1px solid #e0e0e0',
                '&:hover': {
                  color: '#8a2be2',
                  border: '1px solid #8a2be2',
                  background: 'transparent',
                  transform: 'translateY(-2px)',
                  transition: 'all 0.3s ease'
                }
              }}
            >
              Return to Login
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AuthTabs;
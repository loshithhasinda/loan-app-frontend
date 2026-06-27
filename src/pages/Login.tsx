import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, Typography, Button, Divider,
  CircularProgress, Stack,
} from '@mui/material';
import { Google as GoogleIcon, AccountBalance as LoanIcon } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      login();
      navigate('/dashboard');
    }, 1200);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #0D47A1 0%, #1565C0 40%, #1E88E5 100%)',
        p: 2,
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
        }}
      >
        {[...Array(4)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: 'absolute',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.05)',
              width: [300, 400, 250, 350][i],
              height: [300, 400, 250, 350][i],
              top: ['10%', '60%', '30%', '-10%'][i],
              left: ['70%', '-5%', '80%', '40%'][i],
            }}
          />
        ))}
      </Box>

      <Card
        sx={{
          width: '100%', maxWidth: 400, position: 'relative',
          backdropFilter: 'blur(10px)',
          background: 'rgba(255,255,255,0.97)',
          border: 'none',
          boxShadow: '0 24px 60px rgba(0,0,0,0.25)',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          {/* Logo */}
          <Stack alignItems="center" spacing={1.5} mb={3}>
            <Box
              sx={{
                width: 60, height: 60, borderRadius: 3,
                background: 'linear-gradient(135deg, #1565C0, #1E88E5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(21,101,192,0.4)',
              }}
            >
              <LoanIcon sx={{ color: '#FFB300', fontSize: 32 }} />
            </Box>
            <Box textAlign="center">
              <Typography variant="h5" fontWeight={800} color="primary.dark">
                LoanCollect
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Loan Collection Management System
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ mb: 3 }}>
            <Typography variant="caption" color="text.secondary" sx={{ px: 1 }}>
              Sign in to continue
            </Typography>
          </Divider>

          <Button
            fullWidth
            variant="outlined"
            size="large"
            startIcon={loading ? <CircularProgress size={20} /> : <GoogleIcon />}
            onClick={handleLogin}
            disabled={loading}
            id="btn-google-login"
            sx={{
              borderColor: '#ddd',
              color: 'text.primary',
              py: 1.5,
              fontSize: 15,
              borderRadius: 2.5,
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              '&:hover': {
                borderColor: 'primary.main',
                boxShadow: '0 4px 16px rgba(21,101,192,0.18)',
                background: 'rgba(21,101,192,0.04)',
              },
            }}
          >
            {loading ? 'Signing in...' : 'Continue with Google'}
          </Button>

          <Typography
            variant="caption"
            color="text.disabled"
            display="block"
            textAlign="center"
            mt={3}
          >
            Prototype — Mock authentication only
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Login;

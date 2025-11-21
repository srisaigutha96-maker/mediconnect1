import React from 'react';
import {
  Box,
  Button,
  Divider,
  Typography
} from '@mui/material';
import { Google, Facebook, Apple } from '@mui/icons-material';

const SocialLogin = ({ onGoogleLogin, onFacebookLogin, onAppleLogin }) => {
  return (
    <Box>
      <Divider sx={{ my: 2 }}>
        <Typography variant="body2" color="textSecondary">
          OR
        </Typography>
      </Divider>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Button
          variant="outlined"
          fullWidth
          startIcon={<Google />}
          onClick={onGoogleLogin}
          sx={{ textTransform: 'none' }}
        >
          Continue with Google
        </Button>
        <Button
          variant="outlined"
          fullWidth
          startIcon={<Facebook />}
          onClick={onFacebookLogin}
          sx={{ textTransform: 'none' }}
        >
          Continue with Facebook
        </Button>
        <Button
          variant="outlined"
          fullWidth
          startIcon={<Apple />}
          onClick={onAppleLogin}
          sx={{ textTransform: 'none' }}
        >
          Continue with Apple
        </Button>
      </Box>
    </Box>
  );
};

export default SocialLogin;


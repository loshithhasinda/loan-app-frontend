import React from 'react';
import { Box, Typography, Button } from '@mui/material';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: {
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
  };
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, action }) => (
  <Box
    display="flex"
    alignItems={{ xs: 'flex-start', sm: 'center' }}
    flexDirection={{ xs: 'column', sm: 'row' }}
    justifyContent="space-between"
    gap={1}
    mb={3}
  >
    <Box>
      <Typography variant="h5" fontWeight={700} color="text.primary">
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" color="text.secondary" mt={0.25}>
          {subtitle}
        </Typography>
      )}
    </Box>
    {action && (
      <Button
        variant="contained"
        startIcon={action.icon}
        onClick={action.onClick}
        sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}
      >
        {action.label}
      </Button>
    )}
  </Box>
);

export default PageHeader;

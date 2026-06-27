import React from 'react';
import { Chip } from '@mui/material';
import type { LoanStatus, Status } from '../../types';

interface LoanStatusChipProps { status: LoanStatus }
interface EntityStatusChipProps { status: Status }

export const LoanStatusChip: React.FC<LoanStatusChipProps> = ({ status }) => {
  const config = {
    Pending: { color: 'warning' as const, label: 'Pending' },
    Partial:  { color: 'info'    as const, label: 'Partial'  },
    Settled:  { color: 'success' as const, label: 'Settled'  },
  };
  const { color, label } = config[status];
  return <Chip label={label} color={color} size="small" />;
};

export const EntityStatusChip: React.FC<EntityStatusChipProps> = ({ status }) => (
  <Chip
    label={status}
    size="small"
    color={status === 'Active' ? 'success' : 'default'}
  />
);

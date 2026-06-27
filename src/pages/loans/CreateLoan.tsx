import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Card, CardContent, TextField, Select, MenuItem,
  FormControl, InputLabel, Stack, Button, Typography,
  Grid2, Box, FormHelperText, Divider, IconButton,
} from '@mui/material';
import { ArrowBack as BackIcon } from '@mui/icons-material';
import { useApp } from '../../context/AppContext';

const CreateLoan: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { shops, createLoan, loans } = useApp();
  const preselectedShopId = searchParams.get('shopId') ?? '';

  const [form, setForm] = useState({
    shopId: preselectedShopId,
    loanDate: new Date().toISOString().split('T')[0],
    loanAmount: '',
    description: '',
    notes: '',
    nextVisitDate: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const activeShops = shops.filter(s => s.status === 'Active');

  // Preview next loan number
  const nextNum = loans.reduce((acc, l) => {
    const n = parseInt(l.loanNumber.replace('LN-', ''), 10);
    return n > acc ? n : acc;
  }, 0) + 1;
  const previewLoanNumber = `LN-${String(nextNum).padStart(4, '0')}`;

  const set = (field: string, value: string) => {
    setForm(p => ({ ...p, [field]: value }));
    setErrors(p => ({ ...p, [field]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.shopId) e.shopId = 'Please select a shop';
    if (!form.loanDate) e.loanDate = 'Required';
    if (!form.loanAmount || isNaN(Number(form.loanAmount)) || Number(form.loanAmount) <= 0) e.loanAmount = 'Enter a valid amount';
    if (!form.description.trim()) e.description = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const loan = createLoan({
      shopId: form.shopId,
      loanDate: form.loanDate,
      loanAmount: Number(form.loanAmount),
      description: form.description.trim(),
      notes: form.notes.trim(),
      nextVisitDate: form.nextVisitDate,
    });
    navigate(`/loans/${loan.id}`);
  };

  return (
    <>
      <Stack direction="row" alignItems="center" gap={1} mb={3}>
        <IconButton onClick={() => navigate(-1)} size="small"><BackIcon /></IconButton>
        <Box>
          <Typography variant="h5" fontWeight={700}>Create New Loan</Typography>
          <Typography variant="body2" color="text.secondary">Loan Number: <strong>{previewLoanNumber}</strong></Typography>
        </Box>
      </Stack>

      <Card sx={{ maxWidth: 640 }}>
        <CardContent sx={{ p: 3 }}>
          <Stack spacing={2.5}>
            <FormControl fullWidth size="small" error={!!errors.shopId}>
              <InputLabel>Shop *</InputLabel>
              <Select value={form.shopId} label="Shop *" onChange={e => set('shopId', e.target.value)} id="select-loan-shop">
                {activeShops.map(s => <MenuItem key={s.id} value={s.id}>{s.shopName} — {s.ownerName}</MenuItem>)}
              </Select>
              {errors.shopId && <FormHelperText>{errors.shopId}</FormHelperText>}
            </FormControl>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                fullWidth label="Loan Date *" type="date"
                value={form.loanDate} onChange={e => set('loanDate', e.target.value)}
                error={!!errors.loanDate} helperText={errors.loanDate}
                InputLabelProps={{ shrink: true }}
                id="input-loan-date"
              />
              <TextField
                fullWidth label="Loan Amount (Rs.) *" type="number"
                value={form.loanAmount} onChange={e => set('loanAmount', e.target.value)}
                error={!!errors.loanAmount} helperText={errors.loanAmount}
                inputProps={{ min: 1 }}
                id="input-loan-amount"
              />
            </Stack>

            <TextField
              fullWidth label="Description *" value={form.description}
              onChange={e => set('description', e.target.value)}
              error={!!errors.description} helperText={errors.description}
              placeholder="e.g. Monthly grocery supplies"
              id="input-loan-description"
            />

            <TextField
              fullWidth label="Notes" value={form.notes}
              onChange={e => set('notes', e.target.value)}
              multiline rows={2} placeholder="Any additional notes..."
              id="input-loan-notes"
            />

            <TextField
              fullWidth label="Next Visit Date" type="date"
              value={form.nextVisitDate} onChange={e => set('nextVisitDate', e.target.value)}
              InputLabelProps={{ shrink: true }}
              id="input-next-visit"
            />

            <Divider />
            <Stack direction="row" justifyContent="flex-end" gap={2}>
              <Button variant="outlined" onClick={() => navigate(-1)}>Cancel</Button>
              <Button variant="contained" onClick={handleSubmit} id="btn-submit-loan">
                Create Loan
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </>
  );
};

export default CreateLoan;

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, TextField, Select, MenuItem,
  FormControl, InputLabel, Stack, Button, Typography,
  Divider, IconButton, Alert,
} from '@mui/material';
import { ArrowBack as BackIcon } from '@mui/icons-material';
import { useApp } from '../../context/AppContext';
import type { PaymentType } from '../../types';

const RecordPayment: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { loans, shops, getLoanBalance, recordPayment, payments } = useApp();

  const loan = loans.find(l => l.id === id);
  const shop = shops.find(s => s.id === loan?.shopId);
  const balance = loan ? getLoanBalance(loan.id) : 0;

  // preview next receipt number
  const nextRcptNum = payments.reduce((acc, p) => {
    const n = parseInt(p.receiptNumber.replace('RCP-', ''), 10);
    return n > acc ? n : acc;
  }, 0) + 1;
  const previewReceipt = `RCP-${String(nextRcptNum).padStart(4, '0')}`;

  const [form, setForm] = useState({
    amount: '',
    paymentType: 'Cash' as PaymentType,
    referenceNumber: '',
    notes: '',
    paymentDate: new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!loan) return (
    <Box textAlign="center" py={8}>
      <Typography variant="h6" color="text.disabled">Loan not found</Typography>
      <Button onClick={() => navigate('/loans')}>Back to Loans</Button>
    </Box>
  );

  if (loan.status === 'Settled') return (
    <Box textAlign="center" py={8}>
      <Alert severity="success" sx={{ maxWidth: 400, mx: 'auto' }}>
        This loan is fully settled. No payments needed.
      </Alert>
      <Button onClick={() => navigate(`/loans/${loan.id}`)} sx={{ mt: 2 }}>Back to Loan</Button>
    </Box>
  );

  const set = (field: string, value: string) => {
    setForm(p => ({ ...p, [field]: value }));
    setErrors(p => ({ ...p, [field]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    const amt = Number(form.amount);
    if (!form.amount || isNaN(amt) || amt <= 0) e.amount = 'Enter a valid amount';
    if (amt > balance) e.amount = `Amount cannot exceed balance (Rs. ${balance.toLocaleString()})`;
    if (!form.paymentDate) e.paymentDate = 'Required';
    if ((form.paymentType === 'Bank Transfer' || form.paymentType === 'Cheque') && !form.referenceNumber.trim()) {
      e.referenceNumber = 'Reference number required for this payment type';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const payment = recordPayment({
      loanId: loan.id,
      paymentDate: form.paymentDate,
      amount: Number(form.amount),
      paymentType: form.paymentType,
      referenceNumber: form.referenceNumber.trim(),
      notes: form.notes.trim(),
    });
    navigate(`/receipts/${payment.id}`);
  };

  const newBalance = balance - (Number(form.amount) || 0);

  return (
    <>
      <Stack direction="row" alignItems="center" gap={1} mb={3}>
        <IconButton onClick={() => navigate(`/loans/${loan.id}`)} size="small"><BackIcon /></IconButton>
        <Box>
          <Typography variant="h5" fontWeight={700}>Record Payment</Typography>
          <Typography variant="body2" color="text.secondary">
            {loan.loanNumber} · {shop?.shopName}
          </Typography>
        </Box>
      </Stack>

      {/* Balance summary */}
      <Card sx={{ mb: 2.5, bgcolor: '#EFF4FF', border: '1px solid', borderColor: 'primary.light' }}>
        <CardContent sx={{ py: 1.5, px: 2.5, '&:last-child': { pb: 1.5 } }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} gap={2} justifyContent="space-between">
            <Box>
              <Typography variant="caption" color="text.secondary">Loan Amount</Typography>
              <Typography variant="subtitle2">Rs. {loan.loanAmount.toLocaleString()}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Current Balance</Typography>
              <Typography variant="subtitle2" color="error.main" fontWeight={800}>Rs. {balance.toLocaleString()}</Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Balance After Payment</Typography>
              <Typography variant="subtitle2" color={newBalance <= 0 ? 'success.main' : 'warning.main'} fontWeight={800}>
                Rs. {Math.max(0, newBalance).toLocaleString()}
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Receipt #</Typography>
              <Typography variant="subtitle2" fontWeight={700}>{previewReceipt}</Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Card sx={{ maxWidth: 560 }}>
        <CardContent sx={{ p: 3 }}>
          <Stack spacing={2.5}>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <TextField
                fullWidth label="Payment Date *" type="date"
                value={form.paymentDate} onChange={e => set('paymentDate', e.target.value)}
                error={!!errors.paymentDate} helperText={errors.paymentDate}
                InputLabelProps={{ shrink: true }}
                id="input-payment-date"
              />
              <TextField
                fullWidth label="Amount (Rs.) *" type="number"
                value={form.amount} onChange={e => set('amount', e.target.value)}
                error={!!errors.amount} helperText={errors.amount}
                inputProps={{ min: 1, max: balance }}
                id="input-payment-amount"
              />
            </Stack>

            <FormControl fullWidth size="small">
              <InputLabel>Payment Type *</InputLabel>
              <Select value={form.paymentType} label="Payment Type *" onChange={e => set('paymentType', e.target.value)} id="select-payment-type">
                <MenuItem value="Cash">Cash</MenuItem>
                <MenuItem value="Bank Transfer">Bank Transfer</MenuItem>
                <MenuItem value="Cheque">Cheque</MenuItem>
              </Select>
            </FormControl>

            {(form.paymentType === 'Bank Transfer' || form.paymentType === 'Cheque') && (
              <TextField
                fullWidth
                label={`${form.paymentType === 'Cheque' ? 'Cheque' : 'Transaction'} Reference *`}
                value={form.referenceNumber}
                onChange={e => set('referenceNumber', e.target.value)}
                error={!!errors.referenceNumber}
                helperText={errors.referenceNumber}
                id="input-reference-number"
              />
            )}

            <TextField
              fullWidth label="Notes" value={form.notes}
              onChange={e => set('notes', e.target.value)}
              multiline rows={2}
              id="input-payment-notes"
            />

            <Divider />
            <Stack direction="row" justifyContent="flex-end" gap={2}>
              <Button variant="outlined" onClick={() => navigate(`/loans/${loan.id}`)}>Cancel</Button>
              <Button variant="contained" onClick={handleSubmit} id="btn-submit-payment">
                Record &amp; View Receipt
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </>
  );
};

export default RecordPayment;

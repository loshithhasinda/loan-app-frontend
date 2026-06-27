import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, Grid2, Typography, Stack, Button,
  Divider, List, ListItem, ListItemText, Chip, IconButton,
  LinearProgress, Tooltip,
} from '@mui/material';
import {
  ArrowBack as BackIcon, Payment as PayIcon,
  Receipt as ReceiptIcon,
} from '@mui/icons-material';
import { useApp } from '../../context/AppContext';
import { LoanStatusChip } from '../../components/common/StatusChip';

const LoanDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { loans, shops, getLoanBalance, getLoanPayments } = useApp();

  const loan = loans.find(l => l.id === id);
  if (!loan) return (
    <Box textAlign="center" py={8}>
      <Typography variant="h6" color="text.disabled">Loan not found</Typography>
      <Button onClick={() => navigate('/loans')} sx={{ mt: 2 }}>Back to Loans</Button>
    </Box>
  );

  const shop = shops.find(s => s.id === loan.shopId);
  const balance = getLoanBalance(loan.id);
  const payments = getLoanPayments(loan.id);
  const paidTotal = loan.loanAmount - balance;
  const progressPct = Math.min(100, (paidTotal / loan.loanAmount) * 100);

  const paymentTypeColor = (type: string) => {
    const map: Record<string, 'default' | 'info' | 'success'> = {
      'Cash': 'success', 'Bank Transfer': 'info', 'Cheque': 'default',
    };
    return map[type] ?? 'default';
  };

  return (
    <>
      <Stack direction="row" alignItems="center" gap={1} mb={3}>
        <IconButton onClick={() => navigate('/loans')} size="small"><BackIcon /></IconButton>
        <Box flex={1}>
          <Stack direction="row" gap={1} alignItems="center">
            <Typography variant="h5" fontWeight={700}>{loan.loanNumber}</Typography>
            <LoanStatusChip status={loan.status} />
          </Stack>
          <Typography variant="body2" color="text.secondary">
            {shop?.shopName} · {loan.loanDate}
          </Typography>
        </Box>
        {loan.status !== 'Settled' && (
          <Button
            variant="contained"
            startIcon={<PayIcon />}
            onClick={() => navigate(`/loans/${loan.id}/payment`)}
            id="btn-record-payment"
          >
            Record Payment
          </Button>
        )}
      </Stack>

      <Grid2 container spacing={2.5}>
        {/* Loan Summary */}
        <Grid2 size={{ xs: 12, md: 5 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="subtitle1" fontWeight={700} mb={2}>Loan Summary</Typography>

              {/* Progress */}
              <Box mb={2.5}>
                <Stack direction="row" justifyContent="space-between" mb={0.75}>
                  <Typography variant="caption" color="text.secondary">Payment Progress</Typography>
                  <Typography variant="caption" fontWeight={700}>{Math.round(progressPct)}%</Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={progressPct}
                  sx={{
                    height: 8, borderRadius: 4,
                    bgcolor: '#EFF4FF',
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 4,
                      background: loan.status === 'Settled'
                        ? 'linear-gradient(90deg, #2E7D32, #43A047)'
                        : 'linear-gradient(90deg, #1565C0, #1E88E5)',
                    },
                  }}
                />
              </Box>

              <Stack spacing={1.5}>
                {[
                  { label: 'Shop', value: shop?.shopName },
                  { label: 'Loan Date', value: loan.loanDate },
                  { label: 'Next Visit', value: loan.nextVisitDate || '—' },
                  { label: 'Description', value: loan.description },
                  { label: 'Notes', value: loan.notes || '—' },
                ].map(({ label, value }) => (
                  <Box key={label}>
                    <Typography variant="caption" color="text.secondary">{label}</Typography>
                    <Typography variant="body2" fontWeight={600}>{value}</Typography>
                  </Box>
                ))}
              </Stack>

              <Divider sx={{ my: 2 }} />
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">Loan Amount</Typography>
                  <Typography variant="body2" fontWeight={600}>Rs. {loan.loanAmount.toLocaleString()}</Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">Total Paid</Typography>
                  <Typography variant="body2" fontWeight={600} color="success.main">Rs. {paidTotal.toLocaleString()}</Typography>
                </Stack>
                <Divider />
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="subtitle2">Outstanding Balance</Typography>
                  <Typography variant="subtitle2" color={balance > 0 ? 'error.main' : 'success.main'} fontWeight={800}>
                    Rs. {balance.toLocaleString()}
                  </Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid2>

        {/* Payment History */}
        <Grid2 size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent sx={{ p: 2.5 }}>
              <Typography variant="subtitle1" fontWeight={700} mb={2}>
                Payment History ({payments.length})
              </Typography>
              {payments.length === 0 && (
                <Box textAlign="center" py={4}>
                  <PayIcon sx={{ fontSize: 40, color: 'text.disabled', mb: 1 }} />
                  <Typography variant="body2" color="text.disabled">No payments recorded yet</Typography>
                  {loan.status !== 'Settled' && (
                    <Button sx={{ mt: 1.5 }} variant="outlined" onClick={() => navigate(`/loans/${loan.id}/payment`)}>
                      Record First Payment
                    </Button>
                  )}
                </Box>
              )}
              <List disablePadding>
                {payments.map((pmt, idx) => (
                  <React.Fragment key={pmt.id}>
                    <ListItem
                      disablePadding
                      sx={{ py: 1 }}
                      secondaryAction={
                        <Tooltip title="View Receipt">
                          <IconButton size="small" onClick={() => navigate(`/receipts/${pmt.id}`)} id={`btn-receipt-${pmt.id}`}>
                            <ReceiptIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      }
                    >
                      <ListItemText
                        primary={
                          <Stack direction="row" gap={1} alignItems="center">
                            <Typography variant="body2" fontWeight={700} color="success.main">
                              + Rs. {pmt.amount.toLocaleString()}
                            </Typography>
                            <Chip label={pmt.paymentType} size="small" color={paymentTypeColor(pmt.paymentType)} />
                          </Stack>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary">
                            {pmt.receiptNumber} · {pmt.paymentDate}
                            {pmt.referenceNumber && ` · Ref: ${pmt.referenceNumber}`}
                            {pmt.notes && ` · ${pmt.notes}`}
                          </Typography>
                        }
                      />
                    </ListItem>
                    {idx < payments.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid2>
      </Grid2>
    </>
  );
};

export default LoanDetail;

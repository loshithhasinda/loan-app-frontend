import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid2, Card, CardContent, Typography, Box, Stack,
  List, ListItem, ListItemText, ListItemAvatar, Avatar,
  Divider, Button, Chip, ListItemButton,
} from '@mui/material';
import {
  AccountBalance as LoanIcon,
  Payments as PaymentsIcon,
  Store as ShopIcon,
  PendingActions as PendingIcon,
  ArrowForwardIos as ArrowIcon,
  EventNote as CalendarIcon,
} from '@mui/icons-material';
import { useApp } from '../context/AppContext';
import { LoanStatusChip } from '../components/common/StatusChip';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { loans, payments, shops, getLoanBalance } = useApp();
  const today = new Date().toISOString().split('T')[0];

  const totalOutstanding = loans
    .filter(l => l.status !== 'Settled')
    .reduce((acc, l) => acc + getLoanBalance(l.id), 0);

  const todayCollections = payments
    .filter(p => p.paymentDate === today)
    .reduce((acc, p) => acc + p.amount, 0);

  const activeShops = shops.filter(s => s.status === 'Active').length;
  const pendingLoans = loans.filter(l => l.status === 'Pending' || l.status === 'Partial').length;

  const recentPayments = [...payments]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  const upcomingVisits = loans
    .filter(l => l.status !== 'Settled' && l.nextVisitDate >= today)
    .sort((a, b) => a.nextVisitDate.localeCompare(b.nextVisitDate))
    .slice(0, 5);

  const summaryCards = [
    {
      label: 'Total Outstanding',
      value: `Rs. ${totalOutstanding.toLocaleString()}`,
      icon: <LoanIcon fontSize="large" />,
      color: '#1565C0',
      bg: '#EFF4FF',
      onClick: () => navigate('/loans'),
    },
    {
      label: "Today's Collections",
      value: `Rs. ${todayCollections.toLocaleString()}`,
      icon: <PaymentsIcon fontSize="large" />,
      color: '#2E7D32',
      bg: '#F0FBF0',
      onClick: () => navigate('/reports'),
    },
    {
      label: 'Active Shops',
      value: activeShops,
      icon: <ShopIcon fontSize="large" />,
      color: '#6A1B9A',
      bg: '#F7F0FF',
      onClick: () => navigate('/shops'),
    },
    {
      label: 'Pending Loans',
      value: pendingLoans,
      icon: <PendingIcon fontSize="large" />,
      color: '#E65100',
      bg: '#FFF6ED',
      onClick: () => navigate('/loans'),
    },
  ];

  return (
    <Box sx={{ pb: 2 }}>
      {/* Summary Cards */}
      <Grid2 container spacing={3} mb={4}>
        {summaryCards.map(card => (
          <Grid2
  key={card.label}
  size={{ xs: 12, sm: 6, md: 3 }}
>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'transform 0.2s, box-shadow 0.2s',
                border: '1px solid #E0E0E0',
                '&:hover': { 
                  transform: 'translateY(-4px)', 
                  boxShadow: '0 12px 28px rgba(21,101,192,0.12)',
                  borderColor: '#BDBDBD',
                },
              }}
              onClick={card.onClick}
            >
              <CardContent sx={{ p: 3 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                  <Box flex={1}>
                    <Typography 
                      variant="caption" 
                      color="text.secondary" 
                      fontWeight={600} 
                      textTransform="uppercase" 
                      letterSpacing="0.05em"
                      sx={{ display: 'block', mb: 0.75 }}
                    >
                      {card.label}
                    </Typography>
                    <Typography variant="h5" fontWeight={800} color={card.color}>
                      {card.value}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      width: 56, height: 56, borderRadius: 3,
                      bgcolor: card.bg,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: card.color,
                      flexShrink: 0,
                    }}
                  >
                    {card.icon}
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid2>
        ))}
      </Grid2>

      <Grid2 container spacing={3}>
        {/* Recent Payments */}
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%', border: '1px solid #E0E0E0' }}>
            <CardContent sx={{ p: 3, pb: 2.5 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: '1.05rem' }}>
                  Recent Payments
                </Typography>
                <Button 
                  size="small" 
                  endIcon={<ArrowIcon sx={{ fontSize: 14 }} />} 
                  onClick={() => navigate('/reports')}
                  sx={{ textTransform: 'none', fontWeight: 500 }}
                >
                  View all
                </Button>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <List dense disablePadding>
                {recentPayments.map((pmt, idx) => {
                  const loan = loans.find(l => l.id === pmt.loanId);
                  const shop = shops.find(s => s.id === loan?.shopId);
                  return (
                    <React.Fragment key={pmt.id}>
                      <ListItem disablePadding sx={{ py: 1.25 }}>
                        <ListItemAvatar sx={{ minWidth: 48 }}>
                          <Avatar 
                            sx={{ 
                              width: 40, 
                              height: 40, 
                              bgcolor: '#EFF4FF', 
                              color: 'primary.main', 
                              fontSize: 16, 
                              fontWeight: 700 
                            }}
                          >
                            {shop?.shopName?.[0] ?? '?'}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Typography variant="body2" fontWeight={600}>
                              {shop?.shopName ?? 'Unknown Shop'}
                            </Typography>
                          }
                          secondary={
                            <Typography variant="caption" color="text.secondary">
                              {pmt.receiptNumber} · {pmt.paymentDate}
                            </Typography>
                          }
                          sx={{ my: 0 }}
                        />
                        <Box textAlign="right" sx={{ ml: 1 }}>
                          <Typography variant="body2" fontWeight={700} color="success.main">
                            + Rs. {pmt.amount.toLocaleString()}
                          </Typography>
                          <Chip 
                            label={pmt.paymentType} 
                            size="small" 
                            sx={{ 
                              fontSize: 10, 
                              height: 20, 
                              mt: 0.5,
                              fontWeight: 500,
                            }} 
                          />
                        </Box>
                      </ListItem>
                      {idx < recentPayments.length - 1 && <Divider component="li" />}
                    </React.Fragment>
                  );
                })}
                {recentPayments.length === 0 && (
                  <Typography variant="body2" color="text.disabled" textAlign="center" py={4}>
                    No payments yet
                  </Typography>
                )}
              </List>
            </CardContent>
          </Card>
        </Grid2>

        {/* Upcoming Visits */}
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Card sx={{ height: '100%', border: '1px solid #E0E0E0' }}>
            <CardContent sx={{ p: 3, pb: 2.5 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: '1.05rem' }}>
                  Upcoming Visits
                </Typography>
                <Button 
                  size="small" 
                  endIcon={<ArrowIcon sx={{ fontSize: 14 }} />} 
                  onClick={() => navigate('/loans')}
                  sx={{ textTransform: 'none', fontWeight: 500 }}
                >
                  View all
                </Button>
              </Stack>
              <Divider sx={{ mb: 2 }} />
              <List dense disablePadding>
                {upcomingVisits.map((loan, idx) => {
                  const shop = shops.find(s => s.id === loan.shopId);
                  const balance = getLoanBalance(loan.id);
                  const isToday = loan.nextVisitDate === today;
                  return (
                    <React.Fragment key={loan.id}>
                      <ListItemButton
                        disableGutters
                        sx={{ 
                          py: 1.25, 
                          px: 1, 
                          borderRadius: 1.5,
                          '&:hover': { bgcolor: 'action.hover' },
                        }}
                        onClick={() => navigate(`/loans/${loan.id}`)}
                      >
                        <ListItemAvatar sx={{ minWidth: 48 }}>
                          <Avatar 
                            sx={{ 
                              width: 40, 
                              height: 40, 
                              bgcolor: isToday ? '#FFF6ED' : '#F7F0FF', 
                              color: isToday ? '#E65100' : '#6A1B9A', 
                              fontSize: 16,
                              fontWeight: 600,
                            }}
                          >
                            <CalendarIcon fontSize="small" />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Stack direction="row" alignItems="center" gap={0.75}>
                              <Typography variant="body2" fontWeight={600}>
                                {shop?.shopName ?? 'Unknown'}
                              </Typography>
                              {isToday && (
                                <Chip 
                                  label="Today" 
                                  size="small" 
                                  color="warning" 
                                  sx={{ height: 20, fontSize: 10, fontWeight: 600 }} 
                                />
                              )}
                            </Stack>
                          }
                          secondary={
                            <Typography variant="caption" color="text.secondary">
                              {loan.loanNumber} · Visit: {loan.nextVisitDate}
                            </Typography>
                          }
                          sx={{ my: 0 }}
                        />
                        <Box textAlign="right" sx={{ ml: 1 }}>
                          <Typography variant="body2" fontWeight={700} color="error.main">
                            Rs. {balance.toLocaleString()}
                          </Typography>
                          <Box sx={{ mt: 0.5 }}>
                            <LoanStatusChip status={loan.status} />
                          </Box>
                        </Box>
                      </ListItemButton>
                      {idx < upcomingVisits.length - 1 && <Divider component="li" />}
                    </React.Fragment>
                  );
                })}
                {upcomingVisits.length === 0 && (
                  <Typography variant="body2" color="text.disabled" textAlign="center" py={4}>
                    No upcoming visits
                  </Typography>
                )}
              </List>
            </CardContent>
          </Card>
        </Grid2>
      </Grid2>
    </Box>
  );
};

export default Dashboard;

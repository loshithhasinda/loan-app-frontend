import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Card, CardContent, Grid2, Typography, Stack, Button,
  Divider, Chip, Avatar, List, ListItemButton, ListItemText,
  IconButton, Tooltip,
} from '@mui/material';
import {
  ArrowBack as BackIcon, Edit as EditIcon,
  Phone as PhoneIcon, LocationOn as LocationIcon,
  Add as AddIcon, AccountBalance as LoanIcon,
} from '@mui/icons-material';
import { useApp } from '../../context/AppContext';
import { LoanStatusChip, EntityStatusChip } from '../../components/common/StatusChip';
import ShopFormDialog from './ShopFormDialog';

const ShopDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { shops, areas, roads, loans, getLoanBalance } = useApp();
  const [editOpen, setEditOpen] = useState(false);

  const shop = shops.find(s => s.id === id);
  if (!shop) return (
    <Box textAlign="center" py={8}>
      <Typography variant="h6" color="text.disabled">Shop not found</Typography>
      <Button onClick={() => navigate('/shops')} sx={{ mt: 2 }}>Back to Shops</Button>
    </Box>
  );

  const area = areas.find(a => a.id === shop.areaId);
  const road = roads.find(r => r.id === shop.roadId);
  const shopLoans = loans.filter(l => l.shopId === id);
  const totalOutstanding = shopLoans
    .filter(l => l.status !== 'Settled')
    .reduce((acc, l) => acc + getLoanBalance(l.id), 0);

  return (
    <>
      {/* Header */}
      <Stack direction="row" alignItems="center" gap={1} mb={3}>
        <IconButton onClick={() => navigate('/shops')} size="small">
          <BackIcon />
        </IconButton>
        <Box flex={1}>
          <Typography variant="h5" fontWeight={700}>{shop.shopName}</Typography>
          <Typography variant="body2" color="text.secondary">{shop.ownerName}</Typography>
        </Box>
        <Tooltip title="Edit Shop">
          <IconButton onClick={() => setEditOpen(true)} color="primary" id="btn-edit-shop">
            <EditIcon />
          </IconButton>
        </Tooltip>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate(`/loans/create?shopId=${shop.id}`)}
          id="btn-create-loan"
        >
          New Loan
        </Button>
      </Stack>

      <Grid2 container spacing={2.5}>
        {/* Info Card */}
        <Grid2 size={{ xs: 12, md: 4 }}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Stack alignItems="center" spacing={2} mb={3}>
                <Avatar
                  sx={{
                    width: 72, height: 72, fontSize: 28, fontWeight: 700,
                    bgcolor: '#EFF4FF', color: 'primary.main',
                  }}
                >
                  {shop.shopName[0]}
                </Avatar>
                <Box textAlign="center">
                  <Typography variant="h6" fontWeight={700}>{shop.shopName}</Typography>
                  <EntityStatusChip status={shop.status} />
                </Box>
              </Stack>

              <Divider sx={{ mb: 2 }} />
              <Stack spacing={1.5}>
                <Stack direction="row" gap={1} alignItems="flex-start">
                  <PhoneIcon sx={{ fontSize: 16, color: 'text.disabled', mt: 0.25 }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">Contact</Typography>
                    <Typography variant="body2" fontWeight={600}>{shop.contactNumber || '—'}</Typography>
                  </Box>
                </Stack>
                <Stack direction="row" gap={1} alignItems="flex-start">
                  <LocationIcon sx={{ fontSize: 16, color: 'text.disabled', mt: 0.25 }} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" display="block">Location</Typography>
                    <Typography variant="body2" fontWeight={600}>{area?.name} · {road?.name}</Typography>
                    {shop.address && <Typography variant="caption" color="text.secondary">{shop.address}</Typography>}
                  </Box>
                </Stack>
              </Stack>

              <Divider sx={{ my: 2 }} />
              <Box textAlign="center">
                <Typography variant="caption" color="text.secondary" display="block">Total Outstanding</Typography>
                <Typography variant="h5" fontWeight={800} color={totalOutstanding > 0 ? 'error.main' : 'success.main'}>
                  Rs. {totalOutstanding.toLocaleString()}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid2>

        {/* Loans */}
        <Grid2 size={{ xs: 12, md: 8 }}>
          <Card>
            <CardContent sx={{ p: 2.5 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="subtitle1" fontWeight={700}>
                  Loans ({shopLoans.length})
                </Typography>
                <Button size="small" startIcon={<AddIcon />} variant="outlined" onClick={() => navigate(`/loans/create?shopId=${shop.id}`)}>
                  New Loan
                </Button>
              </Stack>
              <List disablePadding>
                {shopLoans.length === 0 && (
                  <Box textAlign="center" py={4}>
                    <LoanIcon sx={{ fontSize: 40, color: 'text.disabled', mb: 1 }} />
                    <Typography variant="body2" color="text.disabled">No loans yet</Typography>
                  </Box>
                )}
                {shopLoans.map((loan, idx) => {
                  const balance = getLoanBalance(loan.id);
                  return (
                    <React.Fragment key={loan.id}>
                      <ListItemButton
                        sx={{ borderRadius: 2, px: 1.5 }}
                        onClick={() => navigate(`/loans/${loan.id}`)}
                        id={`loan-item-${loan.id}`}
                      >
                        <ListItemText
                          primary={
                            <Stack direction="row" gap={1} alignItems="center">
                              <Typography variant="body2" fontWeight={700}>{loan.loanNumber}</Typography>
                              <LoanStatusChip status={loan.status} />
                            </Stack>
                          }
                          secondary={
                            <Stack direction="row" gap={1.5} mt={0.25}>
                              <Typography variant="caption" color="text.secondary">Date: {loan.loanDate}</Typography>
                              <Typography variant="caption" color="text.secondary">Amount: Rs. {loan.loanAmount.toLocaleString()}</Typography>
                            </Stack>
                          }
                        />
                        <Box textAlign="right">
                          <Typography variant="body2" fontWeight={700} color={balance > 0 ? 'error.main' : 'success.main'}>
                            Rs. {balance.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">balance</Typography>
                        </Box>
                      </ListItemButton>
                      {idx < shopLoans.length - 1 && <Divider />}
                    </React.Fragment>
                  );
                })}
              </List>
            </CardContent>
          </Card>
        </Grid2>
      </Grid2>

      <ShopFormDialog open={editOpen} onClose={() => setEditOpen(false)} editShop={shop} />
    </>
  );
};

export default ShopDetail;

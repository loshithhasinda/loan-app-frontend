import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card, CardContent, Grid2, TextField, InputAdornment,
  Select, MenuItem, FormControl, InputLabel, Typography,
  Stack, Box, Button, Chip, Avatar,
} from '@mui/material';
import {
  Search as SearchIcon, Add as AddIcon, Phone as PhoneIcon,
  Store as StoreIcon, ArrowForwardIos as ArrowIcon,
} from '@mui/icons-material';
import { useApp } from '../../context/AppContext';
import { EntityStatusChip } from '../../components/common/StatusChip';
import PageHeader from '../../components/common/PageHeader';
import ShopFormDialog from './ShopFormDialog';

const ShopList: React.FC = () => {
  const navigate = useNavigate();
  const { shops, areas, roads, getShopLoans } = useApp();
  const [search, setSearch] = useState('');
  const [filterArea, setFilterArea] = useState('');
  const [filterRoad, setFilterRoad] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);

  const filteredRoads = roads.filter(r => !filterArea || r.areaId === filterArea);

  const filtered = shops.filter(s => {
    const matchSearch = !search ||
      s.shopName.toLowerCase().includes(search.toLowerCase()) ||
      s.ownerName.toLowerCase().includes(search.toLowerCase()) ||
      s.contactNumber.includes(search);
    const matchArea = !filterArea || s.areaId === filterArea;
    const matchRoad = !filterRoad || s.roadId === filterRoad;
    return matchSearch && matchArea && matchRoad;
  });

  return (
    <>
      <PageHeader
        title="Shops"
        subtitle={`${shops.length} total shops`}
        action={{ label: 'Add Shop', icon: <AddIcon />, onClick: () => setDialogOpen(true) }}
      />

      {/* Filters */}
      <Card sx={{ p: 2, mb: 2.5 }}>
        <Grid2 container spacing={2} alignItems="center">
          <Grid2 size={{ xs: 12, sm: 4 }}>
            <TextField
              fullWidth placeholder="Search shops, owners, phone..."
              value={search} onChange={e => setSearch(e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" color="action" /></InputAdornment> }}
              id="input-shop-search"
            />
          </Grid2>
          <Grid2 size={{ xs: 6, sm: 4 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Area</InputLabel>
              <Select value={filterArea} label="Area" onChange={e => { setFilterArea(e.target.value); setFilterRoad(''); }} id="select-shop-area">
                <MenuItem value="">All Areas</MenuItem>
                {areas.map(a => <MenuItem key={a.id} value={a.id}>{a.name}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid2>
          <Grid2 size={{ xs: 6, sm: 4 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Road</InputLabel>
              <Select value={filterRoad} label="Road" onChange={e => setFilterRoad(e.target.value)} id="select-shop-road">
                <MenuItem value="">All Roads</MenuItem>
                {filteredRoads.map(r => <MenuItem key={r.id} value={r.id}>{r.name}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid2>
        </Grid2>
      </Card>

      {/* Shop Cards Grid2 */}
      <Grid2 container spacing={2}>
        {filtered.map(shop => {
          const area = areas.find(a => a.id === shop.areaId);
          const road = roads.find(r => r.id === shop.roadId);
          const loans = getShopLoans(shop.id);
          const activeLoans = loans.filter(l => l.status !== 'Settled');
          return (
            <Grid2 key={shop.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Card
                sx={{
                  cursor: 'pointer', height: '100%',
                  transition: 'transform 0.15s, box-shadow 0.15s',
                  '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 8px 24px rgba(21,101,192,0.12)' },
                }}
                onClick={() => navigate(`/shops/${shop.id}`)}
                id={`shop-card-${shop.id}`}
              >
                <CardContent sx={{ p: 2.5 }}>
                  <Stack direction="row" alignItems="flex-start" gap={1.5} mb={1.5}>
                    <Avatar sx={{ bgcolor: '#EFF4FF', color: 'primary.main', fontWeight: 700 }}>
                      {shop.shopName[0]}
                    </Avatar>
                    <Box flex={1} minWidth={0}>
                      <Typography variant="subtitle2" fontWeight={700} noWrap>{shop.shopName}</Typography>
                      <Typography variant="caption" color="text.secondary">{shop.ownerName}</Typography>
                    </Box>
                    <EntityStatusChip status={shop.status} />
                  </Stack>

                  <Stack spacing={0.5}>
                    <Stack direction="row" alignItems="center" gap={0.75}>
                      <PhoneIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                      <Typography variant="caption" color="text.secondary">{shop.contactNumber}</Typography>
                    </Stack>
                    <Stack direction="row" alignItems="center" gap={0.75}>
                      <StoreIcon sx={{ fontSize: 14, color: 'text.disabled' }} />
                      <Typography variant="caption" color="text.secondary" noWrap>
                        {area?.name ?? '-'} · {road?.name ?? '-'}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Stack direction="row" alignItems="center" justifyContent="space-between" mt={2}>
                    <Chip
                      label={`${activeLoans.length} active loan${activeLoans.length !== 1 ? 's' : ''}`}
                      size="small"
                      color={activeLoans.length > 0 ? 'warning' : 'default'}
                    />
                    <ArrowIcon sx={{ fontSize: 13, color: 'text.disabled' }} />
                  </Stack>
                </CardContent>
              </Card>
            </Grid2>
          );
        })}

        {filtered.length === 0 && (
          <Grid2 size={12}>
            <Box textAlign="center" py={6}>
              <StoreIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 1 }} />
              <Typography variant="body1" color="text.disabled">No shops found</Typography>
            </Box>
          </Grid2>
        )}
      </Grid2>

      <ShopFormDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </>
  );
};

export default ShopList;

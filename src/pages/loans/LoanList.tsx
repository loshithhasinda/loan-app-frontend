import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card, CardContent, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Typography, Stack, Box, Button,
  Select, MenuItem, FormControl, InputLabel, TextField,
  InputAdornment, Grid2,
} from '@mui/material';
import { Add as AddIcon, Search as SearchIcon } from '@mui/icons-material';
import { useApp } from '../../context/AppContext';
import { LoanStatusChip } from '../../components/common/StatusChip';
import PageHeader from '../../components/common/PageHeader';

const LoanList: React.FC = () => {
  const navigate = useNavigate();
  const { loans, shops, areas, roads, getLoanBalance } = useApp();
  const [filterShop, setFilterShop] = useState('');
  const [filterArea, setFilterArea] = useState('');
  const [filterRoad, setFilterRoad] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterDate, setFilterDate] = useState('');

  const filteredRoads = roads.filter(r => !filterArea || r.areaId === filterArea);
  const filteredShops = shops.filter(s => {
    const matchArea = !filterArea || s.areaId === filterArea;
    const matchRoad = !filterRoad || s.roadId === filterRoad;
    return matchArea && matchRoad;
  });

  const filtered = loans.filter(l => {
    const shop = shops.find(s => s.id === l.shopId);
    const matchShop = !filterShop || l.shopId === filterShop;
    const matchArea = !filterArea || shop?.areaId === filterArea;
    const matchRoad = !filterRoad || shop?.roadId === filterRoad;
    const matchStatus = !filterStatus || l.status === filterStatus;
    const matchDate = !filterDate || l.loanDate === filterDate;
    return matchShop && matchArea && matchRoad && matchStatus && matchDate;
  });

  const totalBalance = filtered.filter(l => l.status !== 'Settled').reduce((a, l) => a + getLoanBalance(l.id), 0);

  return (
    <>
      <PageHeader
        title="Loans"
        subtitle={`${filtered.length} loans · Outstanding: Rs. ${totalBalance.toLocaleString()}`}
        action={{ label: 'New Loan', icon: <AddIcon />, onClick: () => navigate('/loans/create') }}
      />

      {/* Filters */}
      <Card sx={{ p: 2, mb: 2.5 }}>
        <Grid2 container spacing={2}>
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Area</InputLabel>
              <Select value={filterArea} label="Area" onChange={e => { setFilterArea(e.target.value); setFilterRoad(''); setFilterShop(''); }} id="select-loan-area">
                <MenuItem value="">All Areas</MenuItem>
                {areas.map(a => <MenuItem key={a.id} value={a.id}>{a.name}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Road</InputLabel>
              <Select value={filterRoad} label="Road" onChange={e => { setFilterRoad(e.target.value); setFilterShop(''); }} id="select-loan-road">
                <MenuItem value="">All Roads</MenuItem>
                {filteredRoads.map(r => <MenuItem key={r.id} value={r.id}>{r.name}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Shop</InputLabel>
              <Select value={filterShop} label="Shop" onChange={e => setFilterShop(e.target.value)} id="select-loan-shop">
                <MenuItem value="">All Shops</MenuItem>
                {filteredShops.map(s => <MenuItem key={s.id} value={s.id}>{s.shopName}</MenuItem>)}
              </Select>
            </FormControl>
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={filterStatus} label="Status" onChange={e => setFilterStatus(e.target.value)} id="select-loan-status">
                <MenuItem value="">All Status</MenuItem>
                <MenuItem value="Pending">Pending</MenuItem>
                <MenuItem value="Partial">Partial</MenuItem>
                <MenuItem value="Settled">Settled</MenuItem>
              </Select>
            </FormControl>
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <TextField
              fullWidth size="small" type="date" label="Loan Date"
              value={filterDate} onChange={e => setFilterDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
              id="input-loan-date-filter"
            />
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }} display="flex" alignItems="center">
            <Button
              variant="text" color="secondary"
              onClick={() => { setFilterShop(''); setFilterArea(''); setFilterRoad(''); setFilterStatus(''); setFilterDate(''); }}
              size="small"
            >
              Clear Filters
            </Button>
          </Grid2>
        </Grid2>
      </Card>

      <Card>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Loan #</TableCell>
                <TableCell>Shop</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="right">Amount</TableCell>
                <TableCell align="right">Balance</TableCell>
                <TableCell>Next Visit</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map(loan => {
                const shop = shops.find(s => s.id === loan.shopId);
                const balance = getLoanBalance(loan.id);
                return (
                  <TableRow key={loan.id} hover sx={{ cursor: 'pointer' }} onClick={() => navigate(`/loans/${loan.id}`)} id={`loan-row-${loan.id}`}>
                    <TableCell><Typography variant="body2" fontWeight={700} color="primary.main">{loan.loanNumber}</Typography></TableCell>
                    <TableCell><Typography variant="body2" fontWeight={600}>{shop?.shopName ?? '-'}</Typography></TableCell>
                    <TableCell><Typography variant="body2" color="text.secondary">{loan.loanDate}</Typography></TableCell>
                    <TableCell align="right"><Typography variant="body2">Rs. {loan.loanAmount.toLocaleString()}</Typography></TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" fontWeight={700} color={balance > 0 ? 'error.main' : 'success.main'}>
                        Rs. {balance.toLocaleString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="caption" color={loan.nextVisitDate <= new Date().toISOString().split('T')[0] && loan.status !== 'Settled' ? 'error.main' : 'text.secondary'}>
                        {loan.nextVisitDate}
                      </Typography>
                    </TableCell>
                    <TableCell><LoanStatusChip status={loan.status} /></TableCell>
                    <TableCell align="right">
                      <Button size="small" variant="outlined" onClick={(e) => { e.stopPropagation(); navigate(`/loans/${loan.id}`); }}>
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.disabled">No loans match the current filters.</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </>
  );
};

export default LoanList;

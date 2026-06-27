import React, { useState } from 'react';
import {
  Box, Card, CardContent, Tab, Tabs, Typography, Table,
  TableBody, TableCell, TableContainer, TableHead, TableRow,
  Select, MenuItem, FormControl, InputLabel, Stack, TextField,
  Grid2,
} from '@mui/material';
import { useApp } from '../../context/AppContext';

interface TabPanelProps { children?: React.ReactNode; index: number; value: number; }
const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => (
  <Box role="tabpanel" hidden={value !== index} pt={2}>{value === index && children}</Box>
);

const Reports: React.FC = () => {
  const { loans, payments, shops, getLoanBalance } = useApp();
  const [tab, setTab] = useState(0);
  const [statementShopId, setStatementShopId] = useState('');
  const [collectionFrom, setCollectionFrom] = useState('');
  const [collectionTo, setCollectionTo] = useState('');

  // Outstanding Report
  const outstanding = loans
    .filter(l => l.status !== 'Settled')
    .map(l => {
      const shop = shops.find(s => s.id === l.shopId);
      const paid = payments.filter(p => p.loanId === l.id).reduce((a, p) => a + p.amount, 0);
      const balance = getLoanBalance(l.id);
      return { ...l, shopName: shop?.shopName ?? '—', paid, balance };
    });

  const totalOutstanding = outstanding.reduce((a, r) => a + r.balance, 0);

  // Collection Report
  const collectionRows = payments
    .filter(p => {
      const matchFrom = !collectionFrom || p.paymentDate >= collectionFrom;
      const matchTo = !collectionTo || p.paymentDate <= collectionTo;
      return matchFrom && matchTo;
    })
    .map(p => {
      const loan = loans.find(l => l.id === p.loanId);
      const shop = shops.find(s => s.id === loan?.shopId);
      return { ...p, shopName: shop?.shopName ?? '—', loanNumber: loan?.loanNumber ?? '—' };
    })
    .sort((a, b) => b.paymentDate.localeCompare(a.paymentDate));

  const totalCollected = collectionRows.reduce((a, r) => a + r.amount, 0);

  // Shop Statement
  const shopStatementRows = (() => {
    if (!statementShopId) return [];
    const shopLoans = loans.filter(l => l.shopId === statementShopId);
    interface StatRow { date: string; description: string; debit: number; credit: number; balance: number; }
    const rows: StatRow[] = [];
    let runningBalance = 0;

    // Collect all events
    const events: Array<{ date: string; type: 'loan' | 'payment'; amount: number; desc: string }> = [];
    shopLoans.forEach(loan => {
      events.push({ date: loan.loanDate, type: 'loan', amount: loan.loanAmount, desc: `Loan ${loan.loanNumber}: ${loan.description}` });
      const pmts = payments.filter(p => p.loanId === loan.id);
      pmts.forEach(p => {
        events.push({ date: p.paymentDate, type: 'payment', amount: p.amount, desc: `Payment ${p.receiptNumber} (${p.paymentType})` });
      });
    });

    events.sort((a, b) => a.date.localeCompare(b.date));
    events.forEach(e => {
      if (e.type === 'loan') {
        runningBalance += e.amount;
        rows.push({ date: e.date, description: e.desc, debit: e.amount, credit: 0, balance: runningBalance });
      } else {
        runningBalance -= e.amount;
        rows.push({ date: e.date, description: e.desc, debit: 0, credit: e.amount, balance: runningBalance });
      }
    });

    return rows;
  })();

  return (
    <>
      <Typography variant="h5" fontWeight={700} mb={3}>Reports</Typography>
      <Card>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={tab} onChange={(_, v) => setTab(v)} id="reports-tabs">
            <Tab label="Outstanding Report" id="tab-outstanding" />
            <Tab label="Collection Report" id="tab-collection" />
            <Tab label="Shop Statement" id="tab-statement" />
          </Tabs>
        </Box>

        <CardContent sx={{ p: 2.5 }}>
          {/* Outstanding Report */}
          <TabPanel value={tab} index={0}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="subtitle2" color="text.secondary">
                {outstanding.length} loans with outstanding balance
              </Typography>
              <Typography variant="subtitle1" fontWeight={800} color="error.main">
                Total: Rs. {totalOutstanding.toLocaleString()}
              </Typography>
            </Stack>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Shop</TableCell>
                    <TableCell>Loan #</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell align="right">Loan Amount</TableCell>
                    <TableCell align="right">Paid</TableCell>
                    <TableCell align="right">Balance</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {outstanding.map(r => (
                    <TableRow key={r.id}>
                      <TableCell><Typography variant="body2" fontWeight={600}>{r.shopName}</Typography></TableCell>
                      <TableCell><Typography variant="body2" color="primary.main" fontWeight={600}>{r.loanNumber}</Typography></TableCell>
                      <TableCell><Typography variant="caption" color="text.secondary">{r.loanDate}</Typography></TableCell>
                      <TableCell align="right">Rs. {r.loanAmount.toLocaleString()}</TableCell>
                      <TableCell align="right"><Typography color="success.main">Rs. {r.paid.toLocaleString()}</Typography></TableCell>
                      <TableCell align="right"><Typography fontWeight={700} color="error.main">Rs. {r.balance.toLocaleString()}</Typography></TableCell>
                    </TableRow>
                  ))}
                  {outstanding.length === 0 && (
                    <TableRow><TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                      <Typography variant="body2" color="text.disabled">No outstanding loans 🎉</Typography>
                    </TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          {/* Collection Report */}
          <TabPanel value={tab} index={1}>
            <Grid2 container spacing={2} mb={2}>
              <Grid2 size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth size="small" type="date" label="From Date"
                  value={collectionFrom} onChange={e => setCollectionFrom(e.target.value)}
                  InputLabelProps={{ shrink: true }} id="input-collection-from"
                />
              </Grid2>
              <Grid2 size={{ xs: 12, sm: 4 }}>
                <TextField fullWidth size="small" type="date" label="To Date"
                  value={collectionTo} onChange={e => setCollectionTo(e.target.value)}
                  InputLabelProps={{ shrink: true }} id="input-collection-to"
                />
              </Grid2>
              <Grid2 size={{ xs: 12, sm: 4 }} display="flex" alignItems="center">
                <Typography variant="subtitle2" color="success.main" fontWeight={700}>
                  Total: Rs. {totalCollected.toLocaleString()}
                </Typography>
              </Grid2>
            </Grid2>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Date</TableCell>
                    <TableCell>Shop</TableCell>
                    <TableCell>Loan #</TableCell>
                    <TableCell>Receipt #</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell align="right">Amount</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {collectionRows.map(r => (
                    <TableRow key={r.id}>
                      <TableCell><Typography variant="caption">{r.paymentDate}</Typography></TableCell>
                      <TableCell><Typography variant="body2" fontWeight={600}>{r.shopName}</Typography></TableCell>
                      <TableCell><Typography variant="body2" color="primary.main">{r.loanNumber}</Typography></TableCell>
                      <TableCell><Typography variant="body2">{r.receiptNumber}</Typography></TableCell>
                      <TableCell><Typography variant="body2">{r.paymentType}</Typography></TableCell>
                      <TableCell align="right"><Typography fontWeight={700} color="success.main">Rs. {r.amount.toLocaleString()}</Typography></TableCell>
                    </TableRow>
                  ))}
                  {collectionRows.length === 0 && (
                    <TableRow><TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                      <Typography variant="body2" color="text.disabled">No payments in this period.</Typography>
                    </TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </TabPanel>

          {/* Shop Statement */}
          <TabPanel value={tab} index={2}>
            <Grid2 container spacing={2} mb={2}>
              <Grid2 size={{ xs: 12, sm: 5 }}>
                <FormControl fullWidth size="small">
                  <InputLabel>Select Shop</InputLabel>
                  <Select value={statementShopId} label="Select Shop" onChange={e => setStatementShopId(e.target.value)} id="select-statement-shop">
                    {shops.map(s => <MenuItem key={s.id} value={s.id}>{s.shopName}</MenuItem>)}
                  </Select>
                </FormControl>
              </Grid2>
            </Grid2>
            {!statementShopId ? (
              <Box textAlign="center" py={5}>
                <Typography variant="body2" color="text.disabled">Select a shop to view its statement</Typography>
              </Box>
            ) : (
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Date</TableCell>
                      <TableCell>Description</TableCell>
                      <TableCell align="right">Debit (Loan)</TableCell>
                      <TableCell align="right">Credit (Payment)</TableCell>
                      <TableCell align="right">Balance</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {shopStatementRows.map((r, idx) => (
                      <TableRow key={idx}>
                        <TableCell><Typography variant="caption">{r.date}</Typography></TableCell>
                        <TableCell><Typography variant="body2">{r.description}</Typography></TableCell>
                        <TableCell align="right">
                          {r.debit > 0 && <Typography color="error.main" fontWeight={600}>Rs. {r.debit.toLocaleString()}</Typography>}
                        </TableCell>
                        <TableCell align="right">
                          {r.credit > 0 && <Typography color="success.main" fontWeight={600}>Rs. {r.credit.toLocaleString()}</Typography>}
                        </TableCell>
                        <TableCell align="right">
                          <Typography fontWeight={700} color={r.balance > 0 ? 'error.main' : 'success.main'}>
                            Rs. {r.balance.toLocaleString()}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                    {shopStatementRows.length === 0 && (
                      <TableRow><TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                        <Typography variant="body2" color="text.disabled">No transactions found.</Typography>
                      </TableCell></TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>
        </CardContent>
      </Card>
    </>
  );
};

export default Reports;

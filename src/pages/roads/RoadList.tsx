import React, { useState } from 'react';
import {
  Card, TableContainer, Table, TableHead, TableRow, TableCell, TableBody,
  IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Button,
  TextField, Select, MenuItem, FormControl, InputLabel, Stack, Typography,
  Tooltip, FormHelperText, Box,
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, ToggleOn, ToggleOff } from '@mui/icons-material';
import { useApp } from '../../context/AppContext';
import { EntityStatusChip } from '../../components/common/StatusChip';
import PageHeader from '../../components/common/PageHeader';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const RoadList: React.FC = () => {
  const { roads, areas, createRoad, updateRoad, toggleRoadStatus } = useApp();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [areaId, setAreaId] = useState('');
  const [filterArea, setFilterArea] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmToggle, setConfirmToggle] = useState<string | null>(null);

  const activeAreas = areas.filter(a => a.status === 'Active');
  const filtered = roads.filter(r => !filterArea || r.areaId === filterArea);

  const openCreate = () => { setEditId(null); setName(''); setAreaId(''); setErrors({}); setDialogOpen(true); };
  const openEdit = (id: string) => {
    const road = roads.find(r => r.id === id);
    if (!road) return;
    setEditId(id); setName(road.name); setAreaId(road.areaId); setErrors({}); setDialogOpen(true);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Road name is required';
    if (!areaId) e.areaId = 'Please select an area';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    if (editId) updateRoad(editId, areaId, name.trim());
    else createRoad(areaId, name.trim());
    setDialogOpen(false);
  };

  return (
    <>
      <PageHeader
        title="Roads"
        subtitle={`${roads.length} total roads`}
        action={{ label: 'Add Road', icon: <AddIcon />, onClick: openCreate }}
      />

      {/* Filter */}
      <Card sx={{ p: 2, mb: 2 }}>
        <FormControl size="small" sx={{ minWidth: 220 }}>
          <InputLabel>Filter by Area</InputLabel>
          <Select
            value={filterArea}
            label="Filter by Area"
            onChange={e => setFilterArea(e.target.value)}
            id="select-filter-area"
          >
            <MenuItem value="">All Areas</MenuItem>
            {areas.map(a => <MenuItem key={a.id} value={a.id}>{a.name}</MenuItem>)}
          </Select>
        </FormControl>
      </Card>

      <Card>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Road Name</TableCell>
                <TableCell>Area</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filtered.map((road, idx) => {
                const area = areas.find(a => a.id === road.areaId);
                return (
                  <TableRow key={road.id}>
                    <TableCell><Typography variant="caption" color="text.secondary">{idx + 1}</Typography></TableCell>
                    <TableCell><Typography variant="body2" fontWeight={600}>{road.name}</Typography></TableCell>
                    <TableCell><Typography variant="body2" color="text.secondary">{area?.name ?? '-'}</Typography></TableCell>
                    <TableCell><EntityStatusChip status={road.status} /></TableCell>
                    <TableCell align="right">
                      <Stack direction="row" justifyContent="flex-end" gap={0.5}>
                        <Tooltip title="Edit">
                          <IconButton size="small" onClick={() => openEdit(road.id)} id={`btn-edit-road-${road.id}`}>
                            <EditIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={road.status === 'Active' ? 'Disable' : 'Enable'}>
                          <IconButton size="small" color={road.status === 'Active' ? 'warning' : 'success'} onClick={() => setConfirmToggle(road.id)} id={`btn-toggle-road-${road.id}`}>
                            {road.status === 'Active' ? <ToggleOff /> : <ToggleOn />}
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.disabled">No roads found.</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>{editId ? 'Edit Road' : 'Add New Road'}</DialogTitle>
        <DialogContent sx={{ pt: '12px !important' }}>
          <Stack spacing={2}>
            <FormControl fullWidth size="small" error={!!errors.areaId}>
              <InputLabel>Area *</InputLabel>
              <Select value={areaId} label="Area *" onChange={e => setAreaId(e.target.value)} id="select-road-area">
                {activeAreas.map(a => <MenuItem key={a.id} value={a.id}>{a.name}</MenuItem>)}
              </Select>
              {errors.areaId && <FormHelperText>{errors.areaId}</FormHelperText>}
            </FormControl>
            <TextField
              fullWidth label="Road Name *" value={name}
              onChange={e => { setName(e.target.value); setErrors(p => ({ ...p, name: '' })); }}
              error={!!errors.name} helperText={errors.name}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
              id="input-road-name"
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)} variant="outlined">Cancel</Button>
          <Button onClick={handleSave} variant="contained" id="btn-save-road">Save</Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={!!confirmToggle}
        title="Change Status"
        message={`Are you sure you want to ${roads.find(r => r.id === confirmToggle)?.status === 'Active' ? 'disable' : 'enable'} this road?`}
        confirmLabel="Yes, Change"
        onConfirm={() => { if (confirmToggle) { toggleRoadStatus(confirmToggle); setConfirmToggle(null); } }}
        onCancel={() => setConfirmToggle(null)}
      />
    </>
  );
};

export default RoadList;

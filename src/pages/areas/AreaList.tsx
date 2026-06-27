import React, { useState } from 'react';
import {
  Card, CardContent, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, IconButton, Dialog, DialogTitle, DialogContent,
  DialogActions, Button, TextField, Stack, Typography, Tooltip,
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, ToggleOn, ToggleOff } from '@mui/icons-material';
import { useApp } from '../../context/AppContext';
import { EntityStatusChip } from '../../components/common/StatusChip';
import PageHeader from '../../components/common/PageHeader';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const AreaList: React.FC = () => {
  const { areas, createArea, updateArea, toggleAreaStatus } = useApp();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [confirmToggle, setConfirmToggle] = useState<string | null>(null);

  const openCreate = () => { setEditId(null); setName(''); setNameError(''); setDialogOpen(true); };
  const openEdit = (id: string, currentName: string) => { setEditId(id); setName(currentName); setNameError(''); setDialogOpen(true); };

  const handleSave = () => {
    if (!name.trim()) { setNameError('Area name is required'); return; }
    if (editId) { updateArea(editId, name.trim()); }
    else { createArea(name.trim()); }
    setDialogOpen(false);
  };

  const toggleArea = (id: string) => {
    toggleAreaStatus(id);
    setConfirmToggle(null);
  };

  return (
    <>
      <PageHeader
        title="Areas"
        subtitle={`${areas.length} total areas`}
        action={{ label: 'Add Area', icon: <AddIcon />, onClick: openCreate }}
      />

      <Card>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Area Name</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {areas.map((area, idx) => (
                <TableRow key={area.id}>
                  <TableCell>
                    <Typography variant="caption" color="text.secondary">{idx + 1}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600}>{area.name}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" color="text.secondary">{area.createdAt}</Typography>
                  </TableCell>
                  <TableCell><EntityStatusChip status={area.status} /></TableCell>
                  <TableCell align="right">
                    <Stack direction="row" justifyContent="flex-end" gap={0.5}>
                      <Tooltip title="Edit">
                        <IconButton size="small" onClick={() => openEdit(area.id, area.name)} id={`btn-edit-area-${area.id}`}>
                          <EditIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={area.status === 'Active' ? 'Disable' : 'Enable'}>
                        <IconButton
                          size="small"
                          color={area.status === 'Active' ? 'warning' : 'success'}
                          onClick={() => setConfirmToggle(area.id)}
                          id={`btn-toggle-area-${area.id}`}
                        >
                          {area.status === 'Active' ? <ToggleOff /> : <ToggleOn />}
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
              {areas.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 4 }}>
                    <Typography variant="body2" color="text.disabled">No areas yet. Click "Add Area" to create one.</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>{editId ? 'Edit Area' : 'Add New Area'}</DialogTitle>
        <DialogContent sx={{ pt: '12px !important' }}>
          <TextField
            fullWidth
            label="Area Name"
            value={name}
            onChange={e => { setName(e.target.value); setNameError(''); }}
            error={!!nameError}
            helperText={nameError}
            autoFocus
            onKeyDown={e => e.key === 'Enter' && handleSave()}
            id="input-area-name"
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)} variant="outlined">Cancel</Button>
          <Button onClick={handleSave} variant="contained" id="btn-save-area">Save</Button>
        </DialogActions>
      </Dialog>

      {/* Toggle confirm */}
      <ConfirmDialog
        open={!!confirmToggle}
        title="Change Status"
        message={`Are you sure you want to ${areas.find(a => a.id === confirmToggle)?.status === 'Active' ? 'disable' : 'enable'} this area?`}
        confirmLabel="Yes, Change"
        onConfirm={() => confirmToggle && toggleArea(confirmToggle)}
        onCancel={() => setConfirmToggle(null)}
      />
    </>
  );
};

export default AreaList;

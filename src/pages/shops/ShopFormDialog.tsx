import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button,
  TextField, Select, MenuItem, FormControl, InputLabel,
  Stack, FormHelperText,
} from '@mui/material';
import { useApp } from '../../context/AppContext';
import type { Shop } from '../../types';

interface Props {
  open: boolean;
  onClose: () => void;
  editShop?: Shop | null;
}

const ShopFormDialog: React.FC<Props> = ({ open, onClose, editShop }) => {
  const { areas, roads, createShop, updateShop } = useApp();
  const [form, setForm] = useState({
    shopName: '', ownerName: '', contactNumber: '',
    areaId: '', roadId: '', address: '', status: 'Active' as 'Active' | 'Inactive',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (editShop) {
      setForm({
        shopName: editShop.shopName, ownerName: editShop.ownerName,
        contactNumber: editShop.contactNumber, areaId: editShop.areaId,
        roadId: editShop.roadId, address: editShop.address, status: editShop.status,
      });
    } else {
      setForm({ shopName: '', ownerName: '', contactNumber: '', areaId: '', roadId: '', address: '', status: 'Active' });
    }
    setErrors({});
  }, [open, editShop]);

  const filteredRoads = roads.filter(r => r.areaId === form.areaId && r.status === 'Active');
  const activeAreas = areas.filter(a => a.status === 'Active');

  const set = (field: string, value: string) => {
    setForm(p => ({ ...p, [field]: value, ...(field === 'areaId' ? { roadId: '' } : {}) }));
    setErrors(p => ({ ...p, [field]: '' }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.shopName.trim()) e.shopName = 'Required';
    if (!form.ownerName.trim()) e.ownerName = 'Required';
    if (!form.areaId) e.areaId = 'Required';
    if (!form.roadId) e.roadId = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    if (editShop) updateShop(editShop.id, form);
    else createShop(form);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{editShop ? 'Edit Shop' : 'Add New Shop'}</DialogTitle>
      <DialogContent sx={{ pt: '12px !important' }}>
        <Stack spacing={2}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <TextField fullWidth label="Shop Name *" value={form.shopName} onChange={e => set('shopName', e.target.value)} error={!!errors.shopName} helperText={errors.shopName} id="input-shop-name" />
            <TextField fullWidth label="Owner Name *" value={form.ownerName} onChange={e => set('ownerName', e.target.value)} error={!!errors.ownerName} helperText={errors.ownerName} id="input-owner-name" />
          </Stack>
          <TextField fullWidth label="Contact Number" value={form.contactNumber} onChange={e => set('contactNumber', e.target.value)} id="input-contact" />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <FormControl fullWidth size="small" error={!!errors.areaId}>
              <InputLabel>Area *</InputLabel>
              <Select value={form.areaId} label="Area *" onChange={e => set('areaId', e.target.value)} id="select-shop-area-form">
                {activeAreas.map(a => <MenuItem key={a.id} value={a.id}>{a.name}</MenuItem>)}
              </Select>
              {errors.areaId && <FormHelperText>{errors.areaId}</FormHelperText>}
            </FormControl>
            <FormControl fullWidth size="small" error={!!errors.roadId}>
              <InputLabel>Road *</InputLabel>
              <Select value={form.roadId} label="Road *" onChange={e => set('roadId', e.target.value)} disabled={!form.areaId} id="select-shop-road-form">
                {filteredRoads.map(r => <MenuItem key={r.id} value={r.id}>{r.name}</MenuItem>)}
              </Select>
              {errors.roadId && <FormHelperText>{errors.roadId}</FormHelperText>}
            </FormControl>
          </Stack>
          <TextField fullWidth label="Address" value={form.address} onChange={e => set('address', e.target.value)} multiline rows={2} id="input-address" />
          {editShop && (
            <FormControl fullWidth size="small">
              <InputLabel>Status</InputLabel>
              <Select value={form.status} label="Status" onChange={e => set('status', e.target.value)} id="select-shop-status">
                <MenuItem value="Active">Active</MenuItem>
                <MenuItem value="Inactive">Inactive</MenuItem>
              </Select>
            </FormControl>
          )}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} variant="outlined">Cancel</Button>
        <Button onClick={handleSave} variant="contained" id="btn-save-shop">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ShopFormDialog;

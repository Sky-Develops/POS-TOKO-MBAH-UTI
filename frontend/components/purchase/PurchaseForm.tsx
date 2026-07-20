'use client';
import React, { useState } from 'react';
import { PurchaseItem } from '@/services/mock/purchase';
import SupplierSelector from './SupplierSelector';
import PurchaseItemTable from './PurchaseItemTable';

interface PurchaseFormData {
  supplierId: string;
  supplierName: string;
  date: string;
  note: string;
  items: PurchaseItem[];
}

interface Props {
  onSubmit: (data: PurchaseFormData, asDraft: boolean) => void;
  loading?: boolean;
}

export default function PurchaseForm({ onSubmit, loading = false }: Props) {
  const [form, setForm] = useState<PurchaseFormData>({
    supplierId: '', supplierName: '',
    date: new Date().toISOString().split('T')[0],
    note: '', items: [],
  });
  const [newItem, setNewItem] = useState({ itemName: '', qty: 1, buyPrice: 0 });
  const [err, setErr] = useState('');

  const addItem = () => {
    if (!newItem.itemName || newItem.buyPrice <= 0) { setErr('Nama dan harga item wajib diisi'); return; }
    const item: PurchaseItem = { id: `pi-${Date.now()}`, ...newItem, subtotal: newItem.qty * newItem.buyPrice };
    setForm((p) => ({ ...p, items: [...p.items, item] }));
    setNewItem({ itemName: '', qty: 1, buyPrice: 0 });
    setErr('');
  };

  const removeItem = (id: string) => setForm((p) => ({ ...p, items: p.items.filter((i) => i.id !== id) }));

  const total = form.items.reduce((s, i) => s + i.subtotal, 0);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Supplier *</label>
          <SupplierSelector
            value={form.supplierId}
            onChange={(id, name) => setForm((p) => ({ ...p, supplierId: id, supplierName: name }))}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
          <input type="date" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Catatan</label>
          <input type="text" value={form.note} onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))}
            placeholder="Catatan (opsional)"
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5 space-y-3">
        <h3 className="font-semibold text-gray-800 text-sm">Tambah Item</h3>
        <input type="text" value={newItem.itemName} onChange={(e) => setNewItem((p) => ({ ...p, itemName: e.target.value }))}
          placeholder="Nama barang" className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm" />
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Qty</label>
            <input type="number" min="1" value={newItem.qty} onChange={(e) => setNewItem((p) => ({ ...p, qty: Number(e.target.value) }))}
              className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Harga Kulak (Rp)</label>
            <input type="number" min="0" value={newItem.buyPrice} onChange={(e) => setNewItem((p) => ({ ...p, buyPrice: Number(e.target.value) }))}
              className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm" />
          </div>
        </div>
        {err && <p className="text-xs text-red-500">{err}</p>}
        <button type="button" onClick={addItem} className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-2 rounded-xl text-sm transition">
          + Tambah Item
        </button>

        {form.items.length > 0 && (
          <div className="pt-2">
            <PurchaseItemTable items={form.items} />
            <div className="flex justify-end mt-2">
              <span className="text-sm text-gray-500 mr-2">Total:</span>
              <span className="font-bold text-gray-900">Rp {total.toLocaleString('id-ID')}</span>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" disabled={loading} onClick={() => onSubmit(form, true)}
          className="flex-1 bg-gray-100 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-200 transition disabled:opacity-50">
          Simpan Draft
        </button>
        <button type="button" disabled={loading || !form.supplierId || form.items.length === 0} onClick={() => onSubmit(form, false)}
          className="flex-[2] bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-50">
          {loading ? 'Menyimpan...' : 'Submit PO'}
        </button>
      </div>
    </div>
  );
}

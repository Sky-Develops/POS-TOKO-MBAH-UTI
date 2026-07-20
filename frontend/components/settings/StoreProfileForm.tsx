'use client';
import React, { useState } from 'react';
import { StoreProfile } from '@/services/mock/settings';

interface Props {
  initial: StoreProfile;
  onSubmit: (data: StoreProfile) => void;
  loading?: boolean;
}

export default function StoreProfileForm({ initial, onSubmit, loading = false }: Props) {
  const [form, setForm] = useState<StoreProfile>(initial);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Toko *</label>
        <input type="text" name="name" value={form.name} onChange={handleChange} required
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Telepon *</label>
        <input type="tel" name="phone" value={form.phone} onChange={handleChange} required
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
        <textarea name="address" value={form.address} onChange={handleChange} rows={3}
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 resize-none" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Footer Struk</label>
        <textarea name="receiptFooter" value={form.receiptFooter} onChange={handleChange} rows={2}
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 resize-none" />
      </div>

      <button type="submit" disabled={loading}
        className="w-full bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition disabled:opacity-50 mt-4">
        {loading ? 'Menyimpan...' : 'Simpan Profil'}
      </button>
    </form>
  );
}

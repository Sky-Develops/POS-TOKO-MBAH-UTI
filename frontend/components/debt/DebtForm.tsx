'use client';
import React, { useState } from 'react';
import { DebtCustomer } from '@/services/mock/debt';

type FormData = Omit<DebtCustomer, 'id' | 'remainingDebt' | 'status'>;

interface Props {
  onSubmit: (data: FormData) => void;
  loading?: boolean;
}

export default function DebtForm({ onSubmit, loading = false }: Props) {
  const [form, setForm] = useState<Partial<FormData>>({
    debtDate: new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormData, string>> = {};
    if (!form.name) errs.name = 'Nama pelanggan wajib diisi';
    if (!form.phone) errs.phone = 'Nomor HP wajib diisi';
    if (!form.totalDebt || Number(form.totalDebt) <= 0) errs.totalDebt = 'Nominal hutang tidak valid';
    if (!form.dueDate) errs.dueDate = 'Tanggal jatuh tempo wajib diisi';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    // Convert string to number for totalDebt
    const payload = {
      ...form,
      totalDebt: Number(form.totalDebt),
    } as FormData;
    
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Pelanggan *</label>
        <input
          type="text"
          name="name"
          value={form.name ?? ''}
          onChange={handleChange}
          placeholder="Nama lengkap"
          className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
            errors.name ? 'border-red-400' : 'border-gray-300'
          }`}
        />
        {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nomor HP *</label>
        <input
          type="tel"
          name="phone"
          value={form.phone ?? ''}
          onChange={handleChange}
          placeholder="08xxxxxxxxxx"
          className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
            errors.phone ? 'border-red-400' : 'border-gray-300'
          }`}
        />
        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
        <textarea
          name="address"
          value={form.address ?? ''}
          onChange={handleChange}
          placeholder="Alamat lengkap (opsional)"
          rows={2}
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nominal Hutang (Rp) *</label>
        <input
          type="number"
          name="totalDebt"
          value={form.totalDebt ?? ''}
          onChange={handleChange}
          placeholder="100000"
          className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
            errors.totalDebt ? 'border-red-400' : 'border-gray-300'
          }`}
        />
        {errors.totalDebt && <p className="text-xs text-red-500 mt-1">{errors.totalDebt}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Hutang</label>
          <input
            type="date"
            name="debtDate"
            value={form.debtDate ?? ''}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Jatuh Tempo *</label>
          <input
            type="date"
            name="dueDate"
            value={form.dueDate ?? ''}
            onChange={handleChange}
            className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              errors.dueDate ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors.dueDate && <p className="text-xs text-red-500 mt-1">{errors.dueDate}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl mt-6 transition disabled:opacity-50"
      >
        {loading ? 'Menyimpan...' : 'Simpan Hutang'}
      </button>
    </form>
  );
}

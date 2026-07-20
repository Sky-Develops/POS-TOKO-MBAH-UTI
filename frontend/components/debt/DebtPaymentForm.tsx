'use client';
import React, { useState } from 'react';

interface Props {
  remainingDebt: number;
  onSubmit: (data: { amount: number; method: 'CASH' | 'TRANSFER' | 'QRIS'; note: string }) => void;
  loading?: boolean;
}

export default function DebtPaymentForm({ remainingDebt, onSubmit, loading = false }: Props) {
  const [form, setForm] = useState({
    amount: remainingDebt.toString(),
    method: 'CASH' as const,
    note: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(form.amount);
    
    if (amount <= 0) {
      setError('Nominal harus lebih dari 0');
      return;
    }
    if (amount > remainingDebt) {
      setError('Nominal melebihi sisa hutang');
      return;
    }

    setError('');
    onSubmit({ ...form, amount });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
      <h3 className="font-bold text-gray-900 border-b border-gray-100 pb-2">Form Pembayaran</h3>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Nominal Pembayaran (Rp)</label>
        <input
          type="number"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
            error ? 'border-red-400' : 'border-gray-300'
          }`}
        />
        {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        
        <div className="flex gap-2 mt-2">
          <button
            type="button"
            onClick={() => setForm({ ...form, amount: remainingDebt.toString() })}
            className="text-xs font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full hover:bg-blue-100"
          >
            Bayar Penuh
          </button>
          <button
            type="button"
            onClick={() => setForm({ ...form, amount: (remainingDebt / 2).toString() })}
            className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full hover:bg-gray-200"
          >
            Bayar 50%
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Metode Pembayaran</label>
        <div className="grid grid-cols-3 gap-2">
          {(['CASH', 'TRANSFER', 'QRIS'] as const).map((method) => (
            <button
              key={method}
              type="button"
              onClick={() => setForm({ ...form, method })}
              className={`py-2 text-xs font-bold rounded-xl border transition ${
                form.method === method
                  ? 'bg-blue-50 border-blue-500 text-blue-700'
                  : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
              }`}
            >
              {method}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Catatan</label>
        <input
          type="text"
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
          placeholder="Catatan tambahan (opsional)"
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading || remainingDebt === 0}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl mt-4 transition disabled:opacity-50"
      >
        {loading ? 'Memproses...' : 'Proses Pembayaran'}
      </button>
    </form>
  );
}

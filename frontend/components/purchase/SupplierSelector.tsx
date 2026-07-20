'use client';
import React, { useState } from 'react';
import { mockSuppliers } from '@/services/mock/supplier';

interface Props {
  value: string;
  onChange: (supplierId: string, supplierName: string) => void;
}

export default function SupplierSelector({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);

  const selected = mockSuppliers.find((s) => s.id === value);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-left focus:outline-none focus:ring-2 focus:ring-blue-500 flex justify-between items-center"
      >
        <span className={selected ? 'text-gray-900' : 'text-gray-400'}>
          {selected ? `${selected.name} — ${selected.company}` : 'Pilih Supplier...'}
        </span>
        <span className="text-gray-400">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="absolute z-20 top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
          {mockSuppliers.filter((s) => s.status === 'ACTIVE').map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => { onChange(s.id, s.name); setOpen(false); }}
              className={`w-full text-left px-4 py-3 text-sm hover:bg-blue-50 border-b border-gray-50 last:border-0 transition ${s.id === value ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-800'}`}
            >
              <p className="font-medium">{s.name}</p>
              <p className="text-xs text-gray-500">{s.company} · {s.phone}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

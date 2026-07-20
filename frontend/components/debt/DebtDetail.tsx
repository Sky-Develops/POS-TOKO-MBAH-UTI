'use client';
import React from 'react';
import { DebtCustomer } from '@/services/mock/debt';
import DebtStatusBadge from './DebtStatusBadge';

interface Props {
  debt: DebtCustomer;
}

const ROWS: { label: string; key: keyof DebtCustomer }[] = [
  { label: 'Nama', key: 'name' },
  { label: 'Nomor HP', key: 'phone' },
  { label: 'Alamat', key: 'address' },
  { label: 'Tanggal Hutang', key: 'debtDate' },
  { label: 'Jatuh Tempo', key: 'dueDate' },
];

export default function DebtDetail({ debt }: Props) {
  const paidPercent = Math.round(((debt.totalDebt - debt.remainingDebt) / debt.totalDebt) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">{debt.name}</h2>
        <DebtStatusBadge status={debt.status} />
      </div>

      <div>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>Progres Pembayaran</span>
          <span>{paidPercent}%</span>
        </div>
        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              debt.status === 'LUNAS' ? 'bg-green-500' : 'bg-blue-500'
            }`}
            style={{ width: `${paidPercent}%` }}
          />
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm">
        <div className="col-span-2 grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl">
           <div>
             <dt className="text-xs text-gray-500 mb-0.5">Total Hutang</dt>
             <dd className="font-semibold text-gray-900">Rp {debt.totalDebt.toLocaleString('id-ID')}</dd>
           </div>
           <div>
             <dt className="text-xs text-red-500 mb-0.5">Sisa Hutang</dt>
             <dd className="font-bold text-red-600 text-base">Rp {debt.remainingDebt.toLocaleString('id-ID')}</dd>
           </div>
        </div>
      
        {ROWS.map(({ label, key }) => (
          <React.Fragment key={key}>
            <dt className="text-gray-500 font-medium">{label}</dt>
            <dd className="text-gray-900">{String(debt[key] || '-')}</dd>
          </React.Fragment>
        ))}
      </dl>

      <div className="flex gap-3 pt-2">
        <a
          href={`tel:${debt.phone}`}
          className="flex-1 text-center bg-gray-100 text-gray-700 text-sm py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition"
        >
          Telepon
        </a>
        <a
          href={`https://wa.me/62${debt.phone.slice(1)}`}
          target="_blank"
          rel="noreferrer"
          className="flex-1 text-center bg-green-500 text-white text-sm py-2.5 rounded-xl font-semibold hover:bg-green-600 transition"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}

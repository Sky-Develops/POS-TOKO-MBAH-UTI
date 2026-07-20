'use client';
import React from 'react';
import { SupplierCredit, PaymentHistory } from '@/services/mock/supplier';

interface Props {
  credit: SupplierCredit;
  history: PaymentHistory[];
}

const STATUS_STYLE: Record<SupplierCredit['status'], string> = {
  LUNAS: 'bg-green-100 text-green-700',
  JATUH_TEMPO: 'bg-yellow-100 text-yellow-700',
  OVERDUE: 'bg-red-100 text-red-800 font-bold',
};

export default function SupplierCreditDetail({ credit, history }: Props) {
  const paidPercent = Math.round((credit.paidAmount / credit.totalDebt) * 100);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-sm p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-gray-900">{credit.supplierName}</h3>
          <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_STYLE[credit.status]}`}>
            {credit.status.replace('_', ' ')}
          </span>
        </div>

        {/* Payment progress */}
        <div>
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Sudah Dibayar</span>
            <span>{paidPercent}%</span>
          </div>
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all"
              style={{ width: `${paidPercent}%` }}
            />
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm">
          <dt className="text-gray-500">Total Hutang</dt>
          <dd className="font-semibold">Rp {credit.totalDebt.toLocaleString('id-ID')}</dd>

          <dt className="text-gray-500">Sudah Dibayar</dt>
          <dd className="font-semibold text-green-600">Rp {credit.paidAmount.toLocaleString('id-ID')}</dd>

          <dt className="text-gray-500">Sisa Hutang</dt>
          <dd className="font-bold text-red-600">Rp {credit.remainingDebt.toLocaleString('id-ID')}</dd>

          <dt className="text-gray-500">Jatuh Tempo</dt>
          <dd className="font-semibold">{credit.dueDate}</dd>
        </dl>
      </div>

      {/* Payment history */}
      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h4 className="font-semibold text-gray-700 mb-3 text-sm">Riwayat Pembayaran</h4>
        {history.length === 0 ? (
          <p className="text-gray-400 text-sm">Belum ada riwayat pembayaran.</p>
        ) : (
          <ul className="space-y-2">
            {history.map((h) => (
              <li key={h.id} className="flex items-center justify-between text-sm border-b border-gray-50 pb-2">
                <div>
                  <p className="font-medium text-gray-800">
                    Rp {h.amount.toLocaleString('id-ID')}
                  </p>
                  {h.note && <p className="text-xs text-gray-400">{h.note}</p>}
                </div>
                <span className="text-gray-400 text-xs">{h.date}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

'use client';
import React from 'react';
import { SupplierCredit } from '@/services/mock/supplier';

interface Props {
  credits: SupplierCredit[];
}

const STATUS_STYLE: Record<SupplierCredit['status'], string> = {
  LUNAS: 'bg-green-100 text-green-700',
  JATUH_TEMPO: 'bg-yellow-100 text-yellow-700',
  OVERDUE: 'bg-red-100 text-red-700 font-bold',
};

export default function SupplierCreditTable({ credits }: Props) {
  if (credits.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center text-gray-400 text-sm">
        Tidak ada hutang supplier.
      </div>
    );
  }

  const totalRemaining = credits
    .filter((c) => c.status !== 'LUNAS')
    .reduce((sum, c) => sum + c.remainingDebt, 0);

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-xl shadow-sm">
        <table className="min-w-full bg-white text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-4 py-3 text-left">Supplier</th>
              <th className="px-4 py-3 text-right">Total Hutang</th>
              <th className="px-4 py-3 text-right">Sisa</th>
              <th className="px-4 py-3 text-left">Jatuh Tempo</th>
              <th className="px-4 py-3 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {credits.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium text-gray-900">{c.supplierName}</td>
                <td className="px-4 py-3 text-right text-gray-600">
                  Rp {c.totalDebt.toLocaleString('id-ID')}
                </td>
                <td className="px-4 py-3 text-right font-semibold text-red-600">
                  Rp {c.remainingDebt.toLocaleString('id-ID')}
                </td>
                <td className="px-4 py-3 text-gray-500">{c.dueDate}</td>
                <td className="px-4 py-3 text-center">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${STATUS_STYLE[c.status]}`}>
                    {c.status.replace('_', ' ')}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalRemaining > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex justify-between">
          <span className="text-sm font-medium text-red-700">Total Hutang Belum Lunas</span>
          <span className="text-lg font-bold text-red-700">
            Rp {totalRemaining.toLocaleString('id-ID')}
          </span>
        </div>
      )}
    </div>
  );
}

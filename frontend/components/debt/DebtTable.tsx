'use client';
import React from 'react';
import { DebtCustomer } from '@/services/mock/debt';
import { useRouter } from 'next/navigation';
import DebtStatusBadge from './DebtStatusBadge';

interface Props {
  debts: DebtCustomer[];
}

export default function DebtTable({ debts }: Props) {
  const router = useRouter();

  if (debts.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center text-gray-400 text-sm">
        Tidak ada data hutang pelanggan.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl shadow-sm">
      <table className="min-w-full bg-white text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-3 text-left">Pelanggan</th>
            <th className="px-4 py-3 text-left">Telepon</th>
            <th className="px-4 py-3 text-right">Total Hutang</th>
            <th className="px-4 py-3 text-right">Sisa Hutang</th>
            <th className="px-4 py-3 text-left">Jatuh Tempo</th>
            <th className="px-4 py-3 text-center">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {debts.map((d) => (
            <tr
              key={d.id}
              className="hover:bg-blue-50 cursor-pointer transition-colors"
              onClick={() => router.push(`/debt/detail?id=${d.id}`)}
            >
              <td className="px-4 py-3 font-medium text-gray-900">{d.name}</td>
              <td className="px-4 py-3 text-gray-500">{d.phone}</td>
              <td className="px-4 py-3 text-right text-gray-500">
                Rp {d.totalDebt.toLocaleString('id-ID')}
              </td>
              <td className="px-4 py-3 text-right font-semibold text-red-600">
                Rp {d.remainingDebt.toLocaleString('id-ID')}
              </td>
              <td className="px-4 py-3 text-gray-700">{d.dueDate}</td>
              <td className="px-4 py-3 text-center">
                <DebtStatusBadge status={d.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

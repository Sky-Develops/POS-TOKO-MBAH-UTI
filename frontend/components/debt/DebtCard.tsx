'use client';
import React from 'react';
import { DebtCustomer } from '@/services/mock/debt';
import { useRouter } from 'next/navigation';
import DebtStatusBadge from './DebtStatusBadge';

interface Props {
  debt: DebtCustomer;
}

export default function DebtCard({ debt }: Props) {
  const router = useRouter();

  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 cursor-pointer hover:shadow-md active:scale-[0.98] transition-all"
      onClick={() => router.push(`/debt/detail?id=${debt.id}`)}
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-gray-900 text-base truncate pr-2">{debt.name}</h3>
        <DebtStatusBadge status={debt.status} />
      </div>
      
      <p className="text-xs text-gray-500 mb-3">{debt.phone}</p>

      <div className="flex justify-between items-end mt-2 pt-3 border-t border-gray-50">
        <div>
          <p className="text-xs text-gray-400">Sisa Hutang</p>
          <p className="font-bold text-red-600 text-lg">Rp {debt.remainingDebt.toLocaleString('id-ID')}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Jatuh Tempo</p>
          <p className="font-semibold text-gray-800 text-sm">{debt.dueDate}</p>
        </div>
      </div>
    </div>
  );
}

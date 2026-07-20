'use client';
import React from 'react';
import { DebtReminder } from '@/services/mock/debt';
import { useRouter } from 'next/navigation';

interface Props {
  reminders: DebtReminder[];
}

const TYPE_BADGE: Record<DebtReminder['type'], string> = {
  H7: 'bg-yellow-100 text-yellow-700',
  H3: 'bg-orange-100 text-orange-700',
  H1: 'bg-red-100 text-red-700',
  HARI_H: 'bg-red-100 text-red-800 font-bold',
  OVERDUE: 'bg-red-200 text-red-900 font-bold',
};

export default function DebtReminderTable({ reminders }: Props) {
  const router = useRouter();

  if (reminders.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center text-gray-400 text-sm">
        Tidak ada pelanggan yang mendekati jatuh tempo.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl shadow-sm">
      <table className="min-w-full bg-white text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-3 text-left">Pelanggan</th>
            <th className="px-4 py-3 text-left">Jatuh Tempo</th>
            <th className="px-4 py-3 text-right">Tagihan</th>
            <th className="px-4 py-3 text-center">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {reminders.map((r) => (
            <tr 
              key={r.id} 
              className="hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push(`/debt/detail?id=${r.debtId}`)}
            >
              <td className="px-4 py-3">
                <p className="font-medium text-gray-900">{r.customerName}</p>
                <p className="text-xs text-gray-500">{r.phone}</p>
              </td>
              <td className="px-4 py-3 text-gray-500">{r.dueDate}</td>
              <td className="px-4 py-3 text-right font-semibold text-red-600">
                Rp {r.amount.toLocaleString('id-ID')}
              </td>
              <td className="px-4 py-3 text-center">
                <span className={`text-xs px-2 py-0.5 rounded-full ${TYPE_BADGE[r.type]}`}>
                  {r.type.replace('_', ' ')}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

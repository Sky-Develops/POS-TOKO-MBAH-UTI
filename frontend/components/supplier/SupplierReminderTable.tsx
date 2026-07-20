'use client';
import React from 'react';
import { SupplierReminder } from '@/services/mock/supplier';

interface Props {
  reminders: SupplierReminder[];
}

const TYPE_BADGE: Record<SupplierReminder['reminderType'], string> = {
  H7: 'bg-yellow-100 text-yellow-700',
  H3: 'bg-orange-100 text-orange-700',
  H1: 'bg-red-100 text-red-700',
  OVERDUE: 'bg-red-200 text-red-900 font-bold',
};

export default function SupplierReminderTable({ reminders }: Props) {
  if (reminders.length === 0) {
    return (
      <div className="bg-white rounded-xl p-8 text-center text-gray-400 text-sm">
        Tidak ada tagihan mendekati jatuh tempo.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl shadow-sm">
      <table className="min-w-full bg-white text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-3 text-left">Supplier</th>
            <th className="px-4 py-3 text-left">Jatuh Tempo</th>
            <th className="px-4 py-3 text-right">Tagihan</th>
            <th className="px-4 py-3 text-center">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {reminders.map((r) => (
            <tr key={r.id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium text-gray-900">{r.supplierName}</td>
              <td className="px-4 py-3 text-gray-500">{r.dueDate}</td>
              <td className="px-4 py-3 text-right font-semibold">
                Rp {r.amount.toLocaleString('id-ID')}
              </td>
              <td className="px-4 py-3 text-center">
                <span className={`text-xs px-2 py-0.5 rounded-full ${TYPE_BADGE[r.reminderType]}`}>
                  {r.reminderType}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

'use client';
import React from 'react';
import { SupplierReminder } from '@/services/mock/supplier';

interface Props {
  reminder: SupplierReminder;
}

const TYPE_CONFIG: Record<
  SupplierReminder['reminderType'],
  { label: string; style: string; icon: string }
> = {
  H7: { label: 'Jatuh tempo 7 hari', style: 'bg-yellow-50 border-yellow-300 text-yellow-800', icon: '🕐' },
  H3: { label: 'Jatuh tempo 3 hari', style: 'bg-orange-50 border-orange-300 text-orange-800', icon: '⚠️' },
  H1: { label: 'Jatuh tempo besok!', style: 'bg-red-50 border-red-400 text-red-800', icon: '🔴' },
  OVERDUE: { label: 'OVERDUE', style: 'bg-red-100 border-red-600 text-red-900', icon: '❗' },
};

export default function SupplierReminderCard({ reminder }: Props) {
  const config = TYPE_CONFIG[reminder.reminderType];

  return (
    <div className={`rounded-2xl border-2 p-4 ${config.style}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-wide flex items-center gap-1">
          {config.icon} {config.label}
        </span>
        <span className="text-xs font-medium">{reminder.dueDate}</span>
      </div>
      <p className="font-semibold text-sm">{reminder.supplierName}</p>
      <p className="text-xl font-bold mt-1">
        Rp {reminder.amount.toLocaleString('id-ID')}
      </p>
    </div>
  );
}

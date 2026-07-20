'use client';
import React from 'react';
import { DebtReminder } from '@/services/mock/debt';
import { useRouter } from 'next/navigation';

interface Props {
  reminder: DebtReminder;
}

const TYPE_CONFIG: Record<
  DebtReminder['type'],
  { label: string; style: string; icon: string }
> = {
  H7: { label: 'Jatuh tempo 7 hari', style: 'bg-yellow-50 border-yellow-300 text-yellow-800', icon: '🕐' },
  H3: { label: 'Jatuh tempo 3 hari', style: 'bg-orange-50 border-orange-300 text-orange-800', icon: '⚠️' },
  H1: { label: 'Jatuh tempo besok!', style: 'bg-red-50 border-red-400 text-red-800', icon: '🔴' },
  HARI_H: { label: 'Jatuh tempo HARI INI', style: 'bg-red-100 border-red-500 text-red-900', icon: '‼️' },
  OVERDUE: { label: 'OVERDUE', style: 'bg-red-200 border-red-600 text-red-900', icon: '❗' },
};

export default function DebtReminderCard({ reminder }: Props) {
  const router = useRouter();
  const config = TYPE_CONFIG[reminder.type];

  return (
    <div 
      className={`rounded-2xl border-2 p-4 cursor-pointer hover:shadow-md transition ${config.style}`}
      onClick={() => router.push(`/debt/detail?id=${reminder.debtId}`)}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold uppercase tracking-wide flex items-center gap-1">
          {config.icon} {config.label}
        </span>
        <span className="text-xs font-medium">{reminder.dueDate}</span>
      </div>
      <p className="font-semibold text-sm">{reminder.customerName}</p>
      <p className="text-xs mt-0.5 opacity-80">{reminder.phone}</p>
      <p className="text-xl font-bold mt-2">
        Rp {reminder.amount.toLocaleString('id-ID')}
      </p>
    </div>
  );
}

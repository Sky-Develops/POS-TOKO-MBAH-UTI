'use client';
import React from 'react';
import { DebtStatus } from '@/services/mock/debt';

const STATUS_CONFIG: Record<DebtStatus, { label: string; style: string }> = {
  BELUM_LUNAS: { label: 'Belum Lunas', style: 'bg-red-100 text-red-700' },
  SEBAGIAN: { label: 'Sebagian', style: 'bg-yellow-100 text-yellow-700' },
  LUNAS: { label: 'Lunas', style: 'bg-green-100 text-green-700' },
  OVERDUE: { label: 'Overdue', style: 'bg-red-200 text-red-900 font-bold' },
};

export default function DebtStatusBadge({ status }: { status: DebtStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${config.style}`}>
      {config.label}
    </span>
  );
}

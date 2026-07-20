'use client';
import React from 'react';
import { PurchaseStatus } from '@/services/mock/purchase';

const CONFIG: Record<PurchaseStatus, { label: string; style: string }> = {
  DRAFT: { label: 'Draft', style: 'bg-gray-100 text-gray-600' },
  ORDERED: { label: 'Dipesan', style: 'bg-blue-100 text-blue-700' },
  RECEIVED: { label: 'Diterima', style: 'bg-purple-100 text-purple-700' },
  COMPLETED: { label: 'Selesai', style: 'bg-green-100 text-green-700' },
  CANCELLED: { label: 'Dibatalkan', style: 'bg-red-100 text-red-600' },
};

export default function PurchaseStatusBadge({ status }: { status: PurchaseStatus }) {
  const c = CONFIG[status];
  return <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.style}`}>{c.label}</span>;
}

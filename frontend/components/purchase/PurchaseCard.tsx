'use client';
import React from 'react';
import { Purchase } from '@/services/mock/purchase';
import { useRouter } from 'next/navigation';
import PurchaseStatusBadge from './PurchaseStatusBadge';

interface Props { purchase: Purchase; }

export default function PurchaseCard({ purchase }: Props) {
  const router = useRouter();
  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 cursor-pointer hover:shadow-md active:scale-[0.98] transition-all"
      onClick={() => router.push(`/purchase/detail?id=${purchase.id}`)}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <p className="font-bold text-gray-900 text-sm">{purchase.purchaseNo}</p>
          <p className="text-xs text-gray-500">{purchase.supplierName}</p>
        </div>
        <PurchaseStatusBadge status={purchase.status} />
      </div>
      <div className="flex justify-between items-end mt-3 pt-3 border-t border-gray-50 text-sm">
        <div>
          <p className="text-xs text-gray-400">Tanggal</p>
          <p className="font-medium text-gray-700">{purchase.date}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400">Total</p>
          <p className="font-bold text-gray-900">Rp {purchase.total.toLocaleString('id-ID')}</p>
        </div>
      </div>
    </div>
  );
}

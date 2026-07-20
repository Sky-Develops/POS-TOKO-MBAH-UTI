'use client';
import React from 'react';
import { Purchase } from '@/services/mock/purchase';
import PurchaseStatusBadge from './PurchaseStatusBadge';
import PurchaseItemTable from './PurchaseItemTable';
import Link from 'next/link';

interface Props { purchase: Purchase; }

export default function PurchaseDetail({ purchase }: Props) {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-sm p-5 space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-bold text-gray-900 text-base">{purchase.purchaseNo}</p>
            <p className="text-sm text-gray-500 mt-0.5">{purchase.supplierName}</p>
          </div>
          <PurchaseStatusBadge status={purchase.status} />
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
          <dt className="text-gray-500">Tanggal</dt>
          <dd className="font-medium">{purchase.date}</dd>
          {purchase.note && <>
            <dt className="text-gray-500">Catatan</dt>
            <dd className="font-medium">{purchase.note}</dd>
          </>}
        </dl>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h3 className="font-semibold text-gray-800 mb-3 text-sm">Daftar Item</h3>
        <PurchaseItemTable items={purchase.items} />
      </div>

      <div className="bg-blue-600 rounded-2xl p-4 text-white flex justify-between items-center">
        <span className="font-medium text-blue-100">Total Pembelian</span>
        <span className="text-xl font-bold">Rp {purchase.total.toLocaleString('id-ID')}</span>
      </div>

      {purchase.status === 'DRAFT' && (
        <Link href={`/purchase/create?edit=${purchase.id}`} className="block text-center bg-white border border-blue-500 text-blue-600 font-semibold py-3 rounded-xl hover:bg-blue-50 transition">
          Edit Draft
        </Link>
      )}
    </div>
  );
}

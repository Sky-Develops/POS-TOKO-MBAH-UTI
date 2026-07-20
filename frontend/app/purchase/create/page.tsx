'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import PurchaseForm from '@/components/purchase/PurchaseForm';
import { mockPurchases } from '@/services/mock/purchase';

export default function PurchaseCreatePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const handleSubmit = async (data: any, asDraft: boolean) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const newPO = {
      ...data,
      id: `po-${Date.now()}`,
      purchaseNo: `PO-${new Date().toISOString().slice(0,10).replace(/-/g,'')}-${String(mockPurchases.length + 1).padStart(3,'0')}`,
      status: asDraft ? 'DRAFT' : 'ORDERED',
      total: data.items.reduce((s: number, i: any) => s + i.subtotal, 0),
    };
    mockPurchases.unshift(newPO);
    setLoading(false);
    setSuccess(asDraft ? 'Draft disimpan!' : 'Purchase Order berhasil dibuat!');
    setTimeout(() => router.push('/purchase'), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Buat Purchase Order</h1>
      </div>
      <div className="px-4 py-4">
        {success ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm text-center">
            ✅ {success} Mengalihkan...
          </div>
        ) : (
          <PurchaseForm onSubmit={handleSubmit} loading={loading} />
        )}
      </div>
    </div>
  );
}

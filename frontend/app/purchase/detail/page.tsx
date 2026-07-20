'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Purchase, purchaseMockService } from '@/services/mock/purchase';
import PurchaseDetail from '@/components/purchase/PurchaseDetail';

export default function PurchaseDetailPage() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get('id') ?? '';
  const [purchase, setPurchase] = useState<Purchase | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    purchaseMockService.getPurchaseById(id).then((d) => { setPurchase(d ?? null); setLoading(false); });
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Detail Purchase Order</h1>
      </div>
      <div className="px-4 py-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : purchase ? (
          <PurchaseDetail purchase={purchase} />
        ) : (
          <p className="text-center text-gray-400 py-10">Purchase order tidak ditemukan.</p>
        )}
      </div>
    </div>
  );
}

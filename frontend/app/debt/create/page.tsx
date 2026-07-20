'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import DebtForm from '@/components/debt/DebtForm';
import { mockDebts } from '@/services/mock/debt';

export default function DebtCreatePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data: any) => {
    setLoading(true);
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 800));
    
    // Mock save
    mockDebts.unshift({
      ...data,
      id: `dbt-${Date.now()}`,
      remainingDebt: data.totalDebt,
      status: 'BELUM_LUNAS',
    });
    
    setLoading(false);
    setSuccess(true);
    setTimeout(() => router.push('/debt'), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3 sticky top-0 z-10">
        <button onClick={() => router.back()} className="text-gray-500 hover:text-gray-900 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Catat Hutang Baru</h1>
      </div>

      <div className="px-4 py-6">
        {success ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm text-center">
            ✅ Catatan hutang berhasil ditambahkan! Mengalihkan...
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <DebtForm onSubmit={handleSubmit} loading={loading} />
          </div>
        )}
      </div>
    </div>
  );
}

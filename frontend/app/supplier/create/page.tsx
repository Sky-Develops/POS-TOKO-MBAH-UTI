'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import SupplierForm from '@/components/supplier/SupplierForm';
import { mockSuppliers } from '@/services/mock/supplier';

export default function SupplierCreatePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data: Parameters<typeof SupplierForm>[0]['onSubmit'] extends (d: infer D) => void ? D : never) => {
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 800));
    // In real app: POST /api/v1/supplier
    // For mock: push to array (won't persist on page reload)
    mockSuppliers.push({
      ...data,
      id: `sup-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    });
    setLoading(false);
    setSuccess(true);
    setTimeout(() => router.push('/supplier'), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3">
        <button onClick={() => router.back()} className="text-gray-500 hover:text-gray-900 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Tambah Supplier</h1>
      </div>

      <div className="px-4 py-6">
        {success ? (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm text-center">
            ✅ Supplier berhasil ditambahkan! Mengalihkan...
          </div>
        ) : (
          <SupplierForm
            onSubmit={handleSubmit}
            loading={loading}
            submitLabel="Tambah Supplier"
          />
        )}
      </div>
    </div>
  );
}

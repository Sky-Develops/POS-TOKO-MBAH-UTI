'use client';
import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Supplier, supplierMockService, mockSuppliers } from '@/services/mock/supplier';
import SupplierForm from '@/components/supplier/SupplierForm';

export default function SupplierEditPage() {
  const router = useRouter();
  const params = useSearchParams();
  const id = params.get('id') ?? '';

  const [supplier, setSupplier] = useState<Supplier | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    supplierMockService.getSupplierById(id).then((data) => {
      setSupplier(data ?? null);
      setLoading(false);
    });
  }, [id]);

  const handleSubmit = async (data: Omit<Supplier, 'id' | 'createdAt'>) => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 700));
    // Mock update in array
    const idx = mockSuppliers.findIndex((s) => s.id === id);
    if (idx !== -1) Object.assign(mockSuppliers[idx], data);
    setSaving(false);
    setSuccess(true);
    setTimeout(() => router.push(`/supplier/detail?id=${id}`), 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-100 px-4 pt-10 pb-4 flex items-center gap-3">
        <button onClick={() => router.back()} className="text-gray-500 text-lg">←</button>
        <h1 className="text-xl font-bold text-gray-900">Edit Supplier</h1>
      </div>

      <div className="px-4 py-4">
        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
        {!loading && !supplier && (
          <p className="text-gray-500 text-sm text-center py-10">Supplier tidak ditemukan.</p>
        )}
        {!loading && supplier && !success && (
          <SupplierForm
            initial={supplier}
            onSubmit={handleSubmit}
            loading={saving}
            submitLabel="Simpan Perubahan"
          />
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm text-center">
            ✅ Perubahan berhasil disimpan! Mengalihkan...
          </div>
        )}
      </div>
    </div>
  );
}

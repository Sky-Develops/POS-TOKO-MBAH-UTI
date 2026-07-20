'use client';
import React from 'react';
import { Supplier } from '@/services/mock/supplier';
import { useRouter } from 'next/navigation';

interface Props {
  supplier: Supplier;
}

const STATUS_STYLE: Record<Supplier['status'], string> = {
  ACTIVE: 'bg-green-100 text-green-700',
  INACTIVE: 'bg-gray-100 text-gray-500',
};

export default function SupplierCard({ supplier }: Props) {
  const router = useRouter();

  return (
    <div
      className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100 cursor-pointer hover:shadow-md active:scale-[0.98] transition-all"
      onClick={() => router.push(`/supplier/detail?id=${supplier.id}`)}
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-semibold text-gray-900 text-base">{supplier.name}</h3>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_STYLE[supplier.status]}`}>
          {supplier.status}
        </span>
      </div>
      <p className="text-sm text-gray-500">{supplier.company}</p>
      <p className="text-sm text-gray-400">{supplier.salesName}</p>
      <p className="text-sm text-blue-600 mt-2 font-medium">{supplier.phone}</p>
      {supplier.notes && (
        <p className="text-xs text-gray-400 mt-2 truncate">{supplier.notes}</p>
      )}
    </div>
  );
}

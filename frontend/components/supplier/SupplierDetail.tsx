'use client';
import React from 'react';
import { Supplier } from '@/services/mock/supplier';
import { useRouter } from 'next/navigation';

interface Props {
  supplier: Supplier;
}

const ROWS: { label: string; key: keyof Supplier }[] = [
  { label: 'Nama Supplier', key: 'name' },
  { label: 'Nama Sales', key: 'salesName' },
  { label: 'Perusahaan', key: 'company' },
  { label: 'Nomor Telepon', key: 'phone' },
  { label: 'Alamat', key: 'address' },
  { label: 'Catatan', key: 'notes' },
  { label: 'Status', key: 'status' },
  { label: 'Terdaftar', key: 'createdAt' },
];

export default function SupplierDetail({ supplier }: Props) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-900">{supplier.name}</h2>
        <button
          onClick={() => router.push(`/supplier/edit?id=${supplier.id}`)}
          className="text-sm text-blue-600 font-semibold hover:underline"
        >
          Edit
        </button>
      </div>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
        {ROWS.map(({ label, key }) =>
          supplier[key] ? (
            <React.Fragment key={key}>
              <dt className="text-gray-500 font-medium">{label}</dt>
              <dd className="text-gray-900">{String(supplier[key])}</dd>
            </React.Fragment>
          ) : null,
        )}
      </dl>
      <div className="flex gap-3 pt-2">
        <a
          href={`tel:${supplier.phone}`}
          className="flex-1 text-center bg-blue-600 text-white text-sm py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition"
        >
          Hubungi
        </a>
        <a
          href={`https://wa.me/62${supplier.phone.slice(1)}`}
          target="_blank"
          rel="noreferrer"
          className="flex-1 text-center bg-green-500 text-white text-sm py-2.5 rounded-xl font-semibold hover:bg-green-600 transition"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}

'use client';
import React from 'react';
import { Supplier } from '@/services/mock/supplier';
import { useRouter } from 'next/navigation';

interface Props {
  suppliers: Supplier[];
}

export default function SupplierTable({ suppliers }: Props) {
  const router = useRouter();

  return (
    <div className="overflow-x-auto rounded-xl shadow-sm">
      <table className="min-w-full bg-white text-sm">
        <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
          <tr>
            <th className="px-4 py-3 text-left">Nama</th>
            <th className="px-4 py-3 text-left">Perusahaan</th>
            <th className="px-4 py-3 text-left">Telepon</th>
            <th className="px-4 py-3 text-left">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {suppliers.map((s) => (
            <tr
              key={s.id}
              className="hover:bg-blue-50 cursor-pointer transition-colors"
              onClick={() => router.push(`/supplier/detail?id=${s.id}`)}
            >
              <td className="px-4 py-3 font-medium text-gray-900">{s.name}</td>
              <td className="px-4 py-3 text-gray-500">{s.company}</td>
              <td className="px-4 py-3 text-blue-600">{s.phone}</td>
              <td className="px-4 py-3">
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    s.status === 'ACTIVE'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {s.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

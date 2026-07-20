'use client';
import React, { useState } from 'react';
import { Supplier } from '@/services/mock/supplier';

type FormData = Omit<Supplier, 'id' | 'createdAt'>;

interface Props {
  initial?: Partial<FormData>;
  onSubmit: (data: FormData) => void;
  loading?: boolean;
  submitLabel?: string;
}

const FIELDS: { name: keyof FormData; label: string; placeholder: string; required?: boolean }[] = [
  { name: 'name', label: 'Nama Supplier', placeholder: 'Pak Budi', required: true },
  { name: 'salesName', label: 'Nama Sales', placeholder: 'Budi Santoso', required: true },
  { name: 'company', label: 'Nama Perusahaan', placeholder: 'CV Maju Jaya', required: true },
  { name: 'phone', label: 'Nomor Telepon', placeholder: '08xxxxxxxxxx', required: true },
  { name: 'address', label: 'Alamat', placeholder: 'Jl. Pahlawan No. 1', required: true },
];

export default function SupplierForm({
  initial = {},
  onSubmit,
  loading = false,
  submitLabel = 'Simpan',
}: Props) {
  const [form, setForm] = useState<Partial<FormData>>({
    status: 'ACTIVE',
    ...initial,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};
    FIELDS.filter((f) => f.required).forEach((f) => {
      if (!form[f.name]) newErrors[f.name] = `${f.label} wajib diisi`;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form as FormData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {FIELDS.map((field) => (
        <div key={field.name}>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <input
            type="text"
            name={field.name}
            value={(form[field.name] as string) ?? ''}
            onChange={handleChange}
            placeholder={field.placeholder}
            className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
              errors[field.name] ? 'border-red-400' : 'border-gray-300'
            }`}
          />
          {errors[field.name] && (
            <p className="text-xs text-red-500 mt-1">{errors[field.name]}</p>
          )}
        </div>
      ))}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Catatan</label>
        <textarea
          name="notes"
          value={form.notes ?? ''}
          onChange={handleChange}
          rows={3}
          placeholder="Catatan tambahan..."
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
        <select
          name="status"
          value={form.status ?? 'ACTIVE'}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Menyimpan...' : submitLabel}
      </button>
    </form>
  );
}

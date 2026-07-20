'use client';
import React, { useState } from 'react';
import { Member } from '@/services/mock/member';

type FormData = Omit<Member, 'id' | 'joinDate' | 'totalSpend' | 'totalPoint'>;

interface Props {
  initial?: Partial<FormData>;
  onSubmit: (data: FormData) => void;
  loading?: boolean;
  submitLabel?: string;
}

const FIELDS: { name: keyof FormData; label: string; placeholder: string; required?: boolean }[] = [
  { name: 'name', label: 'Nama Member', placeholder: 'Ibu Ratna', required: true },
  { name: 'phone', label: 'Nomor HP', placeholder: '08xxxxxxxxxx', required: true },
  { name: 'address', label: 'Alamat', placeholder: 'Jl. Melati No. 5, Semarang' },
];

export default function MemberForm({
  initial = {},
  onSubmit,
  loading = false,
  submitLabel = 'Simpan',
}: Props) {
  const [form, setForm] = useState<Partial<FormData>>({ isActive: true, ...initial });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = (): boolean => {
    const errs: Partial<Record<keyof FormData, string>> = {};
    FIELDS.filter((f) => f.required).forEach((f) => {
      if (!form[f.name]) errs[f.name] = `${f.label} wajib diisi`;
    });
    if (form.phone && !/^08\d{8,11}$/.test(form.phone)) {
      errs.phone = 'Format nomor HP tidak valid (contoh: 08123456789)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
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
          {field.name === 'address' ? (
            <textarea
              name={field.name}
              value={(form[field.name] as string) ?? ''}
              onChange={handleChange}
              placeholder={field.placeholder}
              rows={2}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          ) : (
            <input
              type={field.name === 'phone' ? 'tel' : 'text'}
              name={field.name}
              value={(form[field.name] as string) ?? ''}
              onChange={handleChange}
              placeholder={field.placeholder}
              className={`w-full border rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                errors[field.name] ? 'border-red-400' : 'border-gray-300'
              }`}
            />
          )}
          {errors[field.name] && (
            <p className="text-xs text-red-500 mt-1">{errors[field.name]}</p>
          )}
        </div>
      ))}

      <div className="flex items-center gap-3">
        <input
          id="isActive"
          type="checkbox"
          name="isActive"
          checked={form.isActive ?? true}
          onChange={handleChange}
          className="w-4 h-4 accent-blue-600"
        />
        <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
          Member Aktif
        </label>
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

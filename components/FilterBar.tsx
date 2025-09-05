
import React, { useState, FormEvent } from 'react';
import { FilterCriteria, Category, Unit } from '../types';

interface FilterBarProps {
  onFilter: (filters: FilterCriteria) => void;
  categories: Category[];
  units: Unit[];
}

const FilterBar: React.FC<FilterBarProps> = ({ onFilter, categories, units }) => {
  const [filters, setFilters] = useState<FilterCriteria>({
    q: '',
    kategori: '',
    unit: '',
    startDate: '',
    endDate: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onFilter(filters);
  };
  
  const handleReset = () => {
    // FIX: Explicitly type emptyFilters to match FilterCriteria
    const emptyFilters: FilterCriteria = { q: '', kategori: '', unit: '', startDate: '', endDate: '' };
    setFilters(emptyFilters);
    onFilter(emptyFilters);
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-4 border border-slate-200 rounded-lg bg-slate-50">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        {/* Search Input */}
        <div className="col-span-1 md:col-span-2 lg:col-span-4">
          <label htmlFor="q" className="block text-sm font-medium text-slate-600 mb-1">
            Cari Judul, Nomor, Tag, atau Isi Dokumen (OCR)
          </label>
          <input
            type="text"
            id="q"
            name="q"
            value={filters.q}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Masukkan kata kunci..."
          />
        </div>

        {/* Category & Unit Dropdowns */}
        <div>
          <label htmlFor="kategori" className="block text-sm font-medium text-slate-600 mb-1">Kategori</label>
          <select
            id="kategori"
            name="kategori"
            value={filters.kategori}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Semua Kategori</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="unit" className="block text-sm font-medium text-slate-600 mb-1">Unit</label>
          <select
            id="unit"
            name="unit"
            value={filters.unit}
            onChange={handleInputChange}
            className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="">Semua Unit</option>
            {units.map((unit) => (
              <option key={unit} value={unit}>{unit}</option>
            ))}
          </select>
        </div>

        {/* Date Range */}
        <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-slate-600 mb-1">Tanggal Dokumen Dari</label>
            <input type="date" name="startDate" id="startDate" value={filters.startDate} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        </div>
        <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-slate-600 mb-1">Sampai</label>
            <input type="date" name="endDate" id="endDate" value={filters.endDate} onChange={handleInputChange} className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"/>
        </div>

        {/* Action Buttons */}
        <div className="col-span-1 md:col-span-2 lg:col-span-4 flex justify-end space-x-3 mt-2">
            <button type="button" onClick={handleReset} className="px-4 py-2 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-100 transition">Reset</button>
            <button type="submit" className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md shadow hover:bg-blue-700 transition">Cari</button>
        </div>
      </div>
    </form>
  );
};

export default FilterBar;
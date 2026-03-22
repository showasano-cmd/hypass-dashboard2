"use client";

import { DECISIONS } from "@/lib/data";

interface FiltersProps {
  filterType: string;
  filterSubtype: string;
  onTypeChange: (val: string) => void;
  onSubtypeChange: (val: string) => void;
  search: string;
  onSearchChange: (val: string) => void;
}

export default function Filters({
  filterType,
  filterSubtype,
  onTypeChange,
  onSubtypeChange,
  search,
  onSearchChange,
}: FiltersProps) {
  const subtypes = Array.from(new Set(DECISIONS.map((d) => d.subtype))).sort();
  const types = ["TYPE_A", "TYPE_B", "TYPE_C", "TYPE_D"];

  return (
    <div className="flex flex-wrap gap-2 items-center">
      {/* Search */}
      <div className="relative flex-1 min-w-48">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">⌕</span>
        <input
          type="text"
          placeholder="Search name..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-8 pr-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent placeholder-slate-300"
        />
      </div>

      {/* Type filter */}
      <select
        value={filterType}
        onChange={(e) => onTypeChange(e.target.value)}
        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-700 cursor-pointer"
      >
        <option value="ALL">All Types</option>
        {types.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      {/* Subtype filter */}
      <select
        value={filterSubtype}
        onChange={(e) => onSubtypeChange(e.target.value)}
        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 text-slate-700 cursor-pointer"
      >
        <option value="ALL">All Subtypes</option>
        {subtypes.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}

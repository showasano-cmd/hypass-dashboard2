"use client";

import { useState, useMemo } from "react";
import { DECISIONS, Decision, DecisionType } from "@/lib/data";
import KPICards from "@/components/KPICards";
import Filters from "@/components/Filters";
import DecisionTable from "@/components/DecisionTable";
import DetailPanel from "@/components/DetailPanel";

export default function DashboardPage() {
  const [activeKPI, setActiveKPI] = useState<DecisionType | "ALL">("ALL");
  const [filterType, setFilterType] = useState("ALL");
  const [filterSubtype, setFilterSubtype] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Decision | null>(null);

  // Sync KPI card click with type filter
  const handleKPIFilter = (type: DecisionType | "ALL") => {
    setActiveKPI(type);
    setFilterType(type);
  };

  const handleTypeFilter = (val: string) => {
    setFilterType(val);
    setActiveKPI(val as DecisionType | "ALL");
  };

  const filtered = useMemo(() => {
    return DECISIONS.filter((d) => {
      if (filterType !== "ALL" && d.type !== filterType) return false;
      if (filterSubtype !== "ALL" && d.subtype !== filterSubtype) return false;
      if (search && !d.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    }).sort((a, b) => a.priority - b.priority);
  }, [filterType, filterSubtype, search]);

  const actionNeededCount = DECISIONS.filter((d) => d.type === "TYPE_C").length;

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-slate-900 rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-black">H</span>
            </div>
            <span className="font-black text-slate-900 tracking-tight text-lg">
              HYPASS Dashboard
            </span>
            <span className="hidden sm:inline text-xs text-slate-400 font-medium border border-slate-200 rounded px-2 py-0.5">
              Decision Interface
            </span>
          </div>
          <div className="flex items-center gap-3">
            {actionNeededCount > 0 && (
              <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 rounded-full px-3 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-bold text-red-700">
                  {actionNeededCount} Require Action
                </span>
              </div>
            )}
            <div className="text-xs text-slate-400">
              {new Date().toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* KPI Cards */}
        <KPICards decisions={DECISIONS} activeFilter={activeKPI} onFilter={handleKPIFilter} />

        {/* Table Card */}
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
          {/* Table Header */}
          <div className="px-4 sm:px-5 py-4 border-b border-slate-100 flex flex-wrap gap-3 items-center justify-between">
            <div>
              <h2 className="font-black text-slate-900 text-base">Decision Queue</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {filtered.length} of {DECISIONS.length} records · Sorted by priority
              </p>
            </div>
            <Filters
              filterType={filterType}
              filterSubtype={filterSubtype}
              onTypeChange={handleTypeFilter}
              onSubtypeChange={setFilterSubtype}
              search={search}
              onSearchChange={setSearch}
            />
          </div>

          {/* Table */}
          <DecisionTable
            decisions={filtered}
            selectedId={selected?.id ?? null}
            onSelect={setSelected}
          />
        </div>

        {/* Footer hint */}
        <p className="text-center text-xs text-slate-300 pb-4">
          Click any row to open the decision detail panel · Press Esc to close
        </p>
      </main>

      {/* Detail Panel */}
      <DetailPanel decision={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

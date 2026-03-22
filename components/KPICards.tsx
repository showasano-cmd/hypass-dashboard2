"use client";

import { Decision, DecisionType, TYPE_META } from "@/lib/data";

interface KPICardsProps {
  decisions: Decision[];
  activeFilter: DecisionType | "ALL";
  onFilter: (type: DecisionType | "ALL") => void;
}

const ICONS: Record<DecisionType, string> = {
  TYPE_A: "✦",
  TYPE_B: "◈",
  TYPE_C: "⚠",
  TYPE_D: "○",
};

export default function KPICards({ decisions, activeFilter, onFilter }: KPICardsProps) {
  const counts: Record<DecisionType, number> = {
    TYPE_A: decisions.filter((d) => d.type === "TYPE_A").length,
    TYPE_B: decisions.filter((d) => d.type === "TYPE_B").length,
    TYPE_C: decisions.filter((d) => d.type === "TYPE_C").length,
    TYPE_D: decisions.filter((d) => d.type === "TYPE_D").length,
  };

  const types: DecisionType[] = ["TYPE_C", "TYPE_A", "TYPE_B", "TYPE_D"];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {types.map((type) => {
        const meta = TYPE_META[type];
        const isActive = activeFilter === type;
        return (
          <button
            key={type}
            onClick={() => onFilter(isActive ? "ALL" : type)}
            className={`
              relative text-left rounded-xl border-2 p-4 transition-all duration-150 cursor-pointer
              ${isActive ? `${meta.bg} ${meta.border} shadow-md` : "bg-white border-slate-100 hover:border-slate-200 hover:shadow-sm"}
            `}
          >
            {isActive && (
              <span className="absolute top-3 right-3 text-xs font-semibold tracking-wider uppercase opacity-50">
                Active
              </span>
            )}
            <div className="flex items-start gap-3">
              <span
                className={`text-xl leading-none mt-0.5 ${isActive ? meta.color : "text-slate-300"}`}
              >
                {ICONS[type]}
              </span>
              <div>
                <div
                  className={`text-3xl font-black tracking-tight leading-none ${isActive ? meta.color : "text-slate-800"}`}
                >
                  {counts[type]}
                </div>
                <div className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">
                  {meta.label}
                </div>
                <div className="text-xs text-slate-400 mt-0.5">{type}</div>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

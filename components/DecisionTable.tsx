"use client";

import { Decision, DecisionType, TYPE_META } from "@/lib/data";

interface DecisionTableProps {
  decisions: Decision[];
  selectedId: string | null;
  onSelect: (decision: Decision) => void;
}

const ACTION_MAP: Record<DecisionType, string> = {
  TYPE_C: "Act Now",
  TYPE_A: "Proceed",
  TYPE_B: "Monitor",
  TYPE_D: "Review",
};

const ACTION_STYLE: Record<DecisionType, string> = {
  TYPE_C: "bg-red-600 text-white",
  TYPE_A: "bg-emerald-600 text-white",
  TYPE_B: "bg-blue-600 text-white",
  TYPE_D: "bg-slate-400 text-white",
};

export default function DecisionTable({ decisions, selectedId, onSelect }: DecisionTableProps) {
  if (decisions.length === 0) {
    return (
      <div className="flex items-center justify-center py-20 text-slate-400 text-sm">
        No decisions match the current filters.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-slate-100">
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
              Name
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
              Type
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
              Subtype
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Reason
            </th>
            <th className="text-left py-3 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {decisions.map((d) => {
            const meta = TYPE_META[d.type];
            const isSelected = selectedId === d.id;
            return (
              <tr
                key={d.id}
                onClick={() => onSelect(d)}
                className={`
                  border-b border-slate-50 cursor-pointer transition-colors duration-100 group
                  ${isSelected ? "bg-slate-900" : "hover:bg-slate-50"}
                `}
              >
                {/* Name */}
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${meta.dot}`} />
                    <span
                      className={`font-semibold whitespace-nowrap ${isSelected ? "text-white" : "text-slate-800"}`}
                    >
                      {d.name}
                    </span>
                  </div>
                </td>

                {/* Type */}
                <td className="py-3.5 px-4">
                  <span
                    className={`
                    inline-flex items-center px-2 py-0.5 rounded text-xs font-bold tracking-wide
                    ${isSelected ? "bg-white/10 text-white" : meta.badge}
                  `}
                  >
                    {d.type}
                  </span>
                </td>

                {/* Subtype */}
                <td className="py-3.5 px-4">
                  <span
                    className={`text-sm whitespace-nowrap ${isSelected ? "text-slate-300" : "text-slate-600"}`}
                  >
                    {d.subtype}
                  </span>
                </td>

                {/* Reason */}
                <td className="py-3.5 px-4">
                  <span className={`${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                    {d.reason}
                  </span>
                </td>

                {/* Action */}
                <td className="py-3.5 px-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(d);
                    }}
                    className={`
                    px-3 py-1.5 rounded-lg text-xs font-bold tracking-wide whitespace-nowrap transition-opacity
                    ${isSelected ? "bg-white text-slate-900" : ACTION_STYLE[d.type]}
                    hover:opacity-80
                  `}
                  >
                    {ACTION_MAP[d.type]} →
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

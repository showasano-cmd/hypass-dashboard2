"use client";

import { Decision, TYPE_META } from "@/lib/data";
import { useEffect } from "react";

interface DetailPanelProps {
  decision: Decision | null;
  onClose: () => void;
}

export default function DetailPanel({ decision, onClose }: DetailPanelProps) {
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`
          fixed inset-0 bg-black/20 backdrop-blur-[1px] z-40 transition-opacity duration-200
          ${decision ? "opacity-100" : "opacity-0 pointer-events-none"}
        `}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`
          fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col
          transition-transform duration-300 ease-out
          ${decision ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {decision && <PanelContent decision={decision} onClose={onClose} />}
      </div>
    </>
  );
}

function PanelContent({ decision, onClose }: { decision: Decision; onClose: () => void }) {
  const meta = TYPE_META[decision.type];

  return (
    <>
      {/* Header */}
      <div className={`px-6 pt-6 pb-5 border-b border-slate-100 ${meta.bg}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-2.5 h-2.5 rounded-full ${meta.dot}`} />
              <span className={`text-xs font-bold uppercase tracking-widest ${meta.color}`}>
                {decision.type} · {meta.label}
              </span>
            </div>
            <h2 className="text-xl font-black text-slate-900 leading-tight">{decision.name}</h2>
            <p className="text-sm text-slate-500 mt-1">{decision.department} Department</p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 w-8 h-8 rounded-full bg-white/70 hover:bg-white flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors text-lg leading-none"
          >
            ×
          </button>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
        {/* Subtype */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
            Subtype
          </h3>
          <div className={`rounded-lg px-4 py-3 ${meta.bg} ${meta.border} border`}>
            <p className="font-bold text-slate-800 text-sm">{decision.subtype}</p>
            <p className="text-slate-600 text-sm mt-1.5 leading-relaxed">
              {decision.subtypeExplanation}
            </p>
          </div>
        </section>

        {/* Full Reason */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
            Full Reason
          </h3>
          <p className="text-slate-700 text-sm leading-relaxed bg-slate-50 rounded-lg px-4 py-3 border border-slate-100">
            {decision.fullReason}
          </p>
        </section>

        {/* Next Action */}
        <section>
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
            Next Action
          </h3>
          <div className="rounded-lg px-4 py-3 bg-slate-900 border border-slate-800">
            <p className="text-white text-sm leading-relaxed">{decision.nextAction}</p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-100 bg-slate-50">
        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-white hover:text-slate-900 transition-colors"
        >
          Close Panel
        </button>
      </div>
    </>
  );
}

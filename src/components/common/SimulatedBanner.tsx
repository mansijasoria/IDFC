import React from 'react';
import { Info } from 'lucide-react';

export const SimulatedBanner: React.FC = () => {
  return (
    <div className="w-full bg-[#172B30] text-slate-300 px-4 py-1.5 text-xs font-medium tracking-normal border-b border-slate-700/50 flex items-center justify-between">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center w-full">
        <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <p className="truncate sm:overflow-visible text-[11px] sm:text-xs">
          <span className="font-semibold text-white">Demonstration Banking Portal:</span> This is a functional prototype. All credit offers, interest rates, and customer accounts use simulated data.
        </p>
      </div>
    </div>
  );
};

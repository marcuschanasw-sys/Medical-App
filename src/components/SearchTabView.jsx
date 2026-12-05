// src/components/SearchTabView.jsx
import React, { useState, useMemo } from 'react';
import { Search, X, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { REGION_THEMES } from '../data/diseases.js';

const REGION_KEYS = ['head', 'neck', 'chest', 'abdomen', 'pelvis', 'arms', 'legs'];

export default function SearchTabView({
  diseases = [],
  selectedRegion = 'all',
  onSelectRegion,
  onJumpToReel
}) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return diseases.filter((d) => {
      const matchesRegion =
        selectedRegion === 'all' ||
        d.region.toLowerCase() === selectedRegion.toLowerCase();
      const matchesText =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.system.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q) ||
        d.symptoms.some((s) => s.toLowerCase().includes(q));
      return matchesRegion && matchesText;
    });
  }, [diseases, selectedRegion, query]);

  return (
    <div className="h-full flex flex-col bg-[#161618] text-white overflow-hidden select-none">
      {/* Top Sheet Header */}
      <div className="px-5 pt-5 pb-4 bg-[#1c1c1e] border-b border-white/10 space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <h2 className="text-sm font-bold tracking-tight text-white">
              Condition Index &amp; Scale
            </h2>
          </div>
          <span className="text-[11px] font-mono text-slate-400 bg-white/5 px-2.5 py-0.5 rounded-full border border-white/10">
            {results.length} / {diseases.length}
          </span>
        </div>

        {/* Rounded Dark Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search condition, symptom, or system..."
            className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-[#2c2c2e] border border-white/10 rounded-xl text-white placeholder:text-slate-400 focus:outline-none focus:border-white/30 transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Compact Region Filter Dots */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => onSelectRegion('all')}
            className={`text-[11px] px-2.5 py-1 rounded-lg font-semibold shrink-0 transition-colors ${
              selectedRegion === 'all'
                ? 'bg-white text-slate-950'
                : 'bg-[#2c2c2e] text-slate-300 hover:bg-white/15'
            }`}
          >
            All Regions
          </button>

          {REGION_KEYS.map((reg) => {
            const theme = REGION_THEMES[reg];
            const active = selectedRegion === reg;
            return (
              <button
                key={reg}
                type="button"
                onClick={() => onSelectRegion(active ? 'all' : reg)}
                className={`inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-lg font-semibold shrink-0 transition-colors ${
                  active
                    ? 'bg-white text-slate-950'
                    : 'bg-[#2c2c2e] text-slate-300 hover:bg-white/15'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: theme.hex }}
                />
                <span>{theme.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanatory Callout Box (Matches Weather "About Wind Speed and Gusts" Card) */}
      <div className="px-4 pt-3.5">
        <div className="p-3 rounded-xl bg-[#242426] border border-white/5 text-xs text-slate-300 leading-relaxed">
          Tap any condition row below to open its full-screen clinical reel and synchronize its anatomical location on the left reference atlas.
        </div>
      </div>

      {/* Tabular Index Header (Matches Beaufort Scale / Sector Performance Table) */}
      <div className="px-5 pt-4 pb-2 grid grid-cols-12 text-[11px] font-semibold text-slate-400 border-b border-white/10">
        <div className="col-span-2">Region</div>
        <div className="col-span-6">Condition &amp; System</div>
        <div className="col-span-4 text-right">Key Signs</div>
      </div>

      {/* Scrollable Tabular Condition Rows */}
      <div className="flex-1 overflow-y-auto px-4 divide-y divide-white/10 no-scrollbar">
        {results.length === 0 ? (
          <div className="py-12 text-center space-y-1.5">
            <p className="text-sm font-semibold text-white">No matching conditions</p>
            <p className="text-xs text-slate-400">
              Try clearing your search term or selecting All Regions.
            </p>
          </div>
        ) : (
          results.map((disease) => {
            const theme = REGION_THEMES[disease.region] || REGION_THEMES.chest;
            return (
              <button
                key={disease.id}
                type="button"
                onClick={() => onJumpToReel(disease.id)}
                className="w-full py-3 px-1 grid grid-cols-12 items-center text-left hover:bg-white/[0.04] transition-colors group"
              >
                {/* Col 1: Color Dot + Region Label */}
                <div className="col-span-2 flex items-center gap-2 pr-1">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: theme.hex }}
                  />
                  <span className="text-xs font-mono font-semibold text-slate-300 truncate">
                    {theme.label}
                  </span>
                </div>

                {/* Col 2: Disease Name & Body System */}
                <div className="col-span-6 pr-2 min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-white truncate group-hover:text-blue-400 transition-colors">
                    {disease.name}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">
                    {disease.system}
                  </p>
                </div>

                {/* Col 3: Monospace Symptom Count + Chevron */}
                <div className="col-span-4 flex items-center justify-end gap-1.5 text-right">
                  <span className="text-xs font-mono text-slate-300">
                    {disease.symptoms.length} signs
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-white transition-colors" />
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
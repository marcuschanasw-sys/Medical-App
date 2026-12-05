// src/components/DiseaseList.jsx
import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  Pause,
  Play,
  Activity,
  Brain,
  HeartPulse,
  Wind,
  Stethoscope,
  Bone,
  Droplets,
  Sparkles
} from 'lucide-react';
import { REGION_THEMES } from '../data/diseases.js';

const SYSTEM_VISUALS = {
  'Nervous System': {
    bg: '#09151e',
    accent: '#f472b6',
    Icon: Brain
  },
  'Respiratory System': {
    bg: '#101820',
    accent: '#22d3ee',
    Icon: Wind
  },
  'Cardiovascular System': {
    bg: '#181014',
    accent: '#fb7185',
    Icon: HeartPulse
  },
  'Digestive System': {
    bg: '#17140d',
    accent: '#fbbf24',
    Icon: Stethoscope
  },
  'Endocrine System': {
    bg: '#13111c',
    accent: '#c084fc',
    Icon: Sparkles
  },
  'Urinary & Renal System': {
    bg: '#0c1917',
    accent: '#34d399',
    Icon: Droplets
  },
  'Musculoskeletal System': {
    bg: '#0f1622',
    accent: '#60a5fa',
    Icon: Bone
  }
};

function ShowcaseDiseaseCard({ disease, onSelectDisease }) {
  const theme = REGION_THEMES[disease.region] || REGION_THEMES.chest;
  const visual = SYSTEM_VISUALS[disease.system] || {
    bg: '#111827',
    accent: theme.hex,
    Icon: Activity
  };
  const SystemIcon = visual.Icon;

  const symptomCount = Array.isArray(disease.symptoms) ? disease.symptoms.length : 4;
  const riskCount = Array.isArray(disease.riskFactors) ? disease.riskFactors.length : 3;
  const summaryText =
    disease.overview ||
    disease.description ||
    (Array.isArray(disease.symptoms)
      ? `Key clinical features include ${disease.symptoms.slice(0, 3).join(', ').toLowerCase()}.`
      : 'Click to inspect full clinical presentation, risk factors, and prevention guidelines.');

  return (
    <article
      onClick={() => onSelectDisease(disease)}
      className="group relative w-[290px] sm:w-[310px] shrink-0 bg-white rounded-sm border border-slate-200/90 shadow-[0_8px_24px_rgba(15,23,42,0.08)] hover:shadow-[0_14px_32px_rgba(15,23,42,0.16)] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Top Showcase Visual Banner (Matches Dark Hero + Top-Left Corner Tag) */}
      <div>
        <div
          className="relative h-48 w-full flex flex-col items-center justify-center p-6 overflow-hidden"
          style={{ backgroundColor: visual.bg }}
        >
          {/* Top-Left Region Ribbon Tag (Matches "Winner" Ribbon) */}
          <span
            className="absolute top-0 left-0 px-3 py-1 text-[11px] font-bold tracking-wide text-white shadow-xs z-10"
            style={{ backgroundColor: theme.hex }}
          >
            {theme.label}
          </span>

          {/* Subtle Radial Glow */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              background: `radial-gradient(circle at center, ${visual.accent} 0%, transparent 70%)`
            }}
          />

          {/* Centered Emblem + Disease Title Display */}
          <div className="relative z-10 flex flex-col items-center text-center gap-2.5">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center border"
              style={{
                borderColor: `${visual.accent}55`,
                backgroundColor: `${visual.accent}18`,
                color: visual.accent
              }}
            >
              <SystemIcon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-white font-extrabold tracking-wide text-base leading-tight line-clamp-1">
                {disease.name.toUpperCase()}
              </p>
              <p
                className="text-[10px] font-semibold tracking-[0.18em] uppercase mt-1"
                style={{ color: visual.accent }}
              >
                {disease.system}
              </p>
            </div>
          </div>

          {/* Bottom-Left Mini Badge Overlay (Matches Corner Miniature Logo) */}
          <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 opacity-85">
            <SystemIcon className="w-3.5 h-3.5" style={{ color: visual.accent }} />
            <span className="text-[10px] font-bold tracking-wider text-slate-300 uppercase">
              {disease.organ || theme.label}
            </span>
          </div>
        </div>

        {/* Card Body Content */}
        <div className="p-5 space-y-2.5">
          {/* Status Box + Metadata Row (Matches "Finished | 18 days ago") */}
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2 py-0.5 border border-slate-300 text-slate-600 font-medium rounded-[2px] bg-slate-50/70">
              Verified
            </span>
            <span className="text-slate-600 font-medium truncate">
              {disease.system}
            </span>
          </div>

          {/* Bold Disease Headline */}
          <h3 className="text-[16px] font-bold text-slate-900 leading-snug line-clamp-2 group-hover:text-blue-600 transition-colors">
            {disease.name}
          </h3>

          {/* Underlined Anatomical Sub-label (Matches "Bronze package") */}
          <div>
            <span className="inline-block text-xs font-medium text-slate-700 border-b border-slate-300 pb-0.5">
              {disease.organ ? `Organ: ${disease.organ}` : `Region: ${theme.label}`}
            </span>
          </div>

          {/* 3-Line Clinical Summary */}
          <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 pt-0.5">
            {summaryText}
          </p>
        </div>
      </div>

      {/* Two-Column Split Metric Footer (Matches "298 entries | 29 designers") */}
      <div className="grid grid-cols-2 border-t border-slate-200 divide-x divide-slate-200 bg-white mt-2">
        <div className="px-5 py-3.5">
          <div className="text-lg font-extrabold text-slate-900 leading-none">
            {symptomCount}
          </div>
          <div className="text-[11px] font-medium text-slate-500 mt-1">
            symptoms
          </div>
        </div>
        <div className="px-5 py-3.5">
          <div className="text-lg font-extrabold text-slate-900 leading-none">
            {riskCount}
          </div>
          <div className="text-[11px] font-medium text-slate-500 mt-1">
            risk factors
          </div>
        </div>
      </div>
    </article>
  );
}

export default function DiseaseList({
  diseases = [],
  selectedRegion = 'all',
  selectedOrgan = null,
  onClearFilter,
  onSelectDisease
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [manualPause, setManualPause] = useState(false);

  const filteredDiseases = useMemo(() => {
    return diseases.filter((disease) => {
      const matchesRegion =
        selectedRegion === 'all' ||
        (disease.region && disease.region.toLowerCase() === selectedRegion.toLowerCase());

      const matchesOrgan =
        !selectedOrgan ||
        (disease.organ &&
          disease.organ.toLowerCase().includes(selectedOrgan.name.toLowerCase()));

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !query ||
        disease.name.toLowerCase().includes(query) ||
        (disease.system && disease.system.toLowerCase().includes(query)) ||
        (disease.organ && disease.organ.toLowerCase().includes(query)) ||
        (Array.isArray(disease.symptoms) &&
          disease.symptoms.some((s) => s.toLowerCase().includes(query)));

      return matchesRegion && matchesOrgan && matchesSearch;
    });
  }, [diseases, selectedRegion, selectedOrgan, searchQuery]);

  const isSearching = searchQuery.trim().length > 0;
  const isFilterActive = selectedRegion !== 'all' || Boolean(selectedOrgan);
  // Stop scrolling automatically when searching, filtering, manually paused, or fewer than 2 cards
  const shouldStopScrolling =
    isSearching || isFilterActive || manualPause || filteredDiseases.length <= 1;

  // Duplicate list only when continuously scrolling so the loop wraps seamlessly
  const displayItems = useMemo(() => {
    if (shouldStopScrolling) return filteredDiseases;
    return [...filteredDiseases, ...filteredDiseases];
  }, [filteredDiseases, shouldStopScrolling]);

  const marqueeDuration = `${Math.max(25, filteredDiseases.length * 4)}s`;

  const handleResetAll = () => {
    setSearchQuery('');
    setManualPause(false);
    if (onClearFilter) onClearFilter();
  };

  return (
    <section className="space-y-4">
      {/* Top Search & Carousel Control Bar */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-3.5 flex flex-wrap items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[230px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search disease, organ, system, or symptom (pauses scroll)..."
            className="w-full pl-9 pr-8 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
          {isSearching && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Status Pill & Pause/Resume Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-semibold text-slate-600 px-2.5 py-1.5 rounded-lg bg-slate-100">
            Showing <strong className="text-slate-900">{filteredDiseases.length}</strong>{' '}
            {filteredDiseases.length === 1 ? 'condition' : 'conditions'}
          </span>

          {(isSearching || isFilterActive) && (
            <button
              type="button"
              onClick={handleResetAll}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 px-3 py-1.5 rounded-lg inline-flex items-center gap-1 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}

          {!isSearching && !isFilterActive && filteredDiseases.length > 1 && (
            <button
              type="button"
              onClick={() => setManualPause((prev) => !prev)}
              className="text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 transition-colors"
            >
              {manualPause ? (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Resume Scroll</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-amber-600" />
                  <span>Pause Scroll</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Empty Search Result State */}
      {filteredDiseases.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-2.5">
          <p className="text-base font-bold text-slate-900">
            No matching conditions found
          </p>
          <p className="text-xs text-slate-500">
            Try searching for another disease name, symptom, or reset your active body-region filter.
          </p>
          <button
            type="button"
            onClick={handleResetAll}
            className="mt-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
          >
            Show All Conditions
          </button>
        </div>
      ) : shouldStopScrolling ? (
        /* Static Horizontal / Grid View When Searching, Filtering, or Paused */
        <div className="overflow-x-auto pb-4">
          <div className="flex flex-wrap gap-6">
            {displayItems.map((disease) => (
              <ShowcaseDiseaseCard
                key={disease.id}
                disease={disease}
                onSelectDisease={onSelectDisease}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Smooth Continuous Left-Scrolling Showcase Track (Pauses on Hover) */
        <div className="relative overflow-hidden py-2">
          {/* Subtle Left/Right Edge Fade Masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-slate-100/90 to-transparent z-20" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-slate-100/90 to-transparent z-20" />

          <div
            className="medatlas-marquee-track"
            style={{ '--marquee-duration': marqueeDuration }}
          >
            {displayItems.map((disease, index) => (
              <ShowcaseDiseaseCard
                key={`${disease.id}-${index}`}
                disease={disease}
                onSelectDisease={onSelectDisease}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
// src/components/AccountTabView.jsx
import React, { useState, useMemo } from 'react';
import { ChevronRight, CheckCircle2, RotateCcw, Bookmark, Sparkles } from 'lucide-react';
import { REGION_THEMES } from '../data/diseases.js';

const REGION_ORDER = ['head', 'neck', 'chest', 'abdomen', 'pelvis', 'arms', 'legs'];

export default function AccountTabView({
  diseases = [],
  bookmarkedIds = [],
  sessionAnswers = [],
  onOpenDiseaseDetail
}) {
  const [subTab, setSubTab] = useState('mastery');

  const totalAnswered = sessionAnswers.length;
  const totalCorrect = sessionAnswers.filter((a) => a.isCorrect).length;
  const totalStillLearning = totalAnswered - totalCorrect;
  const accuracyPct =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const savedDiseases = useMemo(
    () => diseases.filter((d) => bookmarkedIds.includes(d.id)),
    [diseases, bookmarkedIds]
  );

  // Per-region progress bar data
  const regionProgress = useMemo(() => {
    return REGION_ORDER.map((regKey) => {
      const theme = REGION_THEMES[regKey];
      const regionAnswers = sessionAnswers.filter(
        (a) => a.region && a.region.toLowerCase() === regKey
      );
      const correct = regionAnswers.filter((a) => a.isCorrect).length;
      const stillLearning = regionAnswers.length - correct;
      const pct =
        regionAnswers.length > 0
          ? Math.round((correct / regionAnswers.length) * 100)
          : 0;

      return {
        regKey,
        label: theme.label,
        hex: theme.hex,
        correct,
        stillLearning,
        answered: regionAnswers.length,
        pct
      };
    });
  }, [sessionAnswers]);

  // SVG Donut Chart Math (r = 38, circumference = 2 * Math.PI * 38 ≈ 238.76)
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const correctRatio = totalAnswered > 0 ? totalCorrect / totalAnswered : 0;
  const learningRatio = totalAnswered > 0 ? totalStillLearning / totalAnswered : 0;
  const correctDash = correctRatio * circumference;
  const learningDash = learningRatio * circumference;

  return (
    <div className="h-full flex flex-col bg-[#161618] text-white overflow-hidden select-none">
      {/* Top Profile Header */}
      <div className="px-5 pt-5 pb-3 bg-[#1c1c1e] border-b border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Study Progress
            </p>
            <h2 className="text-base font-extrabold text-white tracking-tight">
              student_clinician
            </h2>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-[#2c2c2e] text-slate-200 border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>{totalAnswered} Questions Reviewed</span>
          </span>
        </div>

        {/* 3 Segmented Tabs */}
        <div className="grid grid-cols-3 text-center border-b border-white/10 -mx-5 px-5">
          {[
            { id: 'mastery', label: 'Mastery Charts' },
            { id: 'saved', label: `Saved (${savedDiseases.length})` },
            { id: 'review', label: `Review (${totalStillLearning})` }
          ].map((tab) => {
            const active = subTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`pb-2.5 text-xs font-bold transition-colors border-b-2 ${
                  active
                    ? 'text-white border-white'
                    : 'text-slate-400 border-transparent hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar">
        {subTab === 'mastery' && (
          <>
            {/* Quizlet-Style Donut Chart Card */}
            <div className="p-4 rounded-2xl bg-[#1c1c1e] border border-white/10 flex items-center gap-5">
              {/* Donut Ring */}
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
                  {/* Base Track */}
                  <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    fill="none"
                    stroke="#2c2c2e"
                    strokeWidth="10"
                  />
                  {/* Still Learning Arc (Amber) */}
                  {totalStillLearning > 0 && (
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="10"
                      strokeDasharray={`${learningDash} ${circumference}`}
                      strokeDashoffset={-correctDash}
                      strokeLinecap="round"
                    />
                  )}
                  {/* Known / Mastered Arc (Emerald) */}
                  {totalCorrect > 0 && (
                    <circle
                      cx="48"
                      cy="48"
                      r={radius}
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="10"
                      strokeDasharray={`${correctDash} ${circumference}`}
                      strokeLinecap="round"
                    />
                  )}
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-extrabold text-white leading-none">
                    {accuracyPct}%
                  </span>
                  <span className="text-[10px] text-slate-400 mt-0.5">Known</span>
                </div>
              </div>

              {/* Quizlet-Style Legend Pills */}
              <div className="flex-1 space-y-2.5">
                <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/25">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="text-xs font-bold text-emerald-200">Known</span>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-300">
                    {totalCorrect}
                  </span>
                </div>

                <div className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/25">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="text-xs font-bold text-amber-200">
                      Still Learning
                    </span>
                  </div>
                  <span className="text-xs font-extrabold text-amber-300">
                    {totalStillLearning}
                  </span>
                </div>
              </div>
            </div>

            {/* Regional Bar Chart Breakdown */}
            <div className="p-4 rounded-2xl bg-[#1c1c1e] border border-white/10 space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Mastery by Body Region
                </h3>
                <span className="text-[11px] text-slate-400">
                  {totalAnswered === 0 ? 'Turn on Quiz Mode to start' : 'Accuracy %'}
                </span>
              </div>

              <div className="space-y-3">
                {regionProgress.map((item) => (
                  <div key={item.regKey} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.hex }}
                        />
                        <span className="font-semibold text-white">
                          {item.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400">
                          {item.answered > 0
                            ? `${item.correct}/${item.answered} known`
                            : 'Not quizzed yet'}
                        </span>
                        <span className="text-xs font-bold text-white w-9 text-right">
                          {item.pct}%
                        </span>
                      </div>
                    </div>

                    {/* Horizontal Progress Bar */}
                    <div className="h-2.5 w-full rounded-full bg-[#2c2c2e] overflow-hidden flex">
                      {item.answered > 0 && (
                        <>
                          <div
                            className="h-full transition-all duration-500 rounded-l-full"
                            style={{
                              width: `${item.pct}%`,
                              backgroundColor: item.hex
                            }}
                          />
                          {item.stillLearning > 0 && (
                            <div
                              className="h-full bg-amber-500/40 transition-all duration-500"
                              style={{
                                width: `${100 - item.pct}%`
                              }}
                            />
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {subTab === 'saved' && (
          <div className="rounded-2xl bg-[#1c1c1e] border border-white/10 overflow-hidden">
            {savedDiseases.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <Bookmark className="w-6 h-6 text-slate-500 mx-auto" />
                <p className="text-sm font-semibold text-white">No saved conditions yet</p>
                <p className="text-xs text-slate-400">
                  Tap the Save icon on any condition in Medical Info to bookmark it here.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/10">
                {savedDiseases.map((disease) => {
                  const theme = REGION_THEMES[disease.region] || REGION_THEMES.chest;
                  return (
                    <button
                      key={disease.id}
                      type="button"
                      onClick={() =>
                        onOpenDiseaseDetail && onOpenDiseaseDetail(disease)
                      }
                      className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-white/[0.04] transition-colors group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: theme.hex }}
                        />
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-white truncate group-hover:text-blue-400">
                            {disease.name}
                          </p>
                          <p className="text-[11px] text-slate-400 truncate">
                            {theme.label} • {disease.system}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white shrink-0" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {subTab === 'review' && (
          <div className="rounded-2xl bg-[#1c1c1e] border border-white/10 overflow-hidden">
            {sessionAnswers.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <RotateCcw className="w-6 h-6 text-slate-500 mx-auto" />
                <p className="text-sm font-semibold text-white">No questions answered yet</p>
                <p className="text-xs text-slate-400">
                  Turn on Quiz Mode in the Medical Info tab to track which concepts you know and which need review.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-white/10">
                {sessionAnswers
                  .slice()
                  .reverse()
                  .map((item, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3.5 flex items-start justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1 min-w-0">
                        <p className="font-bold text-white">{item.correctAnswer}</p>
                        <p className="text-slate-400 line-clamp-2">{item.question}</p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-bold text-[11px] shrink-0 ${
                          item.isCorrect
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {item.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Known</span>
                          </>
                        ) : (
                          <>
                            <RotateCcw className="w-3 h-3" />
                            <span>Still Learning</span>
                          </>
                        )}
                      </span>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
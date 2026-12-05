// src/components/MedicalReelsFeed.jsx
import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Bookmark,
  Lightbulb,
  BookOpen,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Brain,
  HeartPulse,
  Wind,
  Stethoscope,
  Bone,
  Droplets,
  Activity,
  HelpCircle,
  GraduationCap
} from 'lucide-react';
import { REGION_THEMES } from '../data/diseases.js';
import { getQuestionBackgroundAndClues } from '../data/anatomyBackgrounds.js';

const SYSTEM_BACKDROPS = {
  'Nervous System': {
    gradient: 'from-slate-950 via-pink-950 to-slate-900',
    accent: '#f472b6',
    Icon: Brain
  },
  'Respiratory System': {
    gradient: 'from-slate-950 via-cyan-950 to-slate-900',
    accent: '#22d3ee',
    Icon: Wind
  },
  'Cardiovascular System': {
    gradient: 'from-slate-950 via-rose-950 to-slate-900',
    accent: '#fb7185',
    Icon: HeartPulse
  },
  'Digestive System': {
    gradient: 'from-slate-950 via-amber-950 to-slate-900',
    accent: '#fbbf24',
    Icon: Stethoscope
  },
  'Endocrine System': {
    gradient: 'from-slate-950 via-purple-950 to-slate-900',
    accent: '#c084fc',
    Icon: Sparkles
  },
  'Urinary & Renal System': {
    gradient: 'from-slate-950 via-emerald-950 to-slate-900',
    accent: '#34d399',
    Icon: Droplets
  },
  'Musculoskeletal System': {
    gradient: 'from-slate-950 via-blue-950 to-slate-900',
    accent: '#60a5fa',
    Icon: Bone
  }
};

function shuffleOptions(options) {
  const arr = [...options];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function MedicalReelsFeed({
  contentSection = 'diseases', // 'diseases' | 'biology'
  onChangeContentSection,
  diseases = [],
  biologyTopics = [],
  diseaseQuestions = [],
  biologyQuestions = [],
  selectedRegion = 'all',
  selectedOrgan = null,
  focusedItemId = null,
  bookmarkedIds = [],
  onToggleBookmark,
  onOpenDiseaseDetail,
  onActiveRegionChange,
  onRecordQuizAnswer
}) {
  const [quizMode, setQuizMode] = useState(false);
  const [selectedBioUnit, setSelectedBioUnit] = useState('all');
  const [answersByQuestion, setAnswersByQuestion] = useState({});
  const [revealedClues, setRevealedClues] = useState({});
  const [expandedContext, setExpandedContext] = useState({});
  const feedContainerRef = useRef(null);

  const isBiologySection = contentSection === 'biology';

  // Active Study Reels (either Diseases or General Biology)
  const filteredStudyItems = useMemo(() => {
    if (isBiologySection) {
      return biologyTopics.filter((topic) => {
        const matchesUnit =
          selectedBioUnit === 'all' || topic.unit === selectedBioUnit;
        const matchesRegion =
          selectedRegion === 'all' ||
          topic.region.toLowerCase() === selectedRegion.toLowerCase();
        return matchesUnit && matchesRegion;
      });
    }

    return diseases.filter((d) => {
      const matchesRegion =
        selectedRegion === 'all' ||
        d.region.toLowerCase() === selectedRegion.toLowerCase();
      const matchesOrgan =
        !selectedOrgan ||
        selectedOrgan.keywords.some((kw) =>
          `${d.name} ${d.description} ${d.system}`.toLowerCase().includes(kw.toLowerCase())
        );
      return matchesRegion && matchesOrgan;
    });
  }, [
    isBiologySection,
    biologyTopics,
    selectedBioUnit,
    diseases,
    selectedRegion,
    selectedOrgan
  ]);

  // Active Quiz Reels (either Disease Quizzes or General Biology Quizzes)
  const quizReels = useMemo(() => {
    const rawQuestions = isBiologySection ? biologyQuestions : diseaseQuestions;

    const filtered = rawQuestions.filter((q) => {
      if (isBiologySection) {
        const matchesUnit =
          selectedBioUnit === 'all' || q.unit === selectedBioUnit;
        const matchesRegion =
          selectedRegion === 'all' ||
          (q.region && q.region.toLowerCase() === selectedRegion.toLowerCase());
        return matchesUnit && matchesRegion;
      }

      return (
        selectedRegion === 'all' ||
        (q.region && q.region.toLowerCase() === selectedRegion.toLowerCase())
      );
    });

    return filtered.map((q) => {
      if (isBiologySection && q.backgroundContext) {
        return {
          ...q,
          shuffledOptions: shuffleOptions(q.options),
          contextData: q.backgroundContext
        };
      }

      const matchedDisease =
        diseases.find((d) =>
          q.id.toLowerCase().includes(d.id.split('-')[0].toLowerCase())
        ) || diseases.find((d) => d.region === q.region);

      return {
        ...q,
        shuffledOptions: shuffleOptions(q.options),
        matchedDisease,
        contextData: getQuestionBackgroundAndClues(q, matchedDisease)
      };
    });
  }, [
    isBiologySection,
    biologyQuestions,
    diseaseQuestions,
    selectedBioUnit,
    selectedRegion,
    diseases
  ]);

  // Jump to a specific item reel if selected from Search tab
  useEffect(() => {
    if (!focusedItemId || !feedContainerRef.current) return;
    setQuizMode(false);
    const targetEl = feedContainerRef.current.querySelector(
      `[data-reel-id="${focusedItemId}"]`
    );
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, [focusedItemId, contentSection]);

  // Sync left BodyMap region as user scrolls vertically through reels
  const handleScroll = () => {
    const container = feedContainerRef.current;
    if (!container || !onActiveRegionChange) return;

    const scrollMid = container.scrollTop + container.clientHeight / 2;
    const cards = container.querySelectorAll('[data-reel-region]');
    for (const card of cards) {
      const top = card.offsetTop;
      const bottom = top + card.offsetHeight;
      if (scrollMid >= top && scrollMid <= bottom) {
        const reg = card.getAttribute('data-reel-region');
        if (reg) onActiveRegionChange(reg);
        break;
      }
    }
  };

  const handleSelectQuizAnswer = (reel, option) => {
    if (answersByQuestion[reel.id]) return;
    const isCorrect = option === reel.correctAnswer;
    setAnswersByQuestion((prev) => ({
      ...prev,
      [reel.id]: { selected: option, isCorrect }
    }));

    if (onRecordQuizAnswer) {
      onRecordQuizAnswer({
        questionId: reel.id,
        category: isBiologySection ? 'General Biology' : 'Diseases',
        region: reel.region,
        system: reel.system,
        question: reel.question,
        selectedOption: option,
        correctAnswer: reel.correctAnswer,
        isCorrect
      });
    }
  };

  const handleRevealNextClue = (questionId, totalClues) => {
    setRevealedClues((prev) => {
      const currentCount = prev[questionId] || 0;
      return {
        ...prev,
        [questionId]: Math.min(currentCount + 1, totalClues)
      };
    });
  };

  const toggleContextDrawer = (id) => {
    setExpandedContext((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeItems = quizMode ? quizReels : filteredStudyItems;

  return (
    <div className="relative h-full flex flex-col bg-slate-950 text-white overflow-hidden">
      {/* Top Floating Header: Section Switcher (Diseases | General Biology) + Quiz Mode Toggle */}
      <div className="absolute top-0 inset-x-0 z-20 px-4 pt-3.5 pb-3 bg-gradient-to-b from-black/90 via-black/65 to-transparent space-y-2">
        <div className="flex items-center justify-between gap-2">
          {/* Primary Section Segmented Switcher */}
          <div className="inline-flex items-center p-0.5 rounded-xl bg-white/10 backdrop-blur-xs border border-white/15">
            <button
              type="button"
              onClick={() =>
                onChangeContentSection && onChangeContentSection('diseases')
              }
              className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all ${
                !isBiologySection
                  ? 'bg-white text-slate-950 shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Diseases
            </button>
            <button
              type="button"
              onClick={() =>
                onChangeContentSection && onChangeContentSection('biology')
              }
              className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-all inline-flex items-center gap-1 ${
                isBiologySection
                  ? 'bg-cyan-400 text-slate-950 shadow-xs'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>General Biology</span>
            </button>
          </div>

          {/* Study Reels vs Quiz Mode Toggle */}
          <button
            type="button"
            onClick={() => setQuizMode((prev) => !prev)}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all inline-flex items-center gap-1.5 ${
              quizMode
                ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-xs'
                : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Quiz Mode: {quizMode ? 'ON' : 'OFF'}</span>
          </button>
        </div>

        {/* Unit Sub-Filter Pills When Viewing General Biology */}
        {isBiologySection && (
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'all', label: 'All Units' },
              { id: 'Cardiovascular System', label: 'Cardiovascular' },
              { id: 'Digestive System', label: 'Digestive' },
              { id: 'Cell Cycle & Specialization', label: 'Cell Cycle' }
            ].map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setSelectedBioUnit(u.id)}
                className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold shrink-0 border transition-colors ${
                  selectedBioUnit === u.id
                    ? 'bg-cyan-400/25 text-cyan-200 border-cyan-300/50'
                    : 'bg-black/40 text-slate-300 border-white/10 hover:bg-white/10'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Vertical Snap-Scrolling Reels Stream */}
      <div
        ref={feedContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto snap-y snap-mandatory no-scrollbar"
      >
        {activeItems.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-2">
            <p className="text-base font-bold text-white">
              No {isBiologySection ? 'General Biology' : 'Disease'} reels match this filter
            </p>
            <p className="text-xs text-slate-400">
              Select All on the left body diagram or switch unit filters above.
            </p>
          </div>
        ) : !quizMode && !isBiologySection ? (
          /* =============================================================
             MODE 1: DISEASES STUDY REELS
             ============================================================= */
          filteredStudyItems.map((disease, index) => {
            const theme = REGION_THEMES[disease.region] || REGION_THEMES.chest;
            const backdrop = SYSTEM_BACKDROPS[disease.system] || {
              gradient: 'from-slate-950 via-slate-900 to-slate-950',
              accent: theme.hex,
              Icon: Activity
            };
            const SystemIcon = backdrop.Icon;
            const isBookmarked = bookmarkedIds.includes(disease.id);

            return (
              <article
                key={disease.id}
                data-reel-id={disease.id}
                data-reel-region={disease.region}
                className={`relative h-full w-full snap-start shrink-0 bg-gradient-to-br ${backdrop.gradient} flex flex-col justify-between pt-16 pb-5 px-5 overflow-y-auto no-scrollbar`}
              >
                <SystemIcon
                  className="w-56 h-56 absolute right-6 top-16 opacity-[0.07] pointer-events-none"
                  style={{ color: backdrop.accent }}
                />

                <div className="flex items-center justify-between gap-2 z-10">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full text-white shadow-xs"
                      style={{ backgroundColor: theme.hex }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      <span>{theme.label}</span>
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-slate-200">
                      Diseases • {disease.system}
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-slate-400">
                    {index + 1} / {filteredStudyItems.length}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-3 my-auto py-4 z-10">
                  <div className="flex-1 space-y-3.5 pr-1">
                    <div>
                      <h2 className="text-2xl font-extrabold text-white leading-tight">
                        {disease.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed mt-1.5">
                        {disease.description}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                        Key Clinical Signs &amp; Symptoms
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {disease.symptoms.map((sym, i) => (
                          <span
                            key={i}
                            className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/12 border border-white/15 text-white"
                          >
                            {sym}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                      <div className="p-3 rounded-xl bg-black/35 border border-white/10">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Transmission / Etiology
                        </p>
                        <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                          {disease.transmission}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/25">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                          Prevention &amp; Care
                        </p>
                        <p className="text-xs text-emerald-100 mt-1 leading-relaxed">
                          {disease.prevention}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-center gap-4 shrink-0 pb-1">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark && onToggleBookmark(disease.id)}
                      className="flex flex-col items-center gap-1"
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
                          isBookmarked
                            ? 'bg-amber-400 border-amber-300 text-slate-950'
                            : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                        }`}
                      >
                        <Bookmark className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-300">
                        {isBookmarked ? 'Saved' : 'Save'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setQuizMode(true)}
                      className="flex flex-col items-center gap-1"
                    >
                      <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-amber-300">
                        <HelpCircle className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-300">
                        Quiz
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenDiseaseDetail && onOpenDiseaseDetail(disease)}
                      className="flex flex-col items-center gap-1"
                    >
                      <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-300">
                        Sources
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10 pt-2.5 z-10">
                  <span>Scroll down for next clinical disease</span>
                  <span className="font-semibold text-slate-300">
                    {disease.sources?.length || 2} verified medical citations
                  </span>
                </div>
              </article>
            );
          })
        ) : !quizMode && isBiologySection ? (
          /* =============================================================
             MODE 2: GENERAL BIOLOGY REVIEW REELS (GRADE 10 MYP UNIT)
             ============================================================= */
          filteredStudyItems.map((topic, index) => {
            const theme = REGION_THEMES[topic.region] || REGION_THEMES.chest;
            const backdrop = SYSTEM_BACKDROPS[topic.system] || {
              gradient: 'from-slate-950 via-cyan-950 to-slate-900',
              accent: '#22d3ee',
              Icon: GraduationCap
            };
            const SystemIcon = backdrop.Icon;
            const isBookmarked = bookmarkedIds.includes(topic.id);

            return (
              <article
                key={topic.id}
                data-reel-id={topic.id}
                data-reel-region={topic.region}
                className={`relative h-full w-full snap-start shrink-0 bg-gradient-to-br ${backdrop.gradient} flex flex-col justify-between pt-24 pb-5 px-5 overflow-y-auto no-scrollbar`}
              >
                <SystemIcon
                  className="w-56 h-56 absolute right-6 top-20 opacity-[0.07] pointer-events-none"
                  style={{ color: backdrop.accent }}
                />

                <div className="flex items-center justify-between gap-2 z-10">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full bg-cyan-400 text-slate-950">
                      <GraduationCap className="w-3.5 h-3.5" />
                      <span>General Biology</span>
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-cyan-200 border border-cyan-300/20">
                      {topic.unit}
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-slate-400">
                    {index + 1} / {filteredStudyItems.length}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-3 my-auto py-3 z-10">
                  <div className="flex-1 space-y-3 pr-1">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                        {topic.name}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed mt-1.5">
                        {topic.description}
                      </p>
                    </div>

                    {/* Core Curriculum Concepts */}
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                        MYP Aspect 1 — Core Knowledge &amp; Processes
                      </p>
                      <div className="space-y-1.5">
                        {topic.keyConcepts.map((point, i) => (
                          <div
                            key={i}
                            className="text-xs px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-white leading-relaxed"
                          >
                            {point}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Optional Heart Diagram 1–14 Key */}
                    {topic.diagramKey && (
                      <div className="p-3 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-rose-300">
                          Heart Diagram Reference Key (1–14)
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1 text-[11px] text-slate-200">
                          {topic.diagramKey.map((label, idx) => (
                            <span key={idx} className="truncate">
                              {label}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Mechanism & Exam Takeaway */}
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-xl bg-black/35 border border-white/10">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Physiological Mechanism
                        </p>
                        <p className="text-xs text-slate-200 mt-1 leading-relaxed">
                          {topic.mechanism}
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-cyan-950/45 border border-cyan-400/25">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                          Exam Review Key
                        </p>
                        <p className="text-xs text-cyan-100 mt-1 leading-relaxed">
                          {topic.studyTakeaway}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Action Rail */}
                  <div className="flex flex-col items-center gap-4 shrink-0 pb-1">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark && onToggleBookmark(topic.id)}
                      className="flex flex-col items-center gap-1"
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
                          isBookmarked
                            ? 'bg-amber-400 border-amber-300 text-slate-950'
                            : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                        }`}
                      >
                        <Bookmark className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-300">
                        {isBookmarked ? 'Saved' : 'Save'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setQuizMode(true)}
                      className="flex flex-col items-center gap-1"
                    >
                      <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-amber-300">
                        <HelpCircle className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-300">
                        Quiz
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10 pt-2.5 z-10">
                  <span>Scroll down for next Biology Unit topic</span>
                  <span className="font-semibold text-cyan-300">
                    Grade 10 MYP Science Unit Review
                  </span>
                </div>
              </article>
            );
          })
        ) : (
          /* =============================================================
             MODE 3: INTERACTIVE QUIZ REELS (FOR DISEASES OR GENERAL BIOLOGY)
             ============================================================= */
          quizReels.map((reel, index) => {
            const theme = REGION_THEMES[reel.region] || REGION_THEMES.chest;
            const backdrop = SYSTEM_BACKDROPS[reel.system] || {
              gradient: 'from-slate-950 via-slate-900 to-slate-950',
              accent: theme.hex,
              Icon: Activity
            };
            const userAnswer = answersByQuestion[reel.id];
            const clueCountShown = revealedClues[reel.id] || 0;
            const isContextOpen = expandedContext[reel.id] ?? true;

            return (
              <article
                key={reel.id}
                data-reel-region={reel.region}
                className={`relative h-full w-full snap-start shrink-0 bg-gradient-to-br ${
                  backdrop.gradient
                } flex flex-col justify-between ${
                  isBiologySection ? 'pt-24' : 'pt-16'
                } pb-5 px-5 overflow-y-auto no-scrollbar`}
              >
                <div className="flex items-center justify-between gap-2 z-10">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full text-white"
                      style={{
                        backgroundColor: isBiologySection ? '#0891b2' : theme.hex
                      }}
                    >
                      <span>
                        {isBiologySection
                          ? reel.unit || 'General Biology'
                          : theme.label}
                      </span>
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30">
                      {isBiologySection ? 'MYP Science Quiz' : 'Diagnostic Quiz'}
                    </span>
                  </div>

                  <span className="text-xs font-semibold text-slate-400">
                    Q{index + 1} of {quizReels.length}
                  </span>
                </div>

                <div className="my-auto py-3 space-y-3 z-10">
                  {/* Contextual Organ & Physiology Background Card */}
                  <div className="rounded-xl bg-white/10 border border-white/15 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleContextDrawer(reel.id)}
                      className="w-full px-3.5 py-2 flex items-center justify-between text-left bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                        <span className="text-xs font-bold text-cyan-200">
                          Background Context: {reel.contextData.title}
                        </span>
                      </div>
                      {isContextOpen ? (
                        <ChevronUp className="w-4 h-4 text-slate-300" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-300" />
                      )}
                    </button>

                    {isContextOpen && (
                      <div className="px-3.5 py-2.5 text-xs text-slate-200 leading-relaxed space-y-1">
                        <p className="text-[11px] font-semibold text-cyan-300">
                          Focus: {reel.contextData.organFocus}
                        </p>
                        <p>{reel.contextData.background}</p>
                      </div>
                    )}
                  </div>

                  <h3 className="text-sm sm:text-base font-extrabold text-white leading-snug">
                    {reel.question}
                  </h3>

                  <div className="grid grid-cols-1 gap-2">
                    {reel.shuffledOptions.map((option, optIdx) => {
                      const isCorrect = option === reel.correctAnswer;
                      const isChosen = userAnswer?.selected === option;

                      let styleClass =
                        'bg-white/10 hover:bg-white/18 border-white/20 text-white';

                      if (userAnswer) {
                        if (isCorrect) {
                          styleClass =
                            'bg-emerald-500/25 border-emerald-400 text-emerald-100 font-bold';
                        } else if (isChosen) {
                          styleClass =
                            'bg-rose-500/25 border-rose-400 text-rose-100';
                        } else {
                          styleClass =
                            'bg-white/5 border-white/10 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={Boolean(userAnswer)}
                          onClick={() => handleSelectQuizAnswer(reel, option)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-all flex items-center justify-between gap-2 ${styleClass}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-5 h-5 rounded-md bg-white/15 text-[11px] font-bold flex items-center justify-center shrink-0">
                              {String.fromCharCode(65 + optIdx)}
                            </span>
                            <span>{option}</span>
                          </div>

                          {userAnswer && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          )}
                          {userAnswer && isChosen && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Progressive Clues Drawer */}
                  {!userAnswer && (
                    <div className="space-y-2 pt-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          handleRevealNextClue(reel.id, reel.contextData.clues.length)
                        }
                        disabled={clueCountShown >= reel.contextData.clues.length}
                        className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 disabled:opacity-50 text-amber-200 border border-amber-300/30 transition-colors"
                      >
                        <Lightbulb className="w-3.5 h-3.5 text-amber-300" />
                        <span>
                          {clueCountShown === 0
                            ? 'Unsure? Get a Clue'
                            : clueCountShown < reel.contextData.clues.length
                            ? `Reveal Next Clue (${clueCountShown}/${reel.contextData.clues.length})`
                            : 'All Clues Revealed'}
                        </span>
                      </button>

                      {clueCountShown > 0 && (
                        <div className="p-3 rounded-xl bg-amber-950/50 border border-amber-400/30 space-y-1.5">
                          {reel.contextData.clues
                            .slice(0, clueCountShown)
                            .map((clueText, cIdx) => (
                              <p
                                key={cIdx}
                                className="text-xs text-amber-100 leading-relaxed"
                              >
                                <strong>Clue {cIdx + 1}:</strong> {clueText}
                              </p>
                            ))}
                        </div>
                      )}
                    </div>
                  )}

                  {userAnswer && (
                    <div className="p-3 rounded-xl bg-black/45 border border-white/15 space-y-1">
                      <p className="text-xs font-bold text-emerald-300">
                        {userAnswer.isCorrect ? 'Correct!' : 'Scientific Explanation:'}
                      </p>
                      <p className="text-xs text-slate-200 leading-relaxed">
                        {reel.explanation}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10 pt-2 z-10">
                  <span>Scroll down for the next question</span>
                  <span>Reference the body diagram on the left anytime</span>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
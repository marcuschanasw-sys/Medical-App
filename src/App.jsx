// src/App.jsx
import { useState, useEffect } from 'react';
import { Search, PlaySquare, User, PersonStanding, X } from 'lucide-react';
import BodyMap from './components/BodyMap.jsx';
import MedicalReelsFeed from './components/MedicalReelsFeed.jsx';
import SearchTabView from './components/SearchTabView.jsx';
import AccountTabView from './components/AccountTabView.jsx';
import DiseaseDetail from './components/DiseaseDetail.jsx';
import { saveQuizAttempt } from './utils/storage';
import { DISEASES, REGION_THEMES } from './data/diseases';
import { QUIZ_QUESTIONS } from './data/quizzes';
import {
  GENERAL_BIOLOGY_TOPICS,
  GENERAL_BIOLOGY_QUIZZES
} from './data/generalBiology';

export default function App() {
  const [activeNav, setActiveNav] = useState('reels');
  const [contentSection, setContentSection] = useState('diseases');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedOrgan, setSelectedOrgan] = useState(null);
  const [activeReelRegion, setActiveReelRegion] = useState(null);
  const [focusedItemId, setFocusedItemId] = useState(null);
  const [activeDiseaseModal, setActiveDiseaseModal] = useState(null);
  const [mobileAtlasOpen, setMobileAtlasOpen] = useState(false);

  const [bookmarkedIds, setBookmarkedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('medatlas_bookmarks') || '[]');
    } catch {
      return [];
    }
  });
  const [sessionAnswers, setSessionAnswers] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem('medatlas_bookmarks', JSON.stringify(bookmarkedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [bookmarkedIds]);

  const handleToggleBookmark = (itemId) => {
    setBookmarkedIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleJumpToReel = (itemId, section = 'diseases') => {
    setContentSection(section);
    setFocusedItemId(itemId);
    setActiveNav('reels');
    setMobileAtlasOpen(false);
  };

  const handleRecordQuizAnswer = (answerRecord) => {
    setSessionAnswers((prev) => [...prev, answerRecord]);
    saveQuizAttempt([answerRecord]);
  };

  const activeRegionLabel =
    selectedRegion !== 'all'
      ? REGION_THEMES[selectedRegion]?.label || selectedRegion
      : activeReelRegion
      ? REGION_THEMES[activeReelRegion]?.label || activeReelRegion
      : 'All Regions';

  return (
    <div className="h-dvh w-screen overflow-hidden bg-slate-100 text-slate-900 flex flex-col">
      {/* MOBILE-ONLY COMPACT ATLAS BAR */}
      <div className="md:hidden bg-white border-b border-slate-200 px-3 py-2 flex items-center justify-between gap-2 shrink-0 z-30">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-extrabold text-slate-900 tracking-tight truncate">
            MedAtlas
          </span>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 truncate">
            {selectedOrgan ? selectedOrgan.label : activeRegionLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMobileAtlasOpen((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors shrink-0 ${
            mobileAtlasOpen
              ? 'bg-slate-900 text-white'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {mobileAtlasOpen ? (
            <>
              <X className="w-3.5 h-3.5" />
              <span>Close Atlas</span>
            </>
          ) : (
            <>
              <PersonStanding className="w-3.5 h-3.5" />
              <span>Body Map</span>
            </>
          )}
        </button>
      </div>

      {/* MAIN RESPONSIVE WORKSPACE (min-h-0 & grid-rows-[minmax(0,1fr)] prevent mobile height overflow) */}
      <main className="relative flex-1 min-h-0 max-w-7xl w-full mx-auto md:p-4 lg:p-5 grid grid-cols-1 grid-rows-[minmax(0,1fr)] md:grid-cols-12 gap-4 overflow-hidden">
        {/* LEFT COLUMN: Always Visible on Desktop (md+), Full-Screen Slide-Over Sheet on Mobile */}
        <div
          className={`${
            mobileAtlasOpen
              ? 'fixed inset-x-0 top-[45px] bottom-14 z-40 p-2 bg-slate-100/95 backdrop-blur-xs flex flex-col'
              : 'hidden'
          } md:static md:inset-auto md:p-0 md:bg-transparent md:flex md:col-span-5 lg:col-span-5 h-full min-h-0 overflow-hidden`}
        >
          <BodyMap
            selectedRegion={selectedRegion}
            selectedOrgan={selectedOrgan}
            activeReelRegion={activeReelRegion}
            onSelectRegion={(reg) => {
              setSelectedRegion(reg);
              if (mobileAtlasOpen) setMobileAtlasOpen(false);
            }}
            onSelectOrgan={(org) => {
              setSelectedOrgan(org);
              if (org && mobileAtlasOpen) setMobileAtlasOpen(false);
            }}
          />
        </div>

        {/* RIGHT COLUMN: App Viewport + 3-Button Bottom Bar */}
        <div className="col-span-1 md:col-span-7 lg:col-span-7 h-full min-h-0 flex flex-col md:rounded-2xl md:border md:border-slate-200 md:shadow-lg bg-white overflow-hidden">
          <div className="flex-1 min-h-0 overflow-hidden">
            {activeNav === 'search' && (
              <SearchTabView
                diseases={DISEASES}
                biologyTopics={GENERAL_BIOLOGY_TOPICS}
                selectedRegion={selectedRegion}
                onSelectRegion={(reg) => {
                  setSelectedOrgan(null);
                  setSelectedRegion(reg);
                }}
                onJumpToReel={handleJumpToReel}
              />
            )}

            {activeNav === 'reels' && (
              <MedicalReelsFeed
                contentSection={contentSection}
                onChangeContentSection={setContentSection}
                diseases={DISEASES}
                biologyTopics={GENERAL_BIOLOGY_TOPICS}
                diseaseQuestions={QUIZ_QUESTIONS}
                biologyQuestions={GENERAL_BIOLOGY_QUIZZES}
                selectedRegion={selectedRegion}
                selectedOrgan={selectedOrgan}
                focusedItemId={focusedItemId}
                bookmarkedIds={bookmarkedIds}
                onToggleBookmark={handleToggleBookmark}
                onOpenDiseaseDetail={setActiveDiseaseModal}
                onActiveRegionChange={setActiveReelRegion}
                onRecordQuizAnswer={handleRecordQuizAnswer}
              />
            )}

            {activeNav === 'account' && (
              <AccountTabView
                diseases={[...DISEASES, ...GENERAL_BIOLOGY_TOPICS]}
                bookmarkedIds={bookmarkedIds}
                sessionAnswers={sessionAnswers}
                onOpenDiseaseDetail={(item) => {
                  if (item.category === 'General Biology') {
                    handleJumpToReel(item.id, 'biology');
                  } else {
                    setActiveDiseaseModal(item);
                  }
                }}
              />
            )}
          </div>

          {/* Strictly 3-Button Bottom Navigation Bar: Search | Medical Info | Account */}
          <nav
            aria-label="Primary App Navigation"
            className="h-14 bg-white border-t border-slate-200 grid grid-cols-3 shrink-0 z-30"
          >
            <button
              type="button"
              onClick={() => {
                setMobileAtlasOpen(false);
                setActiveNav('search');
              }}
              className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
                activeNav === 'search'
                  ? 'text-slate-950 font-extrabold'
                  : 'text-slate-400 hover:text-slate-700 font-medium'
              }`}
            >
              <Search className="w-5 h-5" strokeWidth={activeNav === 'search' ? 2.5 : 1.9} />
              <span className="text-[10px]">Search</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileAtlasOpen(false);
                setActiveNav('reels');
              }}
              className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
                activeNav === 'reels'
                  ? 'text-slate-950 font-extrabold'
                  : 'text-slate-400 hover:text-slate-700 font-medium'
              }`}
            >
              <PlaySquare
                className="w-5 h-5"
                strokeWidth={activeNav === 'reels' ? 2.5 : 1.9}
              />
              <span className="text-[10px]">Medical Info</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileAtlasOpen(false);
                setActiveNav('account');
              }}
              className={`flex flex-col items-center justify-center gap-0.5 transition-colors ${
                activeNav === 'account'
                  ? 'text-slate-950 font-extrabold'
                  : 'text-slate-400 hover:text-slate-700 font-medium'
              }`}
            >
              <User className="w-5 h-5" strokeWidth={activeNav === 'account' ? 2.5 : 1.9} />
              <span className="text-[10px]">Account</span>
            </button>
          </nav>
        </div>
      </main>

      <DiseaseDetail
        disease={activeDiseaseModal}
        onClose={() => setActiveDiseaseModal(null)}
      />
    </div>
  );
}
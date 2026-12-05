// src/App.jsx
import { useState, useEffect } from 'react';
import { Search, PlaySquare, User } from 'lucide-react';
import BodyMap from './components/BodyMap.jsx';
import MedicalReelsFeed from './components/MedicalReelsFeed.jsx';
import SearchTabView from './components/SearchTabView.jsx';
import AccountTabView from './components/AccountTabView.jsx';
import DiseaseDetail from './components/DiseaseDetail.jsx';
import { saveQuizAttempt } from './utils/storage';
import { DISEASES } from './data/diseases';
import { QUIZ_QUESTIONS } from './data/quizzes';
import {
  GENERAL_BIOLOGY_TOPICS,
  GENERAL_BIOLOGY_QUIZZES
} from './data/generalBiology';

export default function App() {
  const [activeNav, setActiveNav] = useState('reels'); // 'search' | 'reels' | 'account'
  const [contentSection, setContentSection] = useState('diseases'); // 'diseases' | 'biology'
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedOrgan, setSelectedOrgan] = useState(null);
  const [activeReelRegion, setActiveReelRegion] = useState(null);
  const [focusedItemId, setFocusedItemId] = useState(null);
  const [activeDiseaseModal, setActiveDiseaseModal] = useState(null);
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
  };

  const handleRecordQuizAnswer = (answerRecord) => {
    setSessionAnswers((prev) => [...prev, answerRecord]);
    saveQuizAttempt([answerRecord]);
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-100 text-slate-900 flex flex-col">
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 overflow-hidden">
        {/* LEFT COLUMN: Always-Visible Interactive Anatomical Reference Diagram */}
        <div className="md:col-span-5 lg:col-span-5 h-full overflow-hidden">
          <BodyMap
            selectedRegion={selectedRegion}
            selectedOrgan={selectedOrgan}
            activeReelRegion={activeReelRegion}
            onSelectRegion={setSelectedRegion}
            onSelectOrgan={setSelectedOrgan}
          />
        </div>

        {/* RIGHT COLUMN: App Viewport + 3-Button Bottom Bar */}
        <div className="md:col-span-7 lg:col-span-7 h-full flex flex-col rounded-2xl border border-slate-200 shadow-lg bg-white overflow-hidden">
          <div className="flex-1 overflow-hidden">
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
            className="h-14 bg-white border-t border-slate-200 grid grid-cols-3 shrink-0"
          >
            <button
              type="button"
              onClick={() => setActiveNav('search')}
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
              onClick={() => setActiveNav('reels')}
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
              onClick={() => setActiveNav('account')}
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
// src/components/BodyMap.jsx
import React, { useState } from 'react';
import { Tag, RotateCw, Crosshair } from 'lucide-react';

export const ORGAN_CATALOG = {
  brain: {
    id: 'brain',
    label: 'Cerebrum & Brainstem',
    region: 'head',
    keywords: ['brain', 'migraine', 'headache', 'stroke', 'meningitis', 'concussion', 'seizure', 'epilepsy', 'alzheimer', 'neuro']
  },
  thyroid: {
    id: 'thyroid',
    label: 'Thyroid Gland',
    region: 'neck',
    keywords: ['thyroid', 'goiter', 'graves', 'hashimoto', 'hypothyroid', 'hyperthyroid']
  },
  trachea: {
    id: 'trachea',
    label: 'Pharynx, Larynx & Trachea',
    region: 'neck',
    keywords: ['trachea', 'croup', 'laryng', 'pharyngitis', 'strep', 'mononucleosis', 'throat']
  },
  svc: {
    id: 'svc',
    label: 'Superior Vena Cava',
    region: 'chest',
    keywords: ['vena cava', 'venous', 'hypertension', 'embolism']
  },
  aorta: {
    id: 'aorta',
    label: 'Aortic Arch & Thoracic Aorta',
    region: 'chest',
    keywords: ['aorta', 'aortic', 'hypertension', 'myocardial', 'artery']
  },
  lung: {
    id: 'lung',
    label: 'Lungs & Bronchial Tree',
    region: 'chest',
    keywords: ['lung', 'covid', 'hantavirus', 'asthma', 'pneumonia', 'copd', 'pulmonary', 'bronch']
  },
  heart: {
    id: 'heart',
    label: 'Heart & Coronary Vessels',
    region: 'chest',
    keywords: ['heart', 'myocardial', 'hypertension', 'pulmonary embolism', 'cardiac', 'atrial']
  },
  esophagus: {
    id: 'esophagus',
    label: 'Esophagus',
    region: 'chest',
    keywords: ['esophag', 'gerd', 'reflux', 'heartburn']
  },
  diaphragm: {
    id: 'diaphragm',
    label: 'Thoracic Diaphragm',
    region: 'chest',
    keywords: ['diaphragm', 'respiratory', 'hantavirus', 'copd']
  },
  liver: {
    id: 'liver',
    label: 'Liver (Right & Left Lobes)',
    region: 'abdomen',
    keywords: ['liver', 'hepatitis', 'cirrhosis', 'jaundice', 'ascites']
  },
  gallbladder: {
    id: 'gallbladder',
    label: 'Gallbladder & Cystic Duct',
    region: 'abdomen',
    keywords: ['gallbladder', 'gallstone', 'cholecystitis', 'bile']
  },
  spleen: {
    id: 'spleen',
    label: 'Spleen',
    region: 'abdomen',
    keywords: ['spleen', 'splenomegaly', 'mononucleosis']
  },
  stomach: {
    id: 'stomach',
    label: 'Stomach & Gastric Fundus',
    region: 'abdomen',
    keywords: ['stomach', 'gastric', 'ulcer', 'peptic', 'gerd']
  },
  pancreas: {
    id: 'pancreas',
    label: 'Pancreas (Islets of Langerhans)',
    region: 'abdomen',
    keywords: ['pancreas', 'diabetes', 'insulin', 'glucose']
  },
  small_intestine: {
    id: 'small_intestine',
    label: 'Small Intestine (Duodenum/Ileum)',
    region: 'abdomen',
    keywords: ['small intestine', 'celiac', 'gluten', 'villi', 'ulcer']
  },
  large_intestine: {
    id: 'large_intestine',
    label: 'Colon (Large Intestine)',
    region: 'abdomen',
    keywords: ['large intestine', 'colon', 'appendicitis']
  },
  appendix: {
    id: 'appendix',
    label: 'Vermiform Appendix',
    region: 'abdomen',
    keywords: ['appendicitis', 'appendix']
  },
  kidney: {
    id: 'kidney',
    label: 'Kidneys (Renal Cortex & Pelvis)',
    region: 'pelvis',
    keywords: ['kidney', 'renal', 'pyelonephritis', 'nephrolithiasis', 'stone', 'chronic kidney']
  },
  ureter: {
    id: 'ureter',
    label: 'Ureters',
    region: 'pelvis',
    keywords: ['ureter', 'stone', 'nephrolithiasis', 'pyelonephritis']
  },
  bladder: {
    id: 'bladder',
    label: 'Urinary Bladder',
    region: 'pelvis',
    keywords: ['bladder', 'cystitis', 'urinary', 'uti', 'prostatic']
  },
  urethra: {
    id: 'urethra',
    label: 'Prostate & Urethra',
    region: 'pelvis',
    keywords: ['urethra', 'uti', 'cystitis', 'prostatic', 'bph']
  },
  upper_limbs: {
    id: 'upper_limbs',
    label: 'Upper Limbs (Shoulder, Elbow & Wrist)',
    region: 'arms',
    keywords: ['arm', 'shoulder', 'elbow', 'wrist', 'carpal', 'rotator', 'epicondylitis', 'colles', 'median']
  },
  lower_limbs: {
    id: 'lower_limbs',
    label: 'Lower Limbs (Knee, Calf, Ankle & Foot)',
    region: 'legs',
    keywords: ['leg', 'knee', 'calf', 'foot', 'toe', 'dvt', 'gout', 'plantar', 'acl', 'osteoarthritis', 'peripheral artery']
  },
  spine: {
    id: 'spine',
    label: 'Vertebral Column & Spinal Cord',
    region: 'neck',
    keywords: ['spine', 'meningitis', 'cervical', 'nervous']
  }
};

const REGIONS = [
  { id: 'head', label: 'Head', color: '#db2777' },
  { id: 'neck', label: 'Neck', color: '#0891b2' },
  { id: 'chest', label: 'Chest', color: '#dc2626' },
  { id: 'abdomen', label: 'Abdomen', color: '#d97706' },
  { id: 'pelvis', label: 'Pelvis', color: '#059669' },
  { id: 'arms', label: 'Arms', color: '#2563eb' },
  { id: 'legs', label: 'Legs', color: '#4f46e5' }
];

const LEFT_CALLOUTS = [
  { organId: 'brain', label: 'Brain', lx: 82, ly: 46, tx: 196, ty: 46 },
  { organId: 'thyroid', label: 'Thyroid', lx: 82, ly: 105, tx: 209, ty: 108 },
  { organId: 'trachea', label: 'Trachea', lx: 82, ly: 123, tx: 217, ty: 122 },
  { organId: 'svc', label: 'Sup. Vena Cava', lx: 82, ly: 145, tx: 209, ty: 146 },
  { organId: 'lung', label: 'Right Lung', lx: 82, ly: 182, tx: 185, ty: 178 },
  { organId: 'liver', label: 'Liver', lx: 82, ly: 235, tx: 192, ty: 236 },
  { organId: 'gallbladder', label: 'Gallbladder', lx: 82, ly: 263, tx: 194, ty: 263 },
  { organId: 'kidney', label: 'Kidney', lx: 82, ly: 288, tx: 185, ty: 288 },
  { organId: 'ureter', label: 'Ureter', lx: 82, ly: 311, tx: 194, ty: 311 },
  { organId: 'appendix', label: 'Appendix', lx: 82, ly: 333, tx: 176, ty: 330 },
  { organId: 'bladder', label: 'Bladder', lx: 82, ly: 353, tx: 212, ty: 348 },
  { organId: 'urethra', label: 'Urethra', lx: 82, ly: 373, tx: 219, ty: 368 }
];

const RIGHT_CALLOUTS = [
  { organId: 'aorta', label: 'Aortic Arch', lx: 378, ly: 138, tx: 226, ty: 140 },
  { organId: 'heart', label: 'Heart', lx: 378, ly: 172, tx: 238, ty: 174 },
  { organId: 'esophagus', label: 'Esophagus', lx: 378, ly: 198, tx: 223, ty: 206 },
  { organId: 'diaphragm', label: 'Diaphragm', lx: 378, ly: 222, tx: 264, ty: 222 },
  { organId: 'spleen', label: 'Spleen', lx: 378, ly: 246, tx: 266, ty: 248 },
  { organId: 'stomach', label: 'Stomach', lx: 378, ly: 266, tx: 246, ty: 256 },
  { organId: 'pancreas', label: 'Pancreas', lx: 378, ly: 286, tx: 242, ty: 270 },
  { organId: 'small_intestine', label: 'Small Intestine', lx: 378, ly: 310, tx: 235, ty: 306 },
  { organId: 'large_intestine', label: 'Colon', lx: 378, ly: 334, tx: 262, ty: 302 },
  { organId: 'upper_limbs', label: 'Upper Limbs', lx: 378, ly: 364, tx: 312, ty: 270 },
  { organId: 'lower_limbs', label: 'Lower Limbs', lx: 378, ly: 445, tx: 246, ty: 445 }
];

export default function BodyMap({
  selectedRegion = 'all',
  selectedOrgan = null,
  activeReelRegion = null,
  onSelectRegion,
  onSelectOrgan
}) {
  const [view, setView] = useState('anterior');
  const [hoveredOrgan, setHoveredOrgan] = useState(null);
  const [showLabels, setShowLabels] = useState(true);

  const effectiveRegion =
    selectedRegion !== 'all' ? selectedRegion : activeReelRegion || 'all';

  const handleOrganClick = (organId) => {
    const organObj = ORGAN_CATALOG[organId];
    if (!organObj) return;

    if (onSelectOrgan) {
      onSelectOrgan(selectedOrgan?.id === organId ? null : organObj);
    }
    if (onSelectRegion) {
      onSelectRegion(organObj.region);
    }
  };

  const handleRegionButtonClick = (regionId) => {
    if (onSelectOrgan) onSelectOrgan(null);
    if (onSelectRegion) {
      onSelectRegion(selectedRegion === regionId ? 'all' : regionId);
    }
  };

  const isOrganHighlighted = (organId) => {
    const organObj = ORGAN_CATALOG[organId];
    if (!organObj) return true;

    if (hoveredOrgan) return hoveredOrgan === organId;
    if (selectedOrgan) return selectedOrgan.id === organId;
    if (effectiveRegion !== 'all') return organObj.region === effectiveRegion;
    return true;
  };

  const getOrganProps = (organId) => {
    const active = isOrganHighlighted(organId);
    const isFocused = hoveredOrgan === organId || selectedOrgan?.id === organId;

    return {
      style: {
        opacity: active ? 1 : 0.24,
        cursor: 'pointer',
        transition: 'opacity 0.2s ease, transform 0.2s ease'
      },
      'data-focused': isFocused ? 'true' : 'false',
      onClick: (e) => {
        e.stopPropagation();
        handleOrganClick(organId);
      },
      onMouseEnter: () => setHoveredOrgan(organId),
      onMouseLeave: () => setHoveredOrgan((prev) => (prev === organId ? null : prev))
    };
  };

  const activeStatusText = hoveredOrgan
    ? `Reference: ${ORGAN_CATALOG[hoveredOrgan]?.label}`
    : selectedOrgan
    ? `Focused: ${selectedOrgan.label}`
    : selectedRegion !== 'all'
    ? `Filtered Region: ${selectedRegion.toUpperCase()}`
    : activeReelRegion
    ? `Synced Reel Region: ${activeReelRegion.toUpperCase()}`
    : 'Click any organ, vessel, or label to filter';

  return (
    <aside className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col justify-between h-full">
      {/* Header Bar */}
      <div className="space-y-2 pb-2 border-b border-slate-100">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Crosshair className="w-4 h-4 text-blue-600 shrink-0" />
            <h2 className="text-sm font-extrabold text-slate-900 tracking-tight">
              Anatomical Reference Atlas
            </h2>
          </div>

          <div className="flex items-center gap-1">
            {view === 'anterior' && (
              <button
                type="button"
                onClick={() => setShowLabels((prev) => !prev)}
                className={`px-2 py-1 rounded-md border text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
                  showLabels
                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
                title="Toggle anatomical callout labels"
              >
                <Tag className="w-3 h-3" />
                <span>Labels</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setView((v) => (v === 'anterior' ? 'posterior' : 'anterior'))}
              className="px-2 py-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-[11px] font-semibold text-slate-700 inline-flex items-center gap-1 transition-colors"
              title="Flip Anterior / Posterior View"
            >
              <RotateCw className="w-3 h-3 text-blue-600" />
              <span>{view === 'anterior' ? 'Anterior' : 'Posterior'}</span>
            </button>
          </div>
        </div>

        <p
          className={`text-[11px] truncate ${
            hoveredOrgan || selectedOrgan || selectedRegion !== 'all'
              ? 'text-blue-600 font-bold'
              : 'text-slate-500 font-medium'
          }`}
        >
          {activeStatusText}
        </p>
      </div>

      {/* High-Detail Medical Vector Diagram */}
      <div className="flex-1 flex items-center justify-center my-1 overflow-hidden">
        <svg
          viewBox="0 0 460 638"
          className="w-full max-h-[520px] select-none"
          role="img"
          aria-label="Detailed Interactive Human Anatomical Reference Diagram"
        >
          <defs>
            <radialGradient id="bodySkinGrad" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f1f5f9" />
            </radialGradient>
            <linearGradient id="lungGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
            <linearGradient id="liverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#be123c" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
            <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#be123c" />
            </linearGradient>
          </defs>

          {/* Anatomical Silhouette Contour */}
          <path
            d="M220,14 C242,14 256,30 256,54 C256,70 248,82 238,89 L238,104 C254,112 276,118 294,126 C306,131 312,142 315,158 L334,258 L345,332 C347,342 340,352 334,352 C329,352 326,342 325,333 L321,348 C319,353 313,352 313,346 L316,324 L300,256 L284,174 L276,174 L274,232 L271,284 C276,304 282,326 280,352 L273,478 L266,596 L272,624 C274,632 256,634 251,625 L247,596 L236,482 L226,376 L214,376 L204,482 L193,596 L189,625 C184,634 166,632 168,624 L174,596 L167,478 L160,352 C158,326 164,304 169,284 L166,232 L164,174 L156,174 L140,256 L124,324 L127,346 C127,352 121,353 119,348 L115,333 C114,342 111,352 106,352 C100,352 93,342 95,332 L106,258 L125,158 C128,142 134,131 146,126 C164,118 186,112 202,104 L202,89 C192,82 184,70 184,54 C184,30 198,14 220,14 Z"
            fill="url(#bodySkinGrad)"
            stroke="#334155"
            strokeWidth="1.6"
          />

          {/* Thoracic Ribcage & Clavicle Reference Lines */}
          <g pointerEvents="none" opacity="0.45">
            <path
              d="M174,126 Q198,133 213,130 M266,126 Q242,133 227,130"
              fill="none"
              stroke="#64748b"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M173,144 C184,148 196,148 206,145 M170,160 C183,165 196,165 206,161 M169,176 C182,182 195,182 205,177 M170,192 C182,198 194,198 204,193 M267,144 C256,148 244,148 234,145 M270,160 C257,165 244,165 234,161 M271,176 C258,182 245,182 235,177 M270,192 C258,198 246,198 236,193"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.1"
              strokeDasharray="3 2"
            />
            {/* Pelvic Iliac Crest Reference */}
            <path
              d="M167,328 C172,350 186,366 205,371 M273,328 C268,350 254,366 235,371"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeDasharray="3 2"
            />
          </g>

          {view === 'anterior' ? (
            <>
              {/* 1. BRAIN (CORTICAL GYRI + CEREBELLUM) */}
              <g {...getOrganProps('brain')}>
                <path
                  d="M220,20 C239,20 250,33 250,50 C250,62 242,70 231,71 L225,85 L215,85 L209,71 C198,70 190,62 190,50 C190,33 201,20 220,20 Z"
                  fill="#fbcfe8"
                  stroke={hoveredOrgan === 'brain' || selectedOrgan?.id === 'brain' ? '#db2777' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'brain' || selectedOrgan?.id === 'brain' ? '2.2' : '1.3'}
                />
                {/* Longitudinal Fissure & Cortical Sulci */}
                <path
                  d="M220,21 L220,70 M197,35 Q207,30 215,37 M194,47 Q205,43 216,50 M197,59 Q208,55 217,62 M243,35 Q233,30 225,37 M246,47 Q235,43 224,50 M243,59 Q232,55 223,62 M206,40 Q202,48 207,55 M234,40 Q238,48 233,55"
                  fill="none"
                  stroke="#9d174d"
                  strokeWidth="1.15"
                  strokeLinecap="round"
                />
              </g>

              {/* Jugular & Carotid Cervical Vessels */}
              <g pointerEvents="none" opacity={hoveredOrgan || selectedOrgan ? 0.3 : 0.85}>
                <path d="M206,86 L209,134 L213,134 L210,86 Z M234,86 L231,134 L227,134 L230,86 Z" fill="#3b82f6" stroke="#1e293b" strokeWidth="0.7" />
                <path d="M211,86 L213,136 L216,136 L214,86 Z M229,86 L227,136 L224,136 L226,86 Z" fill="#ef4444" stroke="#1e293b" strokeWidth="0.7" />
              </g>

              {/* 2. TRACHEA & CARTILAGE RINGS */}
              <g {...getOrganProps('trachea')}>
                <rect
                  x="215"
                  y="93"
                  width="10"
                  height="45"
                  rx="2"
                  fill="#e2e8f0"
                  stroke={hoveredOrgan === 'trachea' || selectedOrgan?.id === 'trachea' ? '#0891b2' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'trachea' || selectedOrgan?.id === 'trachea' ? '2' : '1.1'}
                />
                <path
                  d="M215,99 H225 M215,105 H225 M215,111 H225 M215,117 H225 M215,123 H225 M215,129 H225 M215,134 H225"
                  stroke="#475569"
                  strokeWidth="1"
                />
              </g>

              {/* 3. THYROID GLAND */}
              <g {...getOrganProps('thyroid')}>
                <path
                  d="M216,102 C211,97 207,104 209,114 C210,119 215,118 217,114 L223,114 C225,118 230,119 231,114 C233,104 229,97 224,102 C222,105 218,105 216,102 Z"
                  fill="#f472b6"
                  stroke={hoveredOrgan === 'thyroid' || selectedOrgan?.id === 'thyroid' ? '#0891b2' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'thyroid' || selectedOrgan?.id === 'thyroid' ? '2.2' : '1.1'}
                />
              </g>

              {/* 4. UPPER LIMBS (BONES + BRACHIAL/RADIAL/ULNAR VESSELS) */}
              <g {...getOrganProps('upper_limbs')}>
                {/* Humerus, Radius & Ulna Reference */}
                <path
                  d="M153,156 L138,236 M136,248 L119,316 M287,156 L302,236 M304,248 L321,316"
                  stroke="#cbd5e1"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                />
                {/* Brachial & Radial Arteries */}
                <path
                  d="M236,136 C262,134 282,142 293,162 L308,242 L326,322 M308,242 L318,325"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth={hoveredOrgan === 'upper_limbs' || selectedOrgan?.id === 'upper_limbs' ? '4.2' : '2.6'}
                  strokeLinecap="round"
                />
                <path
                  d="M204,139 C179,138 160,145 150,164 L135,244 L122,325 M135,244 L115,322"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth={hoveredOrgan === 'upper_limbs' || selectedOrgan?.id === 'upper_limbs' ? '4.2' : '2.6'}
                  strokeLinecap="round"
                />
                {/* Cephalic/Basilic Veins */}
                <path
                  d="M206,135 C178,133 157,141 146,161 L131,241 L113,320 M234,135 C263,133 284,141 295,161 L310,241 L328,320"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* 5. LUNGS & BRONCHIAL TREE */}
              <g {...getOrganProps('lung')}>
                <path
                  d="M210,132 C192,130 176,146 172,176 C169,196 171,214 176,222 C188,217 202,216 211,218 Z"
                  fill="url(#lungGrad)"
                  stroke={hoveredOrgan === 'lung' || selectedOrgan?.id === 'lung' ? '#dc2626' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'lung' || selectedOrgan?.id === 'lung' ? '2.2' : '1.3'}
                />
                <path
                  d="M230,132 C248,130 264,146 268,176 C271,196 269,214 264,222 C252,217 238,216 229,218 Z"
                  fill="url(#lungGrad)"
                  stroke={hoveredOrgan === 'lung' || selectedOrgan?.id === 'lung' ? '#dc2626' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'lung' || selectedOrgan?.id === 'lung' ? '2.2' : '1.3'}
                />
                {/* Lobular Fissures & Bronchioles */}
                <path
                  d="M173,174 Q192,178 210,175 M172,196 Q191,194 210,198 M267,184 Q248,180 230,186"
                  fill="none"
                  stroke="#475569"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <path
                  d="M208,158 L192,150 M199,154 L194,142 M195,152 L183,156 M206,166 L186,174 M195,170 L188,184 M205,176 L184,198 M232,158 L248,150 M241,154 L246,142 M245,152 L257,156 M234,166 L254,174 M245,170 L252,184 M235,176 L256,198"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </g>

              {/* 6. SUPERIOR VENA CAVA */}
              <g {...getOrganProps('svc')}>
                <path
                  d="M206,132 L214,132 L214,162 L206,162 Z"
                  fill="#3b82f6"
                  stroke={hoveredOrgan === 'svc' || selectedOrgan?.id === 'svc' ? '#dc2626' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'svc' || selectedOrgan?.id === 'svc' ? '2.2' : '1.1'}
                />
              </g>

              {/* 7. AORTIC ARCH & ABDOMINAL AORTA */}
              <g {...getOrganProps('aorta')}>
                <path
                  d="M216,158 L216,141 C216,132 232,132 232,143 L232,162 L224,162 L224,145 C224,141 222,141 222,145 L222,158 Z"
                  fill="#ef4444"
                  stroke={hoveredOrgan === 'aorta' || selectedOrgan?.id === 'aorta' ? '#dc2626' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'aorta' || selectedOrgan?.id === 'aorta' ? '2.2' : '1.1'}
                />
                <path
                  d="M219,134 L218,125 M224,133 L224,124 M228,135 L231,126"
                  stroke="#ef4444"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M219,224 L226,224 L226,316 L239,369 L234,371 L221,322 L204,371 L199,369 L219,316 Z"
                  fill="#ef4444"
                  stroke="#1e293b"
                  strokeWidth="0.9"
                />
              </g>

              {/* 8. ESOPHAGUS */}
              <g {...getOrganProps('esophagus')}>
                <rect
                  x="219"
                  y="188"
                  width="8"
                  height="36"
                  fill="#fbcfe8"
                  stroke={hoveredOrgan === 'esophagus' || selectedOrgan?.id === 'esophagus' ? '#dc2626' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'esophagus' || selectedOrgan?.id === 'esophagus' ? '2' : '1.1'}
                />
              </g>

              {/* 9. HEART & CORONARY VESSELS */}
              <g {...getOrganProps('heart')}>
                <path
                  d="M214,158 C206,162 204,176 209,188 C214,199 228,206 238,206 C246,205 248,192 244,178 C240,165 231,156 222,157 Z"
                  fill="url(#heartGrad)"
                  stroke={hoveredOrgan === 'heart' || selectedOrgan?.id === 'heart' ? '#dc2626' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'heart' || selectedOrgan?.id === 'heart' ? '2.4' : '1.3'}
                />
                {/* Coronary Sulcus & LAD Vessel */}
                <path
                  d="M208,167 C215,164 221,168 218,175 M231,162 C238,162 241,168 237,174 M222,166 C224,178 228,191 235,203 M225,180 L215,188 M227,187 L239,191"
                  fill="none"
                  stroke="#ffe4e6"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </g>

              {/* 10. DIAPHRAGM */}
              <g {...getOrganProps('diaphragm')}>
                <path
                  d="M174,223 C194,212 246,212 266,223 L265,229 C246,219 194,219 175,229 Z"
                  fill="#f8fafc"
                  stroke={hoveredOrgan === 'diaphragm' || selectedOrgan?.id === 'diaphragm' ? '#dc2626' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'diaphragm' || selectedOrgan?.id === 'diaphragm' ? '2' : '1.2'}
                />
              </g>

              {/* Inferior Vena Cava Background */}
              <g pointerEvents="none" opacity={hoveredOrgan || selectedOrgan ? 0.25 : 0.85}>
                <path
                  d="M211,224 L218,224 L218,318 L201,370 L195,368 L211,316 Z M218,322 L237,370 L243,368 L223,316 L218,316 Z"
                  fill="#3b82f6"
                  stroke="#1e293b"
                  strokeWidth="0.9"
                />
              </g>

              {/* 11. SPLEEN */}
              <g {...getOrganProps('spleen')}>
                <path
                  d="M261,236 C270,236 274,248 270,259 C266,266 259,264 258,255 Z"
                  fill="#9f1239"
                  stroke={hoveredOrgan === 'spleen' || selectedOrgan?.id === 'spleen' ? '#d97706' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'spleen' || selectedOrgan?.id === 'spleen' ? '2.2' : '1.2'}
                />
              </g>

              {/* 12. STOMACH */}
              <g {...getOrganProps('stomach')}>
                <path
                  d="M221,226 C236,224 258,230 262,246 C265,260 252,272 234,272 C220,272 212,265 210,257 L218,252 C221,257 228,259 235,257 C242,255 243,245 236,240 C230,236 222,236 218,236 Z"
                  fill="#fecdd3"
                  stroke={hoveredOrgan === 'stomach' || selectedOrgan?.id === 'stomach' ? '#d97706' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'stomach' || selectedOrgan?.id === 'stomach' ? '2.2' : '1.2'}
                />
                {/* Gastric Rugae Folds */}
                <path
                  d="M226,232 Q244,234 252,246 M224,242 Q242,244 248,255 M222,251 Q236,253 242,262"
                  fill="none"
                  stroke="#be123c"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </g>

              {/* 13. PANCREAS */}
              <g {...getOrganProps('pancreas')}>
                <path
                  d="M206,264 C218,261 242,261 256,265 C259,267 258,274 253,275 C239,274 218,275 205,274 C201,273 201,266 206,264 Z"
                  fill="#fde68a"
                  stroke={hoveredOrgan === 'pancreas' || selectedOrgan?.id === 'pancreas' ? '#d97706' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'pancreas' || selectedOrgan?.id === 'pancreas' ? '2.2' : '1.1'}
                />
                <path d="M210,269 L251,270" stroke="#b45309" strokeWidth="1" strokeDasharray="2 2" />
              </g>

              {/* 14. LIVER */}
              <g {...getOrganProps('liver')}>
                <path
                  d="M174,228 C192,218 226,220 246,228 C248,233 236,241 218,246 C202,251 186,264 176,268 C171,264 170,244 174,228 Z"
                  fill="url(#liverGrad)"
                  stroke={hoveredOrgan === 'liver' || selectedOrgan?.id === 'liver' ? '#d97706' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'liver' || selectedOrgan?.id === 'liver' ? '2.2' : '1.3'}
                />
                <path d="M212,222 L208,248" stroke="#fecdd3" strokeWidth="1.1" />
              </g>

              {/* 15. GALLBLADDER */}
              <g {...getOrganProps('gallbladder')}>
                <path
                  d="M194,255 C199,255 202,264 198,271 C195,275 189,271 190,263 Z"
                  fill="#10b981"
                  stroke={hoveredOrgan === 'gallbladder' || selectedOrgan?.id === 'gallbladder' ? '#d97706' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'gallbladder' || selectedOrgan?.id === 'gallbladder' ? '2.2' : '1.1'}
                />
              </g>

              {/* 16. KIDNEYS */}
              <g {...getOrganProps('kidney')}>
                <path
                  d="M189,276 C181,276 178,286 180,295 C182,302 189,303 193,297 C195,293 195,285 193,280 C192,277 190,276 189,276 Z"
                  fill="#be123c"
                  stroke={hoveredOrgan === 'kidney' || selectedOrgan?.id === 'kidney' ? '#059669' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'kidney' || selectedOrgan?.id === 'kidney' ? '2.2' : '1.2'}
                />
                <path
                  d="M251,278 C259,278 262,288 260,297 C258,304 251,305 247,299 C245,295 245,287 247,282 C248,279 250,278 251,278 Z"
                  fill="#be123c"
                  stroke={hoveredOrgan === 'kidney' || selectedOrgan?.id === 'kidney' ? '#059669' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'kidney' || selectedOrgan?.id === 'kidney' ? '2.2' : '1.2'}
                />
              </g>

              {/* 17. LARGE INTESTINE (COLON HAUSTRA) */}
              <g {...getOrganProps('large_intestine')}>
                <path
                  d="M174,316 C172,302 173,284 175,274 C177,269 188,272 204,274 C222,276 244,274 262,272 C267,272 268,286 267,304 C266,318 264,330 252,334 C240,337 226,334 224,344 L216,344 C216,330 232,326 246,325 C254,324 255,312 255,298 C255,288 254,283 246,284 C228,286 206,287 188,284 C184,284 185,302 186,316 C186,322 175,322 174,316 Z"
                  fill="#e2e8f0"
                  stroke={hoveredOrgan === 'large_intestine' || selectedOrgan?.id === 'large_intestine' ? '#d97706' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'large_intestine' || selectedOrgan?.id === 'large_intestine' ? '2.2' : '1.3'}
                />
                <path
                  d="M174,306 H185 M174,295 H185 M175,284 H185 M196,274 V285 M210,275 V286 M224,275 V286 M238,274 V285 M252,273 V284 M256,294 H267 M256,306 H266 M253,318 H263"
                  stroke="#64748b"
                  strokeWidth="1"
                />
              </g>

              {/* 18. SMALL INTESTINE */}
              <g {...getOrganProps('small_intestine')}>
                <path
                  d="M193,284 C205,280 218,286 228,283 C239,280 250,286 248,296 C246,304 252,312 246,320 C238,327 224,323 215,326 C204,329 191,324 191,314 C191,304 188,292 193,284 Z"
                  fill="#fbcfe8"
                  stroke={hoveredOrgan === 'small_intestine' || selectedOrgan?.id === 'small_intestine' ? '#d97706' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'small_intestine' || selectedOrgan?.id === 'small_intestine' ? '2.2' : '1.2'}
                />
                <path
                  d="M196,294 Q212,290 222,297 T243,295 M194,305 Q210,301 224,308 T244,307 M197,316 Q214,312 228,318 T241,317 M214,285 Q210,304 216,324 M231,284 Q227,304 232,323"
                  fill="none"
                  stroke="#831843"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </g>

              {/* 19. APPENDIX */}
              <g {...getOrganProps('appendix')}>
                <path
                  d="M178,318 C174,324 171,332 173,337 C175,339 179,338 179,334 C178,329 180,324 183,320 Z"
                  fill="#ef4444"
                  stroke={hoveredOrgan === 'appendix' || selectedOrgan?.id === 'appendix' ? '#d97706' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'appendix' || selectedOrgan?.id === 'appendix' ? '2.2' : '1.1'}
                />
              </g>

              {/* 20. URETERS */}
              <g {...getOrganProps('ureter')}>
                <path
                  d="M192,296 C193,315 198,332 210,342 M248,298 C247,317 242,332 230,342"
                  fill="none"
                  stroke={hoveredOrgan === 'ureter' || selectedOrgan?.id === 'ureter' ? '#059669' : '#475569'}
                  strokeWidth={hoveredOrgan === 'ureter' || selectedOrgan?.id === 'ureter' ? '3.5' : '2.2'}
                  strokeLinecap="round"
                />
              </g>

              {/* 21. BLADDER */}
              <g {...getOrganProps('bladder')}>
                <path
                  d="M206,342 C206,334 234,334 234,342 C234,352 226,358 220,358 C214,358 206,352 206,342 Z"
                  fill="#fde047"
                  stroke={hoveredOrgan === 'bladder' || selectedOrgan?.id === 'bladder' ? '#059669' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'bladder' || selectedOrgan?.id === 'bladder' ? '2.2' : '1.3'}
                />
              </g>

              {/* 22. URETHRA */}
              <g {...getOrganProps('urethra')}>
                <path
                  d="M217,358 L222,358 L221,375 L218,375 Z"
                  fill="#f472b6"
                  stroke={hoveredOrgan === 'urethra' || selectedOrgan?.id === 'urethra' ? '#059669' : '#1e293b'}
                  strokeWidth={hoveredOrgan === 'urethra' || selectedOrgan?.id === 'urethra' ? '2' : '1'}
                />
              </g>

              {/* 23. LOWER LIMBS (FEMUR, PATELLA, TIBIA, FEMORAL ARTERY & DEEP VEINS) */}
              <g {...getOrganProps('lower_limbs')}>
                <path
                  d="M188,374 L190,478 M190,494 L186,594 M252,374 L250,478 M250,494 L254,594"
                  stroke="#cbd5e1"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                {/* Patella Kneecaps */}
                <ellipse cx="190" cy="485" rx="6" ry="7" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
                <ellipse cx="250" cy="485" rx="6" ry="7" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
                {/* Deep Femoral/Popliteal Veins (DVT Reference) */}
                <path
                  d="M198,370 L193,485 L188,596 M240,370 L245,485 L250,596"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Femoral/Tibial Arteries (PAD Reference) */}
                <path
                  d="M202,371 L197,485 L193,596 M236,371 L241,485 L245,596"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth={hoveredOrgan === 'lower_limbs' || selectedOrgan?.id === 'lower_limbs' ? '4.2' : '2.8'}
                  strokeLinecap="round"
                />
              </g>

              {/* CALLOUT LEADER LINES & LABELS */}
              {showLabels && (
                <g className="text-[9.5px] font-semibold">
                  {LEFT_CALLOUTS.map((item) => {
                    const active =
                      hoveredOrgan === item.organId || selectedOrgan?.id === item.organId;
                    return (
                      <g
                        key={item.organId}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOrganClick(item.organId);
                        }}
                        onMouseEnter={() => setHoveredOrgan(item.organId)}
                        onMouseLeave={() =>
                          setHoveredOrgan((prev) => (prev === item.organId ? null : prev))
                        }
                        style={{ cursor: 'pointer' }}
                      >
                        <line
                          x1={item.lx + 3}
                          y1={item.ly}
                          x2={item.tx}
                          y2={item.ty}
                          stroke={active ? '#2563eb' : '#475569'}
                          strokeWidth={active ? '1.7' : '0.9'}
                          pointerEvents="none"
                        />
                        <circle
                          cx={item.tx}
                          cy={item.ty}
                          r={active ? '3.2' : '2'}
                          fill={active ? '#2563eb' : '#1e293b'}
                          pointerEvents="none"
                        />
                        <text
                          x={item.lx}
                          y={item.ly + 3}
                          textAnchor="end"
                          fill={active ? '#1d4ed8' : '#1e293b'}
                          fontWeight={active ? '700' : '600'}
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}

                  {RIGHT_CALLOUTS.map((item) => {
                    const active =
                      hoveredOrgan === item.organId || selectedOrgan?.id === item.organId;
                    return (
                      <g
                        key={item.organId}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOrganClick(item.organId);
                        }}
                        onMouseEnter={() => setHoveredOrgan(item.organId)}
                        onMouseLeave={() =>
                          setHoveredOrgan((prev) => (prev === item.organId ? null : prev))
                        }
                        style={{ cursor: 'pointer' }}
                      >
                        <line
                          x1={item.lx - 3}
                          y1={item.ly}
                          x2={item.tx}
                          y2={item.ty}
                          stroke={active ? '#2563eb' : '#475569'}
                          strokeWidth={active ? '1.7' : '0.9'}
                          pointerEvents="none"
                        />
                        <circle
                          cx={item.tx}
                          cy={item.ty}
                          r={active ? '3.2' : '2'}
                          fill={active ? '#2563eb' : '#1e293b'}
                          pointerEvents="none"
                        />
                        <text
                          x={item.lx}
                          y={item.ly + 3}
                          textAnchor="start"
                          fill={active ? '#1d4ed8' : '#1e293b'}
                          fontWeight={active ? '700' : '600'}
                        >
                          {item.label}
                        </text>
                      </g>
                    );
                  })}
                </g>
              )}
            </>
          ) : (
            /* POSTERIOR VIEW */
            <>
              <g {...getOrganProps('brain')}>
                <path
                  d="M220,21 C238,21 249,33 249,48 C249,58 242,65 234,67 L206,67 C198,65 191,58 191,48 C191,33 202,21 220,21 Z"
                  fill="#fbcfe8"
                  stroke="#1e293b"
                  strokeWidth="1.3"
                />
                <ellipse cx="220" cy="70" rx="16" ry="8" fill="#f472b6" stroke="#1e293b" strokeWidth="1.2" />
              </g>

              <g {...getOrganProps('spine')}>
                <rect x="215" y="78" width="10" height="245" rx="3" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.2" />
                <path d="M215,92 H225 M215,112 H225 M215,132 H225 M215,152 H225 M215,172 H225 M215,192 H225 M215,212 H225 M215,232 H225 M215,252 H225 M215,272 H225 M215,292 H225 M215,312 H225" stroke="#475569" strokeWidth="1" />
              </g>

              <g {...getOrganProps('lung')}>
                <path d="M212,130 C192,130 175,148 172,180 C170,202 173,218 178,224 L212,220 Z" fill="url(#lungGrad)" stroke="#1e293b" strokeWidth="1.3" />
                <path d="M228,130 C248,130 265,148 268,180 C270,202 267,218 262,224 L228,220 Z" fill="url(#lungGrad)" stroke="#1e293b" strokeWidth="1.3" />
              </g>

              <g {...getOrganProps('kidney')}>
                <ellipse cx="195" cy="256" rx="10" ry="16" fill="#be123c" stroke="#1e293b" strokeWidth="1.3" />
                <ellipse cx="245" cy="256" rx="10" ry="16" fill="#be123c" stroke="#1e293b" strokeWidth="1.3" />
              </g>

              <g {...getOrganProps('upper_limbs')}>
                <path d="M153,156 L136,242 L118,322 M287,156 L304,242 L322,322" fill="none" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" />
              </g>

              <g {...getOrganProps('lower_limbs')}>
                <path d="M198,356 L192,485 L188,596 M242,356 L248,485 L252,596" fill="none" stroke="#4f46e5" strokeWidth="3.5" strokeLinecap="round" />
              </g>
            </>
          )}
        </svg>
      </div>

      {/* Bottom Anatomical Region Filter Pills */}
      <div className="pt-2.5 border-t border-slate-100 flex flex-wrap gap-1 justify-center">
        <button
          type="button"
          onClick={() => handleRegionButtonClick('all')}
          className={`text-[11px] px-2.5 py-1 rounded-full font-bold border transition-colors ${
            selectedRegion === 'all' && !selectedOrgan
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
          }`}
        >
          All
        </button>
        {REGIONS.map((reg) => {
          const isRegionActive = !selectedOrgan && selectedRegion === reg.id;
          return (
            <button
              key={reg.id}
              type="button"
              onClick={() => handleRegionButtonClick(reg.id)}
              className={`inline-flex items-center gap-1 text-[11px] px-2 py-1 rounded-full font-bold border transition-colors ${
                isRegionActive
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: reg.color }} />
              <span>{reg.label}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
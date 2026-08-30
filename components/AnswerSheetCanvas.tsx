'use client';

import React, { useRef, useEffect } from 'react';
import { QuestionItem, UnmatchedAnswer } from '@/types/qa';
import { Layers, AlertCircle } from 'lucide-react';

interface AnswerSheetCanvasProps {
  currentPage: number;
  zoom: number;
  activeQuestion: QuestionItem | null;
  onSelectQuestion: (question: QuestionItem) => void;
  allQuestions: QuestionItem[];
  unmatchedAnswers: UnmatchedAnswer[];
  onSelectUnmatched?: (unmatched: UnmatchedAnswer) => void;
  activeUnmatched?: UnmatchedAnswer | null;
  customPageImages?: { [pageNumber: number]: string };
}

export const AnswerSheetCanvas: React.FC<AnswerSheetCanvasProps> = ({
  currentPage,
  zoom,
  activeQuestion,
  onSelectQuestion,
  allQuestions,
  unmatchedAnswers,
  onSelectUnmatched,
  activeUnmatched,
  customPageImages
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeHighlightRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to highlight when activeQuestion changes
  useEffect(() => {
    if (activeHighlightRef.current && containerRef.current) {
      activeHighlightRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [activeQuestion, currentPage]);

  const customImage = customPageImages ? customPageImages[currentPage] : undefined;

  // Find all answer regions on this current page
  const pageRegions = allQuestions.flatMap((q) =>
    q.answerRegions
      .filter((r) => r.pageNumber === currentPage)
      .map((r) => ({
        question: q,
        region: r,
        isActive: activeQuestion?.id === q.id
      }))
  );

  const pageUnmatched = unmatchedAnswers.filter((u) => u.pageNumber === currentPage);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-auto bg-[#3a3b3c]/20 flex justify-center p-2 sm:p-4 md:p-6"
    >
      <div
        style={{
          transform: `scale(${zoom / 100})`,
          transformOrigin: 'top center',
          transition: 'transform 0.15s ease-out'
        }}
        className="relative bg-white shadow-2xl rounded-sm border border-slate-300 w-full max-w-[850px] min-h-[1100px] text-slate-800 selection:bg-amber-200"
      >
        {/* Custom Uploaded Image or Handwritten Notebook Simulation */}
        {customImage ? (
          <div className="relative w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={customImage}
              alt={`Answer Sheet Page ${currentPage}`}
              className="w-full h-auto block select-none"
            />
          </div>
        ) : (
          <NotebookPaperSimulation currentPage={currentPage} />
        )}

        {/* Bounding Box Highlights for the Current Page */}
        <div className="absolute inset-0 pointer-events-none">
          {pageRegions.map(({ question, region, isActive }, idx) => {
            const { x, y, width, height } = region.boundingBox;

            return (
              <div
                key={`${question.id}-${idx}`}
                ref={isActive ? activeHighlightRef : null}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectQuestion(question);
                }}
                className={`absolute cursor-pointer transition-all duration-200 pointer-events-auto rounded-lg ${
                  isActive
                    ? 'border-[2.5px] border-[#22c55e] bg-[#22c55e]/10 shadow-[0_0_15px_rgba(34,197,94,0.35)] z-20'
                    : 'border border-dashed border-emerald-400/40 hover:border-emerald-500 hover:bg-emerald-500/5 z-10'
                }`}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: `${width}%`,
                  height: `${height}%`
                }}
              >
                {/* Green badge pill matching UI screenshot */}
                <div
                  className={`absolute -top-3.5 left-2 px-2 py-0.5 rounded text-[11px] font-bold tracking-wide flex items-center gap-1 shadow-sm ${
                    isActive
                      ? 'bg-[#16a34a] text-white'
                      : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  }`}
                >
                  <span>Q{question.fullNumberLabel}</span>
                  {region.partLabel && (
                    <span className="text-[9px] opacity-90">({region.partLabel})</span>
                  )}
                </div>

                {/* Multi-page indicator if answer spans across pages */}
                {question.answerRegions.length > 1 && isActive && (
                  <div className="absolute bottom-2 right-2 bg-emerald-700/90 text-white text-[10px] px-2 py-0.5 rounded shadow flex items-center gap-1 font-sans">
                    <Layers className="w-3 h-3" />
                    <span>Multi-page answer ({question.answerRegions.length} parts)</span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Unmatched Answers Highlight */}
          {pageUnmatched.map((unmatched) => {
            const { x, y, width, height } = unmatched.boundingBox;
            const isUnmatchedActive = activeUnmatched?.id === unmatched.id;

            return (
              <div
                key={unmatched.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectUnmatched?.(unmatched);
                }}
                className={`absolute cursor-pointer pointer-events-auto rounded-lg border-2 border-amber-500 bg-amber-500/10 ${
                  isUnmatchedActive ? 'ring-2 ring-amber-400 shadow-md z-20' : 'z-10'
                }`}
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: `${width}%`,
                  height: `${height}%`
                }}
              >
                <div className="absolute -top-3.5 left-2 px-2 py-0.5 rounded bg-amber-500 text-white text-[10px] font-bold flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>Unmatched Handwriting</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Realistic handwritten lined notebook simulation for sample pages
function NotebookPaperSimulation({ currentPage }: { currentPage: number }) {
  return (
    <div className="relative w-full min-h-[1100px] bg-[#fbfbfa] p-8 font-serif select-none overflow-hidden">
      {/* Red vertical left margin rule */}
      <div className="absolute top-0 bottom-0 left-16 md:left-20 w-[1.5px] bg-[#f87171]/60" />
      <div className="absolute top-0 bottom-0 left-[66px] md:left-[82px] w-[1px] bg-[#f87171]/30" />

      {/* Horizontal ruled blue lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to bottom, transparent 27px, #cbd5e1 28px)',
          backgroundSize: '100% 28px',
          marginTop: '60px'
        }}
      />

      {/* Content depending on page number */}
      <div className="relative pl-12 md:pl-16 pr-4 pt-8 text-[#1e293b] font-sans">
        {currentPage === 1 && (
          <div className="space-y-6 leading-[28px] text-[15px] font-normal tracking-wide">
            {/* Q1 */}
            <div className="pt-2">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q1.</span>
              <span>
                Photosynthesis is the process used by green plants and some other organisms
                to convert light energy into chemical energy.
              </span>
            </div>

            {/* Chemical Equation Box */}
            <div className="my-2 border border-slate-700 bg-white/60 p-3 rounded text-center font-mono text-[14px] max-w-[500px] mx-auto shadow-sm">
              6CO₂ + 6H₂O &nbsp;
              <span className="inline-block border-b border-slate-600 px-2 text-xs">
                Light / Chlorophyll
              </span>
              &nbsp;→ C₆H₁₂O₆ + 6O₂
            </div>

            {/* Diagram */}
            <div className="flex justify-center my-3">
              <svg
                width="280"
                height="150"
                viewBox="0 0 280 150"
                className="text-slate-700 font-sans"
              >
                {/* Sun */}
                <circle cx="140" cy="20" r="12" fill="none" stroke="#eab308" strokeWidth="2" />
                <path
                  d="M140 3v5 M140 32v5 M123 20h5 M152 20h5 M128 8l4 4 M148 28l4 4 M128 32l4-4 M148 12l4-4"
                  stroke="#eab308"
                  strokeWidth="2"
                />
                <text x="160" y="24" fontSize="11" fill="#475569">
                  Sunlight
                </text>

                {/* Plant stem & leaves */}
                <path d="M140 40 Q140 85 140 115" stroke="#334155" strokeWidth="2.5" fill="none" />
                {/* Leaves */}
                <path
                  d="M140 65 Q115 50 105 65 Q125 75 140 68"
                  fill="#dcfce7"
                  stroke="#166534"
                  strokeWidth="1.5"
                />
                <path
                  d="M140 68 Q165 50 175 65 Q155 75 140 71"
                  fill="#dcfce7"
                  stroke="#166534"
                  strokeWidth="1.5"
                />

                {/* Roots */}
                <path
                  d="M140 115 Q130 135 125 145 M140 115 Q145 138 150 145 M140 115 L140 148"
                  stroke="#64748b"
                  strokeWidth="1.5"
                />

                {/* Labels with arrows */}
                <text x="35" y="70" fontSize="12" fill="#334155">
                  Carbon dioxide →
                </text>
                <text x="185" y="70" fontSize="12" fill="#334155">
                  ← Oxygen
                </text>
                <text x="155" y="140" fontSize="11" fill="#334155">
                  Water
                </text>
              </svg>
            </div>

            {/* Q2 */}
            <div className="pt-6">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q2.</span>
              <span>
                The process mainly occurs in the chloroplast of the plant cell. It has two main stages:
              </span>
              <div className="pl-6 mt-1 space-y-1 text-slate-700">
                <p>1. Light reaction — Captures light energy in thylakoids.</p>
                <p>2. Dark reaction (Calvin cycle) — Uses stored chemical energy to synthesize glucose.</p>
              </div>
            </div>

            {/* Q3 */}
            <div className="pt-6">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q3.</span>
              <span>
                Chloroplasts contain chlorophyll pigments (types a &amp; b) embedded in the thylakoid
                membranes that absorb wavelengths of blue and red light while reflecting green.
              </span>
              <p className="pl-6 mt-1 text-slate-700">
                Light-dependent reactions yield ATP and NADPH, whereas light-independent reactions
                occur in the stroma where carbon fixation takes place.
              </p>
            </div>
          </div>
        )}

        {currentPage === 2 && (
          <div className="space-y-6 leading-[28px] text-[15px] font-normal tracking-wide">
            {/* Q5 */}
            <div className="pt-2">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q5.</span>
              <span>Alveolus and Capillary Gas Exchange:</span>
              <div className="my-3 flex justify-center">
                <svg width="340" height="150" viewBox="0 0 340 150" className="text-slate-700">
                  {/* Alveolar sac */}
                  <circle
                    cx="150"
                    cy="75"
                    r="55"
                    fill="#fef2f2"
                    stroke="#ef4444"
                    strokeWidth="2"
                    strokeDasharray="4 2"
                  />
                  <text x="110" y="80" fontSize="12" fill="#991b1b" fontWeight="600">
                    Alveolar Sac
                  </text>
                  {/* Capillary surrounding */}
                  <path
                    d="M70 75 Q90 145 150 145 Q210 145 230 75"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="4"
                  />
                  <text x="215" y="145" fontSize="11" fill="#1d4ed8">
                    Pulmonary Capillary
                  </text>
                  {/* Diffusion arrows */}
                  <text x="130" y="105" fontSize="11" fill="#15803d">
                    O₂ ↓ &nbsp; CO₂ ↑
                  </text>
                </svg>
              </div>
              <p className="text-slate-700 pl-4">
                Gas exchange occurs via passive diffusion across the ultra-thin respiratory
                membrane into surrounding capillary blood.
              </p>
            </div>

            {/* Q6 - Part 1 (Multi-page answer) */}
            <div className="pt-6">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q6.</span>
              <span>Human Digestive System Diagram (Part 1 - Upper GI):</span>
              <div className="pl-4 mt-2 space-y-1 text-slate-700">
                <p>• Esophagus leads food bolus down via peristalsis.</p>
                <p>• Stomach: Secretes HCl (pH ~1.5 - 2.0) and pepsinogen for protein hydrolysis.</p>
                <p>• Pancreas &amp; Liver: Bile emulsifies lipids; pancreatic juice breaks peptides.</p>
                <p className="italic text-emerald-600 text-xs">
                  [Continued on Page 3 with lower intestinal absorption structure...]
                </p>
              </div>
            </div>
          </div>
        )}

        {currentPage === 3 && (
          <div className="space-y-6 leading-[28px] text-[15px] font-normal tracking-wide">
            {/* Q6 - Part 2 */}
            <div className="pt-2">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q6 (contd).</span>
              <span className="text-slate-700">
                Small Intestine (Duodenum, Jejunum, Ileum): Site of maximal nutrient absorption due
                to millions of finger-like villi and microvilli increasing surface area.
              </span>
            </div>

            {/* Q7 */}
            <div className="pt-6">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q7.</span>
              <span>Nephron Structure &amp; Filtration:</span>
              <div className="pl-4 mt-2 space-y-1 text-slate-700">
                <p>• Bowman&apos;s capsule encapsulates the high-pressure glomerulus.</p>
                <p>• Proximal convoluted tubule (PCT): 70–80% electrolyte &amp; water reabsorption.</p>
                <p>• Loop of Henle: Generates hypertonic medullary gradient.</p>
                <p>• Distal convoluted tubule (DCT) and Collecting Duct: Hormonal fine-tuning by ADH.</p>
              </div>
            </div>

            {/* Q12 & Q13 */}
            <div className="pt-6">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q12 &amp; Q13.</span>
              <span>Ventilation Calculations:</span>
              <div className="pl-4 mt-2 space-y-1 text-slate-700 font-mono text-sm bg-slate-50 p-3 rounded">
                <p>Tidal Volume (VT) = 0.5 L, Respiratory Rate (f) = 12 breaths/min</p>
                <p>Minute Ventilation = VT × f = 0.5 × 12 = 6.0 L/min</p>
                <p>Dead Space (VD) = 0.15 L</p>
                <p>Alveolar Ventilation = (VT - VD) × f = (0.5 - 0.15) × 12 = 4.2 L/min</p>
              </div>
            </div>
          </div>
        )}

        {currentPage === 4 && (
          <div className="space-y-6 leading-[28px] text-[15px] font-normal tracking-wide">
            {/* Q8 */}
            <div className="pt-2">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q8.</span>
              <span>
                Palisade mesophyll cells are column-shaped and tightly packed with abundant
                chloroplasts to maximize sunlight interception, while spongy mesophyll has loose
                intercellular spaces for rapid diffusion of gases.
              </span>
            </div>

            {/* Q9 */}
            <div className="pt-4">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q9.</span>
              <span>
                Transpiration is the evaporative loss of water vapor primarily through open stomata.
                Increased temperature and air velocity accelerate transpiration by steepening vapor
                gradients.
              </span>
            </div>

            {/* Q10 */}
            <div className="pt-4">
              <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q10.</span>
              <span>
                Xylem vessels feature hollow lumen dead cells fortified with thick lignified
                secondary cell walls, preventing inward collapse under intense transpiration pull.
              </span>
            </div>

            {/* Q11 a & b */}
            <div className="pt-4">
              <div>
                <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q11 a.</span>
                <span>
                  Plant B is suffering from etiolation caused by prolonged absence of radiant light,
                  resulting in lack of chlorophyll pigment production.
                </span>
              </div>
              <div className="mt-3">
                <span className="font-semibold text-slate-800 mr-2 text-[16px]">Q11 b.</span>
                <span>
                  Gradually introduce Plant B to indirect sunlight and provide balanced nitrogenous
                  fertilizer.
                </span>
              </div>
            </div>

            {/* Unmatched student handwritten section */}
            <div className="pt-8 border-t border-dashed border-amber-300">
              <span className="font-semibold text-amber-700 mr-2 text-[14px]">
                Student Extra Note (Unmatched):
              </span>
              <p className="text-amber-900/80 italic text-sm">
                Bonus Notes: Mitochondria generates ATP through oxidative phosphorylation using
                Krebs cycle in matrix and electron transport chain on inner cristae membrane.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

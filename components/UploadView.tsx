'use client';

import React, { useRef } from 'react';
import {
  UploadCloud,
  X,
  ArrowRight,
  Sparkles,
  BookOpen,
  Clock,
  Settings,
  Cloud
} from 'lucide-react';

interface UploadViewProps {
  questionPaperFile: File | null;
  answerSheetFile: File | null;
  onQuestionPaperSelect: (file: File | null) => void;
  onAnswerSheetSelect: (file: File | null) => void;
  onStartMapping: () => void;
  onLoadSample: () => void;
}

export const UploadView: React.FC<UploadViewProps> = ({
  questionPaperFile,
  answerSheetFile,
  onQuestionPaperSelect,
  onAnswerSheetSelect,
  onStartMapping,
  onLoadSample
}) => {
  const qpInputRef = useRef<HTMLInputElement>(null);
  const asInputRef = useRef<HTMLInputElement>(null);

  const canStart = !!questionPaperFile && !!answerSheetFile;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center overflow-y-auto px-4 py-2 sm:py-4 md:py-6">
      <div className="w-full max-w-2xl flex flex-col items-center my-auto">
        {/* Title Header */}
        <div className="text-center mb-2 sm:mb-3 md:mb-4">
          <h1 className="text-lg sm:text-xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
            <span className="block sm:inline mr-1">Upload</span>
            <span className="text-slate-900 md:bg-[#FFE8DE] md:text-[#FF5722] md:px-3 md:py-0.5 md:rounded-2xl">
              Question Paper &amp; Answer Sheets
            </span>
          </h1>
          <p className="hidden md:block text-slate-500 mt-1 text-xs md:text-sm font-normal">
            Upload both files to get started
          </p>
        </div>

        {/* Center Graphic Avatar with concentric peach rings (Scalable & Compact) */}
        <div className="relative mb-3 sm:mb-4 md:mb-5 flex items-center justify-center select-none shrink-0">
          {/* Concentric rings */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-orange-100/60 flex items-center justify-center">
            <div className="w-18 h-18 sm:w-22 sm:h-22 md:w-26 md:h-26 rounded-full bg-orange-100 flex items-center justify-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-tr from-[#ff6b4a] to-[#ff9e80] flex items-center justify-center shadow-md text-white">
                <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 drop-shadow-xs" />
              </div>
            </div>
          </div>

          {/* Orbiting micro badges */}
          <div className="absolute top-1 left-2 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white shadow-xs border border-orange-200 flex items-center justify-center text-[#ff5722]">
            <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          </div>
          <div className="absolute bottom-1 left-3 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white shadow-xs border border-orange-200 flex items-center justify-center text-[#ff5722]">
            <Settings className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          </div>
          <div className="absolute top-3 right-2 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white shadow-xs border border-orange-200 flex items-center justify-center text-[#ff5722]">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          </div>
          <div className="absolute bottom-2 right-2 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white shadow-xs border border-orange-200 flex items-center justify-center text-[#ff5722]">
            <Cloud className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          </div>
        </div>

        {/* Outer White Card Enclosing Both Upload Boxes (Matching UI Screenshot) */}
        <div className="w-full max-w-sm sm:max-w-md md:max-w-2xl bg-white rounded-3xl p-3 sm:p-4 md:p-6 shadow-xs border border-slate-200/80 mb-3 sm:mb-4">
          {/* Hidden inputs */}
          <input
            type="file"
            ref={qpInputRef}
            accept=".pdf,image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                onQuestionPaperSelect(e.target.files[0]);
              }
            }}
          />
          <input
            type="file"
            ref={asInputRef}
            accept=".pdf,image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                onAnswerSheetSelect(e.target.files[0]);
              }
            }}
          />

          {/* The two upload areas: stacked on mobile, side-by-side on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {/* Box 1: Question Paper */}
            <div
              onClick={() => !questionPaperFile && qpInputRef.current?.click()}
              className={`relative rounded-2xl border-2 border-dashed transition-all p-3 sm:p-4 min-h-[95px] sm:min-h-[110px] md:min-h-[135px] flex flex-col items-center justify-center text-center cursor-pointer ${
                questionPaperFile
                  ? 'border-slate-200 bg-white'
                  : 'border-slate-300 hover:border-[#ff5722]/60 hover:bg-orange-50/20 bg-slate-50/30'
              }`}
            >
              {questionPaperFile ? (
                <div className="relative w-full max-w-[240px] bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center gap-2.5 shadow-2xs">
                  {/* PDF badge */}
                  <div className="w-8 h-8 rounded-lg bg-red-500 text-white font-bold text-[9px] flex flex-col items-center justify-center shrink-0">
                    <span>PDF</span>
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-xs font-bold text-slate-800 truncate" title={questionPaperFile.name}>
                      {questionPaperFile.name}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {(questionPaperFile.size / (1024 * 1024)).toFixed(1)}MB • 2 Pages
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onQuestionPaperSelect(null);
                    }}
                    className="w-5 h-5 rounded-full bg-slate-700 hover:bg-slate-900 text-white flex items-center justify-center shrink-0 transition-colors"
                    title="Remove file"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 mb-1.5 shadow-2xs">
                    <UploadCloud className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-800 leading-tight">
                    Upload <span className="text-[#ff5722] font-semibold">Question Paper</span>
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Max 10MB</p>
                </>
              )}
            </div>

            {/* Box 2: Answer Sheet */}
            <div
              onClick={() => !answerSheetFile && asInputRef.current?.click()}
              className={`relative rounded-2xl border-2 border-dashed transition-all p-3 sm:p-4 min-h-[95px] sm:min-h-[110px] md:min-h-[135px] flex flex-col items-center justify-center text-center cursor-pointer ${
                answerSheetFile
                  ? 'border-slate-200 bg-white'
                  : 'border-slate-300 hover:border-[#ff5722]/60 hover:bg-orange-50/20 bg-slate-50/30'
              }`}
            >
              {answerSheetFile ? (
                <div className="relative w-full max-w-[240px] bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center gap-2.5 shadow-2xs">
                  {/* PDF badge */}
                  <div className="w-8 h-8 rounded-lg bg-red-500 text-white font-bold text-[9px] flex flex-col items-center justify-center shrink-0">
                    <span>PDF</span>
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-xs font-bold text-slate-800 truncate" title={answerSheetFile.name}>
                      {answerSheetFile.name}
                    </p>
                    <p className="text-[10px] text-slate-500">
                      {(answerSheetFile.size / (1024 * 1024)).toFixed(1)}MB • 4 Pages
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAnswerSheetSelect(null);
                    }}
                    className="w-5 h-5 rounded-full bg-slate-700 hover:bg-slate-900 text-white flex items-center justify-center shrink-0 transition-colors"
                    title="Remove file"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 mb-1.5 shadow-2xs">
                    <UploadCloud className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-slate-800 leading-tight">
                    Upload <span className="text-[#ff5722] font-semibold">Answer Sheet</span>
                  </p>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Max 10MB</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Start Mapping Action Button & Helper Text */}
        <div className="flex flex-col items-center gap-2 select-none">
          <button
            type="button"
            disabled={!canStart}
            onClick={onStartMapping}
            className={`py-2.5 px-7 sm:py-3 sm:px-8 rounded-full flex items-center gap-2 font-semibold text-xs sm:text-sm transition-all shadow-xs ${
              canStart
                ? 'bg-[#2b2e35] hover:bg-[#1a1b1f] text-white cursor-pointer hover:shadow-md transform hover:-translate-y-0.5'
                : 'bg-[#9da3af] text-white cursor-not-allowed'
            }`}
          >
            <span>Start Mapping</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          <p className="text-[11px] sm:text-xs text-slate-400 font-medium text-center max-w-xs sm:max-w-md px-2">
            Once both files are uploaded, you&apos;ll able to map answers with questions
          </p>

          {/* Instant sample button */}
          <button
            type="button"
            onClick={onLoadSample}
            className="mt-1 text-[11px] font-semibold text-[#ff5722] hover:text-[#e64a19] underline underline-offset-2 flex items-center gap-1 transition-colors"
          >
            <Sparkles className="w-3 h-3" />
            <span>Load Sample Exam Files (Biology 10th)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

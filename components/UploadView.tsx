'use client';

import React, { useRef } from 'react';
import {
  UploadCloud,
  FileText,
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
    <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-10 max-w-5xl mx-auto w-full">
      {/* Title */}
      <div className="text-center mb-6 md:mb-8">
        <h1 className="text-2xl md:text-4xl font-extrabold text-slate-900 tracking-tight flex flex-wrap items-center justify-center gap-2">
          <span>Upload</span>
          <span className="bg-[#FFE8DE] text-[#FF5722] px-3.5 py-0.5 rounded-2xl shadow-xs">
            Question Paper &amp; Answer Sheets
          </span>
        </h1>
        <p className="text-slate-500 mt-2 text-sm md:text-base font-normal">
          Upload both files to get started
        </p>
      </div>

      {/* Center Teacher Graphic Avatar with subtle concentric rings */}
      <div className="relative mb-8 md:mb-10 flex items-center justify-center select-none">
        {/* Concentric rings */}
        <div className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-orange-100/50 flex items-center justify-center animate-pulse">
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-orange-100 flex items-center justify-center">
            <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-tr from-[#ff6b4a] to-[#ff9e80] flex items-center justify-center shadow-lg text-white">
              {/* Teacher illustration icon */}
              <div className="flex flex-col items-center justify-center">
                <BookOpen className="w-8 h-8 md:w-11 md:h-11 drop-shadow" />
              </div>
            </div>
          </div>
        </div>

        {/* Small floating orbit badges */}
        <div className="absolute top-2 left-3 w-7 h-7 rounded-full bg-white shadow-md border border-orange-200 flex items-center justify-center text-[#ff5722]">
          <Clock className="w-3.5 h-3.5" />
        </div>
        <div className="absolute bottom-2 left-4 w-7 h-7 rounded-full bg-white shadow-md border border-orange-200 flex items-center justify-center text-[#ff5722]">
          <Settings className="w-3.5 h-3.5" />
        </div>
        <div className="absolute top-5 right-2 w-7 h-7 rounded-full bg-white shadow-md border border-orange-200 flex items-center justify-center text-[#ff5722]">
          <Sparkles className="w-3.5 h-3.5" />
        </div>
        <div className="absolute bottom-4 right-3 w-7 h-7 rounded-full bg-white shadow-md border border-orange-200 flex items-center justify-center text-[#ff5722]">
          <Cloud className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Two Upload Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full max-w-3xl mb-8">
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

        {/* Card 1: Question Paper */}
        <div
          onClick={() => !questionPaperFile && qpInputRef.current?.click()}
          className={`relative rounded-2xl border-2 border-dashed transition-all p-6 min-h-[170px] flex flex-col items-center justify-center text-center cursor-pointer ${
            questionPaperFile
              ? 'border-slate-300 bg-white shadow-xs'
              : 'border-slate-300 hover:border-[#ff5722]/60 hover:bg-orange-50/20 bg-white/70'
          }`}
        >
          {questionPaperFile ? (
            <div className="relative w-full max-w-[280px] bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-center gap-3 shadow-xs">
              {/* PDF badge */}
              <div className="w-10 h-10 rounded-lg bg-red-500 text-white font-bold text-[10px] flex flex-col items-center justify-center shrink-0 shadow-xs">
                <span>PDF</span>
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-semibold text-slate-800 truncate" title={questionPaperFile.name}>
                  {questionPaperFile.name}
                </p>
                <p className="text-xs text-slate-500">
                  {(questionPaperFile.size / (1024 * 1024)).toFixed(1)}MB • 2 Pages
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuestionPaperSelect(null);
                }}
                className="w-6 h-6 rounded-full bg-slate-700 hover:bg-slate-900 text-white flex items-center justify-center shrink-0 transition-colors"
                title="Remove file"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 mb-3 shadow-xs">
                <UploadCloud className="w-6 h-6" />
              </div>
              <p className="text-sm md:text-base font-medium text-slate-800">
                Upload <span className="text-[#ff5722] font-semibold">Question Paper</span>
              </p>
              <p className="text-xs text-slate-400 mt-1 font-medium">Max 10MB</p>
            </>
          )}
        </div>

        {/* Card 2: Answer Sheet */}
        <div
          onClick={() => !answerSheetFile && asInputRef.current?.click()}
          className={`relative rounded-2xl border-2 border-dashed transition-all p-6 min-h-[170px] flex flex-col items-center justify-center text-center cursor-pointer ${
            answerSheetFile
              ? 'border-slate-300 bg-white shadow-xs'
              : 'border-slate-300 hover:border-[#ff5722]/60 hover:bg-orange-50/20 bg-white/70'
          }`}
        >
          {answerSheetFile ? (
            <div className="relative w-full max-w-[280px] bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex items-center gap-3 shadow-xs">
              {/* PDF badge */}
              <div className="w-10 h-10 rounded-lg bg-red-500 text-white font-bold text-[10px] flex flex-col items-center justify-center shrink-0 shadow-xs">
                <span>PDF</span>
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-semibold text-slate-800 truncate" title={answerSheetFile.name}>
                  {answerSheetFile.name}
                </p>
                <p className="text-xs text-slate-500">
                  {(answerSheetFile.size / (1024 * 1024)).toFixed(1)}MB • 6 Pages
                </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAnswerSheetSelect(null);
                }}
                className="w-6 h-6 rounded-full bg-slate-700 hover:bg-slate-900 text-white flex items-center justify-center shrink-0 transition-colors"
                title="Remove file"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <>
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 mb-3 shadow-xs">
                <UploadCloud className="w-6 h-6" />
              </div>
              <p className="text-sm md:text-base font-medium text-slate-800">
                Upload <span className="text-[#ff5722] font-semibold">Answer Sheet</span>
              </p>
              <p className="text-xs text-slate-400 mt-1 font-medium">Max 10MB</p>
            </>
          )}
        </div>
      </div>

      {/* Quick Sample Button for instant testing */}
      <div className="mb-6">
        <button
          type="button"
          onClick={onLoadSample}
          className="text-xs font-semibold text-[#ff5722] hover:text-[#e64a19] underline underline-offset-4 flex items-center gap-1.5 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Or populate with Sample Class 10 Exam files</span>
        </button>
      </div>

      {/* Start Mapping Action Button */}
      <div className="flex flex-col items-center gap-3">
        <button
          type="button"
          disabled={!canStart}
          onClick={onStartMapping}
          className={`py-3.5 px-8 rounded-full flex items-center gap-2.5 font-semibold text-sm transition-all shadow-sm ${
            canStart
              ? 'bg-[#2b2e35] hover:bg-[#1a1b1f] text-white cursor-pointer hover:shadow-md transform hover:-translate-y-0.5'
              : 'bg-slate-300 text-slate-500 cursor-not-allowed'
          }`}
        >
          <span>Start Mapping</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <p className="text-xs text-slate-400 font-medium text-center">
          Once both files are uploaded, you&apos;ll able to map answers with questions
        </p>
      </div>
    </div>
  );
};

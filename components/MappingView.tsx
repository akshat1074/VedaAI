'use client';

import React, { useState, useEffect } from 'react';
import {
  QuestionItem,
  UnmatchedAnswer,
  ExamProcessingResult
} from '@/types/qa';
import { AnswerSheetCanvas } from '@/components/AnswerSheetCanvas';
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  Layers,
  AlertCircle,
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle
} from 'lucide-react';

interface MappingViewProps {
  examData: ExamProcessingResult;
  onReset: () => void;
}

export const MappingView: React.FC<MappingViewProps> = ({ examData }) => {
  // Active selected question
  const [activeQuestionId, setActiveQuestionId] = useState<string>(
    examData.questions[1]?.id || examData.questions[0]?.id || ''
  );

  // Active page on answer sheet
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Zoom level for answer sheet canvas (default 100%)
  const [zoom, setZoom] = useState<number>(100);

  // Expand all / collapse all questions
  const [allExpanded, setAllExpanded] = useState<boolean>(false);
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set([examData.questions[1]?.id || ''])
  );

  // Mobile active tab: 'questions' | 'answers'
  const [mobileTab, setMobileTab] = useState<'questions' | 'answers'>('questions');

  // Filter questions: 'all' | 'unanswered' | 'multipage'
  const [filterType, setFilterType] = useState<'all' | 'unanswered' | 'multipage'>('all');

  // Active unmatched item
  const [activeUnmatched, setActiveUnmatched] = useState<UnmatchedAnswer | null>(null);

  const activeQuestion =
    examData.questions.find((q) => q.id === activeQuestionId) || null;

  // When active question changes, auto-switch to its page if it has an answer region
  const handleSelectQuestion = (q: QuestionItem) => {
    setActiveQuestionId(q.id);
    setActiveUnmatched(null);

    // Expand this question
    setExpandedIds((prev) => new Set(prev).add(q.id));

    if (q.answerRegions.length > 0) {
      setCurrentPage(q.answerRegions[0].pageNumber);
    }
  };

  const handleSelectUnmatched = (unmatched: UnmatchedAnswer) => {
    setActiveUnmatched(unmatched);
    setCurrentPage(unmatched.pageNumber);
  };

  // Toggle single question expansion
  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  // Toggle expand/collapse all
  const handleToggleExpandAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
      setAllExpanded(false);
    } else {
      setExpandedIds(new Set(examData.questions.map((q) => q.id)));
      setAllExpanded(true);
    }
  };

  // Filtered list
  const filteredQuestions = examData.questions.filter((q) => {
    if (filterType === 'unanswered') return q.status === 'unanswered';
    if (filterType === 'multipage') return q.answerRegions.length > 1;
    return true;
  });

  // Get score badge styling
  const getScoreBadge = (awarded: number, max: number, status: string) => {
    if (status === 'unanswered') {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200">
          Unanswered
        </span>
      );
    }

    const ratio = awarded / max;
    if (ratio >= 0.8) {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#e8f5e9] text-[#2e7d32] border border-[#c8e6c9]">
          {awarded}/{max}
        </span>
      );
    } else if (ratio > 0) {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#fff8e1] text-[#f57f17] border border-[#ffecb3]">
          {awarded}/{max}
        </span>
      );
    } else {
      return (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#ffebee] text-[#c62828] border border-[#ffcdd2]">
          {awarded}/{max}
        </span>
      );
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-[#f4f5f7]">
      {/* Mobile Tab Bar */}
      <div className="md:hidden flex bg-white border-b border-slate-200 p-2 gap-2 shrink-0">
        <button
          onClick={() => setMobileTab('questions')}
          className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all ${
            mobileTab === 'questions'
              ? 'bg-[#2b2e35] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Questions ({examData.questions.length})
        </button>
        <button
          onClick={() => setMobileTab('answers')}
          className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all ${
            mobileTab === 'answers'
              ? 'bg-[#2b2e35] text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Answer Sheet (Page {currentPage})
        </button>
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Left Column: Extracted Questions (from question paper) */}
        <div
          className={`w-full md:w-[48%] lg:w-[45%] flex flex-col bg-white border-r border-slate-200 overflow-hidden ${
            mobileTab === 'questions' ? 'flex' : 'hidden md:flex'
          }`}
        >
          {/* Questions Header */}
          <div className="p-4 md:px-6 md:py-4 border-b border-slate-100 flex items-center justify-between shrink-0 bg-white sticky top-0 z-10">
            <div>
              <h2 className="font-extrabold text-slate-900 text-base md:text-lg tracking-tight">
                Extracted Questions <span className="font-normal text-slate-500 text-sm">(from question paper)</span>
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-slate-500 font-medium">
                  Total Score: <strong className="text-emerald-700 font-bold">{examData.gradingSummary.totalMarksAwarded}/{examData.gradingSummary.maxPossibleMarks}</strong> ({examData.gradingSummary.percentage}%)
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-xs text-slate-500">
                  {examData.gradingSummary.answeredCount} answered, {examData.gradingSummary.unansweredCount} unanswered
                </span>
              </div>
            </div>

            <button
              onClick={handleToggleExpandAll}
              className="px-3 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors shadow-2xs"
            >
              {allExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>

          {/* Filter Pills */}
          <div className="px-4 md:px-6 py-2 bg-slate-50/70 border-b border-slate-100 flex items-center gap-2 overflow-x-auto text-xs shrink-0">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1 rounded-full font-medium transition-colors ${
                filterType === 'all'
                  ? 'bg-slate-800 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              All ({examData.questions.length})
            </button>
            <button
              onClick={() => setFilterType('unanswered')}
              className={`px-3 py-1 rounded-full font-medium transition-colors ${
                filterType === 'unanswered'
                  ? 'bg-rose-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Unanswered ({examData.questions.filter((q) => q.status === 'unanswered').length})
            </button>
            <button
              onClick={() => setFilterType('multipage')}
              className={`px-3 py-1 rounded-full font-medium transition-colors ${
                filterType === 'multipage'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              Multi-Page ({examData.questions.filter((q) => q.answerRegions.length > 1).length})
            </button>
          </div>

          {/* Scrollable Questions List */}
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3.5">
            {filteredQuestions.map((question) => {
              const isSelected = activeQuestionId === question.id;
              const isExpanded = expandedIds.has(question.id);

              return (
                <div
                  key={question.id}
                  onClick={() => {
                    handleSelectQuestion(question);
                    if (window.innerWidth < 768) {
                      setMobileTab('answers');
                    }
                  }}
                  className={`rounded-2xl transition-all duration-200 cursor-pointer border ${
                    isSelected
                      ? 'border-[#ff5722] ring-2 ring-[#ff5722]/20 bg-white shadow-sm'
                      : 'border-slate-200/80 bg-white hover:border-slate-300 hover:shadow-xs'
                  }`}
                >
                  {/* Card Header Row */}
                  <div className="p-4 flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      {/* Number Badge (Circle with number) */}
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 transition-colors shadow-2xs ${
                          isSelected
                            ? 'bg-[#ff5722] text-white'
                            : 'bg-[#2b2e35] text-white'
                        }`}
                      >
                        {question.number}
                      </div>

                      {/* Subpart label e.g. "a." or "b." */}
                      {question.subPart && (
                        <span className="font-bold text-slate-800 text-sm mt-1 -ml-1">
                          {question.subPart}
                        </span>
                      )}

                      {/* Question Text */}
                      <p className="text-slate-800 font-medium text-sm leading-snug flex-1 mt-0.5">
                        {question.text}
                      </p>
                    </div>

                    {/* Right side: Score & Chevron */}
                    <div className="flex items-center gap-2.5 shrink-0 ml-2">
                      {getScoreBadge(
                        question.awardedMarks,
                        question.maxMarks,
                        question.status
                      )}
                      <button
                        onClick={(e) => toggleExpand(question.id, e)}
                        className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors"
                        title={isExpanded ? 'Collapse' : 'Expand'}
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Content: AI Feedback & Multi-page controls */}
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 border-t border-slate-100 mt-1">
                      {/* AI Feedback Box */}
                      <div className="bg-slate-50/80 rounded-xl p-3.5 border border-slate-200/70 text-left">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 mb-1">
                          <span>AI Feedback</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {question.aiFeedback}
                        </p>
                      </div>

                      {/* Multi-page answer links */}
                      {question.answerRegions.length > 1 && (
                        <div className="mt-3 flex items-center gap-2 flex-wrap text-xs">
                          <span className="text-slate-500 font-medium flex items-center gap-1">
                            <Layers className="w-3.5 h-3.5 text-emerald-600" />
                            Multi-page parts:
                          </span>
                          {question.answerRegions.map((region, idx) => (
                            <button
                              key={idx}
                              onClick={(e) => {
                                e.stopPropagation();
                                setCurrentPage(region.pageNumber);
                                if (window.innerWidth < 768) {
                                  setMobileTab('answers');
                                }
                              }}
                              className={`px-2.5 py-1 rounded-md font-semibold transition-colors ${
                                currentPage === region.pageNumber
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                              }`}
                            >
                              Page {region.pageNumber} {region.partLabel && `(${region.partLabel})`}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Unanswered notice */}
                      {question.status === 'unanswered' && (
                        <div className="mt-2 text-xs text-rose-600 font-medium flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>Student did not write an answer for this question on any page.</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Unmatched Handwritten Answers Section */}
            {examData.unmatchedAnswers.length > 0 && (
              <div className="mt-6 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-xs font-bold">
                    Extraneous Student Writing
                  </span>
                  <span className="text-xs text-slate-500">
                    Handwritten sections not matching any question
                  </span>
                </div>

                {examData.unmatchedAnswers.map((unmatched) => (
                  <div
                    key={unmatched.id}
                    onClick={() => handleSelectUnmatched(unmatched)}
                    className={`p-3 rounded-xl border transition-colors cursor-pointer text-left ${
                      activeUnmatched?.id === unmatched.id
                        ? 'border-amber-500 bg-amber-50/50'
                        : 'border-amber-200 bg-amber-50/20 hover:bg-amber-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-amber-900 mb-1">
                      <span>Detected on Page {unmatched.pageNumber}</span>
                      <span className="text-[11px] font-normal text-amber-700">Click to locate</span>
                    </div>
                    <p className="text-xs text-slate-700 italic mb-1">
                      &quot;{unmatched.extractedText}&quot;
                    </p>
                    <p className="text-[11px] text-amber-800">{unmatched.aiNote}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Answer Sheet Viewer */}
        <div
          className={`flex-1 flex flex-col bg-[#eef0f3] overflow-hidden ${
            mobileTab === 'answers' ? 'flex' : 'hidden md:flex'
          }`}
        >
          {/* Answer Sheet Dark Control Toolbar (Matching UI screenshot) */}
          <div className="bg-[#2a2d34] text-white px-4 md:px-6 py-2.5 flex items-center justify-between shrink-0 select-none shadow-sm">
            <div className="flex items-center gap-3">
              <span className="font-bold text-sm md:text-base">Answer Sheet</span>
              {activeQuestion && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#16a34a] text-white font-bold hidden sm:inline-block">
                  Highlighting Q{activeQuestion.fullNumberLabel}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3 md:gap-5">
              {/* Zoom Controls */}
              <div className="flex items-center bg-[#1f2229] rounded-lg px-1.5 py-1 text-xs font-medium border border-white/10">
                <button
                  onClick={() => setZoom((z) => Math.max(50, z - 15))}
                  className="p-1 text-slate-300 hover:text-white rounded transition-colors"
                  title="Zoom Out"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 min-w-[45px] text-center">{zoom}%</span>
                <button
                  onClick={() => setZoom((z) => Math.min(180, z + 15))}
                  className="p-1 text-slate-300 hover:text-white rounded transition-colors"
                  title="Zoom In"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Page Controls */}
              <div className="flex items-center bg-[#1f2229] rounded-lg px-2 py-1 text-xs font-medium border border-white/10 gap-1.5">
                <button
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="p-1 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:text-slate-300 rounded transition-colors"
                  title="Previous Page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-1 font-semibold whitespace-nowrap">
                  Page {currentPage} of {examData.pages.length}
                </span>
                <button
                  disabled={currentPage >= examData.pages.length}
                  onClick={() =>
                    setCurrentPage((p) => Math.min(examData.pages.length, p + 1))
                  }
                  className="p-1 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:text-slate-300 rounded transition-colors"
                  title="Next Page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Active Question Alert Banner if Unanswered */}
          {activeQuestion?.status === 'unanswered' && (
            <div className="bg-rose-50 border-b border-rose-200 px-4 py-2 text-rose-800 text-xs font-semibold flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>
                  Question {activeQuestion.fullNumberLabel} was left unanswered by the student.
                </span>
              </div>
              <span className="text-[11px] text-rose-600 font-normal">0 marks awarded</span>
            </div>
          )}

          {/* Answer Sheet Canvas */}
          <div className="flex-1 relative overflow-hidden">
            <AnswerSheetCanvas
              currentPage={currentPage}
              zoom={zoom}
              activeQuestion={activeQuestion}
              onSelectQuestion={handleSelectQuestion}
              allQuestions={examData.questions}
              unmatchedAnswers={examData.unmatchedAnswers}
              onSelectUnmatched={handleSelectUnmatched}
              activeUnmatched={activeUnmatched}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { UploadView } from '@/components/UploadView';
import { LoadingView } from '@/components/LoadingView';
import { MappingView } from '@/components/MappingView';
import { sampleExamData } from '@/data/sampleExam';
import { ExamProcessingResult } from '@/types/qa';

export default function Home() {
  const [viewState, setViewState] = useState<'upload' | 'loading' | 'mapping'>('upload');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [questionPaperFile, setQuestionPaperFile] = useState<File | null>(null);
  const [answerSheetFile, setAnswerSheetFile] = useState<File | null>(null);
  const [examData, setExamData] = useState<ExamProcessingResult>(sampleExamData);

  // Handle sample file pre-filling
  const handleLoadSample = () => {
    const fakeQP = new File(['%PDF-1.4 sample question paper'], 'Class_10_maths_unit_test.pdf', {
      type: 'application/pdf'
    });
    Object.defineProperty(fakeQP, 'size', { value: 2 * 1024 * 1024 });

    const fakeAS = new File(['%PDF-1.4 sample answer sheet'], 'student_1_answer_sheet.pdf', {
      type: 'application/pdf'
    });
    Object.defineProperty(fakeAS, 'size', { value: 8 * 1024 * 1024 });

    setQuestionPaperFile(fakeQP);
    setAnswerSheetFile(fakeAS);
  };

  // Start processing flow
  const handleStartMapping = async () => {
    if (!questionPaperFile || !answerSheetFile) return;

    // Transition to loading view & collapse sidebar (matching UI screenshot)
    setViewState('loading');
    setIsSidebarCollapsed(true);

    try {
      const formData = new FormData();
      formData.append('questionPaper', questionPaperFile);
      formData.append('answerSheet', answerSheetFile);

      // Call API route
      const res = await fetch('/api/process', {
        method: 'POST',
        body: formData
      });

      if (res.ok) {
        const data = await res.json();
        setExamData(data);
      } else {
        console.warn('API error, falling back to sample exam data');
      }
    } catch (err) {
      console.warn('Network error, proceeding with sample data', err);
    }

    // Minimum delay to show realistic loading state animation as depicted in UI
    setTimeout(() => {
      setViewState('mapping');
    }, 2400);
  };

  const handleBack = () => {
    if (viewState === 'mapping' || viewState === 'loading') {
      setViewState('upload');
      setIsSidebarCollapsed(false);
    } else if (questionPaperFile || answerSheetFile) {
      setQuestionPaperFile(null);
      setAnswerSheetFile(null);
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-white text-slate-900 font-sans">
      {/* Left Sidebar (Desktop Only) */}
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        currentNav="Exams"
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden bg-[#f0f2f5] md:bg-[#fafafa]">
        {/* Top Header (Includes floating taskbar on mobile matching UI states) */}
        <Header
          showBack={viewState !== 'upload' || !!questionPaperFile || !!answerSheetFile}
          onBack={handleBack}
          title="Exams"
        />

        {/* Dynamic Views (Scrollable if viewport is smaller, fits nicely without scroll on standard screens) */}
        <main className="flex-1 flex flex-col min-h-0 overflow-y-auto relative">
          {viewState === 'upload' && (
            <UploadView
              questionPaperFile={questionPaperFile}
              answerSheetFile={answerSheetFile}
              onQuestionPaperSelect={setQuestionPaperFile}
              onAnswerSheetSelect={setAnswerSheetFile}
              onStartMapping={handleStartMapping}
              onLoadSample={handleLoadSample}
            />
          )}

          {viewState === 'loading' && <LoadingView />}

          {viewState === 'mapping' && (
            <MappingView
              examData={examData}
              onReset={() => {
                setViewState('upload');
                setIsSidebarCollapsed(false);
              }}
            />
          )}
        </main>
      </div>
    </div>
  );
}

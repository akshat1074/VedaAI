export interface BoundingBox {
  x: number; // percentage from left (0 - 100)
  y: number; // percentage from top (0 - 100)
  width: number; // percentage width (0 - 100)
  height: number; // percentage height (0 - 100)
}

export interface AnswerPageRegion {
  pageNumber: number;
  boundingBox: BoundingBox;
  partLabel?: string; // e.g. "Part 1" or "Continued"
}

export interface QuestionItem {
  id: string;
  number: string; // e.g. "1", "11"
  subPart?: string; // e.g. "a.", "b."
  fullNumberLabel: string; // e.g. "1", "11 a.", "11 b."
  text: string;
  maxMarks: number;
  awardedMarks: number;
  status: 'answered' | 'unanswered' | 'partial';
  aiFeedback: string;
  // Answer region on the sheet (can span multiple pages)
  answerRegions: AnswerPageRegion[];
}

export interface UnmatchedAnswer {
  id: string;
  pageNumber: number;
  boundingBox: BoundingBox;
  extractedText: string;
  aiNote: string;
}

export interface AnswerSheetPage {
  pageNumber: number;
  imageUrl?: string;
  contentTitle?: string;
  svgData?: string;
}

export interface ExamProcessingResult {
  id: string;
  title: string;
  questionPaperName: string;
  questionPaperSize: string;
  questionPaperPages: number;
  answerSheetName: string;
  answerSheetSize: string;
  answerSheetPages: number;
  questions: QuestionItem[];
  unmatchedAnswers: UnmatchedAnswer[];
  pages: AnswerSheetPage[];
  gradingSummary: {
    totalMarksAwarded: number;
    maxPossibleMarks: number;
    percentage: number;
    answeredCount: number;
    unansweredCount: number;
    overallFeedback: string;
  };
}

import { ExamProcessingResult } from '@/types/qa';

export const sampleExamData: ExamProcessingResult = {
  id: 'exam_bio_101',
  title: 'Class 10 Biology & Life Sciences Mid-Term Assessment',
  questionPaperName: 'Class_10_biology_unit_test.pdf',
  questionPaperSize: '2MB',
  questionPaperPages: 2,
  answerSheetName: 'student_1_answer_sheet.pdf',
  answerSheetSize: '8MB',
  answerSheetPages: 4,
  gradingSummary: {
    totalMarksAwarded: 35,
    maxPossibleMarks: 45,
    percentage: 77.8,
    answeredCount: 13,
    unansweredCount: 1,
    overallFeedback: 'Strong overall performance with excellent understanding of photosynthesis and physiological systems. Diagram annotations are thorough. Attention needed on cardiac circulation which was omitted, and quantitative reasoning in respiration questions.'
  },
  pages: [
    {
      pageNumber: 1,
      contentTitle: 'Page 1 - Photosynthesis & Organelles'
    },
    {
      pageNumber: 2,
      contentTitle: 'Page 2 - Alveoli & Respiratory Systems'
    },
    {
      pageNumber: 3,
      contentTitle: 'Page 3 - Human Digestive & Excretory Systems'
    },
    {
      pageNumber: 4,
      contentTitle: 'Page 4 - Plant Physiology & Calculations'
    }
  ],
  questions: [
    {
      id: 'q1',
      number: '1',
      fullNumberLabel: '1',
      text: 'Which blood vessel carries blood away from the heart?',
      maxMarks: 2,
      awardedMarks: 2,
      status: 'answered',
      aiFeedback: 'Accurate answer. Correctly stated that arteries (specifically the aorta and pulmonary artery) carry oxygenated and deoxygenated blood away from the ventricles.',
      answerRegions: [
        {
          pageNumber: 1,
          boundingBox: { x: 4, y: 3, width: 92, height: 38 }
        }
      ]
    },
    {
      id: 'q2',
      number: '2',
      fullNumberLabel: '2',
      text: 'Which of the following organelles is primarily involved in photosynthesis?',
      maxMarks: 2,
      awardedMarks: 2,
      status: 'answered',
      aiFeedback: 'Excellent work! You correctly identified the chloroplast as the organelle responsible for photosynthesis. Keep it up!',
      answerRegions: [
        {
          pageNumber: 1,
          boundingBox: { x: 4, y: 44, width: 92, height: 16 }
        }
      ]
    },
    {
      id: 'q3',
      number: '3',
      fullNumberLabel: '3',
      text: 'Explain the role of chloroplasts in photosynthesis, naming the main pigments involved and briefly outlining the two major stages of the process.',
      maxMarks: 2,
      awardedMarks: 2,
      status: 'answered',
      aiFeedback: 'Clear explanation. Mentions chlorophyll a and b, thylakoid membrane light absorption, and stroma Calvin cycle reactions accurately.',
      answerRegions: [
        {
          pageNumber: 1,
          boundingBox: { x: 4, y: 62, width: 92, height: 35 }
        }
      ]
    },
    {
      id: 'q4',
      number: '4',
      fullNumberLabel: '4',
      text: 'Describe the flow of blood through the human heart starting from the right atrium and ending at the aorta; include the names of valves crossed.',
      maxMarks: 2,
      awardedMarks: 0,
      status: 'unanswered',
      aiFeedback: 'Question not attempted by student. No handwritten entry matching question 4 was detected on any answer sheet page.',
      answerRegions: []
    },
    {
      id: 'q5',
      number: '5',
      fullNumberLabel: '5',
      text: 'Draw a labelled diagram of an alveolus showing capillaries and air space (label alveolar sac, capillary, and direction of gas exchange).',
      maxMarks: 2,
      awardedMarks: 2,
      status: 'answered',
      aiFeedback: 'Diagram is well-proportioned with clear indication of diffusion gradients for O2 and CO2 across the thin squamous epithelium.',
      answerRegions: [
        {
          pageNumber: 2,
          boundingBox: { x: 4, y: 5, width: 92, height: 42 }
        }
      ]
    },
    {
      id: 'q6',
      number: '6',
      fullNumberLabel: '6',
      text: 'Draw a neat labelled diagram of the human digestive system (stomach, small intestine, large intestine, liver, pancreas) and label the site where most absorption occurs.',
      maxMarks: 5,
      awardedMarks: 4,
      status: 'answered',
      aiFeedback: 'Very good anatomical layout spanning into the next page. Small intestine accurately designated as primary site of absorption. Lost 1 mark for missing the gall bladder label.',
      answerRegions: [
        {
          pageNumber: 2,
          boundingBox: { x: 4, y: 50, width: 92, height: 47 },
          partLabel: 'Page 2: Upper GI tract'
        },
        {
          pageNumber: 3,
          boundingBox: { x: 4, y: 4, width: 92, height: 28 },
          partLabel: 'Page 3: Intestinal absorption'
        }
      ]
    },
    {
      id: 'q7',
      number: '7',
      fullNumberLabel: '7',
      text: 'Draw and label a nephron (Bowman\'s capsule, glomerulus, proximal tubule, loop of Henle, distal tubule, collecting duct).',
      maxMarks: 5,
      awardedMarks: 5,
      status: 'answered',
      aiFeedback: 'Exemplary diagram. All renal corpuscle and tubule structures are explicitly labelled with correct podocyte and capillary loop layout.',
      answerRegions: [
        {
          pageNumber: 3,
          boundingBox: { x: 4, y: 35, width: 92, height: 60 }
        }
      ]
    },
    {
      id: 'q8',
      number: '8',
      fullNumberLabel: '8',
      text: 'Explain the structural differences between palisade mesophyll and spongy mesophyll and state how each structure aids its function in the leaf.',
      maxMarks: 5,
      awardedMarks: 3,
      status: 'partial',
      aiFeedback: 'Palisade cell elongation and chloroplast density covered well. Spongy mesophyll intercellular air space role in gas exchange is slightly brief. Awarded 3/5.',
      answerRegions: [
        {
          pageNumber: 4,
          boundingBox: { x: 4, y: 4, width: 92, height: 22 }
        }
      ]
    },
    {
      id: 'q9',
      number: '9',
      fullNumberLabel: '9',
      text: 'Describe the process of transpiration in plants in two to three sentences and name two environmental factors that increase its rate.',
      maxMarks: 5,
      awardedMarks: 5,
      status: 'answered',
      aiFeedback: 'Stated stomatal evaporation and water potential pull with high temperature and wind speed as accelerating factors.',
      answerRegions: [
        {
          pageNumber: 4,
          boundingBox: { x: 4, y: 28, width: 92, height: 20 }
        }
      ]
    },
    {
      id: 'q10',
      number: '10',
      fullNumberLabel: '10',
      text: 'Explain how the structure of xylem vessels facilitates water transport in plants (mention one structural feature and its role).',
      maxMarks: 5,
      awardedMarks: 4,
      status: 'answered',
      aiFeedback: 'Lignified walls preventing collapse under negative pressure tension was thoroughly explained. Pits mentioned.',
      answerRegions: [
        {
          pageNumber: 4,
          boundingBox: { x: 4, y: 50, width: 92, height: 18 }
        }
      ]
    },
    {
      id: 'q11a',
      number: '11',
      subPart: 'a.',
      fullNumberLabel: '11 a.',
      text: 'A diagram shows two potted plants — Plant A in bright light with broad green leaves, Plant B kept in dim light with pale, elongated leaves.',
      maxMarks: 2,
      awardedMarks: 2,
      status: 'answered',
      aiFeedback: 'Identified etiolation and lack of chlorophyll synthesis in low light conditions correctly.',
      answerRegions: [
        {
          pageNumber: 4,
          boundingBox: { x: 4, y: 70, width: 92, height: 13 }
        }
      ]
    },
    {
      id: 'q11b',
      number: '11',
      subPart: 'b.',
      fullNumberLabel: '11 b.',
      text: 'Suggest one practical measure to help Plant B recover.',
      maxMarks: 3,
      awardedMarks: 1,
      status: 'partial',
      aiFeedback: 'Mentioned moving to sunlight, but missed gradual acclimatization to prevent photo-oxidation and nutrient replenishment.',
      answerRegions: [
        {
          pageNumber: 4,
          boundingBox: { x: 4, y: 84, width: 92, height: 12 }
        }
      ]
    },
    {
      id: 'q12',
      number: '12',
      fullNumberLabel: '12',
      text: 'A resting person has tidal volume (air per breath) of 0.5 L and breathes 12 times per minute.',
      maxMarks: 5,
      awardedMarks: 4,
      status: 'answered',
      aiFeedback: 'Calculated minute ventilation correctly as 6.0 L/min (0.5 L × 12 breaths/min). Formula cleanly documented.',
      answerRegions: [
        {
          pageNumber: 3,
          boundingBox: { x: 4, y: 34, width: 92, height: 16 }
        }
      ]
    },
    {
      id: 'q13',
      number: '13',
      fullNumberLabel: '13',
      text: 'If dead space is 0.15 L per breath, calculate the alveolar ventilation per minute. Show working.',
      maxMarks: 5,
      awardedMarks: 4,
      status: 'answered',
      aiFeedback: 'Alveolar ventilation = (0.5 - 0.15) × 12 = 4.2 L/min. Clear step-by-step arithmetic presented.',
      answerRegions: [
        {
          pageNumber: 3,
          boundingBox: { x: 4, y: 52, width: 92, height: 18 }
        }
      ]
    }
  ],
  unmatchedAnswers: [
    {
      id: 'unmatched_1',
      pageNumber: 4,
      boundingBox: { x: 4, y: 96, width: 92, height: 12 },
      extractedText: 'Bonus Notes: Mitochondria generates ATP through oxidative phosphorylation using Krebs cycle in matrix.',
      aiNote: 'This response does not correspond to any printed question on the question paper. Marked as extraneous/unmatched handwriting.'
    }
  ]
};

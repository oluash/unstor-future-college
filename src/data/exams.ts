import type { Exam } from '@/types/college';

export const EXAMS: Exam[] = [
  {
    id: 'e1', title: 'Electrical Wiring Fundamentals', trade: 'electrical', type: 'practical',
    duration: 120, passingScore: 70, score: 85, status: 'completed', date: '2025-05-20',
    questions: [
      { id: 'q1', text: 'Wire a 3-pin socket correctly', type: 'practical', points: 30 },
      { id: 'q2', text: 'Install a circuit breaker with proper rating', type: 'practical', points: 25 },
      { id: 'q3', text: 'What color represents the Earth wire?', type: 'mcq', options: ['Red', 'Blue', 'Green/Yellow', 'Brown'], correctAnswer: 'Green/Yellow', points: 15 },
      { id: 'q4', text: 'Explain lock-out/tag-out procedure', type: 'essay', maxWords: 200, points: 30 },
    ]
  },
  {
    id: 'e2', title: 'Plumbing Systems & Installation', trade: 'plumbing', type: 'practical',
    duration: 90, passingScore: 65, status: 'available', date: '2025-05-30',
    questions: [
      { id: 'q1', text: 'Install a P-trap under a sink', type: 'practical', points: 35 },
      { id: 'q2', text: 'Solder a copper pipe joint', type: 'practical', points: 35 },
      { id: 'q3', text: 'What is the minimum slope for a drain pipe?', type: 'mcq', options: ['1%', '2%', '5%', '10%'], correctAnswer: '2%', points: 15 },
      { id: 'q4', text: 'Describe how to pressure test a new installation', type: 'essay', maxWords: 150, points: 15 },
    ]
  },
  {
    id: 'e3', title: 'ICT Hardware Maintenance', trade: 'ict', type: 'theory',
    duration: 60, passingScore: 60, score: 87, status: 'completed', date: '2025-05-25',
    questions: [
      { id: 'q1', text: 'What does ESD stand for and why is it important?', type: 'essay', maxWords: 100, points: 20 },
      { id: 'q2', text: 'Which component stores the BIOS?', type: 'mcq', options: ['RAM', 'ROM', 'CPU', 'HDD'], correctAnswer: 'ROM', points: 15 },
      { id: 'q3', text: 'What voltage does a USB port provide?', type: 'mcq', options: ['3.3V', '5V', '12V', '24V'], correctAnswer: '5V', points: 15 },
      { id: 'q4', text: 'Explain the difference between TCP and UDP', type: 'essay', maxWords: 200, points: 25 },
      { id: 'q5', text: 'What tool is used to test network cable continuity?', type: 'mcq', options: ['Multimeter', 'Cable Tester', 'Oscilloscope', 'Power Supply'], correctAnswer: 'Cable Tester', points: 15 },
      { id: 'q6', text: 'Describe safe soldering practices', type: 'essay', maxWords: 150, points: 10 },
    ]
  },
  {
    id: 'e4', title: 'Welding Safety & Techniques', trade: 'welding', type: 'practical',
    duration: 150, passingScore: 75, status: 'upcoming', date: '2025-06-02',
    questions: [
      { id: 'q1', text: 'Perform a butt weld on 3mm mild steel', type: 'practical', points: 40 },
      { id: 'q2', text: 'Perform a fillet weld on T-joint', type: 'practical', points: 35 },
      { id: 'q3', text: 'What gas is used in MIG welding?', type: 'mcq', options: ['Oxygen', 'Argon/CO2 mix', 'Acetylene', 'Nitrogen'], correctAnswer: 'Argon/CO2 mix', points: 10 },
      { id: 'q4', text: 'List 5 PPE items required for welding', type: 'essay', maxWords: 150, points: 15 },
    ]
  },
  {
    id: 'e5', title: 'Food Safety & HACCP', trade: 'catering', type: 'theory',
    duration: 90, passingScore: 70, status: 'available', date: '2025-06-02',
    questions: [
      { id: 'q1', text: 'What does HACCP stand for?', type: 'mcq', options: ['Health And Cleaning Control Point', 'Hazard Analysis Critical Control Point', 'Hygiene And Cooking Control Process', 'None of the above'], correctAnswer: 'Hazard Analysis Critical Control Point', points: 10 },
      { id: 'q2', text: 'What is the danger zone temperature for food?', type: 'mcq', options: ['0-5 C', '5-63 C', '63-100 C', 'Above 100 C'], correctAnswer: '5-63 C', points: 15 },
      { id: 'q3', text: 'Explain cross-contamination and how to prevent it', type: 'essay', maxWords: 200, points: 25 },
      { id: 'q4', text: 'How long can cooked food be left at room temperature?', type: 'mcq', options: ['1 hour', '2 hours', '4 hours', '6 hours'], correctAnswer: '2 hours', points: 15 },
      { id: 'q5', text: 'Describe proper hand washing technique for food handlers', type: 'essay', maxWords: 150, points: 20 },
      { id: 'q6', text: 'What is the correct internal temperature for cooked chicken?', type: 'mcq', options: ['60 C', '65 C', '75 C', '85 C'], correctAnswer: '75 C', points: 15 },
    ]
  },
  {
    id: 'e6', title: 'Carpentry: Joint Construction', trade: 'carpentry', type: 'practical',
    duration: 180, passingScore: 70, status: 'upcoming', date: '2025-06-05',
    questions: [
      { id: 'q1', text: 'Cut a dovetail joint by hand', type: 'practical', points: 35 },
      { id: 'q2', text: 'Cut a mortise and tenon joint', type: 'practical', points: 35 },
      { id: 'q3', text: 'What is the purpose of a riving knife on a table saw?', type: 'essay', maxWords: 100, points: 15 },
      { id: 'q4', text: 'Name 3 types of wood suitable for outdoor furniture', type: 'essay', maxWords: 100, points: 15 },
    ]
  },
  {
    id: 'e7', title: 'Herbal Medicine Preparation', trade: 'herbal', type: 'practical',
    duration: 120, passingScore: 65, status: 'upcoming', date: '2025-06-03',
    questions: [
      { id: 'q1', text: 'Prepare a herbal tincture using maceration', type: 'practical', points: 40 },
      { id: 'q2', text: 'Grind dried herbs to specified consistency', type: 'practical', points: 25 },
      { id: 'q3', text: 'What is the standard alcohol percentage for tinctures?', type: 'mcq', options: ['20-30%', '40-50%', '60-70%', '80-90%'], correctAnswer: '40-50%', points: 15 },
      { id: 'q4', text: 'Describe proper drying techniques for medicinal herbs', type: 'essay', maxWords: 150, points: 20 },
    ]
  },
  {
    id: 'e8', title: 'Construction Site Safety', trade: 'construction', type: 'theory',
    duration: 45, passingScore: 80, score: 92, status: 'completed', date: '2025-05-18',
    questions: [
      { id: 'q1', text: 'What does PPE stand for?', type: 'mcq', options: ['Personal Professional Equipment', 'Personal Protective Equipment', 'Public Protection Equipment', 'Private Professional Equipment'], correctAnswer: 'Personal Protective Equipment', points: 10 },
      { id: 'q2', text: 'What is the minimum width for a scaffold platform?', type: 'mcq', options: ['400mm', '600mm', '800mm', '1000mm'], correctAnswer: '600mm', points: 15 },
      { id: 'q3', text: 'Describe the 3-point contact rule for ladder safety', type: 'essay', maxWords: 150, points: 25 },
      { id: 'q4', text: 'What color hard hat do site visitors wear?', type: 'mcq', options: ['White', 'Yellow', 'Blue', 'Green'], correctAnswer: 'White', points: 10 },
      { id: 'q5', text: 'List 5 common construction site hazards', type: 'essay', maxWords: 200, points: 40 },
    ]
  },
];

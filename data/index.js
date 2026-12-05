import { week6 } from './week6.js';
import { week7 } from './week7.js';
import { week8 } from './week8.js';
import { week9 } from './week9.js';
import { week10 } from './week10.js';
import { week11 } from './week11.js';
import { week12 } from './week12.js';

export const weeks = [week6, week7, week8, week9, week10, week11, week12];

export const weekById = Object.fromEntries(weeks.map((w) => [w.id, w]));

export const statsSummary = {
  totalWeeks: weeks.length,
  totalFlashcards: weeks.reduce((s, w) => s + w.flashcards.length, 0),
  totalMcqs: weeks.reduce((s, w) => s + w.mcqs.length, 0),
  totalShortAnswers: weeks.reduce((s, w) => s + w.shortAnswers.length, 0),
  totalCalculations: weeks.reduce((s, w) => s + w.calculations.length, 0),
  totalFormulas: weeks.reduce((s, w) => s + w.formulas.length, 0),
};

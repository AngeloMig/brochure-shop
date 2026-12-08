/**
 * Skin quiz (/skin-quiz/): questions, routine steps and which find fills
 * each step. To add a new product to the quiz, give it an entry in
 * `routineProducts`: its step, when it's used and the concerns it targets
 * (taken from its own listing). Steps with no product show "coming soon".
 * Suggestions are general, never medical advice.
 */

export type SkinType = 'oily' | 'combination' | 'dry' | 'normal';
export type Concern = 'dullness' | 'dryness' | 'redness' | 'puffiness' | 'simple';
export type StepId = 'cleanse' | 'tone' | 'eyes' | 'treat' | 'moisturize' | 'protect' | 'set';

export interface Option {
  value: string;
  label: string;
  hint?: string;
}
export interface Question {
  id: 'type' | 'sensitive' | 'concern' | 'makeup';
  title: string;
  options: Option[];
}

export const questions: Question[] = [
  {
    id: 'type',
    title: 'How does your skin feel by midday?',
    options: [
      { value: 'oily', label: 'Shiny all over', hint: 'Oily' },
      { value: 'combination', label: 'Shiny T-zone, drier cheeks', hint: 'Combination' },
      { value: 'dry', label: 'Tight, rough or flaky', hint: 'Dry' },
      { value: 'normal', label: 'Comfortable, no complaints', hint: 'Normal' },
    ],
  },
  {
    id: 'sensitive',
    title: 'Does your skin get red or irritated easily?',
    options: [
      { value: 'yes', label: 'Yes, often' },
      { value: 'sometimes', label: 'Sometimes' },
      { value: 'no', label: 'Rarely' },
    ],
  },
  {
    id: 'concern',
    title: 'What would you most like to work on?',
    options: [
      { value: 'dullness', label: 'Dullness & dark spots' },
      { value: 'dryness', label: 'Dryness & dehydration' },
      { value: 'redness', label: 'Redness & irritation' },
      { value: 'puffiness', label: 'Tired, puffy eyes' },
      { value: 'simple', label: 'Just keep it simple' },
    ],
  },
  {
    id: 'makeup',
    title: 'Do you wear makeup most days?',
    options: [
      { value: 'yes', label: 'Yes, most days' },
      { value: 'no', label: 'Rarely or never' },
    ],
  },
];

export interface Step {
  id: StepId;
  label: string;
  /** What the product for this step is called, for "coming soon" slots. */
  noun: string;
  /** Only shown when the answers call for it. */
  when?: 'puffiness' | 'makeup';
  am: boolean;
  pm: boolean;
}

/** Routine order, morning and evening. */
export const steps: Step[] = [
  { id: 'cleanse', label: 'Cleanse', noun: 'cleanser', am: true, pm: true },
  { id: 'tone', label: 'Tone', noun: 'toner', am: true, pm: true },
  { id: 'eyes', label: 'Eyes', noun: 'eye care', when: 'puffiness', am: true, pm: true },
  { id: 'treat', label: 'Treat', noun: 'serum', am: true, pm: true },
  { id: 'moisturize', label: 'Moisturize', noun: 'moisturizer', am: true, pm: true },
  { id: 'protect', label: 'Protect', noun: 'sunscreen', am: true, pm: false },
  { id: 'set', label: 'Set makeup', noun: 'setting spray', when: 'makeup', am: true, pm: false },
];

export interface RoutineProduct {
  id: string;
  step: StepId;
  am: boolean;
  pm: boolean;
  /** Concerns from the product's own listing (benefits / directions). */
  concerns: Concern[];
  /** Short "why this step" line, from the product's directions. */
  why: string;
}

export const routineProducts: RoutineProduct[] = [
  { id: 'cosrx-hydrogel-eye-patch', step: 'eyes', am: true, pm: true, concerns: ['puffiness'], why: 'After cleansing, for 10–20 minutes' },
  { id: 'skin1004-centella-ampoule', step: 'treat', am: true, pm: true, concerns: ['redness', 'dryness'], why: 'After toner, before moisturizer' },
  { id: 'teashell-brightening-cream', step: 'moisturize', am: true, pm: true, concerns: ['dullness', 'dryness'], why: 'After serum' },
  { id: 'barefaced-sunkissed-sunscreen', step: 'protect', am: true, pm: false, concerns: [], why: 'After moisturizer, before makeup' },
  { id: 'dazzle-me-hydro-fix', step: 'set', am: true, pm: false, concerns: [], why: 'Mist over finished makeup' },
];

export const typeTips: Record<SkinType, string> = {
  oily: 'Use thin layers and let each step sink in before the next. A little goes a long way.',
  combination: 'Use a little more moisturizer on drier areas and a lighter layer on your T-zone.',
  dry: 'Apply to slightly damp skin, and don’t skip moisturizer morning or night.',
  normal: 'Keep it consistent: the same few steps, every day.',
};
export const sensitiveTip = 'Patch-test anything new on a small area first, and introduce one product at a time.';

export const typeNames: Record<SkinType, string> = {
  oily: 'Oily',
  combination: 'Combination',
  dry: 'Dry',
  normal: 'Normal',
};

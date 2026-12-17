export const TONES = ['saffron', 'pine', 'sky', 'coral', 'plum', 'olive', 'teal', 'slate'] as const;
export type Tone = (typeof TONES)[number];

/** A framed area on the canvas where notes of one kind go (e.g. "Pain points"). */
export type ZoneDef = {
  id: string;
  title: string;
  /** Prompt shown inside the zone, telling the person what belongs here. */
  hint: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tone: Tone;
};

/** One facilitation step, shown as a checklist in the board's side panel. */
export type StepDef = { title: string; hint: string };

/**
 * An AI action a template offers. The board sends its notes, grouped by zone,
 * plus `prompt` to the AI. `generate` returns new stickies for `target`;
 * `summarize` returns a short text for the side panel.
 */
export type AiActionDef = {
  id: string;
  label: string;
  description: string;
  kind: 'generate' | 'summarize';
  target?: string;
  /** How many notes to ask for (generate only). */
  count?: number;
  prompt: string;
  /** Placeholder output for demo mode, when no AI key is configured. */
  demo: string[];
};

export type TemplateCategory = 'Planning' | 'Workshop' | 'Ideation' | 'Reflection' | 'Freeform';

export type Template = {
  id: string;
  name: string;
  category: TemplateCategory;
  tagline: string;
  description: string;
  tone: Tone;
  /** lucide icon name, resolved in components/ui/TemplateIcon.tsx */
  icon: 'layout' | 'kanban' | 'lightbulb' | 'compass' | 'rotate' | 'sparkles';
  duration: string;
  bestFor: string[];
  zones: ZoneDef[];
  steps: StepDef[];
  ai: AiActionDef[];
};

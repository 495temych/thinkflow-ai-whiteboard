import type { Template } from './types';

export const blank: Template = {
  id: 'blank',
  name: 'Blank canvas',
  category: 'Freeform',
  tagline: 'An empty board. Add zones as you go.',
  description: 'No structure, no steps. Drop stickies, text and zones wherever the thinking takes you.',
  tone: 'slate',
  icon: 'layout',
  duration: 'Open',
  bestFor: ['Quick notes', 'Mind dumps', 'Anything else'],
  zones: [],
  steps: [],
  ai: [
    {
      id: 'summarize',
      label: 'Summarize the board',
      description: 'Five bullet summary of everything on the canvas.',
      kind: 'summarize',
      prompt: 'Summarize the notes on this board in at most five short bullets. Lead with the strongest theme.',
      demo: ['Demo mode: add an OpenAI key to get a real summary of your notes.'],
    },
  ],
};

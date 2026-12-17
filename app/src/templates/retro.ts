import { columns } from './layout';
import type { Template } from './types';

export const retro: Template = {
  id: 'retro',
  name: 'Sprint retrospective',
  category: 'Reflection',
  tagline: 'What went well, what to improve, what we change.',
  description: 'A calm retro in four columns. Collect, discuss, and leave with a short list of owned action items.',
  tone: 'teal',
  icon: 'rotate',
  duration: '30 to 45 min',
  bestFor: ['End of sprint', 'Project post-mortems', 'Personal weekly review'],
  zones: columns(
    [
      { id: 'well', title: 'Went well', hint: 'Keep doing.', tone: 'olive' },
      { id: 'improve', title: 'To improve', hint: 'What slowed us down?', tone: 'coral' },
      { id: 'puzzles', title: 'Questions', hint: 'What are we unsure about?', tone: 'sky' },
      { id: 'actions', title: 'Action items', hint: 'One owner, one date each.', tone: 'teal' },
    ],
    { h: 640 },
  ),
  steps: [
    { title: 'Collect', hint: 'Five minutes, everyone writes silently.' },
    { title: 'Discuss', hint: 'Group similar notes, talk about the biggest clusters.' },
    { title: 'Decide actions', hint: 'Max three actions, each with an owner and a date.' },
  ],
  ai: [
    {
      id: 'actions',
      label: 'Draft action items',
      description: 'Concrete actions from the "To improve" notes.',
      kind: 'generate',
      target: 'actions',
      count: 3,
      prompt: 'Turn the "To improve" and "Questions" notes into concrete action items. Each starts with a verb and is doable within one sprint.',
      demo: ['Timebox standups to 10 min', 'Write acceptance criteria before estimating', 'Pair on the deploy script once'],
    },
    {
      id: 'summarize',
      label: 'Summarize the retro',
      description: 'Themes and actions in a few lines.',
      kind: 'summarize',
      prompt: 'Summarize the retro in five bullets: top strength, top problem, open question, and the agreed actions.',
      demo: ['Demo mode: add an OpenAI key to get a real summary of your retro.'],
    },
  ],
};

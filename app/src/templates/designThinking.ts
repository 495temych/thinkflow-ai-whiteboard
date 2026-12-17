import { columns } from './layout';
import type { Template } from './types';

export const designThinking: Template = {
  id: 'design-thinking',
  name: 'Design thinking workshop',
  category: 'Workshop',
  tagline: 'Empathize, define, ideate, prototype, test.',
  description:
    'The five stage workshop on one canvas. Move left to right: understand users, frame the problem as "How might we", go wide on ideas, then plan a prototype and how to test it.',
  tone: 'coral',
  icon: 'compass',
  duration: '2 to 3 h',
  bestFor: ['Workshops', 'New products', 'Service redesign'],
  zones: columns([
    { id: 'empathize', title: 'Empathize', hint: 'Quotes, observations, feelings. What do users say, do, think?', tone: 'coral' },
    { id: 'define', title: 'Define', hint: 'User needs and "How might we" questions.', tone: 'plum' },
    { id: 'ideate', title: 'Ideate', hint: 'Go wide. No judging yet.', tone: 'saffron' },
    { id: 'prototype', title: 'Prototype', hint: 'The cheapest thing that makes an idea real.', tone: 'teal' },
    { id: 'test', title: 'Test', hint: 'What will you ask or measure? What did you learn?', tone: 'pine' },
  ]),
  steps: [
    { title: 'Empathize', hint: 'Capture what you heard and saw from users. One insight per sticky.' },
    { title: 'Define', hint: 'Cluster insights into needs, then write 2 to 3 "How might we" questions.' },
    { title: 'Ideate', hint: 'Ten minutes, aim for 20+ ideas. Build on others.' },
    { title: 'Prototype', hint: 'Pick one idea. Sketch the smallest testable version.' },
    { title: 'Test', hint: 'Write the questions and the signal that would change your mind.' },
  ],
  ai: [
    {
      id: 'hmw',
      label: 'Draft "How might we" questions',
      description: 'Turns empathy notes into problem framings.',
      kind: 'generate',
      target: 'define',
      count: 3,
      prompt: 'Read the Empathize notes and write "How might we ..." questions that frame the strongest user needs. One question per note.',
      demo: ['How might we make first-time setup feel effortless?', 'How might we show progress without extra reporting?', 'How might we help users trust the result?'],
    },
    {
      id: 'ideate',
      label: 'Generate ideas',
      description: 'Eight ideas for the Define questions, from safe to wild.',
      kind: 'generate',
      target: 'ideate',
      count: 8,
      prompt: 'Generate varied ideas answering the "How might we" questions. Mix safe and wild ideas. Max 12 words each.',
      demo: ['Guided setup in three steps', 'Progress ring on the home screen', 'Weekly email of wins', 'Buddy system for new users', 'Explain-why button on results', 'Voice-only mode', 'Setup done by a human concierge', 'Gamified first week'],
    },
    {
      id: 'test-plan',
      label: 'Write test questions',
      description: 'Interview questions and success signals for the prototype.',
      kind: 'generate',
      target: 'test',
      count: 4,
      prompt: 'For the prototype notes, write test questions or success signals. Each note is one question or one measurable signal.',
      demo: ['Can they finish setup without help?', 'Where do they hesitate first?', 'Would they show it to a colleague?', 'Signal: 4 of 5 finish under 2 min'],
    },
    {
      id: 'summarize',
      label: 'Summarize learnings',
      description: 'What you learned and what to do next.',
      kind: 'summarize',
      prompt: 'Summarize the workshop in five bullets: key user need, chosen HMW, chosen idea, test result or plan, next step.',
      demo: ['Demo mode: add an OpenAI key to get a real summary of your workshop.'],
    },
  ],
};

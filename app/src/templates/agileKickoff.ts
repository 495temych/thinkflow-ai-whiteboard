import { grid } from './layout';
import type { Template } from './types';

export const agileKickoff: Template = {
  id: 'agile-kickoff',
  name: 'Agile project kickoff',
  category: 'Planning',
  tagline: 'From pains and goals to three project concepts.',
  description:
    'The original ThinkFlow flow. Map pain points, ideas, goals and constraints in four quadrants, then let AI propose concrete project concepts that fit them.',
  tone: 'pine',
  icon: 'kanban',
  duration: '45 to 60 min',
  bestFor: ['New team projects', 'Course projects', 'Sprint 0'],
  zones: [
    ...grid(
      [
        { id: 'pains', title: 'Pain points', hint: 'What hurts today? Who feels it?', tone: 'coral' },
        { id: 'ideas', title: 'Ideas', hint: 'Features, fixes, wild guesses.', tone: 'saffron' },
        { id: 'goals', title: 'Goals', hint: 'What does success look like?', tone: 'olive' },
        { id: 'constraints', title: 'Constraints', hint: 'Time, skills, budget, tools.', tone: 'slate' },
      ],
      2,
    ),
    { id: 'concepts', title: 'Project concepts', hint: 'Candidate projects that fit the four quadrants.', tone: 'pine', x: 1104, y: 0, w: 420, h: 832 },
  ],
  steps: [
    { title: 'Dump pain points', hint: 'Five minutes, silent writing, one pain per sticky.' },
    { title: 'Add ideas', hint: 'Anything that could ease a pain. Quantity over quality.' },
    { title: 'Set goals', hint: 'Outcomes, not features. Two or three is enough.' },
    { title: 'Name constraints', hint: 'Deadline, team skills, budget, required stack.' },
    { title: 'Generate concepts', hint: 'Run the AI action, then discuss and pick one.' },
  ],
  ai: [
    {
      id: 'ideas-from-pains',
      label: 'Ideas from pain points',
      description: 'Five new ideas that each address a pain point.',
      kind: 'generate',
      target: 'ideas',
      count: 5,
      prompt: 'Propose new ideas. Each idea must address one of the pain points and respect the constraints. Keep each under 12 words.',
      demo: ['Weekly async check-in bot', 'One shared backlog view', 'Auto-summary of meeting notes', 'Template for user interviews', 'Slack digest of blockers'],
    },
    {
      id: 'concepts',
      label: 'Propose 3 project concepts',
      description: 'Three concrete projects that fit goals and constraints.',
      kind: 'generate',
      target: 'concepts',
      count: 3,
      prompt:
        'Propose three feasible project concepts. Each note: a short title, then one line on the goal it serves and why it fits the constraints. Max 30 words per note.',
      demo: [
        'Standup Copilot: async standups summarized daily. Serves "less meeting time", fits a 6 week scope.',
        'Backlog Lens: one view across tools. Serves "clear priorities", needs only read APIs.',
        'Interview Kit: guided user interviews with auto-notes. Serves "validated problem", low tech risk.',
      ],
    },
    {
      id: 'summarize',
      label: 'Summarize the kickoff',
      description: 'A short brief you can paste into a doc.',
      kind: 'summarize',
      prompt: 'Write a five bullet project brief: problem, goal, chosen direction, key constraint, next step.',
      demo: ['Demo mode: add an OpenAI key to get a real brief from your notes.'],
    },
  ],
};

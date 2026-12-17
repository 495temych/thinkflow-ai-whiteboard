import { grid } from './layout';
import type { Template } from './types';

export const innovation: Template = {
  id: 'innovation',
  name: 'Innovation brainstorm',
  category: 'Ideation',
  tagline: 'One challenge, many ideas, sorted by impact and effort.',
  description:
    'State the challenge, generate a wide pool of ideas, then drag the best ones into an impact and effort matrix to find quick wins and big bets.',
  tone: 'saffron',
  icon: 'lightbulb',
  duration: '60 to 90 min',
  bestFor: ['New features', 'Strategy', 'Hackathons'],
  zones: [
    { id: 'challenge', title: 'Challenge', hint: 'One sentence: what are we trying to solve or create?', tone: 'saffron', x: 0, y: 0, w: 1104, h: 220 },
    { id: 'pool', title: 'Idea pool', hint: 'Every idea goes here first. Aim for quantity.', tone: 'sky', x: 0, y: 252, w: 1104, h: 360 },
    ...grid(
      [
        { id: 'quick-wins', title: 'Quick wins', hint: 'High impact, low effort. Do these first.', tone: 'olive' },
        { id: 'big-bets', title: 'Big bets', hint: 'High impact, high effort. Plan these.', tone: 'pine' },
        { id: 'fill-ins', title: 'Fill-ins', hint: 'Low impact, low effort. When there is time.', tone: 'slate' },
        { id: 'money-pits', title: 'Money pits', hint: 'Low impact, high effort. Drop these.', tone: 'coral' },
      ],
      2,
      { y: 644 },
    ),
  ],
  steps: [
    { title: 'State the challenge', hint: 'One sticky. Make it specific enough to judge ideas against.' },
    { title: 'Fill the idea pool', hint: 'Silent brainstorm, then share. Use AI to push past the obvious.' },
    { title: 'Sort by impact and effort', hint: 'Drag ideas from the pool into the four quadrants.' },
    { title: 'Commit', hint: 'Pick one quick win to start this week and one big bet to plan.' },
  ],
  ai: [
    {
      id: 'wild',
      label: 'Push past the obvious',
      description: 'Eight ideas unlike the ones already in the pool.',
      kind: 'generate',
      target: 'pool',
      count: 8,
      prompt: 'Generate ideas for the challenge that are clearly different from the ideas already in the pool. Include analogies from other industries. Max 12 words each.',
      demo: ['Borrow the airline check-in flow', 'Make it a weekly ritual, not a tool', 'Let users vote on the roadmap', 'Offline first, sync later', 'Partner instead of build', 'Charge for speed, not access', 'Remove the step everyone skips', 'One-click export to the tool they already use'],
    },
    {
      id: 'quick-wins',
      label: 'Suggest quick wins',
      description: 'Ideas you could ship within a week.',
      kind: 'generate',
      target: 'quick-wins',
      count: 4,
      prompt: 'From the challenge and the idea pool, propose ideas that are high impact and could be shipped within one week by a small team.',
      demo: ['Add a default template', 'Rewrite the empty state', 'One-click share link', 'Keyboard shortcut for the top action'],
    },
    {
      id: 'summarize',
      label: 'Summarize the session',
      description: 'Challenge, top ideas and the decision.',
      kind: 'summarize',
      prompt: 'Summarize in five bullets: the challenge, the two strongest quick wins, the strongest big bet, what to drop, next step.',
      demo: ['Demo mode: add an OpenAI key to get a real summary of your session.'],
    },
  ],
};

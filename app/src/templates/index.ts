import { agileKickoff } from './agileKickoff';
import { blank } from './blank';
import { designThinking } from './designThinking';
import { innovation } from './innovation';
import { retro } from './retro';
import type { Template } from './types';

/** Every template the app offers, in gallery order. Add a new one: create a file, add it here. */
export const TEMPLATES: Template[] = [designThinking, innovation, agileKickoff, retro, blank];

export function getTemplate(id: string): Template {
  return TEMPLATES.find((t) => t.id === id) ?? blank;
}

export type { Template } from './types';

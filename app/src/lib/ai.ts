import type { AiActionDef } from '../templates/types';

export type AiRequest = {
  template: string;
  action: Pick<AiActionDef, 'kind' | 'prompt' | 'count'> & { target?: string };
  zones: { title: string; notes: string[] }[];
};

export type AiResult = { mode: 'live' | 'demo'; notes: string[]; summary?: string; error?: string };

export type AiStatus = { mode: 'live' | 'demo'; model?: string };

/** Calls the dev-server AI endpoint (server/ai.ts). Falls back to the action's demo output. */
export async function runAi(req: AiRequest, demo: string[]): Promise<AiResult> {
  const fallback = (error?: string): AiResult =>
    req.action.kind === 'summarize' ? { mode: 'demo', notes: [], summary: demo.join('\n'), error } : { mode: 'demo', notes: demo, error };
  try {
    const res = await fetch('/api/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(req) });
    if (!res.ok) return fallback(`AI server answered ${res.status}`);
    const data = (await res.json()) as AiResult;
    if (data.mode === 'demo') return fallback(data.error);
    return data;
  } catch {
    return fallback('AI server not reachable');
  }
}

export async function aiStatus(): Promise<AiStatus> {
  try {
    const res = await fetch('/api/ai/status');
    if (res.ok) return (await res.json()) as AiStatus;
  } catch {
    /* static build or server down */
  }
  return { mode: 'demo' };
}

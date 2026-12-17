import type { IncomingMessage, ServerResponse } from 'node:http';
import { loadEnv, type Plugin } from 'vite';

/**
 * The AI API, served by the Vite dev server (docs/DECISIONS.md, 5).
 *   GET  /api/ai/status  -> { mode, model }
 *   POST /api/ai         -> { mode, notes, summary? }
 * With no OPENAI_API_KEY in app/.env it answers { mode: 'demo' } and the client
 * shows the template's placeholder output, labelled as demo.
 */

type Req = {
  template: string;
  action: { kind: 'generate' | 'summarize'; prompt: string; count?: number; target?: string };
  zones: { title: string; notes: string[] }[];
};

const SYSTEM =
  'You are a sharp workshop facilitator inside a whiteboard app. You write short, concrete sticky notes. ' +
  'No numbering, no emojis, no filler. Always answer with JSON only.';

function userPrompt(r: Req) {
  const board = r.zones.map((z) => `## ${z.title}\n${z.notes.length ? z.notes.map((n) => `- ${n}`).join('\n') : '(empty)'}`).join('\n\n');
  const shape =
    r.action.kind === 'generate'
      ? `Return {"notes": string[]} with exactly ${r.action.count ?? 5} notes${r.action.target ? ` for the zone "${r.action.target}"` : ''}.`
      : 'Return {"summary": string} with markdown bullets, one per line, starting with "- ".';
  return `Method: ${r.template}\n\nBoard:\n${board}\n\nTask: ${r.action.prompt}\n\n${shape}`;
}

async function body(req: IncomingMessage): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const c of req) chunks.push(c as Buffer);
  return Buffer.concat(chunks).toString('utf8');
}

function send(res: ServerResponse, status: number, data: unknown) {
  res.statusCode = status;
  res.setHeader('content-type', 'application/json');
  res.end(JSON.stringify(data));
}

export function aiApi(): Plugin {
  let key = '';
  let model = 'gpt-4o-mini';
  return {
    name: 'thinkflow-ai',
    configResolved(cfg) {
      const env = loadEnv(cfg.mode, cfg.root, '');
      key = env.OPENAI_API_KEY ?? '';
      model = env.OPENAI_MODEL || model;
    },
    configureServer(server) {
      server.middlewares.use('/api/ai', async (req, res) => {
        if (req.method === 'GET' && req.url?.startsWith('/status')) return send(res, 200, key ? { mode: 'live', model } : { mode: 'demo' });
        if (req.method !== 'POST') return send(res, 405, { error: 'POST only' });
        if (!key) return send(res, 200, { mode: 'demo', notes: [] });

        try {
          const r = JSON.parse(await body(req)) as Req;
          const out = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
            body: JSON.stringify({
              model,
              response_format: { type: 'json_object' },
              messages: [
                { role: 'system', content: SYSTEM },
                { role: 'user', content: userPrompt(r) },
              ],
            }),
          });
          if (!out.ok) return send(res, 200, { mode: 'demo', notes: [], error: `OpenAI answered ${out.status}` });
          const json = (await out.json()) as { choices: { message: { content: string } }[] };
          const parsed = JSON.parse(json.choices[0]?.message.content ?? '{}') as { notes?: string[]; summary?: string };
          return send(res, 200, { mode: 'live', notes: (parsed.notes ?? []).slice(0, 12), summary: parsed.summary });
        } catch (e) {
          return send(res, 200, { mode: 'demo', notes: [], error: (e as Error).message });
        }
      });
    },
  };
}

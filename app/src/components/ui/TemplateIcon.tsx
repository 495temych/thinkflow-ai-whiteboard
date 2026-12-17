import { Compass, Kanban, LayoutTemplate, Lightbulb, RotateCcw, Sparkles } from 'lucide-react';
import type { Template } from '../../templates/types';

const ICONS = { layout: LayoutTemplate, kanban: Kanban, lightbulb: Lightbulb, compass: Compass, rotate: RotateCcw, sparkles: Sparkles };

export function TemplateIcon({ t, size = 18 }: { t: Pick<Template, 'icon'>; size?: number }) {
  const I = ICONS[t.icon];
  return <I size={size} strokeWidth={1.9} />;
}

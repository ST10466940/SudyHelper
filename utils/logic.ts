import type { ModuleKey, StudyEntry } from '../App';

export const MODULES: ModuleKey[] = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Computer Science',
  'Economics',
];

export function isValidHours(input: string): { ok: boolean; value?: number; message?: string } {
  const value = Number(input.replace(',', '.'));
  if (Number.isNaN(value)) return { ok: false, message: 'Please enter a number (e.g., 1.5).' };
  if (value < 0) return { ok: false, message: 'Hours cannot be negative.' };
  if (value > 24) return { ok: false, message: 'More than 24 hours is not possible.' };
  return { ok: true, value: Math.round(value * 100) / 100 };
}

/** Conditional feedback based on daily hours */
export function feedbackFor(hours: number): { tone: 'low' | 'ok' | 'great'; text: string } {
  if (hours === 0) return { tone: 'low', text: 'Logged 0h — even 30 minutes helps. Try a quick review!' };
  if (hours < 1) return { tone: 'low', text: 'Good start. Aim for at least 1h to build momentum.' };
  if (hours < 3) return { tone: 'ok', text: 'Nice work! Consistency beats cramming.' };
  if (hours < 6) return { tone: 'great', text: 'Strong session — take breaks and hydrate.' };
  return { tone: 'great', text: 'Elite focus! Balance with rest to avoid burnout.' };
}

/** Aggregate totals per module (iteration) */
export function totalsByModule(entries: StudyEntry[]): Record<ModuleKey, number> {
  return entries.reduce((acc, e) => {
    acc[e.module] = (acc[e.module] ?? 0) + e.hours;
    return acc;
  }, {} as Record<ModuleKey, number>);
}

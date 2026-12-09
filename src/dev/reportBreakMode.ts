export type ReportBreakMode = 'demo' | 'worst' | 'empty' | 'one' | 'huge';

export const REPORT_BREAK_MODES: ReadonlyArray<{ id: ReportBreakMode; label: string }> = [
  { id: 'demo', label: 'Demo data' },
  { id: 'worst', label: 'Worst case' },
  { id: 'empty', label: 'Empty' },
  { id: 'one', label: 'One' },
  { id: 'huge', label: '1,000 rows' },
];

const VALID_MODES = new Set<string>(REPORT_BREAK_MODES.map((m) => m.id));

export function getReportBreakMode(): ReportBreakMode {
  if (!import.meta.env.DEV || typeof window === 'undefined') return 'demo';
  const hash = window.location.hash;
  const qIndex = hash.indexOf('?');
  const raw = qIndex >= 0
    ? new URLSearchParams(hash.slice(qIndex + 1)).get('data')
    : new URLSearchParams(window.location.search).get('data');
  return raw && VALID_MODES.has(raw) ? (raw as ReportBreakMode) : 'demo';
}

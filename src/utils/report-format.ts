const INT_FORMATTER = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
const DECIMAL_FORMATTER = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });

export function formatInt(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return INT_FORMATTER.format(Math.round(value));
}

export function formatPercent(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '—';
  return `${DECIMAL_FORMATTER.format(value)}%`;
}

export function pluralPt(count: number, one: string, many: string): string {
  return `${formatInt(count)} ${count === 1 ? one : many}`;
}

export function truncateAxisLabel(label: string, maxLength = 20): string {
  if (label.length <= maxLength) return label;
  return `${label.slice(0, maxLength - 1).trimEnd()}…`;
}

export const LONG_DEPT =
  'Departamento de Arquitetura, Urbanismo, Design, Paisagismo e Planejamento Territorial Contemporâneo';

export const LONG_CAMPUS =
  'Campus do Benfica — Centro de Humanidades, Instituto de Arquitetura, Urbanismo e Design (IAUD)';

export function isoDateOffset(daysAgo: number): string {
  const d = new Date(Date.UTC(2026, 11, 9 - daysAgo));
  return d.toISOString().slice(0, 10);
}

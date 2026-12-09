import { describe, expect, it } from 'vitest';
import { formatInt, formatPercent, pluralPt, truncateAxisLabel } from '@/utils/report-format';
import { buildTimelineEntries } from '@/utils/report-timeline';

describe('report-format', () => {
  it('formats integers and handles missing or non-finite values', () => {
    expect(formatInt(1284)).toBe('1.284');
    expect(formatInt(0)).toBe('0');
    expect(formatInt(null)).toBe('—');
    expect(formatInt(Number.NaN)).toBe('—');
  });

  it('formats percentages with pt-BR decimal separator', () => {
    expect(formatPercent(67.3333)).toBe('67,3%');
    expect(formatPercent(100)).toBe('100%');
    expect(formatPercent(undefined)).toBe('—');
  });

  it('pluralizes counts in Portuguese', () => {
    expect(pluralPt(1, 'reserva', 'reservas')).toBe('1 reserva');
    expect(pluralPt(0, 'reserva', 'reservas')).toBe('0 reservas');
    expect(pluralPt(1284, 'reserva', 'reservas')).toBe('1.284 reservas');
  });

  it('truncates long axis labels cleanly with ellipsis', () => {
    expect(truncateAxisLabel('Sala 01', 20)).toBe('Sala 01');
    expect(truncateAxisLabel('Laboratório Multidisciplinar de Acústica', 16)).toBe('Laboratório Mul…');
  });
});

describe('buildTimelineEntries', () => {
  it('merges reservations and blockings sorted by date and startTime', () => {
    const entries = buildTimelineEntries(
      [
        {
          id: 'r-2',
          date: '2026-12-09',
          startTime: '14:00',
          endTime: '16:00',
          status: 'canceled',
          purpose: 'study',
          description: null,
          isRecurring: false,
          author: { displayName: 'Ana', role: 'student' },
        },
        {
          id: 'r-1',
          date: '2026-12-09',
          startTime: '08:00',
          endTime: '10:00',
          status: 'confirmed',
          purpose: null,
          description: 'Aula inaugural',
          isRecurring: true,
          author: { displayName: 'Carlos', role: 'professor' },
        },
        {
          id: 'r-3',
          date: '2026-12-08',
          startTime: '10:00',
          endTime: '12:00',
          status: 'confirmed',
          purpose: 'custom_purpose',
          description: 'Evento',
          isRecurring: false,
          author: { displayName: 'Bia', role: 'staff' },
        },
      ],
      [
        {
          id: 'b-1',
          date: '2026-12-09',
          startTime: '10:00',
          endTime: '12:00',
          blockType: 'maintenance',
          reason: 'Troca de projetor',
          author: { displayName: 'Equipe', role: 'maintenance' },
        },
        {
          id: 'b-2',
          date: '2026-12-10',
          startTime: '08:00',
          endTime: '09:00',
          blockType: 'unknown_type',
          reason: null,
          author: { displayName: 'Admin', role: 'staff' },
        },
      ],
    );

    expect(entries.map((e) => e.id)).toEqual(['r-3', 'r-1', 'b-1', 'r-2', 'b-2']);
    expect(entries[0].title).toBe('custom_purpose');
    expect(entries[1]).toMatchObject({ title: 'Reserva', colorClass: 'entry--reservation', isRecurring: true });
    expect(entries[2]).toMatchObject({ title: 'Manutenção', colorClass: 'entry--blocking', subtitle: 'Troca de projetor' });
    expect(entries[3]).toMatchObject({ title: 'Estudo', colorClass: 'entry--canceled', subtitle: '' });
    expect(entries[4]).toMatchObject({ title: 'unknown_type', subtitle: '' });
  });
});

import { BLOCK_TYPE_LABELS, PURPOSE_LABELS } from '@/types/reservation';

export interface ReservationItem {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  status: string;
  purpose: string | null;
  description: string | null;
  isRecurring: boolean;
  author: { displayName: string; role: string };
}

export interface BlockingItem {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  blockType: string;
  reason: string | null;
  author: { displayName: string; role: string };
}

export interface TimelineEntry {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  type: 'reservation' | 'blocking';
  title: string;
  subtitle: string;
  authorLabel: string;
  isRecurring: boolean;
  status: string;
  colorClass: string;
}

export function buildTimelineEntries(
  reservations: ReservationItem[],
  blockings: BlockingItem[],
): TimelineEntry[] {
  const mappedReservations: TimelineEntry[] = reservations.map((r) => ({
    id: r.id,
    date: r.date,
    startTime: r.startTime,
    endTime: r.endTime,
    type: 'reservation',
    title: r.purpose ? (PURPOSE_LABELS[r.purpose] ?? r.purpose) : 'Reserva',
    subtitle: r.description ?? '',
    authorLabel: r.author.displayName,
    isRecurring: r.isRecurring,
    status: r.status,
    colorClass: r.status === 'canceled' ? 'entry--canceled' : 'entry--reservation',
  }));

  const mappedBlockings: TimelineEntry[] = blockings.map((b) => ({
    id: b.id,
    date: b.date,
    startTime: b.startTime,
    endTime: b.endTime,
    type: 'blocking',
    title: BLOCK_TYPE_LABELS[b.blockType as keyof typeof BLOCK_TYPE_LABELS] ?? b.blockType,
    subtitle: b.reason ?? '',
    authorLabel: b.author.displayName,
    isRecurring: false,
    status: 'blocked',
    colorClass: 'entry--blocking',
  }));

  return [...mappedReservations, ...mappedBlockings].sort(
    (a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime),
  );
}

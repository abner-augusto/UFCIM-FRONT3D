import type { SpaceReportData } from '@/types/report';
import type { ReportBreakMode } from '../reportBreakMode';
import { LONG_DEPT, isoDateOffset } from './shared';

function emptySpaceReport(spaceId: string): SpaceReportData {
  return {
    space: { id: spaceId, name: 'Sala Sem Uso', number: 'B1-00', block: 'Bloco 1', type: 'classroom', capacity: null, department: 'IAUD' },
    range: { startDate: isoDateOffset(29), endDate: isoDateOffset(0), days: 30 },
    summary: {
      totalReservations: 0,
      totalCanceledReservations: 0,
      totalBlockings: 0,
      occupancyRate: 0,
      averageDailyOccupancy: 0,
      peakDay: null,
      peakHour: null,
      distinctUsersWhoReserved: 0,
    },
    dailySeries: [],
    hourlyAverage: [],
    reservations: [],
    blockings: [],
  };
}

function oneSpaceReport(spaceId: string): SpaceReportData {
  const today = isoDateOffset(0);
  return {
    space: { id: spaceId, name: 'Sala de Leitura', number: 'B1-01', block: 'Bloco 1', type: 'study_room', capacity: 1, department: 'IAUD' },
    range: { startDate: today, endDate: today, days: 1 },
    summary: {
      totalReservations: 1,
      totalCanceledReservations: 0,
      totalBlockings: 0,
      occupancyRate: 12.5,
      averageDailyOccupancy: 12.5,
      peakDay: { date: today, occupancyRate: 12.5 },
      peakHour: { hour: '08:00', occupancyRate: 12.5 },
      distinctUsersWhoReserved: 1,
    },
    dailySeries: [{ date: today, occupancyRate: 12.5, reservations: 1, blockings: 0 }],
    hourlyAverage: [{ hour: '08:00', occupancyRate: 12.5 }],
    reservations: [
      {
        id: 'res-one-1',
        date: today,
        startTime: '08:00',
        endTime: '10:00',
        status: 'confirmed',
        purpose: 'class',
        description: 'Aula única',
        isRecurring: false,
        author: { displayName: 'Jo', role: 'professor' },
      },
    ],
    blockings: [],
  };
}

function buildWorstReservations(huge: boolean): SpaceReportData['reservations'] {
  const base: SpaceReportData['reservations'] = [
    {
      id: 'res-w-1',
      date: isoDateOffset(1),
      startTime: '08:00',
      endTime: '12:00',
      status: 'confirmed',
      purpose: 'class',
      description:
        'Projeto Integrado de Arquitetura — material completo em https://example.com/ufc/iaud/turmas/2026-2/projeto-integrado/documentos/9f8e7d6c5b4a?tab=cronograma&filter=pendente com revisão de maquetes e entrega final no auditório principal.',
      isRecurring: true,
      author: { displayName: 'Aleksandra Wiśniewska-Kowalczyk', role: 'professor' },
    },
    {
      id: 'res-w-2',
      date: isoDateOffset(2),
      startTime: '14:00',
      endTime: '18:00',
      status: 'canceled',
      purpose: 'event',
      description: 'Seminário <script>alert(1)</script> &amp; **bold** — verificação de escape literal.',
      isRecurring: false,
      author: { displayName: 'bartholomew.fitzgerald@northwind-industries-holdings.example.com', role: 'staff' },
    },
    {
      id: 'res-w-3',
      date: isoDateOffset(3),
      startTime: '19:00',
      endTime: '22:00',
      status: 'confirmed',
      purpose: 'study',
      description: 'Grupo Đặng Thị Ngọc Hân · 王秀英 · نور الهدى عبد الرحمن · 🦊 Fox',
      isRecurring: false,
      author: { displayName: 'J', role: 'student' },
    },
  ];
  if (!huge) return base;
  return Array.from({ length: 1000 }, (_, i) => ({
    ...base[i % base.length],
    id: `res-huge-${i}`,
    date: isoDateOffset(i % 90),
  }));
}

function buildWorstBlockings(): SpaceReportData['blockings'] {
  return [
    {
      id: 'blk-w-1',
      date: isoDateOffset(0),
      startTime: '00:00',
      endTime: '24:00',
      blockType: 'maintenance',
      reason: 'Manutenção preventiva do sistema de climatização central — OS https://example.com/manutencao/ordens/9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f',
      author: { displayName: 'Christopher Alexander Montgomery III', role: 'maintenance' },
    },
    {
      id: 'blk-w-2',
      date: isoDateOffset(4),
      startTime: '13:00',
      endTime: '17:00',
      blockType: 'administrative',
      reason: null,
      author: { displayName: '👩🏽‍💻 Priya', role: 'staff' },
    },
  ];
}

function worstSpaceReport(spaceId: string, huge: boolean): SpaceReportData {
  return {
    space: {
      id: spaceId,
      name: 'Laboratório Multidisciplinar de Conforto Ambiental, Acústica Arquitetônica e Eficiência Energética',
      number: 'BLOCO-ANEXO-II-SUBSOLO-01A',
      block: 'Bloco Anexo II — Pavilhão de Pós-Graduação',
      type: 'laboratory',
      capacity: 1,
      department: LONG_DEPT,
    },
    range: { startDate: isoDateOffset(89), endDate: isoDateOffset(0), days: 90 },
    summary: {
      totalReservations: huge ? 1000 : 1284,
      totalCanceledReservations: 142,
      totalBlockings: 38,
      occupancyRate: 67.33333333333333,
      averageDailyOccupancy: 67.33333333333333,
      peakDay: { date: isoDateOffset(1), occupancyRate: 100 },
      peakHour: { hour: '14:00', occupancyRate: 115 },
      distinctUsersWhoReserved: 412,
    },
    dailySeries: Array.from({ length: 90 }, (_, idx) => ({
      date: isoDateOffset(89 - idx),
      occupancyRate: idx === 88 ? 115 : Number(((idx * 19) % 100).toFixed(1)),
      reservations: (idx * 7) % 14,
      blockings: idx % 9 === 0 ? 2 : 0,
    })),
    hourlyAverage: Array.from({ length: 16 }, (_, i) => ({
      hour: `${String(i + 7).padStart(2, '0')}:00`,
      occupancyRate: i === 7 ? 115 : i === 0 ? 0 : Number(((i * 11.3) % 98).toFixed(1)),
    })),
    reservations: buildWorstReservations(huge),
    blockings: buildWorstBlockings(),
  };
}

export function devSpaceReportFixture(mode: ReportBreakMode, spaceId: string): SpaceReportData | null {
  if (mode === 'demo') return null;
  if (mode === 'empty') return emptySpaceReport(spaceId);
  if (mode === 'one') return oneSpaceReport(spaceId);
  return worstSpaceReport(spaceId, mode === 'huge');
}

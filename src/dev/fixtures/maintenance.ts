import type {
  EquipmentMaintenanceReport,
  MaintenanceEquipmentRow,
  MaintenanceHistory,
  MaintenanceSeriesPoint,
  MaintenanceTimelineEvent,
} from '@/types/maintenance-history';
import type { ReportBreakMode } from '../reportBreakMode';
import { LONG_DEPT, isoDateOffset } from './shared';

const WORST_EQUIP_ROWS: MaintenanceEquipmentRow[] = [
  {
    id: 'eq-worst-1',
    name: 'Projetor Multimídia Laser 4K WUXGA 7000 Lumens — Sala de Projeção e Conferências',
    assetId: 'PAT-UFC-IAUD-2026-9F8E7D6C-5B4A-4C3D-8E2F-1A0B9C8D7E6F',
    type: 'projector',
    status: 'replacement_scheduled',
    space: {
      id: 'a1a00001-0000-4000-8000-000000000000',
      name: 'Laboratório Multidisciplinar de Conforto Ambiental e Acústica',
      number: 'BLOCO-ANEXO-II-01A',
      block: 'Bloco Anexo II — Pavilhão de Pós-Graduação',
      department: LONG_DEPT,
    },
    reportCount: 1284,
    openCount: 142,
    resolvedCount: 1120,
    dismissedCount: 22,
    breakdownCount: 38,
    repairCount: 37,
    timeInBrokenDays: 1284.5,
    recurrences: 37,
    isRecurrent: true,
    lastReportAt: '2026-12-09T16:45:00Z',
    lastSeverity: 'blocking',
  },
  {
    id: 'eq-worst-2',
    name: 'J',
    assetId: 'P1',
    type: 'ac',
    status: 'working',
    space: null,
    reportCount: 0,
    openCount: 0,
    resolvedCount: 0,
    dismissedCount: 0,
    breakdownCount: 0,
    repairCount: 0,
    timeInBrokenDays: 0,
    recurrences: 0,
    isRecurrent: false,
    lastReportAt: null,
    lastSeverity: null,
  },
  {
    id: 'eq-worst-3',
    name: 'Ar-condicionado Đặng Thị Ngọc Hân — <script>alert(1)</script> &amp; 王秀英',
    assetId: 'AC-BENACHRICHTIGUNGSEINSTELLUNGEN-0001',
    type: 'ac',
    status: 'broken',
    space: {
      id: 'a1a00002-0000-4000-8000-000000000000',
      name: 'LEAU',
      number: 'B1-02',
      block: 'Bloco 1',
      department: 'IAUD',
    },
    reportCount: 1,
    openCount: 1,
    resolvedCount: 0,
    dismissedCount: 0,
    breakdownCount: 1,
    repairCount: 0,
    timeInBrokenDays: 1,
    recurrences: 0,
    isRecurrent: false,
    lastReportAt: '2026-12-08T11:20:00Z',
    lastSeverity: 'major',
  },
  {
    id: 'eq-worst-4',
    name: 'Bancada CNC — نور الهدى عبد الرحمن · 👩🏽‍💻 Priya',
    assetId: 'CNC-2026-04',
    type: 'other',
    status: 'under_repair',
    space: {
      id: 'a1a00003-0000-4000-8000-000000000000',
      name: 'Atelier Digital 2',
      number: 'B1-05',
      block: 'Bloco 1',
      department: 'IAUD',
    },
    reportCount: 24,
    openCount: 3,
    resolvedCount: 21,
    dismissedCount: 0,
    breakdownCount: 5,
    repairCount: 4,
    timeInBrokenDays: 18.4,
    recurrences: 4,
    isRecurrent: true,
    lastReportAt: '2026-12-07T09:15:00Z',
    lastSeverity: 'minor',
  },
];

const WORST_TIMELINE: MaintenanceTimelineEvent[] = [
  {
    id: 'ev-1',
    type: 'report',
    at: '2026-12-09T16:45:00Z',
    label: 'Reporte aberto — falha crítica na lâmpada principal',
    severity: 'blocking',
    status: 'pending',
    author: 'bartholomew.fitzgerald@northwind-industries-holdings.example.com',
    description:
      'Desliga após 3 minutos com alerta térmico. Log completo em https://example.com/ufc/iaud/manutencao/chamados/9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f?view=diagnostico',
  },
  {
    id: 'ev-2',
    type: 'status',
    at: '2026-12-04T10:15:00Z',
    label: 'Situação alterada para Substituição agendada',
    status: 'replacement_scheduled',
    fromStatus: 'broken',
    source: 'manual',
    author: 'Aleksandra Wiśniewska-Kowalczyk',
    description: 'Laudo <script>alert(1)</script> &amp; **urgente** encaminhado à prefeitura do campus.',
  },
];

function makeSeries(count: number): MaintenanceSeriesPoint[] {
  return Array.from({ length: count }, (_, i) => ({
    start: isoDateOffset((count - 1 - i) * 7),
    label: isoDateOffset((count - 1 - i) * 7).slice(5).split('-').reverse().join('/'),
    reports: (i * 19 + 5) % 140,
    brokenDays: Number((((i * 7) % 64) + 0.5).toFixed(1)),
  }));
}

function emptyHistory(): MaintenanceHistory {
  return {
    range: { from: isoDateOffset(89), to: isoDateOffset(0), days: 90 },
    historySince: null,
    summary: { equipmentCount: 0, reportCount: 0, openCount: 0, brokenNowCount: 0, timeInBrokenDays: 0, recurrentCount: 0 },
    series: [],
    equipment: [],
  };
}

function oneHistory(): MaintenanceHistory {
  return {
    range: { from: isoDateOffset(0), to: isoDateOffset(0), days: 1 },
    historySince: '2026-12-01T00:00:00Z',
    summary: { equipmentCount: 1, reportCount: 1, openCount: 1, brokenNowCount: 1, timeInBrokenDays: 1, recurrentCount: 1 },
    series: [{ start: isoDateOffset(0), label: '09/12', reports: 1, brokenDays: 1 }],
    equipment: [{ ...WORST_EQUIP_ROWS[2], name: 'Projetor Epson S41+', assetId: 'PAT-001', isRecurrent: true }],
  };
}

export function devMaintenanceHistoryFixture(mode: ReportBreakMode): MaintenanceHistory | null {
  if (mode === 'demo') return null;
  if (mode === 'empty') return emptyHistory();
  if (mode === 'one') return oneHistory();
  const huge = mode === 'huge';
  const equipment = huge
    ? Array.from({ length: 1000 }, (_, i) => ({
        ...WORST_EQUIP_ROWS[i % WORST_EQUIP_ROWS.length],
        id: `eq-huge-${i}`,
        assetId: `PAT-2026-${String(i + 1).padStart(5, '0')}`,
      }))
    : WORST_EQUIP_ROWS;
  return {
    range: { from: isoDateOffset(89), to: isoDateOffset(0), days: 90 },
    historySince: '2026-01-15T00:00:00Z',
    summary: {
      equipmentCount: equipment.length,
      reportCount: huge ? 24890 : 1309,
      openCount: huge ? 1420 : 146,
      brokenNowCount: 42,
      timeInBrokenDays: 1303.9,
      recurrentCount: 38,
    },
    series: makeSeries(13),
    equipment,
  };
}

function emptyDetail(equipmentId: string): EquipmentMaintenanceReport {
  return {
    equipment: { id: equipmentId, name: 'Equipamento Sem Ocorrências', assetId: 'PAT-000', type: 'other', status: 'working', notes: null, space: null },
    range: { from: isoDateOffset(89), to: isoDateOffset(0), days: 90 },
    historySince: null,
    summary: {
      reportCount: 0, openCount: 0, resolvedCount: 0, dismissedCount: 0, breakdownCount: 0, repairCount: 0,
      timeInBrokenDays: 0, recurrences: 0, isRecurrent: false,
      averageTimeToAcknowledgeHours: null, averageTimeToResolveHours: null, lastOccurrenceAt: null,
    },
    series: [],
    timeline: [],
  };
}

function detailSummary(row: MaintenanceEquipmentRow, one: boolean): EquipmentMaintenanceReport['summary'] {
  if (one) {
    return {
      reportCount: 1, openCount: 1, resolvedCount: 0, dismissedCount: 0, breakdownCount: 1, repairCount: 1,
      timeInBrokenDays: 1, recurrences: 1, isRecurrent: row.isRecurrent,
      averageTimeToAcknowledgeHours: 1, averageTimeToResolveHours: 24, lastOccurrenceAt: '2026-12-09T16:45:00Z',
    };
  }
  return {
    reportCount: row.reportCount, openCount: row.openCount, resolvedCount: row.resolvedCount,
    dismissedCount: row.dismissedCount, breakdownCount: row.breakdownCount, repairCount: row.repairCount,
    timeInBrokenDays: row.timeInBrokenDays, recurrences: row.recurrences, isRecurrent: row.isRecurrent,
    averageTimeToAcknowledgeHours: 1284.5, averageTimeToResolveHours: null, lastOccurrenceAt: '2026-12-09T16:45:00Z',
  };
}

export function devEquipmentDetailFixture(mode: ReportBreakMode, equipmentId: string): EquipmentMaintenanceReport | null {
  if (mode === 'demo') return null;
  if (mode === 'empty') return emptyDetail(equipmentId);
  const row = WORST_EQUIP_ROWS.find((r) => r.id === equipmentId) ?? WORST_EQUIP_ROWS[0];
  const one = mode === 'one';
  return {
    equipment: { id: row.id, name: row.name, assetId: row.assetId, type: row.type, status: row.status, notes: 'Equipamento aguardando peça importada.', space: row.space },
    range: { from: isoDateOffset(89), to: isoDateOffset(0), days: one ? 1 : 90 },
    historySince: '2026-01-15T00:00:00Z',
    summary: detailSummary(row, one),
    series: makeSeries(one ? 1 : 13),
    timeline: WORST_TIMELINE,
  };
}

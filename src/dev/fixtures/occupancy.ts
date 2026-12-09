import type { OccupancyReport, SpaceReport } from '@/types/report';
import type { ReportBreakMode } from '../reportBreakMode';
import { LONG_CAMPUS, LONG_DEPT, isoDateOffset } from './shared';

const WORST_SPACES: SpaceReport[] = [
  {
    id: 'a1a00001-0000-4000-8000-000000000000',
    nome: 'Laboratório Multidisciplinar de Conforto Ambiental, Acústica Arquitetônica e Eficiência Energética',
    numero: 'BLOCO-ANEXO-II-SUBSOLO-01A',
    bloco: 'Bloco Anexo II — Pavilhão de Pós-Graduação',
    tipo: 'auditorium',
    capacidade: 1250,
    reservas: 1284,
    taxaOcupacao: 98.7,
  },
  {
    id: 'a1a00002-0000-4000-8000-000000000000',
    nome: 'Ateliê de Projeto — <script>alert(1)</script> &amp; **Protótipos**',
    numero: 'B1-02',
    bloco: 'Bloco 1',
    tipo: 'laboratory',
    capacidade: 1,
    reservas: 1,
    taxaOcupacao: 100,
  },
  {
    id: 'a1a00003-0000-4000-8000-000000000000',
    nome: 'J',
    numero: 'A',
    bloco: 'Bloco 3',
    tipo: 'study_room',
    capacidade: 0,
    reservas: 0,
    taxaOcupacao: 0,
  },
  {
    id: 'a1a00004-0000-4000-8000-000000000000',
    nome: 'Sala Đặng Thị Ngọc Hân — Estudos 王秀英 & نور الهدى',
    numero: '9f8e7d6c-5b4a-4c3d',
    bloco: 'Bloco 4',
    tipo: 'meeting_room',
    capacidade: 42,
    reservas: 312,
    taxaOcupacao: 67.33333333333333,
  },
  {
    id: 'a1a00005-0000-4000-8000-000000000000',
    nome: 'AuditórioBenachrichtigungseinstellungenSemQuebraDeEspaço',
    numero: 'AUD-PRINCIPAL',
    bloco: 'Pavilhão Central',
    tipo: 'classroom',
    capacidade: 500,
    reservas: 999,
    taxaOcupacao: 142,
  },
];

const SPACE_TYPES = ['classroom', 'laboratory', 'study_room', 'meeting_room', 'auditorium'];

function makeManySpaces(count: number): SpaceReport[] {
  const out: SpaceReport[] = [...WORST_SPACES];
  for (let i = out.length; i < count; i++) {
    out.push({
      id: `space-${String(i + 1).padStart(4, '0')}`,
      nome: i % 5 === 0
        ? `Ateliê Integrado de Urbanismo e Paisagismo ${i + 1} — Turma Noturna`
        : `Sala ${i + 1}`,
      numero: `B${(i % 4) + 1}-${String(i + 1).padStart(3, '0')}`,
      bloco: `Bloco ${(i % 4) + 1}`,
      tipo: SPACE_TYPES[i % SPACE_TYPES.length],
      capacidade: 15 + ((i * 7) % 120),
      reservas: (i * 19) % 420,
      taxaOcupacao: Number((((i * 13) % 100) + ((i % 3) * 0.33)).toFixed(2)),
    });
  }
  return out;
}

export function devDepartmentsFixture(mode: ReportBreakMode): Array<{ id: string; name: string; campus: string }> | null {
  if (mode === 'demo') return null;
  if (mode === 'empty') return [];
  if (mode === 'one') return [{ id: 'iaud', name: 'IAUD', campus: 'Benfica' }];
  return [
    { id: 'iaud-long', name: LONG_DEPT, campus: LONG_CAMPUS },
    { id: 'design', name: 'Design', campus: 'Benfica' },
    { id: 'ext', name: 'CentroInterdisciplinarDePesquisaEmConfortoAmbientalESustentabilidade', campus: 'Pici' },
  ];
}

function oneOccupancyReport(): OccupancyReport {
  return {
    summary: { ocupacaoMedia: 12.5, totalReservas: 1, salasUsadas: 1 },
    daily: [{ date: isoDateOffset(0), ocupacao: 12.5, reservas: 1 }],
    turnos: [{ turno: 'Manhã', reservas: 1 }],
    spaces: [
      {
        id: 'a1a00001-0000-4000-8000-000000000000',
        nome: 'Sala de Leitura',
        numero: 'B1-01',
        bloco: 'Bloco 1',
        tipo: 'study_room',
        capacidade: 1,
        reservas: 1,
        taxaOcupacao: 12.5,
      },
    ],
  };
}

export function devOccupancyReportFixture(mode: ReportBreakMode): OccupancyReport | null {
  if (mode === 'demo') return null;
  if (mode === 'empty') {
    return { summary: { ocupacaoMedia: 0, totalReservas: 0, salasUsadas: 0 }, daily: [], turnos: [], spaces: [] };
  }
  if (mode === 'one') return oneOccupancyReport();
  const spaceCount = mode === 'huge' ? 1000 : 24;
  return {
    summary: { ocupacaoMedia: 67.33333333333333, totalReservas: mode === 'huge' ? 128470 : 12847, salasUsadas: spaceCount },
    daily: Array.from({ length: 90 }, (_, idx) => ({
      date: isoDateOffset(89 - idx),
      ocupacao: idx === 45 ? 100 : Number((((idx * 17) % 95) + 0.3333).toFixed(4)),
      reservas: idx === 45 ? 1284 : (idx * 23) % 340,
    })),
    turnos: [
      { turno: 'Manhã', reservas: 8420 },
      { turno: 'Tarde', reservas: 4426 },
      { turno: 'Noite', reservas: 1 },
    ],
    spaces: makeManySpaces(spaceCount),
  };
}

import type { MaintenanceCategory, OpenReportStatus } from '@/types/equipment-report';

export interface Equipment {
  id: string;
  spaceId: string;
  assetId: string | null;
  name: string;
  type: string;
  status: 'working' | 'broken' | 'under_repair' | 'replacement_scheduled';
  /** MEL-015: open maintenance report for this equipment, when any. */
  openReportStatus?: 'pending' | 'acknowledged' | null;
  notes: string | null;
  updatedBy: string | null;
  updatedAt: string;
}

export interface Space {
  id: string;
  name: string;
  number: string;
  modelId: string | null;
  type: string;
  block: string;
  campus: string;
  department: string;
  capacity: number | null;
  furniture: string | null;
  lighting: string | null;
  hvac: string | null;
  multimedia: string | null;
  closedFrom: string | null;
  closedTo: string | null;
  description: string | null;
  reservable: boolean;
  equipment?: Equipment[];
  /** MEL-026: open room tickets per category (GET /spaces/:id only). */
  openRoomReportStatus?: Partial<Record<MaintenanceCategory, OpenReportStatus>>;
}

export const SPACE_TYPE_LABELS: Record<string, string> = {
  classroom: 'Sala de Aula',
  study_room: 'Sala de Estudo',
  meeting_room: 'Sala de Reunião',
  laboratory: 'Laboratório',
  auditorium: 'Auditório',
  hall: 'Auditório',
};

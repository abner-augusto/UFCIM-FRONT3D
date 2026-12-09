import type { Space } from '@/types/space';
import type {
  Availability,
  Reservation,
  Notification,
  Blocking,
  BlockingBatchResult,
  RecurringReservationResult,
  RequesterCandidate,
  RequesterPayload,
} from '@/types/reservation';
import type { OccupancyReport, SpaceReportData } from '@/types/report';
import type { DepartmentReservationsResponse } from '@/types/unit-reservations';
import type { SpaceAirQuality, SpaceAirQualityHistory, HistoryBucket } from '@/types/air-quality';
import type { EquipmentReport, MaintenanceCategory } from '@/types/equipment-report';
import { collectAllPages } from '@/utils/pagination';
import type {
  EquipmentMaintenanceReport,
  EquipmentStatus,
  MaintenanceCounts,
  MaintenanceEquipmentRow,
  MaintenanceHistory,
  MaintenanceRange,
  MaintenanceSpace,
  MaintenanceTimelineEvent,
  ReportSeverity,
} from '@/types/maintenance-history';
import { groupSeries } from '@/utils/maintenance-history';
import { devFixtures } from '@/dev/reportBreakFixtures';

const BASE_URL = '/api/v1';

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  registration: string | null;
  role: string;
  department: string;
  isMasterAdmin: boolean;
  unreadCount?: number;
}

export interface InvitationPreview {
  valid: boolean;
  inviterName?: string;
  role?: string;
}

/** Shape of the backend's /reports/occupancy payload, mapped to OccupancyReport. */
export interface RawOccupancyReport {
  totalOccupancyRate?: number;
  spaces?: Array<{
    id?: string;
    name?: string;
    number?: string;
    block?: string;
    type?: string;
    capacity?: number;
    totalReservations?: number;
    occupancyRate?: number;
  }>;
  daily?: Array<{ date: string; occupancyRate?: number; reservations?: number }>;
  byTurno?: Array<{ turno: string; reservations?: number }>;
}

type RawMaintenanceCounts = Partial<MaintenanceCounts>;

interface RawMaintenanceSeriesPoint {
  date: string;
  reports?: number;
  brokenDays?: number;
}

/** Shape of GET /reports/maintenance/equipment (MEL-013). */
export interface RawMaintenanceHistory {
  range?: MaintenanceRange;
  historySince?: string | null;
  series?: RawMaintenanceSeriesPoint[];
  equipment?: Array<
    RawMaintenanceCounts & {
      id: string;
      name?: string;
      assetId?: string;
      type?: string;
      status?: string;
      space?: MaintenanceSpace | null;
      lastReportAt?: string | null;
      lastSeverity?: string | null;
    }
  >;
}

/** Shape of GET /equipment/:id/maintenance-report (MEL-013). */
export interface RawEquipmentMaintenanceReport {
  equipment: {
    id: string;
    name?: string;
    assetId?: string;
    type?: string;
    status?: string;
    notes?: string | null;
    space?: MaintenanceSpace | null;
  };
  range?: MaintenanceRange;
  historySince?: string | null;
  summary?: RawMaintenanceCounts & {
    averageTimeToAcknowledgeHours?: number | null;
    averageTimeToResolveHours?: number | null;
    lastOccurrenceAt?: string | null;
  };
  series?: RawMaintenanceSeriesPoint[];
  timeline?: MaintenanceTimelineEvent[];
}

/**
 * Set by the caller (e.g. auth store) via setUnauthorizedHandler to handle 401 retry.
 * Returns a new access token, or null if refresh failed.
 */
let unauthorizedHandler: (() => Promise<string | null>) | null = null;

/**
 * Register a handler for 401 responses that performs token refresh.
 * Breaks the circular dep between api and auth stores.
 */
export function setUnauthorizedHandler(handler: (() => Promise<string | null>) | null) {
  unauthorizedHandler = handler;
}

function getHeaders(token: string | null, method: string = 'GET'): HeadersInit {
  const headers: HeadersInit = {};
  if (method !== 'GET' && method !== 'HEAD') {
    headers['Content-Type'] = 'application/json';
  }
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

/**
 * Build a query string from optional params, skipping undefined/empty values
 * (URLSearchParams would otherwise serialize them as the literal "undefined").
 * Returns "" when there's nothing to append, or "?a=1&b=2" otherwise.
 */
function qs(params?: Record<string, string | undefined>): string {
  if (!params) return '';
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') sp.append(key, value);
  }
  const s = sp.toString();
  return s ? `?${s}` : '';
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public code?: string,
    public details?: Array<{ field: string; message: string }>
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export async function request<T>(
  path: string,
  token: string | null,
  options: RequestInit = {},
  meta: { authPath?: boolean; _retried?: boolean } = {}
): Promise<T> {
  const method = options.method || 'GET';
  const root = BASE_URL.replace('/api/v1', '');
  const url = meta.authPath ? `${root}${path}` : `${BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: { ...getHeaders(token, method), ...(options.headers || {}) },
  });

  if (res.status === 401 && !meta._retried && !meta.authPath) {
    if (unauthorizedHandler) {
      const newToken = await unauthorizedHandler();
      if (newToken) {
        return request<T>(path, newToken, options, { ...meta, _retried: true });
      }
    }
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: res.statusText }));
    throw new ApiError(res.status, error.error || res.statusText, error.code, error.details);
  }

  const text = await res.text();
  if (!text) return undefined as unknown as T;
  return JSON.parse(text) as T;
}

/** Maps the backend /reports/occupancy payload; exported for unit tests. */
export function mapOccupancyReport(raw: RawOccupancyReport): OccupancyReport {
  const totalReservas = raw.spaces?.reduce((sum, s) => sum + (s.totalReservations ?? 0), 0) ?? 0;
  return {
    summary: {
      ocupacaoMedia: raw.totalOccupancyRate ?? 0,
      totalReservas,
      // "Salas Usadas": rooms that actually had reservations in the period,
      // not the total rooms in the report (BUG-008).
      salasUsadas: raw.spaces?.filter((s) => (s.totalReservations ?? 0) > 0).length ?? 0,
    },
    daily: (raw.daily ?? []).map((d) => ({
      date: d.date,
      ocupacao: d.occupancyRate ?? 0,
      reservas: d.reservations ?? 0,
    })),
    turnos: (raw.byTurno ?? []).map((t) => ({
      turno: t.turno,
      reservas: t.reservations ?? 0,
    })),
    spaces: (raw.spaces ?? []).map((s) => ({
      id: s.id ?? '',
      nome: s.name ?? '',
      numero: s.number ?? '',
      bloco: s.block ?? '',
      tipo: s.type ?? '',
      capacidade: s.capacity ?? 0,
      reservas: s.totalReservations ?? 0,
      taxaOcupacao: s.occupancyRate ?? 0,
    })),
  };
}

function mapMaintenanceCounts(raw: RawMaintenanceCounts | undefined): MaintenanceCounts {
  return {
    reportCount: raw?.reportCount ?? 0,
    openCount: raw?.openCount ?? 0,
    resolvedCount: raw?.resolvedCount ?? 0,
    dismissedCount: raw?.dismissedCount ?? 0,
    breakdownCount: raw?.breakdownCount ?? 0,
    repairCount: raw?.repairCount ?? 0,
    timeInBrokenDays: raw?.timeInBrokenDays ?? 0,
    recurrences: raw?.recurrences ?? 0,
    isRecurrent: raw?.isRecurrent ?? false,
  };
}

function mapMaintenanceSeries(raw: RawMaintenanceSeriesPoint[] | undefined) {
  return groupSeries(
    (raw ?? []).map((d) => ({ date: d.date, reports: d.reports ?? 0, brokenDays: d.brokenDays ?? 0 })),
  );
}

/** Maps GET /reports/maintenance/equipment and derives the summary cards; exported for unit tests. */
export function mapMaintenanceHistory(raw: RawMaintenanceHistory): MaintenanceHistory {
  const equipment: MaintenanceEquipmentRow[] = (raw.equipment ?? []).map((e) => ({
    ...mapMaintenanceCounts(e),
    id: e.id,
    name: e.name ?? '',
    assetId: e.assetId ?? '',
    type: e.type ?? '',
    status: (e.status as EquipmentStatus | undefined) ?? 'working',
    space: e.space ?? null,
    lastReportAt: e.lastReportAt ?? null,
    lastSeverity: (e.lastSeverity as ReportSeverity | null | undefined) ?? null,
  }));
  const brokenDays = equipment.reduce((sum, e) => sum + e.timeInBrokenDays, 0);

  return {
    range: raw.range ?? { from: '', to: '', days: 0 },
    historySince: raw.historySince ?? null,
    summary: {
      equipmentCount: equipment.length,
      reportCount: equipment.reduce((sum, e) => sum + e.reportCount, 0),
      openCount: equipment.reduce((sum, e) => sum + e.openCount, 0),
      brokenNowCount: equipment.filter((e) => e.status === 'broken').length,
      timeInBrokenDays: Math.round(brokenDays * 10) / 10,
      recurrentCount: equipment.filter((e) => e.isRecurrent).length,
    },
    series: mapMaintenanceSeries(raw.series),
    equipment,
  };
}

/** Maps GET /equipment/:id/maintenance-report; timeline newest first. Exported for unit tests. */
export function mapEquipmentMaintenanceReport(raw: RawEquipmentMaintenanceReport): EquipmentMaintenanceReport {
  const e = raw.equipment;
  return {
    equipment: {
      id: e.id,
      name: e.name ?? '',
      assetId: e.assetId ?? '',
      type: e.type ?? '',
      status: (e.status as EquipmentStatus | undefined) ?? 'working',
      notes: e.notes ?? null,
      space: e.space ?? null,
    },
    range: raw.range ?? { from: '', to: '', days: 0 },
    historySince: raw.historySince ?? null,
    summary: {
      ...mapMaintenanceCounts(raw.summary),
      averageTimeToAcknowledgeHours: raw.summary?.averageTimeToAcknowledgeHours ?? null,
      averageTimeToResolveHours: raw.summary?.averageTimeToResolveHours ?? null,
      lastOccurrenceAt: raw.summary?.lastOccurrenceAt ?? null,
    },
    series: mapMaintenanceSeries(raw.series),
    // The backend sends chronological order; the page reads newest first.
    timeline: [...(raw.timeline ?? [])].reverse(),
  };
}

// --- Endpoints ---

export const api = {
  login: (body: { email: string; password: string }) =>
    request<{ accessToken: string; refreshToken: string; user: PublicUser }>(
      '/auth/login', null, { method: 'POST', body: JSON.stringify(body) },
      { authPath: true }
    ),

  refresh: (refreshToken: string) =>
    request<{ accessToken: string; refreshToken: string }>(
      '/auth/refresh', null, { method: 'POST', body: JSON.stringify({ refreshToken }) },
      { authPath: true }
    ),

  logout: (refreshToken: string) =>
    request<void>(
      '/auth/logout', null, { method: 'POST', body: JSON.stringify({ refreshToken }) },
      { authPath: true }
    ),

  previewInvitation: (token: string) =>
    request<InvitationPreview>(
      `/auth/invitations/${encodeURIComponent(token)}`, null, {},
      { authPath: true }
    ),

  acceptInvitation: (token: string, password: string, registration?: string) =>
    request<{ accessToken: string; refreshToken: string; user: PublicUser }>(
      `/auth/invitations/${encodeURIComponent(token)}/accept`,
      null,
      { method: 'POST', body: JSON.stringify({ password, ...(registration ? { registration } : {}) }) },
      { authPath: true }
    ),

  requestInvitation: (body: { name: string; email: string; turnstileToken: string }) =>
    request<{ message: string }>(
      '/auth/request-invitation', null, { method: 'POST', body: JSON.stringify(body) },
      { authPath: true }
    ),

  // Users
  getMe: (token: string | null, init?: RequestInit) =>
    request<PublicUser>(
      '/users/me', token, init
    ),

  // MEL-025 (staff only): active users matching name or e-mail, at most 10,
  // to pick the person a reservation is made for.
  searchUsers: (token: string | null, q: string, init?: { signal?: AbortSignal }) =>
    request<RequesterCandidate[]>(`/users/search${qs({ q })}`, token, { signal: init?.signal }),

  // Departments
  listDepartments: async (token: string | null) => (import.meta.env.DEV && devFixtures.departments()) || request<Array<{ id: string; name: string; campus: string }>>('/departments', token),

  // Spaces — GET /spaces returns array directly (no data wrapper)
  listSpaces: (token: string | null, params?: { campus?: string; block?: string; department?: string; type?: string; limit?: string; page?: string }) =>
    request<Space[]>(`/spaces${qs(params)}`, token),

  getSpace: (token: string | null, id: string) =>
    request<Space>(`/spaces/${id}`, token),

  getAvailability: (token: string | null, spaceId: string, date: string, options?: RequestInit) =>
    request<Availability>(`/spaces/${spaceId}/availability?date=${date}`, token, options),

  // Air quality: the room's sensor and its latest reading. A room without a
  // sensor answers 200 with `device: null`.
  getSpaceAirQuality: (token: string | null, spaceId: string) =>
    request<SpaceAirQuality>(`/spaces/${spaceId}/air-quality`, token),

  // Averaged readings for the room report (professor, staff, maintenance).
  getSpaceAirQualityHistory: async (token: string | null, spaceId: string, params: { from: string; to: string; bucket: HistoryBucket }) => (import.meta.env.DEV && devFixtures.airQualityHistory()) || request<SpaceAirQualityHistory>(`/spaces/${spaceId}/air-quality/history${qs(params)}`, token),

  // Reservations — GET /reservations/mine returns array directly. The requester
  // fields (MEL-025) are staff only; the backend answers 403 for other roles.
  createReservation: (
    token: string | null,
    body: { spaceId: string; date: string; startTime: string; endTime: string; purpose?: string; description?: string } & RequesterPayload
  ) => request<Reservation>('/reservations', token, { method: 'POST', body: JSON.stringify(body) }),

  createRecurringReservation: (
    token: string | null,
    body: {
      spaceId: string;
      startDate: string;
      endDate: string;
      daysOfWeek: number[]; // up to 3; 0 = Sunday, 6 = Saturday
      startTime: string;
      endTime: string;
      description?: string;
    } & RequesterPayload
  ) => request<RecurringReservationResult>(
    '/reservations/recurring', token, { method: 'POST', body: JSON.stringify(body) }
  ),

  getMyReservations: (token: string | null, page = 1, limit = 20) =>
    request<Reservation[]>(`/reservations/mine?page=${page}&limit=${limit}`, token),

  // Every page of /reservations/mine (backend max limit = 100), so "Minhas
  // Reservas" can sort and filter the whole history client-side.
  getAllMyReservations: (token: string | null) =>
    collectAllPages((page, limit) => api.getMyReservations(token, page, limit), { pageSize: 100 }),

  getDepartmentReservations: (token: string | null, params?: Record<string, string | undefined>) => request<DepartmentReservationsResponse>(`/reservations/department${qs(params)}`, token),

  // MEL-023: partial edit of date, time range and description; the space is fixed.
  // Owner or staff only; the backend revalidates the slot and replies 409 on conflict.
  updateReservation: (
    token: string | null,
    id: string,
    body: { date?: string; startTime?: string; endTime?: string; description?: string } & import('@/types/reservation').RequesterUpdatePayload
  ) => request<Reservation>(`/reservations/${id}`, token, { method: 'PATCH', body: JSON.stringify(body) }),

  cancelReservation: (token: string | null, id: string) =>
    request<Reservation>(`/reservations/${id}/cancel`, token, { method: 'PATCH' }),

  cancelReservationSeries: (token: string | null, recurrenceId: string) =>
    request<Reservation[]>(`/reservations/series/${recurrenceId}/cancel`, token, { method: 'PATCH' }),

  getSeriesImpact: (token: string | null, recurrenceId: string) =>
    request<{ futureCount: number; firstDate: string | null }>(
      `/reservations/series/${recurrenceId}/impact`, token
    ),

  // Blockings — GET /blockings/mine returns array directly
  getMyBlockings: (token: string | null) =>
    request<Blocking[]>('/blockings/mine', token),

  // GET /blockings/space/:id returns array directly
  getBlockings: (token: string | null, spaceId: string, date?: string) =>
    request<Blocking[]>(
      `/blockings/space/${spaceId}${date ? `?date=${date}` : ''}`,
      token
    ),

  createBlocking: (
    token: string | null,
    body: { spaceId: string; dateFrom: string; dateTo: string; startTime: string; endTime: string; blockType: string; reason?: string }
  ) => request<BlockingBatchResult>('/blockings', token, { method: 'POST', body: JSON.stringify(body) }),

  removeBlocking: (token: string | null, id: string) =>
    request<Blocking>(`/blockings/${id}/remove`, token, { method: 'PATCH' }),

  // Notifications — GET /notifications returns array directly
  getNotifications: (token: string | null) =>
    request<Notification[]>('/notifications', token),

  markNotificationRead: (token: string | null, id: string) =>
    request<Notification>(`/notifications/${id}/read`, token, { method: 'PATCH' }),

  markAllRead: (token: string | null) =>
    request<{ updated: number }>('/notifications/read-all', token, { method: 'PATCH' }),

  // Reports
  getOccupancyReport: async (token: string | null, params?: { startDate?: string; endDate?: string; campus?: string; department?: string }): Promise<OccupancyReport> => (import.meta.env.DEV && devFixtures.occupancy()) || mapOccupancyReport(await request<RawOccupancyReport>(`/reports/occupancy${qs(params)}`, token)),

  // MEL-005: Individual space report
  getSpaceReport: async (token: string | null, spaceId: string, params: { startDate: string; endDate: string }) => (import.meta.env.DEV && devFixtures.spaceReport(spaceId)) || request<SpaceReportData>(`/spaces/${spaceId}/report?${new URLSearchParams(params)}`, token),

  // MEL-013: Equipment maintenance history
  getMaintenanceHistory: async (token: string | null, params?: { from?: string; to?: string; spaceId?: string; departmentId?: string; equipmentId?: string; status?: string; severity?: string }): Promise<MaintenanceHistory> => (import.meta.env.DEV && devFixtures.maintenanceHistory()) || mapMaintenanceHistory(await request<RawMaintenanceHistory>(`/reports/maintenance/equipment${qs(params)}`, token)),

  getEquipmentMaintenanceReport: async (token: string | null, equipmentId: string, params?: { from?: string; to?: string }): Promise<EquipmentMaintenanceReport> => (import.meta.env.DEV && devFixtures.equipmentDetail(equipmentId)) || mapEquipmentMaintenanceReport(await request<RawEquipmentMaintenanceReport>(`/equipment/${encodeURIComponent(equipmentId)}/maintenance-report${qs(params)}`, token)),

  // Equipment Reports
  createEquipmentReport: (token: string | null, equipmentId: string, body: { description: string; severity: 'minor' | 'major' | 'blocking' }) =>
    request<EquipmentReport>(`/equipment/${equipmentId}/reports`, token, {
      method: 'POST', body: JSON.stringify(body),
    }),

  // MEL-026: ticket about the room itself, by service category.
  createRoomReport: (
    token: string | null,
    body: { spaceId: string; category: MaintenanceCategory; description: string; severity: 'minor' | 'major' | 'blocking' },
  ) =>
    request<EquipmentReport>('/equipment/reports', token, {
      method: 'POST', body: JSON.stringify(body),
    }),

  listPendingEquipmentReports:(token: string | null, filters?: { spaceId?: string; status?: string }) =>
    request<EquipmentReport[]>(`/equipment/reports/pending${qs(filters)}`, token),

  acknowledgeEquipmentReport: (token: string | null, id: string) =>
    request<EquipmentReport>(`/equipment/reports/${id}/acknowledge`, token, { method: 'PATCH' }),

  resolveEquipmentReport: (token: string | null, id: string) =>
    request<EquipmentReport>(`/equipment/reports/${id}/resolve`, token, { method: 'PATCH' }),

  dismissEquipmentReport: (token: string | null, id: string, reason: string) =>
    request<EquipmentReport>(`/equipment/reports/${id}/dismiss`, token, {
      method: 'PATCH', body: JSON.stringify({ reason }),
    }),
};

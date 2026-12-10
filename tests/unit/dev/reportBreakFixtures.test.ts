import { afterEach, describe, expect, it, vi } from 'vitest';
import { getReportBreakMode, REPORT_BREAK_MODES, type ReportBreakMode } from '@/dev/reportBreakMode';
import { devFixtures } from '@/dev/reportBreakFixtures';
import { devDepartmentsFixture, devOccupancyReportFixture } from '@/dev/fixtures/occupancy';
import { devSpaceReportFixture } from '@/dev/fixtures/spaceReport';
import { devAirQualityHistoryFixture } from '@/dev/fixtures/airQuality';
import { devEquipmentDetailFixture, devMaintenanceHistoryFixture } from '@/dev/fixtures/maintenance';

const MODES: ReportBreakMode[] = REPORT_BREAK_MODES.map((m) => m.id);

describe('getReportBreakMode', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('reads valid modes from hash or search params and defaults to demo', () => {
    expect(getReportBreakMode()).toBe('demo');

    vi.stubGlobal('window', { location: { hash: '#/relatorios?data=worst', search: '' } });
    expect(getReportBreakMode()).toBe('worst');

    vi.stubGlobal('window', { location: { hash: '#/relatorios?data=unknown', search: '' } });
    expect(getReportBreakMode()).toBe('demo');

    vi.stubGlobal('window', { location: { hash: '', search: '?data=huge' } });
    expect(getReportBreakMode()).toBe('huge');
    expect(devFixtures.occupancy()?.spaces).toHaveLength(1000);
    expect(devFixtures.departments()?.length).toBeGreaterThan(0);
    expect(devFixtures.spaceReport('s-1')?.space.id).toBe('s-1');
    expect(devFixtures.airQualityHistory()?.points.length).toBeGreaterThan(0);
    expect(devFixtures.maintenanceHistory()?.equipment).toHaveLength(1000);
    expect(devFixtures.equipmentDetail('eq-worst-1')?.equipment.id).toBe('eq-worst-1');
  });
});

describe('report break-ui dev fixtures', () => {
  it('returns null in demo mode so real API requests run untouched', () => {
    expect(devDepartmentsFixture('demo')).toBeNull();
    expect(devOccupancyReportFixture('demo')).toBeNull();
    expect(devSpaceReportFixture('demo', 's-1')).toBeNull();
    expect(devAirQualityHistoryFixture('demo')).toBeNull();
    expect(devMaintenanceHistoryFixture('demo')).toBeNull();
    expect(devEquipmentDetailFixture('demo', 'eq-1')).toBeNull();
  });

  it('produces valid payloads across empty, one, worst, and huge modes', () => {
    for (const mode of MODES.filter((m) => m !== 'demo')) {
      const deps = devDepartmentsFixture(mode);
      const occ = devOccupancyReportFixture(mode);
      const space = devSpaceReportFixture(mode, 's-1');
      const aq = devAirQualityHistoryFixture(mode);
      const maint = devMaintenanceHistoryFixture(mode);
      const detail = devEquipmentDetailFixture(mode, 'eq-worst-1');

      expect(deps).not.toBeNull();
      expect(occ).not.toBeNull();
      expect(space?.space.id).toBe('s-1');
      expect(aq).not.toBeNull();
      expect(maint).not.toBeNull();
      expect(detail).not.toBeNull();
    }

    expect(devOccupancyReportFixture('huge')?.spaces).toHaveLength(1000);
    expect(devSpaceReportFixture('huge', 's-1')?.reservations).toHaveLength(1000);
    expect(devMaintenanceHistoryFixture('huge')?.equipment).toHaveLength(1000);
    expect(devEquipmentDetailFixture('worst', 'unknown-id')?.equipment.id).toBe('eq-worst-1');
  });
});

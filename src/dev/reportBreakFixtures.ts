import { getReportBreakMode } from './reportBreakMode';
import { devAirQualityHistoryFixture } from './fixtures/airQuality';
import { devEquipmentDetailFixture, devMaintenanceHistoryFixture } from './fixtures/maintenance';
import { devDepartmentsFixture, devOccupancyReportFixture } from './fixtures/occupancy';
import { devSpaceReportFixture } from './fixtures/spaceReport';

export const devFixtures = {
  departments: () => devDepartmentsFixture(getReportBreakMode()),
  occupancy: () => devOccupancyReportFixture(getReportBreakMode()),
  spaceReport: (spaceId: string) => devSpaceReportFixture(getReportBreakMode(), spaceId),
  airQualityHistory: () => devAirQualityHistoryFixture(getReportBreakMode()),
  maintenanceHistory: () => devMaintenanceHistoryFixture(getReportBreakMode()),
  equipmentDetail: (equipmentId: string) => devEquipmentDetailFixture(getReportBreakMode(), equipmentId),
};

import type { AirQualityHistoryPoint, SpaceAirQualityHistory } from '@/types/air-quality';
import type { ReportBreakMode } from '../reportBreakMode';

const DEVICE = {
  id: 'aq-device-worst',
  label: 'Sensor IAUD — Laboratório de Conforto Ambiental (Parede Norte)',
  model: 'Milesight AM319',
  status: 'ok' as const,
  statusAt: '2026-12-09T17:00:00Z',
};

const ONE_POINT: AirQualityHistoryPoint = {
  measuredAt: '2026-12-09T14:00:00Z',
  co2Ppm: 620,
  co2PpmMax: 640,
  pm1Ugm3: 4.1,
  pm25Ugm3: 7.4,
  pm25Ugm3Max: 8.1,
  pm10Ugm3: 14.2,
  tvocMgm3: 0.12,
  hchoMgm3: 0.03,
  temperatureC: 24.4,
  humidityPct: 54.0,
  batteryPct: 92,
  samples: 1,
};

function makeAirPoint(startMs: number, index: number): AirQualityHistoryPoint {
  const measuredAt = new Date(startMs + index * 3600_000).toISOString();
  if (index === 12 || index === 13) {
    return {
      measuredAt,
      co2Ppm: null,
      co2PpmMax: null,
      pm1Ugm3: null,
      pm25Ugm3: null,
      pm25Ugm3Max: null,
      pm10Ugm3: null,
      tvocMgm3: null,
      hchoMgm3: null,
      temperatureC: null,
      humidityPct: null,
      batteryPct: 12,
      samples: 0,
    };
  }
  return {
    measuredAt,
    co2Ppm: Math.round(480 + ((index * 197) % 2100)),
    co2PpmMax: Math.round(520 + ((index * 211) % 2400)),
    pm1Ugm3: Number((5 + ((index * 3.7) % 50)).toFixed(1)),
    pm25Ugm3: Number((8 + ((index * 6.3) % 85)).toFixed(1)),
    pm25Ugm3Max: Number((10 + ((index * 7.1) % 95)).toFixed(1)),
    pm10Ugm3: Number((16 + ((index * 11.4) % 165)).toFixed(1)),
    tvocMgm3: Number((0.08 + ((index * 0.13) % 1.45)).toFixed(2)),
    hchoMgm3: Number((0.02 + ((index * 0.03) % 0.25)).toFixed(2)),
    temperatureC: Number((21.5 + ((index * 1.1) % 13.5)).toFixed(1)),
    humidityPct: Number((32 + ((index * 4.7) % 58)).toFixed(1)),
    batteryPct: 12,
    samples: 12,
  };
}

export function devAirQualityHistoryFixture(mode: ReportBreakMode): SpaceAirQualityHistory | null {
  if (mode === 'demo') return null;
  if (mode === 'empty') {
    return { device: DEVICE, bucket: 'hour', from: '2026-11-10T03:00:00Z', to: '2026-12-10T03:00:00Z', points: [] };
  }
  if (mode === 'one') {
    return { device: DEVICE, bucket: 'hour', from: '2026-12-09T14:00:00Z', to: '2026-12-09T15:00:00Z', points: [ONE_POINT] };
  }
  const count = mode === 'huge' ? 720 : 72;
  const startMs = Date.UTC(2026, 11, 9, 17) - count * 3600_000;
  return {
    device: DEVICE,
    bucket: 'hour',
    from: new Date(startMs).toISOString(),
    to: new Date(startMs + count * 3600_000).toISOString(),
    points: Array.from({ length: count }, (_, i) => makeAirPoint(startMs, i)),
  };
}

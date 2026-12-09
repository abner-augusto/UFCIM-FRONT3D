import { describe, expect, it } from 'vitest';
import { airLevel, bandPercent, buildHourlySlots, formatReadingAge, levelStops, overallAirLevel, AIR_METRICS } from '@/utils/air-quality';
import type { AirQualityHistoryPoint, AirQualityReading } from '@/types/air-quality';

function reading(overrides: Partial<AirQualityReading> = {}): AirQualityReading {
  return {
    measuredAt: '2026-11-03T17:41:00.000Z',
    co2Ppm: 484,
    pm1Ugm3: 4,
    pm25Ugm3: 5,
    pm10Ugm3: 6,
    tvocMgm3: 0.003,
    hchoMgm3: 0.002,
    temperatureC: 30,
    humidityPct: 59,
    batteryPct: 100,
    ...overrides,
  };
}

describe('airLevel', () => {
  it('bands CO₂ at 800 and the ANVISA 1000 ppm limit', () => {
    expect(airLevel('co2Ppm', 800)).toBe('good');
    expect(airLevel('co2Ppm', 1000)).toBe('moderate');
    expect(airLevel('co2Ppm', 1001)).toBe('poor');
  });

  it('bands particles on the WHO guideline and interim target 3', () => {
    expect(airLevel('pm25Ugm3', 15)).toBe('good');
    expect(airLevel('pm25Ugm3', 37.5)).toBe('moderate');
    expect(airLevel('pm10Ugm3', 76)).toBe('poor');
  });

  it('treats formaldehyde above 0.1 mg/m³ as poor, with no middle band', () => {
    expect(airLevel('hchoMgm3', 0.1)).toBe('good');
    expect(airLevel('hchoMgm3', 0.101)).toBe('poor');
  });

  it('marks comfort metrics outside the range as moderate, never poor', () => {
    expect(airLevel('temperatureC', 24)).toBe('good');
    expect(airLevel('temperatureC', 35)).toBe('moderate');
    expect(airLevel('humidityPct', 90)).toBe('moderate');
  });

  it('is unknown without a value or for PM1, which has no reference', () => {
    expect(airLevel('co2Ppm', null)).toBe('unknown');
    expect(airLevel('pm1Ugm3', 4)).toBe('unknown');
  });
});

describe('overallAirLevel', () => {
  it('takes the worst pollutant and ignores temperature and humidity', () => {
    expect(overallAirLevel(reading())).toBe('good');
    expect(overallAirLevel(reading({ temperatureC: 40 }))).toBe('good');
    expect(overallAirLevel(reading({ co2Ppm: 950, pm25Ugm3: 50 }))).toBe('poor');
  });

  it('is unknown without a reading or without any pollutant value', () => {
    expect(overallAirLevel(null)).toBe('unknown');
    expect(overallAirLevel(reading({ co2Ppm: null, pm25Ugm3: null, pm10Ugm3: null, tvocMgm3: null, hchoMgm3: null }))).toBe('unknown');
  });
});

describe('formatting', () => {
  it('describes the reading age in Portuguese with Intl.RelativeTimeFormat', () => {
    const now = new Date('2026-11-03T18:00:00.000Z');
    expect(formatReadingAge('2026-11-03T17:59:40.000Z', now)).toBe('agora');
    expect(formatReadingAge('2026-11-03T17:59:00.000Z', now)).toBe('há 1 minuto');
    expect(formatReadingAge('2026-11-03T17:57:00.000Z', now)).toBe('há 3 minutos');
    expect(formatReadingAge('2026-11-03T17:00:00.000Z', now)).toBe('há 1 hora');
    expect(formatReadingAge('2026-11-03T16:00:00.000Z', now)).toBe('há 2 horas');
    expect(formatReadingAge('2026-11-02T17:00:00.000Z', now)).toBe('ontem');
    expect(formatReadingAge('2026-10-30T18:00:00.000Z', now)).toBe('há 4 dias');
  });

  it('formats TVOC with three decimals and a comma', () => {
    const tvoc = AIR_METRICS.find((m) => m.key === 'tvocMgm3')!;
    expect(tvoc.format(0.003)).toBe('0,003');
  });
});

describe('bands and gradient stops', () => {
  it('places a value on its track, clamped to the ends', () => {
    expect(bandPercent(750, 1500)).toBe(50);
    expect(bandPercent(4000, 1500)).toBe(100);
    expect(bandPercent(-1, 1500)).toBe(0);
  });

  it('goes green → yellow → red at the CO₂ thresholds', () => {
    expect(levelStops('co2Ppm')).toEqual([
      { value: 800, level: 'good' },
      { value: 900, level: 'moderate' },
      { value: 1000, level: 'poor' },
    ]);
  });

  it('jumps to red at the single formaldehyde guideline', () => {
    expect(levelStops('hchoMgm3').map((s) => s.level)).toEqual(['good', 'poor']);
  });

  it('turns yellow on both sides of the comfort range', () => {
    expect(levelStops('temperatureC').map((s) => s.level)).toEqual(['moderate', 'good', 'good', 'moderate']);
  });

  it('has no stops for a metric without reference', () => {
    expect(levelStops('pm1Ugm3')).toEqual([]);
  });
});

function historyPoint(measuredAt: string): AirQualityHistoryPoint {
  return { ...reading({ measuredAt }), co2PpmMax: 500, pm25Ugm3Max: 8, samples: 6 };
}

describe('buildHourlySlots', () => {
  it('returns an empty array for empty input', () => {
    expect(buildHourlySlots([])).toEqual([]);
  });

  it('inserts null slots for missing hours between readings', () => {
    const p1 = historyPoint('2026-11-03T10:00:00.000Z');
    const p2 = historyPoint('2026-11-03T12:00:00.000Z');
    const slots = buildHourlySlots([p1, p2]);
    expect(slots).toHaveLength(3);
    expect(slots[0].point).toEqual(p1);
    expect(slots[1].point).toBeNull();
    expect(slots[2].point).toEqual(p2);
  });

  it('skips gap expansion when timestamps are invalid or span more than a year', () => {
    const p1 = historyPoint('2024-01-01T00:00:00.000Z');
    const p2 = historyPoint('2026-11-03T00:00:00.000Z');
    expect(buildHourlySlots([p1, p2])).toHaveLength(2);

    const invalid = historyPoint('not-a-date');
    expect(buildHourlySlots([invalid])).toHaveLength(1);
  });
});

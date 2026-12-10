<script setup lang="ts">
import { blockLabel } from '@/utils/space-labels';
import { SPACE_TYPE_LABELS } from '@/types/space';
import { formatDateShort } from '@/utils/date';
import { pluralPt } from '@/utils/report-format';

defineProps<{
  space: {
    id: string;
    name: string;
    number: string;
    block: string;
    type: string;
    capacity: number | null;
    department: string;
  };
  range: {
    startDate: string;
    endDate: string;
    days: number;
  };
}>();
</script>

<template>
  <div class="space-report-header">
    <div class="header-info">
      <h2 class="header-name">{{ space.name }} <span class="header-number">{{ space.number }}</span></h2>
      <p class="header-meta">
        <span>{{ blockLabel(space.block) }}</span>
        <span class="meta-sep">·</span>
        <span>{{ SPACE_TYPE_LABELS[space.type] ?? space.type }}</span>
        <span v-if="space.capacity != null" class="meta-sep">·</span>
        <span v-if="space.capacity != null">{{ pluralPt(space.capacity, 'pessoa', 'pessoas') }}</span>
      </p>
    </div>
    <div class="header-range">
      <span class="range-label">Período</span>
      <span class="range-dates">{{ formatDateShort(range.startDate) }} — {{ formatDateShort(range.endDate) }}</span>
      <span class="range-days">({{ pluralPt(range.days, 'dia', 'dias') }})</span>
    </div>
  </div>
</template>

<style scoped>
.space-report-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.25rem;
}

.header-info {
  flex: 1 1 14rem;
  min-width: 0;
}

.header-name {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--foreground);
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.45rem;
  overflow-wrap: anywhere;
}

.header-number {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--muted-foreground);
  overflow-wrap: anywhere;
}

.header-meta {
  margin: 0.15rem 0 0;
  color: var(--muted-foreground);
  font-size: 0.82rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  align-items: center;
}

.meta-sep {
  color: var(--border);
}

.header-range {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.4rem;
  font-size: 0.82rem;
  background: var(--muted);
  border-radius: 8px;
  padding: 0.4rem 0.75rem;
  font-variant-numeric: tabular-nums;
  max-width: 100%;
}

.range-label {
  color: var(--muted-foreground);
  font-weight: 600;
  text-transform: uppercase;
  font-size: 0.7rem;
  letter-spacing: 0.04em;
}

.range-dates {
  color: var(--foreground);
  font-weight: 500;
}

.range-days {
  color: var(--muted-foreground);
  font-size: 0.75rem;
}
</style>

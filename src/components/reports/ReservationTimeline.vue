<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { STATUS_LABELS } from '@/types/reservation';
import { formatInt } from '@/utils/report-format';
import {
  buildTimelineEntries,
  type BlockingItem,
  type ReservationItem,
  type TimelineEntry,
} from '@/utils/report-timeline';
import { Button } from '@/components/ui/button';
import { Repeat, Ban } from '@lucide/vue';

const PAGE_SIZE = 50;

const props = defineProps<{
  reservations: ReservationItem[];
  blockings: BlockingItem[];
}>();

const page = ref(1);

const entries = computed<TimelineEntry[]>(() =>
  buildTimelineEntries(props.reservations, props.blockings),
);

const totalPages = computed(() => Math.max(1, Math.ceil(entries.value.length / PAGE_SIZE)));
const pagedEntries = computed(() => {
  const start = (page.value - 1) * PAGE_SIZE;
  return entries.value.slice(start, start + PAGE_SIZE);
});

watch([() => props.reservations, () => props.blockings], () => {
  page.value = 1;
});

interface MonthGroup {
  label: string;
  entries: TimelineEntry[];
}

const monthGroups = computed<MonthGroup[]>(() => {
  const groups: MonthGroup[] = [];
  let currentLabel = '';
  let current: TimelineEntry[] = [];

  for (const e of pagedEntries.value) {
    const d = new Date(e.date + 'T00:00:00');
    const label = d.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    if (label !== currentLabel) {
      if (current.length) {
        groups.push({ label: currentLabel, entries: current });
      }
      currentLabel = label;
      current = [];
    }
    current.push(e);
  }
  if (current.length) {
    groups.push({ label: currentLabel, entries: current });
  }

  return groups;
});

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('pt-BR', { day: 'numeric', weekday: 'short' });
}

function statusLabel(s: string): string {
  return STATUS_LABELS[s as keyof typeof STATUS_LABELS] ?? s;
}
</script>

<template>
  <div class="timeline-container">
    <div v-if="monthGroups.length" class="timeline">
      <div v-for="group in monthGroups" :key="group.label" class="month-group">
        <h3 class="month-label">{{ group.label }}</h3>
        <ul class="entry-list">
          <li
            v-for="e in group.entries"
            :key="e.id"
            class="entry"
            :class="e.colorClass"
          >
            <div class="entry-dot" />
            <div class="entry-body">
              <div class="entry-head">
                <span class="entry-datetime">
                  {{ formatDate(e.date) }} · {{ e.startTime }}–{{ e.endTime }}
                </span>
                <span v-if="e.isRecurring" class="entry-badge entry-badge--recurring"><Repeat :size="10" aria-hidden="true" /> Recorrente</span>
                <span v-if="e.type === 'blocking'" class="entry-badge entry-badge--blocking"><Ban :size="10" aria-hidden="true" /> Bloqueio</span>
              </div>
              <div class="entry-title">{{ e.title }}</div>
              <div v-if="e.subtitle" class="entry-desc">{{ e.subtitle }}</div>
              <div class="entry-author">
                <template v-if="e.type === 'reservation' && e.status !== 'canceled'">
                  Reservado por <strong>{{ e.authorLabel }}</strong>
                </template>
                <template v-else-if="e.type === 'reservation' && e.status === 'canceled'">
                  Cancelado · <strong>{{ e.authorLabel }}</strong>
                </template>
                <template v-else>
                  Bloqueado por <strong>{{ e.authorLabel }}</strong>
                </template>
                <span v-if="e.type === 'reservation'" class="entry-status">· {{ statusLabel(e.status) }}</span>
              </div>
            </div>
          </li>
        </ul>
      </div>
      <nav v-if="totalPages > 1" class="timeline-pager" aria-label="Paginação do histórico de reservas">
        <span class="timeline-pager__info">
          Mostrando {{ formatInt((page - 1) * PAGE_SIZE + 1) }}–{{ formatInt(Math.min(page * PAGE_SIZE, entries.length)) }}
          de {{ formatInt(entries.length) }}
        </span>
        <div class="timeline-pager__actions">
          <Button type="button" variant="outline" size="sm" :disabled="page <= 1" @click="page--">Anterior</Button>
          <Button type="button" variant="outline" size="sm" :disabled="page >= totalPages" @click="page++">Próxima</Button>
        </div>
      </nav>
    </div>
    <p v-else class="timeline-empty">Nenhuma reserva ou bloqueio no período.</p>
  </div>
</template>

<style scoped>
.timeline-container {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.25rem;
}

.month-group {
  margin-bottom: 1.5rem;
}

.month-group:last-of-type {
  margin-bottom: 0;
}

.month-label {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--foreground);
  margin: 0 0 0.75rem;
  padding-bottom: 0.4rem;
  border-bottom: 1px solid var(--border);
}

.month-label::first-letter {
  text-transform: uppercase;
}

.entry-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.entry {
  display: flex;
  gap: 0.6rem;
  padding: 0.5rem 0.6rem;
  border-radius: 8px;
  transition: background 0.15s;
}

.entry:hover {
  background: var(--accent);
}

.entry--canceled {
  opacity: 0.5;
}

.entry-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 5px;
}

.entry--reservation .entry-dot {
  background: var(--primary);
}

.entry--canceled .entry-dot {
  background: var(--avail-disabled);
}

.entry--blocking .entry-dot {
  background: var(--avail-reserved);
}

.entry-body {
  flex: 1;
  min-width: 0;
}

.entry-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 0.15rem;
}

.entry-datetime {
  font-size: 0.7rem;
  color: var(--muted-foreground);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}

.entry-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 0.65rem;
  padding: 1px 6px;
  border-radius: 999px;
  font-weight: 600;
  white-space: nowrap;
  flex-shrink: 0;
}

.entry-badge--recurring {
  background: var(--info-surface);
  color: var(--info);
}

.entry-badge--blocking {
  background: var(--danger-surface);
  color: var(--danger-fg);
}

.entry-title {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--foreground);
  margin-bottom: 0.05rem;
  overflow-wrap: anywhere;
}

.entry-desc {
  font-size: 0.75rem;
  color: var(--muted-foreground);
  margin-bottom: 0.05rem;
  overflow-wrap: anywhere;
}

.entry-author {
  font-size: 0.72rem;
  color: var(--muted-foreground);
  overflow-wrap: anywhere;
}

.entry-status {
  font-size: 0.65rem;
  color: var(--muted-foreground);
}

.timeline-pager {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
}

.timeline-pager__info {
  font-size: 0.8rem;
  color: var(--muted-foreground);
  font-variant-numeric: tabular-nums;
}

.timeline-pager__actions {
  display: flex;
  gap: 0.5rem;
}

.timeline-empty {
  text-align: center;
  color: var(--muted-foreground);
  padding: 2rem 0;
}
</style>

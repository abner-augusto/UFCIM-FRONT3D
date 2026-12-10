<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
  EQUIPMENT_STATUS_LABELS,
  SEVERITY_SHORT_LABELS,
  type EquipmentStatus,
  type MaintenanceEquipmentRow,
  type ReportSeverity,
} from '@/types/maintenance-history';
import { formatDays, sortMaintenanceRows, type MaintenanceSortKey } from '@/utils/maintenance-history';
import { formatDateTime } from '@/utils/date';
import { formatInt } from '@/utils/report-format';
import { roomLabel, blockLabel } from '@/utils/space-labels';
import { Button } from '@/components/ui/button';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import StatusBadge, { type StatusBadgeVariant } from '@/components/StatusBadge.vue';

const PAGE_SIZE = 50;

const props = defineProps<{
  rows: MaintenanceEquipmentRow[];
  selectedId: string | null;
}>();
const emit = defineEmits<{ select: [id: string] }>();

const sortBy = ref<MaintenanceSortKey>('criticality');
const page = ref(1);
const sortedRows = computed(() => sortMaintenanceRows(props.rows, sortBy.value));
const totalPages = computed(() => Math.max(1, Math.ceil(sortedRows.value.length / PAGE_SIZE)));
const pagedRows = computed(() => {
  const start = (page.value - 1) * PAGE_SIZE;
  return sortedRows.value.slice(start, start + PAGE_SIZE);
});

watch([() => props.rows, sortBy], () => {
  page.value = 1;
});

const STATUS_VARIANT: Record<EquipmentStatus, StatusBadgeVariant> = {
  working: 'success',
  broken: 'danger',
  under_repair: 'warning',
  replacement_scheduled: 'warning',
};

const SEVERITY_VARIANT: Record<ReportSeverity, StatusBadgeVariant> = {
  minor: 'warning',
  major: 'danger',
  blocking: 'destructive',
};

function locationLabel(row: MaintenanceEquipmentRow): string {
  if (!row.space) return '—';
  return [roomLabel(row.space), blockLabel(row.space.block)].filter(Boolean).join(' · ');
}
</script>

<template>
  <div class="bg-card border-border rounded-[12px] border p-5">
    <div class="mb-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <h3 id="maintenance-table-title" class="text-foreground m-0 text-base font-semibold">Equipamentos no período</h3>
      <label class="inline-flex items-center gap-2">
        <span class="text-muted-foreground text-xs whitespace-nowrap">Ordenar por</span>
        <NativeSelect v-model="sortBy" class="h-9 min-w-[170px] text-[0.8rem]" aria-label="Ordenar equipamentos por">
          <NativeSelectOption value="criticality">Criticidade</NativeSelectOption>
          <NativeSelectOption value="brokenTime">Mais tempo com defeito</NativeSelectOption>
          <NativeSelectOption value="reports">Mais reportes</NativeSelectOption>
          <NativeSelectOption value="lastReport">Reporte mais recente</NativeSelectOption>
        </NativeSelect>
      </label>
    </div>

    <div class="overflow-x-auto" role="region" aria-labelledby="maintenance-table-title" tabindex="0">
      <table class="w-full border-collapse text-[0.85rem]">
        <caption class="sr-only">Equipamentos no período</caption>
        <thead>
          <tr class="text-muted-foreground border-border border-b-2 text-left text-[0.7rem] font-bold tracking-[0.06em] uppercase">
            <th scope="col" class="px-3 py-2.5">Equipamento</th>
            <th scope="col" class="px-3 py-2.5">Local</th>
            <th scope="col" class="px-3 py-2.5">Situação</th>
            <th scope="col" class="px-3 py-2.5">Reportes</th>
            <th scope="col" class="px-3 py-2.5">Último reporte</th>
            <th scope="col" class="px-3 py-2.5">Com defeito</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="row in pagedRows"
            :key="row.id"
            class="border-border hover:bg-accent focus-visible:bg-accent cursor-pointer border-b transition-colors outline-none"
            :class="{ 'bg-accent': row.id === selectedId }"
            tabindex="0"
            :aria-current="row.id === selectedId ? 'true' : undefined"
            @click="emit('select', row.id)"
            @keydown.enter.prevent="emit('select', row.id)"
            @keydown.space.prevent="emit('select', row.id)"
          >
            <td class="max-w-[18rem] px-3 py-2.5">
              <div class="text-foreground line-clamp-2 font-medium [overflow-wrap:anywhere]" :title="row.name">{{ row.name }}</div>
              <div class="text-muted-foreground flex flex-wrap items-center gap-1 text-[0.72rem] [overflow-wrap:anywhere]">
                <span>{{ row.assetId }}</span>
                <StatusBadge v-if="row.isRecurrent" variant="violet">Reincidente</StatusBadge>
              </div>
            </td>
            <td class="text-foreground max-w-[14rem] px-3 py-2.5 [overflow-wrap:anywhere]">{{ locationLabel(row) }}</td>
            <td class="px-3 py-2.5 whitespace-nowrap">
              <StatusBadge :variant="STATUS_VARIANT[row.status] ?? 'muted'">
                {{ EQUIPMENT_STATUS_LABELS[row.status] ?? row.status }}
              </StatusBadge>
            </td>
            <td class="text-foreground px-3 py-2.5 whitespace-nowrap tabular-nums">
              {{ formatInt(row.reportCount) }}
              <span v-if="row.openCount > 0" class="text-muted-foreground text-[0.72rem]">({{ formatInt(row.openCount) }} em aberto)</span>
            </td>
            <td class="px-3 py-2.5">
              <template v-if="row.lastReportAt">
                <div class="text-foreground whitespace-nowrap tabular-nums">{{ formatDateTime(row.lastReportAt) }}</div>
                <StatusBadge v-if="row.lastSeverity" :variant="SEVERITY_VARIANT[row.lastSeverity]">
                  {{ SEVERITY_SHORT_LABELS[row.lastSeverity] }}
                </StatusBadge>
              </template>
              <span v-else class="text-muted-foreground">—</span>
            </td>
            <td class="text-foreground px-3 py-2.5 whitespace-nowrap tabular-nums">{{ formatDays(row.timeInBrokenDays) }}</td>
          </tr>
          <tr v-if="rows.length === 0">
            <td colspan="6" class="text-muted-foreground px-3 py-8 text-center">
              Nenhum equipamento com ocorrências no período.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <nav v-if="totalPages > 1" class="border-border mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t pt-3" aria-label="Paginação de equipamentos">
      <span class="text-muted-foreground text-[0.8rem] tabular-nums">
        Mostrando {{ formatInt((page - 1) * PAGE_SIZE + 1) }}–{{ formatInt(Math.min(page * PAGE_SIZE, sortedRows.length)) }}
        de {{ formatInt(sortedRows.length) }}
      </span>
      <div class="flex gap-2">
        <Button type="button" variant="outline" size="sm" :disabled="page <= 1" @click="page--">Anterior</Button>
        <Button type="button" variant="outline" size="sm" :disabled="page >= totalPages" @click="page++">Próxima</Button>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
import type { Summary } from '@/types/report';
import { formatInt, formatPercent } from '@/utils/report-format';
import { BarChart3, Calendar, DoorOpen, Users } from '@lucide/vue';

defineProps<{
  summary: Summary;
  thirdCard?: { label: string; value: number };
}>();
</script>

<template>
  <div class="summary-cards">
    <div class="card">
      <span class="card-icon" aria-hidden="true"><BarChart3 :size="32" /></span>
      <div class="card-body">
        <span class="card-value">{{ formatPercent(summary.ocupacaoMedia) }}</span>
        <span class="card-label">Ocupação Média</span>
      </div>
    </div>

    <div class="card">
      <span class="card-icon" aria-hidden="true"><Calendar :size="32" /></span>
      <div class="card-body">
        <span class="card-value">{{ formatInt(summary.totalReservas) }}</span>
        <span class="card-label">Total de Reservas</span>
      </div>
    </div>

    <div class="card">
      <span class="card-icon" aria-hidden="true">
        <Users v-if="thirdCard" :size="32" />
        <DoorOpen v-else :size="32" />
      </span>
      <div class="card-body">
        <span class="card-value">{{ formatInt(thirdCard ? thirdCard.value : summary.salasUsadas) }}</span>
        <span class="card-label">{{ thirdCard ? thirdCard.label : 'Salas Usadas' }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.summary-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
  gap: 1rem;
}

.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 0;
}

.card-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.card-body {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.card-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--foreground);
  line-height: 1.2;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.card-label {
  font-size: 0.8rem;
  color: var(--muted-foreground);
  margin-top: 0.15rem;
}
</style>

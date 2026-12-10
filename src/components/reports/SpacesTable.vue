<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRouter } from 'vue-router';
import type { SpaceReport } from '@/types/report';
import { SPACE_TYPE_LABELS } from '@/types/space';
import { formatInt, formatPercent } from '@/utils/report-format';
import { Button } from '@/components/ui/button';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';

const PAGE_SIZE = 50;

const props = defineProps<{
  spaces: SpaceReport[];
}>();

const router = useRouter();

type SortKey = 'default' | 'reservas' | 'taxa' | 'capacidade';
const sortBy = ref<SortKey>('default');
const page = ref(1);

// Sort a copy so the incoming order (número/bloco, from the backend) is the
// 'default' baseline. Array.sort is stable, so ties keep that order.
const sortedSpaces = computed(() => {
  const list = [...props.spaces];
  switch (sortBy.value) {
    case 'reservas':
      return list.sort((a, b) => b.reservas - a.reservas);
    case 'taxa':
      return list.sort((a, b) => b.taxaOcupacao - a.taxaOcupacao);
    case 'capacidade':
      return list.sort((a, b) => b.capacidade - a.capacidade);
    default:
      return list;
  }
});

const totalPages = computed(() => Math.max(1, Math.ceil(sortedSpaces.value.length / PAGE_SIZE)));
const pagedSpaces = computed(() => {
  const start = (page.value - 1) * PAGE_SIZE;
  return sortedSpaces.value.slice(start, start + PAGE_SIZE);
});

watch([() => props.spaces, sortBy], () => {
  page.value = 1;
});

function goToReport(spaceId: string) {
  router.push({ name: 'space-report', params: { spaceId } });
}

function taxaClass(taxa: number): string {
  if (taxa >= 75) return 'taxa--alta';
  if (taxa >= 40) return 'taxa--media';
  return 'taxa--baixa';
}

function spaceTypeLabel(tipo: string): string {
  return SPACE_TYPE_LABELS[tipo] ?? tipo;
}
</script>

<template>
  <div class="table-container">
    <div class="table-head">
      <h3 id="spaces-table-title" class="table-title">Detalhamento por Sala</h3>
      <label class="sort-control">
        <span class="sort-label">Ordenar por</span>
        <NativeSelect v-model="sortBy" class="sort-select" aria-label="Ordenar salas por">
          <NativeSelectOption value="default">Sala (padrão)</NativeSelectOption>
          <NativeSelectOption value="reservas">Mais reservadas</NativeSelectOption>
          <NativeSelectOption value="taxa">Maior ocupação</NativeSelectOption>
          <NativeSelectOption value="capacidade">Maior capacidade</NativeSelectOption>
        </NativeSelect>
      </label>
    </div>
    <div class="table-scroll" role="region" aria-labelledby="spaces-table-title" tabindex="0">
      <table class="spaces-table">
        <caption class="sr-only">Detalhamento por sala</caption>
        <thead>
          <tr>
            <th scope="col">Sala</th>
            <th scope="col">Número</th>
            <th scope="col">Bloco</th>
            <th scope="col">Tipo</th>
            <th scope="col">Capacidade</th>
            <th scope="col">Reservas</th>
            <th scope="col">Taxa</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in pagedSpaces" :key="s.id" class="space-row" @click="goToReport(s.id)">
            <td class="cell-name">
              <router-link
                :to="{ name: 'space-report', params: { spaceId: s.id } }"
                class="cell-name__link"
                :title="s.nome"
                @click.stop
              >{{ s.nome }}</router-link>
            </td>
            <td class="cell-code" :title="s.numero">{{ s.numero }}</td>
            <td class="cell-meta" :title="s.bloco">{{ s.bloco }}</td>
            <td class="cell-nowrap">{{ spaceTypeLabel(s.tipo) }}</td>
            <td class="cell-num">{{ formatInt(s.capacidade) }}</td>
            <td class="cell-num">{{ formatInt(s.reservas) }}</td>
            <td class="cell-nowrap">
              <span class="taxa-badge" :class="taxaClass(s.taxaOcupacao)">
                {{ formatPercent(s.taxaOcupacao) }}
              </span>
            </td>
          </tr>
          <tr v-if="spaces.length === 0">
            <td colspan="7" class="empty-row">Nenhuma sala encontrada.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <nav v-if="totalPages > 1" class="table-pager" aria-label="Paginação de salas">
      <span class="table-pager__info">
        Mostrando {{ formatInt((page - 1) * PAGE_SIZE + 1) }}–{{ formatInt(Math.min(page * PAGE_SIZE, sortedSpaces.length)) }}
        de {{ formatInt(sortedSpaces.length) }}
      </span>
      <div class="table-pager__actions">
        <Button type="button" variant="outline" size="sm" :disabled="page <= 1" @click="page--">Anterior</Button>
        <Button type="button" variant="outline" size="sm" :disabled="page >= totalPages" @click="page++">Próxima</Button>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.table-container {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.25rem;
}

.table-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem 0.75rem;
  margin-bottom: 1rem;
}

.table-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--foreground);
}

.sort-control {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.sort-label {
  font-size: 0.75rem;
  color: var(--muted-foreground);
  white-space: nowrap;
}

.sort-select {
  width: auto;
  min-width: 150px;
  height: 36px;
  font-size: 0.8rem;
}

.table-scroll {
  overflow-x: auto;
}

.spaces-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}

.spaces-table th {
  text-align: left;
  font-weight: 600;
  color: var(--muted-foreground);
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 0.6rem 0.75rem;
  border-bottom: 2px solid var(--border);
}

.spaces-table td {
  padding: 0.6rem 0.75rem;
  border-bottom: 1px solid var(--border);
  color: var(--foreground);
}

.cell-name {
  font-weight: 500;
  color: var(--foreground);
  max-width: 18rem;
}

.cell-name__link {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  overflow-wrap: anywhere;
}

.cell-code {
  max-width: 10rem;
  overflow-wrap: anywhere;
}

.cell-meta {
  max-width: 11rem;
  overflow-wrap: anywhere;
}

.cell-num {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.cell-nowrap {
  white-space: nowrap;
}

.space-row {
  cursor: pointer;
  transition: background 0.15s;
}

.space-row:hover,
.space-row:focus-within {
  background: var(--accent);
}

.taxa-badge {
  display: inline-block;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.table-pager {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-top: 0.85rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--border);
}

.table-pager__info {
  font-size: 0.8rem;
  color: var(--muted-foreground);
  font-variant-numeric: tabular-nums;
}

.table-pager__actions {
  display: flex;
  gap: 0.5rem;
}

.taxa--alta {
  background: var(--danger-surface);
  color: var(--danger-fg);
}

.taxa--media {
  background: var(--warning-surface);
  color: var(--warning);
}

.taxa--baixa {
  background: var(--success-surface);
  color: var(--success);
}

.empty-row {
  text-align: center;
  color: var(--muted-foreground);
  padding: 2rem !important;
}
</style>

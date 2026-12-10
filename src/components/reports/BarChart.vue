<script setup lang="ts">
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';
import { useDarkMode } from '@/composables/useDarkMode';
import { chartColors } from '@/lib/chartColors';
import { truncateAxisLabel } from '@/utils/report-format';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type TooltipItem,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const props = withDefaults(
  defineProps<{
    labels: string[];
    datasets: Array<{
      label: string;
      data: number[];
      backgroundColor?: string;
      borderColor?: string;
    }>;
    title?: string;
    subtitle?: string;
    horizontal?: boolean;
  }>(),
  { title: 'Reservas por Sala', subtitle: undefined, horizontal: false },
);

const { isDark } = useDarkMode();

const chartData = computed(() => {
  void isDark.value; // re-resolve tokens on theme change
  const c = chartColors();
  return {
    labels: props.labels,
    datasets: props.datasets.map((ds) => ({
      ...ds,
      backgroundColor: ds.backgroundColor || c.chart1,
      borderColor: ds.borderColor || c.chart1,
      borderWidth: 1,
      borderRadius: 4,
    })),
  };
});

const wrapperHeight = computed(() =>
  props.horizontal ? `${Math.max(220, props.labels.length * 32 + 64)}px` : '280px',
);

function buildScales(
  horizontal: boolean,
  c: ReturnType<typeof chartColors>,
  formatCategory: (val: string | number, index: number) => string,
) {
  const valueAxis = { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.mutedText } };
  if (horizontal) {
    return {
      x: valueAxis,
      y: { grid: { display: false }, ticks: { color: c.mutedText, callback: formatCategory } },
    };
  }
  return {
    y: valueAxis,
    x: { grid: { display: false }, ticks: { color: c.mutedText, maxRotation: 45, callback: formatCategory } },
  };
}

const chartOptions = computed(() => {
  void isDark.value;
  const c = chartColors();
  const formatCategory = (_val: string | number, index: number) =>
    truncateAxisLabel(props.labels[index] ?? '', 16);
  return {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: (props.horizontal ? 'y' : 'x') as 'x' | 'y',
    scales: buildScales(props.horizontal, c, formatCategory),
    plugins: {
      legend: { position: 'top' as const, labels: { color: c.foreground } },
      tooltip: {
        callbacks: {
          title: (items: TooltipItem<'bar'>[]) => {
            const idx = items[0]?.dataIndex;
            return idx != null ? (props.labels[idx] ?? '') : '';
          },
        },
      },
    },
  };
});
</script>

<template>
  <div class="chart-container">
    <div class="chart-header">
      <h3 class="chart-title">{{ title }}</h3>
      <p v-if="subtitle" class="chart-subtitle">{{ subtitle }}</p>
    </div>
    <div class="chart-wrapper" :style="{ height: wrapperHeight }">
      <Bar v-if="labels.length" :data="chartData" :options="chartOptions" />
      <p v-else class="chart-empty">Nenhum dado disponível.</p>
    </div>
  </div>
</template>

<style scoped>
.chart-container {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.25rem;
}

.chart-header {
  margin-bottom: 1rem;
}

.chart-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--foreground);
}

.chart-subtitle {
  margin: 0.2rem 0 0;
  font-size: 0.78rem;
  color: var(--muted-foreground);
}

.chart-wrapper {
  min-height: 220px;
}

.chart-empty {
  text-align: center;
  color: var(--muted-foreground);
  padding: 4rem 0;
}
</style>

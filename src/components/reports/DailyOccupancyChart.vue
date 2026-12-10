<script setup lang="ts">
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Filler,
  type TooltipItem,
} from 'chart.js';
import { useDarkMode } from '@/composables/useDarkMode';
import { chartColors } from '@/lib/chartColors';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Filler);

const props = defineProps<{
  data: Array<{ date: string; occupancyRate: number; reservations: number; blockings: number }>;
}>();

const { isDark } = useDarkMode();

const chartData = computed(() => {
  void isDark.value;
  const c = chartColors();
  const hueFor = (rate: number) =>
    rate >= 75 ? c.reserved : rate >= 40 ? c.blocked : c.available;
  return {
    labels: props.data.map((d) => {
      // Short date format: DD/MM
      const parts = d.date.split('-');
      return `${parts[2]}/${parts[1]}`;
    }),
    datasets: [
      {
        label: 'Ocupação (%)',
        data: props.data.map((d) => d.occupancyRate),
        backgroundColor: props.data.map((d) =>
          `color-mix(in srgb, ${hueFor(d.occupancyRate)} 70%, transparent)`,
        ),
        borderColor: props.data.map((d) => hueFor(d.occupancyRate)),
        borderWidth: 1,
        borderRadius: 3,
      },
    ],
  };
});

function formatTooltipBody(items: TooltipItem<'bar'>[]) {
  const d = props.data[items[0].dataIndex];
  return [
    `Reservas: ${d.reservations.toLocaleString('pt-BR')}`,
    `Bloqueios: ${d.blockings.toLocaleString('pt-BR')}`,
  ];
}

const chartOptions = computed(() => {
  void isDark.value;
  const c = chartColors();
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { tooltip: { callbacks: { afterBody: formatTooltipBody } } },
    scales: {
      y: {
        beginAtZero: true,
        suggestedMax: 100,
        grid: { color: c.grid },
        title: { display: true, text: '%', color: c.mutedText },
        ticks: { stepSize: 20, color: c.mutedText },
      },
      x: {
        grid: { display: false },
        ticks: { color: c.mutedText, maxTicksLimit: 10, maxRotation: 45, font: { size: 10 } },
      },
    },
  };
});
</script>

<template>
  <div class="chart-container">
    <Bar v-if="data.length" :data="chartData" :options="chartOptions" />
    <p v-else class="chart-empty">Nenhum dado disponível para o período.</p>
  </div>
</template>

<style scoped>
.chart-container {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1rem;
  height: 300px;
  position: relative;
}

.chart-empty {
  text-align: center;
  color: var(--muted-foreground);
  padding: 3rem 0;
}
</style>

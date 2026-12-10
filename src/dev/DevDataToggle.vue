<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { REPORT_BREAK_MODES, type ReportBreakMode } from './reportBreakMode';

const REPORT_ROUTES = new Set(['reports', 'space-report', 'maintenance-history']);

const route = useRoute();
const router = useRouter();

const visible = computed(() => typeof route.name === 'string' && REPORT_ROUTES.has(route.name));

const activeMode = computed<ReportBreakMode>(() => {
  const raw = Array.isArray(route.query.data) ? route.query.data[0] : route.query.data;
  return REPORT_BREAK_MODES.some((m) => m.id === raw) ? (raw as ReportBreakMode) : 'demo';
});

function select(mode: ReportBreakMode) {
  if (mode === activeMode.value) return;
  const nextQuery = { ...route.query };
  if (mode === 'demo') delete nextQuery.data;
  else nextQuery.data = mode;
  void router.replace({ query: nextQuery });
}
</script>

<template>
  <div v-if="visible" class="dev-data-toggle" role="group" aria-label="Dataset de teste (somente dev)">
    <button
      v-for="m in REPORT_BREAK_MODES"
      :key="m.id"
      type="button"
      class="dev-data-toggle__btn"
      :class="{ 'dev-data-toggle__btn--active': activeMode === m.id }"
      :aria-pressed="activeMode === m.id"
      @click="select(m.id)"
    >
      {{ m.label }}
    </button>
  </div>
</template>

<style scoped>
.dev-data-toggle {
  position: fixed;
  left: 50%;
  bottom: calc(var(--bottom-bar-h, 0px) + var(--safe-bottom, 0px) + 12px);
  transform: translateX(-50%);
  z-index: 9999;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 999px;
  background: rgba(24, 24, 27, 0.86);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  font-family: system-ui, -apple-system, sans-serif;
  max-width: calc(100vw - 16px);
  overflow-x: auto;
}

.dev-data-toggle__btn {
  border: 0;
  background: transparent;
  color: #e4e4e7;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  padding: 6px 10px;
  border-radius: 999px;
  white-space: nowrap;
  cursor: pointer;
}

.dev-data-toggle__btn--active {
  background: #ffffff;
  color: #18181b;
}
</style>

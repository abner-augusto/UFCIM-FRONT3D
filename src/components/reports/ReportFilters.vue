<script setup lang="ts">
import { defaultReportPeriod } from '@/utils/date';
import { ref, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { api } from '@/services/api';
import AppDateField from '@/components/AppDateField.vue';

const auth = useAuthStore();

const emit = defineEmits<{
  apply: [filters: { startDate: string; endDate: string; campus: string; department: string }];
}>();

const period = defaultReportPeriod();

const startDate = ref(period.startDate);
const endDate = ref(period.endDate);
const selectedCampus = ref('');
const selectedDepartment = ref('');

const campuses = ref<string[]>([]);
const departments = ref<{ id: string; name: string }[]>([]);

onMounted(async () => {
  try {
    const deps = await api.listDepartments(auth.token);
    departments.value = deps;
    const uniqueCampuses = [...new Set(deps.map((d) => d.campus))];
    campuses.value = uniqueCampuses;
  } catch {
    // Silently fail — filters still work
  }
});

function applyFilters() {
  emit('apply', {
    startDate: startDate.value,
    endDate: endDate.value,
    campus: selectedCampus.value,
    department: selectedDepartment.value,
  });
}
</script>

<template>
  <form class="filters-container" @submit.prevent="applyFilters">
    <div class="filter-row">
      <div class="filter-group">
        <label id="startDate-label" for="startDate">Data início</label>
        <AppDateField id="startDate" label-id="startDate-label" v-model="startDate" :max="endDate" class="filter-input" />
      </div>

      <div class="filter-group">
        <label id="endDate-label" for="endDate">Data fim</label>
        <AppDateField id="endDate" label-id="endDate-label" v-model="endDate" :min="startDate" class="filter-input" />
      </div>

      <div class="filter-group">
        <label for="campus">Campus</label>
        <select id="campus" v-model="selectedCampus" class="filter-input">
          <option value="">Todos</option>
          <option v-for="c in campuses" :key="c" :value="c">{{ c }}</option>
        </select>
      </div>

      <div class="filter-group">
        <label for="department">Departamento</label>
        <select id="department" v-model="selectedDepartment" class="filter-input">
          <option value="">Todos</option>
          <option v-for="d in departments" :key="d.id" :value="d.id">{{ d.name }}</option>
        </select>
      </div>

      <div class="filter-actions">
        <button type="submit" class="btn-apply">Aplicar</button>
      </div>
    </div>
  </form>
</template>

<style scoped>
.filters-container {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1rem 1.25rem;
}

.filter-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 11.5rem), 1fr));
  align-items: end;
  gap: 0.75rem;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
}

.filter-group label {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--muted-foreground);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.filter-input {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: 0.5rem 0.6rem;
  border: 1px solid var(--input);
  border-radius: 8px;
  font-size: 0.85rem;
  color: var(--foreground);
  background: var(--background);
  min-height: 36px;
}

.filter-input:focus {
  outline: none;
  border-color: var(--ring);
}

.filter-actions {
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
}

.btn-apply {
  padding: 0.5rem 1.25rem;
  background: var(--primary);
  color: var(--primary-foreground);
  border: none;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  min-height: 36px;
  transition: background 0.15s;
}

.btn-apply:hover {
  background: color-mix(in srgb, var(--primary), black 12%);
}
</style>

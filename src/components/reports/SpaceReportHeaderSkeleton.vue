<script setup lang="ts">
import { Skeleton } from '@/components/ui/skeleton';
</script>

<template>
  <div class="space-report-header-skeleton" aria-hidden="true">
    <div class="header-info flex-1">
      <div class="flex h-[1.8rem] items-center">
        <Skeleton class="h-5 w-52 rounded" />
      </div>
      <div class="mt-[0.15rem] flex h-[1.23rem] items-center">
        <Skeleton class="h-3 w-44 rounded" />
      </div>
    </div>
    <div class="header-range-skeleton">
      <Skeleton class="h-3 w-14 rounded" />
      <Skeleton class="h-3 w-32 rounded" />
      <Skeleton class="h-3 w-12 rounded" />
    </div>
  </div>
</template>

<style scoped>
.space-report-header-skeleton {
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

.header-range-skeleton {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: var(--muted);
  border-radius: 8px;
  padding: 0.55rem 0.75rem;
}
</style>

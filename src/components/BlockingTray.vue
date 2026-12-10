<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useMediaQuery } from '@vueuse/core';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Drawer, DrawerContent, DrawerDescription, DrawerTitle } from '@/components/ui/drawer';
import BlockingForm, { type BlockingPayload } from '@/components/BlockingForm.vue';
import DiscardChangesDialog from '@/components/DiscardChangesDialog.vue';
import { useDiscardGuard } from '@/composables/useDiscardGuard';
import { api, ApiError } from '@/services/api';
import { useAuthStore } from '@/stores/auth';
import { forcedBlockTypeFor } from '@/utils/roles';
import type { ActionStatus } from '@/components/StatefulActionButton.vue';

const props = defineProps<{
  open: boolean;
  campusId: string;
  spaceId: string;
  spaceName: string;
  modelId?: string | null;
  initialDate?: string;
  /** Pre-fills the free-text reason (e.g. started from a maintenance ticket). */
  initialReason?: string;
  /** Pre-selects the type when the caller has context for it. */
  initialBlockType?: 'maintenance' | 'administrative' | '';
}>();

const emit = defineEmits<{
  'update:open': [open: boolean];
  'back-to-map': [];
}>();

const router = useRouter();
const route = useRoute();
const auth = useAuthStore();
const isDesktop = useMediaQuery('(min-width: 768px)');
const submitStatus = ref<ActionStatus>('idle');
const errorMsg = ref<string | null>(null);
const createdDays = ref(0);
const formDirty = ref(false);
const forcedBlockType = computed(() => forcedBlockTypeFor(auth.userRole));

const onViewer = computed(() => route.name === 'viewer');
const canReturnToMap = computed(() => onViewer.value || !!props.modelId);

function resetFlow() {
  submitStatus.value = 'idle';
  errorMsg.value = null;
  createdDays.value = 0;
  formDirty.value = false;
}

watch(() => [props.campusId, props.spaceId], resetFlow);
watch(() => props.open, (open, wasOpen) => {
  if (open && wasOpen === false) resetFlow();
});

function closeTray() {
  if (submitStatus.value === 'success') emit('back-to-map');
  emit('update:open', false);
}

const isLocked = computed(() => submitStatus.value === 'submitting');
const isDirty = computed(() => submitStatus.value !== 'success' && formDirty.value);
const {
  discardDialogOpen,
  drawerBind,
  handleOpenChange,
  handleOutsideDismiss,
  confirmDiscard,
  keepEditing,
} = useDiscardGuard({
  isDirty,
  isLocked,
  isDesktop,
  open: () => props.open,
  onDiscard: closeTray,
});

async function handleSubmit(payload: BlockingPayload) {
  if (submitStatus.value === 'submitting' || submitStatus.value === 'success') return;
  submitStatus.value = 'submitting';
  errorMsg.value = null;

  try {
    const result = await api.createBlocking(auth.token, { spaceId: props.spaceId, ...payload });
    createdDays.value = result.created;
    submitStatus.value = 'success';
  } catch (error) {
    submitStatus.value = 'error';
    errorMsg.value = error instanceof ApiError && error.message
      ? error.message
      : 'Não foi possível criar o bloqueio.';
  }
}

function handleViewBlockings() {
  void router.push({ name: 'my-blockings' });
  closeTray();
}

function handleBackToMap() {
  if (!onViewer.value && props.modelId) {
    void router.push({
      name: 'viewer',
      params: { campusId: props.campusId },
      query: { space: props.modelId },
    });
  }
  closeTray();
}
</script>

<template>
  <component :is="isDesktop ? Dialog : Drawer" :open="open" v-bind="drawerBind" @update:open="handleOpenChange">
    <component
      :is="isDesktop ? DialogContent : DrawerContent"
      class="blocking-tray z-[var(--z-modal)]"
      :class="isDesktop
        ? 'top-auto! bottom-[7dvh]! translate-y-0! max-h-[86dvh]! overflow-y-auto'
        : 'mx-2 mb-[calc(0.5rem_+_var(--safe-bottom))] px-6'"
      :show-close-button="!isLocked"
      overlay-class="supports-backdrop-filter:backdrop-blur-none"
      @interact-outside="handleOutsideDismiss"
      @escape-key-down="handleOutsideDismiss"
      @pointer-down-outside="handleOutsideDismiss"
    >
      <!-- On mobile the body is the drawer's scroll region (the drawer caps at
           80vh), as in ReservationTray: a tall form scrolls instead of pushing
           "Bloquear Espaço" off-screen on small phones. -->
      <div class="blocking-tray__body" :class="{ 'blocking-tray__body--scroll': !isDesktop }">
        <header class="blocking-tray__header">
          <component :is="isDesktop ? DialogTitle : DrawerTitle" class="blocking-tray__title">
            Bloquear espaço
          </component>
          <component :is="isDesktop ? DialogDescription : DrawerDescription" class="blocking-tray__description">
            Configure o bloqueio para {{ spaceName }}.
          </component>
        </header>

        <BlockingForm
          v-if="submitStatus !== 'success'"
          :status="submitStatus"
          :error="errorMsg"
          :initial-date="initialDate"
          :initial-reason="initialReason"
          :initial-block-type="initialBlockType"
          :forced-block-type="forcedBlockType"
          @dirty-change="formDirty = $event"
          @submit="handleSubmit"
        />

        <section v-else class="blocking-tray__success" role="status" aria-live="polite">
          <div class="blocking-tray__success-head">
            <span class="blocking-tray__success-mark" aria-hidden="true">✓</span>
            <div>
              <h2>Espaço bloqueado</h2>
              <p>{{ createdDays > 1 ? `${createdDays} dias bloqueados.` : 'O bloqueio foi criado com sucesso.' }}</p>
            </div>
          </div>
          <div class="blocking-tray__success-actions">
            <Button type="button" @click="handleViewBlockings">Ver meus bloqueios</Button>
            <Button v-if="canReturnToMap" type="button" variant="outline" @click="handleBackToMap">
              Voltar para maquete
            </Button>
          </div>
        </section>
      </div>
    </component>
  </component>

  <DiscardChangesDialog
    :open="discardDialogOpen"
    @update:open="discardDialogOpen = $event"
    @keep="keepEditing"
    @discard="confirmDiscard"
  />
</template>

<style>
.blocking-tray[data-vaul-drawer]::after { content: none !important; }
</style>

<style scoped>
.blocking-tray {
  width: 100%;
  max-width: 420px;
  padding: 1.5rem;
  border-radius: 20px;
  background: var(--popover);
  box-shadow: 0 12px 40px rgb(var(--shadow-color) / 0.18);
  position: relative;
}
.blocking-tray::before {
  content: '';
  display: block;
  width: 36px;
  height: 4px;
  margin: 0 auto 1rem;
  border-radius: 2px;
  background: var(--border);
}
.blocking-tray__body { display: flex; flex-direction: column; gap: 1rem; }
.blocking-tray__body--scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}
/* The submit action stays reachable at the bottom of the scroll region. */
.blocking-tray__body--scroll :deep(.form-actions) {
  position: sticky;
  bottom: 0;
  z-index: 1;
  padding: 0.75rem 0 calc(0.75rem + var(--safe-bottom, 0px));
  background: var(--popover);
}
.blocking-tray__header { display: flex; flex-direction: column; gap: 0.25rem; }
.blocking-tray__title { margin: 0; color: var(--foreground); font-size: 1.1rem; font-weight: 700; }
.blocking-tray__description { margin: 0; color: var(--muted-foreground); font-size: 0.85rem; }
.blocking-tray__success { display: flex; flex-direction: column; gap: 1rem; min-height: 20rem; }
.blocking-tray__success-head { display: flex; align-items: flex-start; gap: 0.75rem; }
.blocking-tray__success-mark {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--success, #16a34a) 14%, transparent);
  color: var(--success, #16a34a);
  font-size: 1.05rem;
  font-weight: 800;
}
.blocking-tray__success h2 { margin: 0; color: var(--foreground); font-size: 1rem; font-weight: 700; }
.blocking-tray__success p { margin: 0.2rem 0 0; color: var(--muted-foreground); font-size: 0.82rem; }
.blocking-tray__success-actions { display: flex; justify-content: flex-end; gap: 0.5rem; margin-top: auto; }
.blocking-tray__success-actions button { flex: 1; min-height: var(--tap-min, 44px); }

@media (max-width: 480px) {
  .blocking-tray { max-width: none; padding: 0 1.5rem calc(1.5rem + var(--safe-bottom, 0px)); }
  .blocking-tray__success-actions { flex-direction: column; }
}
</style>

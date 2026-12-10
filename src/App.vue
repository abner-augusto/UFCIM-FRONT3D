<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router';
import AppHeader from './components/AppHeader.vue';
import BottomTabBar from './components/BottomTabBar.vue';
import RouteProgressBar from './components/RouteProgressBar.vue';
import PwaUpdateToast from './components/PwaUpdateToast.vue';
import { useAuthStore } from './stores/auth';
import { api } from './services/api';
import { defineAsyncComponent, onMounted, onUnmounted } from 'vue';
import { useDarkMode } from './composables/useDarkMode';
import { useInstallPrompt } from './composables/useInstallPrompt';

const isDev = import.meta.env.DEV;
const DevDataToggle = isDev ? defineAsyncComponent(() => import('./dev/DevDataToggle.vue')) : null;

const auth = useAuthStore();
const route = useRoute();
useDarkMode();
useInstallPrompt();

let pollTimer: ReturnType<typeof setInterval> | null = null;

async function refreshUnreadCount() {
  if (!auth.token || document.hidden) return;
  try {
    const me = await api.getMe(auth.token, { priority: 'low' });
    auth.setUnreadCount(me.unreadCount ?? 0);
  } catch {
    // Silently fail — the refresh token flow handles 401s
  }
}

function skipToContent() {
  document.getElementById('conteudo')?.focus();
}

function onVisibilityChange() {
  if (!document.hidden) {
    refreshUnreadCount();
  }
}

onMounted(() => {
  // Poll every 60s
  pollTimer = setInterval(refreshUnreadCount, 60_000);
  document.addEventListener('visibilitychange', onVisibilityChange);
});

onUnmounted(() => {
  if (pollTimer) clearInterval(pollTimer);
  document.removeEventListener('visibilitychange', onVisibilityChange);
});
</script>

<template>
  <a class="sr-only focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:z-[10000] focus:bg-background focus:p-3 focus:text-foreground" href="#conteudo" @click.prevent="skipToContent">Pular para o conteúdo</a>
  <RouteProgressBar />
  <AppHeader v-if="auth.user" />
  <main id="conteudo" tabindex="-1" class="app-main bg-background text-foreground">
    <RouterView v-slot="{ Component }">
      <Transition name="page">
        <component :is="Component" :key="isDev ? `${route.path}?data=${route.query.data ?? ''}` : route.path" />
      </Transition>
    </RouterView>
  </main>
  <BottomTabBar v-if="auth.user" />
  <PwaUpdateToast />
  <DevDataToggle v-if="DevDataToggle" />
</template>

<style scoped>
.app-main {
  position: relative; /* containing block for the leaving page during route crossfade */
  min-height: 100vh; /* fallback */
  min-height: 100dvh;
  padding-top: var(--header-offset);
  padding-bottom: 0;
}

@media (max-width: 1023px) {
  .app-main {
    padding-bottom: calc(var(--bottom-bar-h) + var(--safe-bottom));
  }
}

/* Page route transitions — a parallel crossfade: the entering page rises into
   place while the outgoing one fades up. The leaving page is taken out of flow
   (absolute, pinned to the content box below the header) so the two overlap
   without the layout jumping or scroll height collapsing mid-transition. */
.page-enter-active {
  transition: opacity 220ms var(--ease-out-expo, ease);
}
.page-leave-active {
  transition: opacity 140ms ease-in;
  position: absolute;
  top: var(--header-offset);
  left: 0;
  right: 0;
  bottom: 0;
}
.page-enter-from {
  opacity: 0;
}
.page-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .page-enter-active {
    transition: opacity 220ms var(--ease-out-expo, ease), transform 220ms var(--ease-out-expo, ease);
  }
  .page-leave-active {
    transition: opacity 140ms ease-in, transform 140ms ease-in;
  }
  .page-enter-from {
    transform: translateY(10px);
  }
  .page-leave-to {
    transform: translateY(-6px);
  }
}
</style>


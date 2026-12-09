<script setup lang="ts">
import { useNavigationCloseFocus } from '@/utils/navigation-focus';
import { ref, computed } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useCampusStore } from '@/stores/campus';
import { useRouter } from 'vue-router';
import { usePermissions } from '@/composables/usePermissions';
import { useDarkMode } from '@/composables/useDarkMode';
import NavDrawer from './NavDrawer.vue';
import NotificationBadge from './NotificationBadge.vue';
import NotificationsPanel from './NotificationsPanel.vue';
import UfcimLogo from './UfcimLogo.vue';
import { Menu, Bell, Moon, Sun } from '@lucide/vue';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

const authStore = useAuthStore();
const campusStore = useCampusStore();
const router = useRouter();

const drawerOpen = ref(false);
const notifOpen = ref(false);
const { markNavigating, reset: resetMenuFocus, onCloseAutoFocus: onMenuCloseAutoFocus } = useNavigationCloseFocus();
const { isDark, toggleDarkMode } = useDarkMode();
const themeToggleLabel = computed(() => isDark.value ? 'Ativar tema claro' : 'Ativar tema escuro');

const { canReserve, canViewUnitReservations, canViewActionHistory, canBlock, canAdmin, canViewReports, canManageEquipment, canViewMaintenanceHistory } = usePermissions();
const adminUrl = '/admin';
const viewerRoute = computed(() =>
  campusStore.selectedCampusId
    ? { name: 'viewer', params: { campusId: campusStore.selectedCampusId } }
    : { path: '/campus' }
);
const spaceBrowserRoute = computed(() =>
  campusStore.selectedCampusId
    ? { name: 'space-browser', params: { campusId: campusStore.selectedCampusId } }
    : { path: '/campus' }
);

function openProfile() {
  markNavigating();
  router.push({ name: 'profile' });
}

function logout() {
  markNavigating();
  authStore.logout();
  router.push({ name: 'login' });
}
</script>

<template>
  <header class="app-header">
    <div class="header-content">
      <!-- Tablet Hamburger (481-1023px) -->
      <Button variant="ghost" size="icon" class="hamburger-btn" aria-label="Abrir menu" :aria-expanded="drawerOpen" aria-controls="nav-drawer" @click="drawerOpen = true"><Menu :size="24" /></Button>

      <div class="header-left">
        <router-link to="/campus" class="header-logo" aria-label="UFCIM — Início">
          <UfcimLogo class="header-logo__mark" />
        </router-link>
      </div>

      <!-- Desktop Nav (>= 1024px) -->
      <nav class="header-nav" aria-label="Principal">
        <router-link :to="viewerRoute">Maquete 3D</router-link>
        <router-link :to="spaceBrowserRoute">Buscar Espaços</router-link>
        <router-link v-if="canReserve" to="/minhas-reservas">Minhas Reservas</router-link>
        <router-link v-if="canViewUnitReservations" to="/reservas-da-unidade">Reservas da unidade</router-link>
        <router-link v-if="canViewActionHistory" to="/historico-acoes">Histórico de ações</router-link>
        <router-link v-if="canBlock" to="/meus-bloqueios">Meus Bloqueios</router-link>
        <router-link v-if="canViewReports" to="/relatorios">Relatórios</router-link>
        <router-link v-if="canManageEquipment" to="/manutencao/chamados">Chamados</router-link>
        <router-link v-if="canViewMaintenanceHistory" to="/manutencao/relatorios">Histórico</router-link>
        <a v-if="canAdmin" :href="adminUrl" target="_blank" rel="noopener" class="admin-link">Admin</a>
      </nav>

      <div class="header-right">
        <!-- Tablet/Desktop User Info -->
        <div class="user-info-desktop">
          <Button
            variant="ghost"
            size="icon"
            class="theme-toggle"
            :aria-label="themeToggleLabel"
            @click="toggleDarkMode"
          >
            <Sun v-if="isDark" :size="20" />
            <Moon v-else :size="20" />
          </Button>
          <Button variant="ghost" size="icon" class="desktop-notif" aria-label="Abrir notificações" :aria-expanded="notifOpen" aria-controls="notifications-panel" @click="notifOpen = !notifOpen">
            <span class="notif-icon">
              <Bell :size="20" />
              <NotificationBadge :count="authStore.unreadCount" />
            </span>
          </Button>
          <DropdownMenu @update:open="(open) => { if (open) resetMenuFocus(); }">
            <DropdownMenuTrigger as-child>
              <Button variant="ghost" class="header-user">{{ authStore.user?.name }}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent @close-auto-focus="onMenuCloseAutoFocus" align="end" class="z-[var(--z-popover)]">
              <DropdownMenuLabel>{{ authStore.user?.name }}</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem @select="openProfile">Perfil</DropdownMenuItem>
              <DropdownMenuItem @select="logout">Sair</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <!-- Mobile Actions (<= 480px) -->
        <div class="mobile-actions">
          <Button
            variant="ghost"
            size="icon"
            class="theme-toggle"
            :aria-label="themeToggleLabel"
            @click="toggleDarkMode"
          >
            <Sun v-if="isDark" :size="20" />
            <Moon v-else :size="20" />
          </Button>
          <Button variant="ghost" size="icon" class="mobile-notif" aria-label="Abrir notificações" :aria-expanded="notifOpen" aria-controls="notifications-panel" @click="notifOpen = !notifOpen">
            <span class="notif-icon">
              <Bell :size="20" />
              <NotificationBadge :count="authStore.unreadCount" />
            </span>
          </Button>
          <router-link to="/perfil" class="mobile-avatar" aria-label="Perfil">
            {{ authStore.user?.name?.[0] || 'U' }}
          </router-link>
        </div>
      </div>
    </div>

    <NavDrawer :open="drawerOpen" @close="drawerOpen = false" />
    <NotificationsPanel :open="notifOpen" anchor="bottom" @close="notifOpen = false" />
  </header>
</template>

<style scoped>
.app-header {
  min-height: var(--header-offset);
  background: var(--background);
  border-bottom: 1px solid var(--border);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: var(--z-chrome);
  padding-top: var(--safe-top);
}

.header-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  min-height: var(--top-bar-h);
  padding: 0.25rem 1.5rem;
  max-width: 1440px;
  margin: 0 auto;
}

.hamburger-btn {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  color: var(--foreground);
  cursor: pointer;
  padding: 0.5rem;
  margin-left: -0.5rem;
}

.header-logo {
  display: inline-flex;
  align-items: center;
  /* drives the "UFC" letter paths (fill: currentColor) so they read on both themes */
  color: var(--foreground);
  text-decoration: none;
}

.header-logo__mark {
  height: 34px;
  width: auto;
  display: block;
}

.header-nav {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 0.5rem clamp(0.65rem, 1vw, 1.25rem);
  min-width: 0;
}

.header-nav a {
  text-decoration: none;
  color: var(--muted-foreground);
  font-size: 0.875rem;
  font-weight: 500;
  white-space: nowrap;
}

@media (min-width: 1024px) and (max-width: 1279px) {
  .header-nav {
    gap: 0.5rem 0.7rem;
  }
  .header-nav a {
    font-size: 0.8125rem;
  }
}

.header-nav a.router-link-active {
  color: var(--primary);
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info-desktop {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.header-user {
  font-size: 0.85rem;
  color: var(--muted-foreground);
  text-decoration: none;
  max-width: 10rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.header-user:hover {
  color: var(--primary);
}

.header-logout {
  padding: 0.4rem 0.8rem;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: none;
  cursor: pointer;
  font-size: 0.85rem;
  color: var(--muted-foreground);
}

.mobile-actions {
  display: none;
  align-items: center;
  gap: 1rem;
}

.mobile-notif {
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.25rem;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: var(--tap-min);
  min-height: var(--tap-min);
}

.theme-toggle {
  color: var(--foreground);
}

@media (pointer: coarse) {
  .theme-toggle {
    min-width: 44px;
    min-height: 44px;
  }
}

.mobile-avatar {
  width: 32px;
  height: 32px;
  background: var(--primary);
  color: var(--primary-foreground);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.9rem;
  text-decoration: none;
}

.admin-link {
  color: var(--primary) !important;
  font-weight: 600 !important;
}

.desktop-notif {
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.25rem;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Wraps the bell + badge so the badge anchors to the 20px icon rather than the
   larger tap-target button — keeps it pinned to the icon's top-right corner
   identically on desktop and mobile. */
.notif-icon {
  position: relative;
  display: inline-flex;
}

/* Responsive Tiers */

/* Tablet (481px - 1023px) */
@media (max-width: 1023px) {
  .header-nav {
    display: none;
  }
  .hamburger-btn {
    display: block;
  }
}

/* Mobile (<= 480px) */
@media (max-width: 480px) {
  .hamburger-btn {
    display: none; /* Layout 480px uses Bottom Bar, but prompt says Top bar (logo + bell + avatar) */
  }
  .user-info-desktop {
    display: none;
  }
  .mobile-actions {
    display: flex;
  }
  .header-content {
    padding: 0 1rem;
  }
}
</style>

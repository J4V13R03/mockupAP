<script setup>
import { useRoute } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { LayoutDashboard, Wallet, FileText, UserCircle, User, LogOut, ShieldAlert } from 'lucide-vue-next'

const route = useRoute()
const { role, userName, roleLabel, logout } = useAuth()

const linkGroups = {
  director: [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/tesoreria', label: 'Tesorería', icon: Wallet },
    { to: '/secretaria', label: 'Secretaría', icon: FileText },
  ],
  tesorero: [
    { to: '/tesoreria', label: 'Tesorería', icon: Wallet },
  ],
  secretario: [
    { to: '/secretaria', label: 'Secretaría', icon: FileText },
  ],
  voluntario: [
    { to: '/voluntario', label: 'Mi Panel', icon: UserCircle },
  ],
}

const navLinks = linkGroups[role.value] || []
</script>

<template>
  <aside class="w-64 bg-gray-900 dark:bg-[#E71506] flex flex-col h-screen fixed left-0 top-0 z-30">
    <div class="h-16 flex items-center gap-3 px-6 border-b border-surface dark:border-primary-dark">
      <ShieldAlert :size="24" class="text-[#E71506] dark:text-white flex-shrink-0" />
      <div>
        <p class="text-sm font-semibold text-white leading-tight">Cuerpo de Bomberos</p>
        <p class="text-[10px] text-gray-400 dark:text-white/70 leading-tight tracking-wider">SISTEMA DE GESTI&Oacute;N</p>
      </div>
    </div>

    <!-- Navigation links (scrollable if content overflows) -->
    <div class="flex-1 overflow-y-auto px-3 py-5">
      <nav class="space-y-1">
        <router-link
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150"
          :class="route.path === link.to
            ? 'bg-primary dark:bg-primary-dark text-white shadow-sm shadow-primary/30'
            : 'text-text-muted dark:text-white hover:bg-surface dark:hover:bg-primary-dark/50 hover:text-white'"
        >
          <component :is="link.icon" :size="18" />
          <span>{{ link.label }}</span>
        </router-link>
      </nav>
    </div>

    <!-- User profile footer -->
    <div class="border-t border-white/10 dark:border-black/10">
      <div class="p-4">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
            <User :size="18" class="text-white" />
          </div>
          <div class="min-w-0">
            <p class="text-sm font-semibold text-white leading-tight truncate">{{ userName }}</p>
            <p class="text-[11px] text-white/70 leading-tight truncate">{{ roleLabel }}</p>
          </div>
        </div>
        <button
          class="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 transition-all"
          @click="logout"
        >
          <LogOut :size="16" />
          Cerrar Sesi&oacute;n
        </button>
      </div>
    </div>
  </aside>
</template>

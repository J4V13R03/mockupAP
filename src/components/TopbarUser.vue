<script setup>
import { useDarkMode } from '@/composables/useDarkMode'
import { Moon, Sun } from 'lucide-vue-next'

const { isDark, toggle } = useDarkMode()

const routeNames = {
  '/': 'Dashboard',
  '/tesoreria': 'Tesorería',
  '/secretaria': 'Secretaría',
  '/voluntario': 'Mi Panel',
}
</script>

<template>
  <header class="h-16 bg-white dark:bg-[#221E1A] border-b border-gray-200 dark:border-[#3B3934] flex items-center justify-between px-6 shrink-0">
    <div>
      <p class="text-sm text-gray-500 dark:text-text-muted">
        Compa&ntilde;&iacute;a de Bomberos
        <span class="text-gray-300 dark:text-surface-light mx-1">/</span>
        <span class="text-gray-700 dark:text-white font-medium">{{ routeNames[$route.path] || 'Panel' }}</span>
      </p>
    </div>
    <div class="flex items-center gap-4">
      <!-- Dark mode toggle -->
      <button
        class="p-2 rounded-lg transition-colors"
        :class="isDark ? 'text-accent hover:bg-white/10' : 'text-gray-400 hover:bg-gray-100'"
        :title="isDark ? 'Modo claro' : 'Modo oscuro'"
        @click="toggle"
      >
        <component :is="isDark ? Sun : Moon" :size="18" />
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { CheckCircle, XCircle, Clock, Users } from 'lucide-vue-next'

const TOTAL_CONVOCADOS = 40
const CONFIRMADOS = 23
const NO_ASISTEN = 5
const PENDIENTES = 12

const quorumPercentage = computed(() =>
  Math.round((CONFIRMADOS / TOTAL_CONVOCADOS) * 1000) / 10
)

const isQuorumMet = computed(() => CONFIRMADOS >= Math.floor(TOTAL_CONVOCADOS / 2) + 1)

const quorumColor = computed(() => (isQuorumMet.value ? '#9CB34D' : '#E71506'))

// SVG circular progress
const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const animated = ref(false)

const targetOffset = computed(() =>
  CIRCUMFERENCE - (quorumPercentage.value / 100) * CIRCUMFERENCE
)

onMounted(() => {
  // Trigger CSS transition on next tick for mount animation
  requestAnimationFrame(() => {
    animated.value = true
  })
})

const metrics = [
  { label: 'Confirmados', count: CONFIRMADOS, color: '#9CB34D', bg: 'bg-[#9CB34D]/10', icon: CheckCircle },
  { label: 'No Asisten', count: NO_ASISTEN, color: '#E71506', bg: 'bg-[#E71506]/10', icon: XCircle },
  { label: 'Pendientes', count: PENDIENTES, color: '#9CA3AF', bg: 'bg-gray-100 dark:bg-surface-light', icon: Clock },
  { label: 'Total Convocados', count: TOTAL_CONVOCADOS, color: '#6B7280', bg: 'bg-gray-100 dark:bg-surface-light', icon: Users },
]

function formatCurrency(value) {
  return '$ ' + value.toLocaleString('es-CL')
}
</script>

<template>
  <div
    class="bg-white dark:bg-[#221E1A] rounded-xl border border-gray-200 dark:border-[#3B3934] p-6 shadow-sm hover:shadow-md transition-shadow duration-200"
  >
    <h3 class="text-base font-semibold text-gray-900 dark:text-white mb-5">Quórum de Asistencia</h3>

    <!-- Circular progress + indicator -->
    <div class="flex flex-col items-center mb-6">
      <div class="relative w-[128px] h-[128px]">
        <svg class="w-full h-full -rotate-90" viewBox="0 0 128 128">
          <!-- Background track -->
          <circle
            cx="64"
            cy="64"
            :r="RADIUS"
            fill="none"
            stroke="#E5E7EB"
            class="dark:stroke-surface-light"
            stroke-width="8"
          />
          <!-- Progress arc -->
          <circle
            cx="64"
            cy="64"
            :r="RADIUS"
            fill="none"
            :stroke="quorumColor"
            stroke-width="8"
            stroke-linecap="round"
            :stroke-dasharray="CIRCUMFERENCE"
            :stroke-dashoffset="animated ? targetOffset : CIRCUMFERENCE"
            class="transition-all duration-1000 ease-out"
          />
        </svg>
        <!-- Center text -->
        <div class="absolute inset-0 flex flex-col items-center justify-center">
          <span
            class="text-2xl font-bold tabular-nums"
            :style="{ color: quorumColor }"
          >
            {{ quorumPercentage }}%
          </span>
        </div>
      </div>

      <!-- Legal indicator -->
      <div class="mt-3 flex items-center gap-1.5">
        <span
          class="inline-block w-2 h-2 rounded-full"
          :class="isQuorumMet ? 'bg-[#9CB34D]' : 'bg-[#E71506]'"
        ></span>
        <span
          class="text-sm font-semibold"
          :style="{ color: quorumColor }"
        >
          {{ isQuorumMet ? 'Quórum Alcanzado' : 'Quórum No Alcanzado' }}
        </span>
      </div>
      <p class="text-[11px] text-gray-400 dark:text-text-muted mt-1">
        Mínimo legal: {{ Math.floor(TOTAL_CONVOCADOS / 2) + 1 }} de {{ TOTAL_CONVOCADOS }} confirmados
      </p>
    </div>

    <!-- 4 metric cards -->
    <div class="grid grid-cols-2 gap-3">
      <div
        v-for="m in metrics"
        :key="m.label"
        class="rounded-xl p-4 flex flex-col items-center gap-2 text-center transition-all duration-200 hover:shadow-md"
        :class="m.bg"
        :style="{ border: '1px solid ' + m.color + '20' }"
      >
        <component :is="m.icon" :size="20" :color="m.color" />
        <span class="text-xs font-medium text-gray-500 dark:text-text-muted">{{ m.label }}</span>
        <span
          class="text-xl font-bold tabular-nums"
          :style="{ color: m.color }"
        >
          {{ m.count }}
        </span>
      </div>
    </div>
  </div>
</template>

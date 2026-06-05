<script setup>
import { ref, computed } from 'vue'

const RAW_DATA = {
  2025: [
    { month: 'Ene', ingresos: 420000, egresos: 310000 },
    { month: 'Feb', ingresos: 480000, egresos: 350000 },
    { month: 'Mar', ingresos: 450000, egresos: 390000 },
    { month: 'Abr', ingresos: 580000, egresos: 370000 },
    { month: 'May', ingresos: 520000, egresos: 410000 },
    { month: 'Jun', ingresos: 560000, egresos: 360000 },
    { month: 'Jul', ingresos: 490000, egresos: 420000 },
    { month: 'Ago', ingresos: 610000, egresos: 380000 },
    { month: 'Sep', ingresos: 470000, egresos: 430000 },
    { month: 'Oct', ingresos: 530000, egresos: 400000 },
    { month: 'Nov', ingresos: 600000, egresos: 370000 },
    { month: 'Dic', ingresos: 720000, egresos: 450000 },
  ],
  2026: [
    { month: 'Ene', ingresos: 450000, egresos: 320000 },
    { month: 'Feb', ingresos: 520000, egresos: 380000 },
    { month: 'Mar', ingresos: 480000, egresos: 410000 },
    { month: 'Abr', ingresos: 610000, egresos: 390000 },
    { month: 'May', ingresos: 550000, egresos: 430000 },
    { month: 'Jun', ingresos: 590000, egresos: 370000 },
    { month: 'Jul', ingresos: 510000, egresos: 440000 },
    { month: 'Ago', ingresos: 630000, egresos: 400000 },
    { month: 'Sep', ingresos: 500000, egresos: 450000 },
    { month: 'Oct', ingresos: 560000, egresos: 420000 },
    { month: 'Nov', ingresos: 620000, egresos: 390000 },
    { month: 'Dic', ingresos: 750000, egresos: 470000 },
  ],
}

const QUARTER_LABELS = ['Ene–Mar', 'Abr–Jun', 'Jul–Sep', 'Oct–Dic']
const QUARTER_MONTHS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [9, 10, 11],
]

const selectedPeriod = ref('mensual')
const selectedYear = ref(2026)
const hoveredIndex = ref(null)
const tooltipPos = ref({ x: 0, y: 0 })

const periods = [
  { value: 'mensual', label: 'Mensual' },
  { value: 'trimestral', label: 'Trimestral' },
  { value: 'anual', label: 'Anual' },
]

const years = [2025, 2026]

const chartData = computed(() => {
  const yearData = RAW_DATA[selectedYear.value] || []
  const period = selectedPeriod.value

  if (period === 'mensual') return yearData

  if (period === 'trimestral') {
    return QUARTER_MONTHS.map((months, idx) => {
      const subset = months.map((m) => yearData[m]).filter(Boolean)
      return {
        label: QUARTER_LABELS[idx],
        ingresos: subset.reduce((s, d) => s + d.ingresos, 0),
        egresos: subset.reduce((s, d) => s + d.egresos, 0),
      }
    })
  }

  // anual
  const total = yearData.reduce(
    (acc, d) => ({
      ingresos: acc.ingresos + d.ingresos,
      egresos: acc.egresos + d.egresos,
    }),
    { ingresos: 0, egresos: 0 }
  )
  return [{ label: String(selectedYear.value), ...total }]
})

const maxValor = computed(() =>
  Math.max(...chartData.value.flatMap((d) => [d.ingresos, d.egresos]), 1)
)

const labelKey = computed(() => {
  if (selectedPeriod.value === 'mensual') return 'month'
  return 'label'
})

function formatCurrency(value) {
  return '$ ' + value.toLocaleString('es-CL')
}

function onBarHover(e, idx) {
  hoveredIndex.value = idx
  const rect = e.currentTarget.getBoundingClientRect()
  tooltipPos.value = {
    x: rect.left + rect.width / 2,
    y: rect.top,
  }
}

function onBarLeave() {
  hoveredIndex.value = null
}
</script>

<template>
  <div
    class="bg-white dark:bg-[#221E1A] rounded-xl border border-gray-200 dark:border-[#3B3934] p-6 shadow-sm"
    @mouseleave="hoveredIndex = null"
  >
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <h3 class="text-base font-semibold text-gray-900 dark:text-white">Flujo de Caja Mensual</h3>
      <div class="flex items-center gap-3">
        <span class="text-xs text-gray-500 dark:text-text-muted">Año:</span>
        <div class="flex items-center gap-1 bg-gray-100 dark:bg-surface-light rounded-lg p-0.5">
          <button
            v-for="y in years"
            :key="y"
            class="px-3 py-1 text-xs font-medium rounded-md transition-all"
            :class="selectedYear === y
              ? 'bg-white dark:bg-background text-gray-900 dark:text-white shadow-sm'
              : 'text-gray-500 dark:text-text-muted hover:text-gray-700 dark:hover:text-white'"
            @click="selectedYear = y"
          >
            {{ y }}
          </button>
        </div>
      </div>
    </div>

    <!-- Period selector -->
    <div class="flex items-center gap-1 bg-gray-100 dark:bg-surface-light rounded-lg p-0.5 w-fit mb-6">
      <button
        v-for="p in periods"
        :key="p.value"
        class="px-4 py-1.5 text-xs font-semibold rounded-md transition-all"
        :class="selectedPeriod === p.value
          ? 'bg-white dark:bg-background text-gray-900 dark:text-white shadow-sm'
          : 'text-gray-500 dark:text-text-muted hover:text-gray-700 dark:hover:text-white'"
        @click="selectedPeriod = p.value"
      >
        {{ p.label }}
      </button>
    </div>

    <!-- Legend -->
    <div class="flex items-center gap-4 mb-4">
      <div class="flex items-center gap-1.5">
        <span class="w-3 h-3 rounded-sm" style="background-color: #9CB34D"></span>
        <span class="text-xs text-gray-500 dark:text-text-muted">Ingresos</span>
      </div>
      <div class="flex items-center gap-1.5">
        <span class="w-3 h-3 rounded-sm" style="background-color: #E71506"></span>
        <span class="text-xs text-gray-500 dark:text-text-muted">Egresos</span>
      </div>
    </div>

    <!-- Chart area -->
    <div class="relative">
      <div class="flex items-end justify-between gap-3 min-h-[200px] h-64">
        <div
          v-for="(item, idx) in chartData"
          :key="idx"
          class="flex-1 flex flex-col items-center h-full justify-end group relative"
        >
          <div class="w-full flex items-end justify-center gap-1.5 h-full">
            <div
              class="w-3 rounded-t-sm transition-all duration-150 hover:opacity-80 cursor-pointer"
              :style="{ height: (item.ingresos / maxValor) * 100 + '%', backgroundColor: '#9CB34D' }"
              @mouseenter="onBarHover($event, idx)"
              @mouseleave="onBarLeave"
              :data-tip="'ingreso-' + idx"
            ></div>
            <div
              class="w-3 rounded-t-sm transition-all duration-150 hover:opacity-80 cursor-pointer"
              :style="{ height: (item.egresos / maxValor) * 100 + '%', backgroundColor: '#E71506' }"
              @mouseenter="onBarHover($event, idx)"
              @mouseleave="onBarLeave"
              :data-tip="'egreso-' + idx"
            ></div>
          </div>
          <span class="text-[11px] text-gray-400 mt-3 font-medium">
            {{ item[labelKey] }}
          </span>
        </div>
      </div>

      <!-- Tooltip -->
      <div
        v-if="hoveredIndex !== null"
        class="fixed z-50 px-4 py-3 bg-gray-900 text-white text-xs rounded-xl shadow-xl pointer-events-none"
        :style="{
          left: tooltipPos.x + 'px',
          top: tooltipPos.y - 12 + 'px',
          transform: 'translate(-50%, -100%)',
        }"
      >
        <p class="font-semibold text-white/80 mb-1">
          {{ chartData[hoveredIndex][labelKey] }}
        </p>
        <div class="space-y-0.5">
          <p class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-sm inline-block" style="background-color: #9CB34D"></span>
            <span class="text-white/70">Ingresos:</span>
            <span class="font-semibold text-white tabular-nums">{{ formatCurrency(chartData[hoveredIndex].ingresos) }}</span>
          </p>
          <p class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-sm inline-block" style="background-color: #E71506"></span>
            <span class="text-white/70">Egresos:</span>
            <span class="font-semibold text-white tabular-nums">{{ formatCurrency(chartData[hoveredIndex].egresos) }}</span>
          </p>
          <p class="pt-1 mt-1 border-t border-white/20">
            <span class="text-white/70">Diferencia:</span>
            <span
              class="font-semibold tabular-nums ml-1"
              :class="chartData[hoveredIndex].ingresos - chartData[hoveredIndex].egresos >= 0 ? 'text-[#9CB34D]' : 'text-red-400'"
            >
              {{ chartData[hoveredIndex].ingresos - chartData[hoveredIndex].egresos >= 0 ? '+' : '' }}
              {{ formatCurrency(Math.abs(chartData[hoveredIndex].ingresos - chartData[hoveredIndex].egresos)) }}
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

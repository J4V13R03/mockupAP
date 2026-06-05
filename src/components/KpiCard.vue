<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: { type: String, required: true },
  value: { type: [String, Number], required: true },
  icon: { type: Object, required: true },
  trend: { type: String, default: null },
  color: { type: String, default: 'primary' },
})

const colorClasses = computed(() => {
  const map = {
    primary: 'bg-primary/10 text-primary',
    'primary-dark': 'bg-primary-dark/10 text-primary-dark',
    accent: 'bg-accent/10 text-accent',
    'accent-light': 'bg-accent-light/10 text-accent-light',
  }
  return map[props.color] || map.primary
})
</script>

<template>
  <div class="bg-white dark:bg-[#221E1A] rounded-xl border border-gray-200 dark:border-[#3B3934] p-5 shadow-sm hover:shadow-md transition-shadow duration-200">
    <div class="flex items-start justify-between">
      <div class="space-y-1">
        <p class="text-sm text-gray-500 dark:text-text-muted">{{ title }}</p>
        <p class="text-2xl font-bold text-gray-900 dark:text-white tabular-nums">{{ value }}</p>
        <p v-if="trend" class="text-xs font-medium text-green-600 dark:text-[#9CB34D] flex items-center gap-1">
          <span class="inline-block w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-[#9CB34D]"></span>
          {{ trend }}
        </p>
      </div>
      <div
        class="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
        :class="colorClasses"
      >
        <component :is="icon" :size="20" />
      </div>
    </div>
  </div>
</template>

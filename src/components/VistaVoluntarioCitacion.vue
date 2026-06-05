<script setup>
import { ref } from 'vue'
import { CalendarDays, Clock, MapPin, CheckCircle, XCircle, Send } from 'lucide-vue-next'

const props = defineProps({
  citaciones: { type: Array, default: () => [] },
})

const emit = defineEmits(['confirmar'])

const selectedId = ref(null)
const justificacion = ref('')
const enviado = ref(false)
const respuestaSeleccionada = ref(null)

function handleAsistir(c) {
  enviado.value = true
  respuestaSeleccionada.value = 'asiste'
  selectedId.value = c.id
  emit('confirmar', { citacionId: c.id, respuesta: 'asiste' })
}

function handleNoAsistir(c) {
  selectedId.value = selectedId.value === c.id && respuestaSeleccionada.value === 'no-asiste' ? null : c.id
  respuestaSeleccionada.value = 'no-asiste'
  justificacion.value = ''
  enviado.value = false
}

function enviarJustificacion(c) {
  if (!justificacion.value.trim()) return
  enviado.value = true
  emit('confirmar', { citacionId: c.id, respuesta: 'no-asiste', justificacion: justificacion.value.trim() })
}
</script>

<template>
  <div class="space-y-6">
    <div class="text-sm text-gray-500 dark:text-text-muted mb-2">
      <strong class="text-gray-700 dark:text-white">Vista Voluntario</strong> — Simulación de cómo un bombero ve y responde a las citaciones.
    </div>

    <div
      v-for="c in citaciones"
      :key="c.id"
      v-auto-animate
      class="bg-white dark:bg-surface rounded-2xl border border-gray-200 dark:border-surface-light shadow-sm overflow-hidden"
    >
      <!-- Card -->
      <div class="p-6">
        <!-- Status badge -->
        <div class="flex items-start justify-between mb-4">
          <h3 class="text-lg font-bold text-gray-900 dark:text-white leading-snug">{{ c.motivo }}</h3>
          <span
            v-if="enviado && selectedId === c.id"
            class="shrink-0 ml-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
            :class="respuestaSeleccionada === 'asiste'
              ? 'bg-[#9CB34D]/10 text-[#9CB34D]'
              : 'bg-[#E71506]/10 text-[#E71506]'"
          >
            <CheckCircle v-if="respuestaSeleccionada === 'asiste'" :size="13" />
            <XCircle v-else :size="13" />
            {{ respuestaSeleccionada === 'asiste' ? 'Asistiré' : 'No Asistiré' }}
          </span>
        </div>

        <!-- Info -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          <div class="flex items-center gap-2.5 text-sm text-gray-600 dark:text-text-muted">
            <CalendarDays :size="16" class="text-gray-400 dark:text-text-muted shrink-0" />
            <span>{{ c.fecha }}</span>
          </div>
          <div class="flex items-center gap-2.5 text-sm text-gray-600 dark:text-text-muted">
            <Clock :size="16" class="text-gray-400 dark:text-text-muted shrink-0" />
            <span>{{ c.hora }} hrs</span>
          </div>
          <div class="flex items-center gap-2.5 text-sm text-gray-600 dark:text-text-muted">
            <MapPin :size="16" class="text-gray-400 dark:text-text-muted shrink-0" />
            <span>{{ c.lugar }}</span>
          </div>
        </div>

        <!-- Action buttons (before response) -->
        <div v-if="!enviado || selectedId !== c.id" class="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-surface-light">
          <button
            class="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white rounded-xl transition-all shadow-lg"
            style="background:#9CB34D;box-shadow:0 4px 14px rgba(156,179,77,0.35);"
            @click="handleAsistir(c)"
          >
            <CheckCircle :size="18" />
            Asistiré
          </button>
          <button
            class="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold rounded-xl border-2 transition-all"
            :class="selectedId === c.id && respuestaSeleccionada === 'no-asiste'
              ? 'border-[#E71506] bg-[#E71506]/5 text-[#E71506]'
              : 'border-gray-300 dark:border-surface-light text-gray-600 dark:text-text-muted hover:border-[#E71506]/50 hover:text-[#E71506]'"
            @click="handleNoAsistir(c)"
          >
            <XCircle :size="18" />
            No Asistiré
          </button>
        </div>

        <!-- Expandable: justificación (only for "No Asistiré") -->
        <div
          v-if="selectedId === c.id && respuestaSeleccionada === 'no-asiste' && !enviado"
          v-auto-animate
          class="mt-4 pt-4 border-t border-gray-100 dark:border-surface-light space-y-3"
        >
          <label class="block text-xs font-semibold text-gray-500 dark:text-text-muted uppercase tracking-wider">
            Motivo de inasistencia <span class="text-[#E71506]">*</span>
          </label>
          <textarea
            v-model="justificacion"
            class="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
            rows="3"
            placeholder="Ingrese el motivo normativo de su inasistencia..."
          ></textarea>
          <div class="flex justify-end">
            <button
              class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl transition-all shadow-lg"
              :class="justificacion.trim()
                ? 'bg-primary hover:bg-primary/90 shadow-primary/25'
                : 'bg-gray-300 cursor-not-allowed'"
              :disabled="!justificacion.trim()"
              @click="enviarJustificacion(c)"
            >
              <Send :size="15" />
              Enviar Justificación
            </button>
          </div>
        </div>

        <!-- Confirmation message -->
        <div
          v-if="enviado && selectedId === c.id"
          v-auto-animate
          class="mt-4 pt-4 border-t border-gray-100 dark:border-surface-light"
        >
          <div
            class="flex items-center gap-3 p-4 rounded-xl"
            :class="respuestaSeleccionada === 'asiste'
              ? 'bg-[#9CB34D]/5 border border-[#9CB34D]/20'
              : 'bg-[#E71506]/5 border border-[#E71506]/20'"
          >
            <component
              :is="respuestaSeleccionada === 'asiste' ? CheckCircle : XCircle"
              :size="22"
              :class="respuestaSeleccionada === 'asiste' ? 'text-[#9CB34D]' : 'text-[#E71506]'"
            />
            <div>
              <p class="text-sm font-bold" :class="respuestaSeleccionada === 'asiste' ? 'text-[#9CB34D]' : 'text-[#E71506]'">
                {{ respuestaSeleccionada === 'asiste' ? 'Asistencia confirmada' : 'Inasistencia registrada' }}
              </p>
              <p v-if="respuestaSeleccionada === 'no-asiste' && justificacion" class="text-xs text-gray-500 dark:text-text-muted mt-0.5">
                Motivo: {{ justificacion }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div
      v-if="citaciones.length === 0"
      class="flex flex-col items-center justify-center py-12 text-center bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-surface-light shadow-sm"
    >
      <CalendarDays :size="40" class="text-gray-200 dark:text-text-muted mb-3" />
      <p class="text-sm font-medium text-gray-400 dark:text-text-muted">No hay citaciones activas</p>
      <p class="text-xs text-gray-300 dark:text-text-muted mt-1">Espere a que el secretario publique una nueva citación</p>
    </div>
  </div>
</template>

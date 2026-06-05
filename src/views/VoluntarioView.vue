<script setup>
import { ref, computed } from 'vue'
import { CalendarDays, Clock, MapPin, FileText, Search, CheckCircle, XCircle, Send } from 'lucide-vue-next'
import { useAuth } from '@/composables/useAuth'

const { userName } = useAuth()

// ——— CITACIONES ———
const citaciones = ref([
  {
    id: 1,
    motivo: 'Asamblea General Ordinaria',
    fecha: '2026-06-15',
    hora: '19:00',
    lugar: 'Cuartel Central — Sala de Reuniones',
    respuesta: null,
    justificacion: '',
  },
  {
    id: 2,
    motivo: 'Capacitación en Primeros Auxilios',
    fecha: '2026-06-18',
    hora: '10:00',
    lugar: 'Academia de Bomberos — Aula 3',
    respuesta: null,
    justificacion: '',
  },
  {
    id: 3,
    motivo: 'Revisión de Equipamiento Anual',
    fecha: '2026-06-22',
    hora: '14:30',
    lugar: 'Cuartel Central — Patio de Maniobras',
    respuesta: null,
    justificacion: '',
  },
])

const selectedId = ref(null)
const respuestaSeleccionada = ref(null)
const enviado = ref(false)

function handleAsistir(c) {
  enviado.value = true
  respuestaSeleccionada.value = 'asiste'
  selectedId.value = c.id
  c.respuesta = 'asiste'
  c.justificacion = ''
}

function handleNoAsistir(c) {
  const wasOpen = selectedId.value === c.id && respuestaSeleccionada.value === 'no-asiste'
  selectedId.value = wasOpen ? null : c.id
  respuestaSeleccionada.value = 'no-asiste'
  if (!wasOpen) c.justificacion = ''
  enviado.value = false
}

function enviarJustificacion(c) {
  if (!c.justificacion.trim()) return
  enviado.value = true
  c.respuesta = 'no-asiste'
}

// ——— REPOSITORIO DOCUMENTAL ———
const activeTab = ref('citaciones')
const busquedaDoc = ref('')

const documentos = ref([
  { id: 1, titulo: 'Reglamento Interno 2026', tipo: 'Reglamento', version: '2.1', fecha: '2026-01-15' },
  { id: 2, titulo: 'Acta Asamblea Mayo', tipo: 'Acta', version: '1.0', fecha: '2026-05-20' },
  { id: 3, titulo: 'Informe Financiero Q1', tipo: 'Informe', version: '3.0', fecha: '2026-04-10' },
  { id: 4, titulo: 'Plan de Capacitación Anual', tipo: 'Plan', version: '1.2', fecha: '2026-03-01' },
  { id: 5, titulo: 'Inventario de Equipos', tipo: 'Inventario', version: '4.0', fecha: '2026-02-28' },
  { id: 6, titulo: 'Convenio Municipal 2026', tipo: 'Convenio', version: '1.0', fecha: '2026-01-31' },
])

const docsFiltrados = computed(() => {
  if (!busquedaDoc.value.trim()) return documentos.value
  const q = busquedaDoc.value.toLowerCase()
  return documentos.value.filter(
    (d) => d.titulo.toLowerCase().includes(q) || d.tipo.toLowerCase().includes(q)
  )
})
</script>

<template>
  <div v-auto-animate class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Mi Panel</h1>
      <p class="text-sm text-gray-400 dark:text-text-muted mt-1">Bienvenido, {{ userName }}</p>
    </div>

    <!-- Tabs -->
    <div class="flex items-center gap-1 bg-gray-100 dark:bg-surface-light rounded-xl p-0.5 w-fit">
      <button
        class="flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-lg transition-all"
        :class="activeTab === 'citaciones'
          ? 'bg-white dark:bg-background text-gray-900 dark:text-white shadow-sm'
          : 'text-gray-500 dark:text-text-muted hover:text-gray-700 dark:hover:text-white'"
        @click="activeTab = 'citaciones'"
      >
        <CalendarDays :size="16" />
        Mis Citaciones
      </button>
      <button
        class="flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-lg transition-all"
        :class="activeTab === 'repositorio'
          ? 'bg-white dark:bg-background text-gray-900 dark:text-white shadow-sm'
          : 'text-gray-500 dark:text-text-muted hover:text-gray-700 dark:hover:text-white'"
        @click="activeTab = 'repositorio'"
      >
        <FileText :size="16" />
        Repositorio Documental
      </button>
    </div>

    <!-- ===== TAB: MIS CITACIONES ===== -->
    <template v-if="activeTab === 'citaciones'">
      <div
        v-for="c in citaciones"
        :key="c.id"
        v-auto-animate
        class="bg-white dark:bg-surface rounded-2xl border border-gray-200 dark:border-surface-light shadow-sm overflow-hidden"
      >
        <div class="p-6">
          <div class="flex items-start justify-between mb-4">
            <h3 class="text-lg font-bold text-gray-900 dark:text-white leading-snug">{{ c.motivo }}</h3>
            <span
              v-if="c.respuesta"
              class="shrink-0 ml-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
              :class="c.respuesta === 'asiste'
                ? 'bg-[#9CB34D]/10 text-[#9CB34D]'
                : 'bg-[#E71506]/10 text-[#E71506]'"
            >
              <component :is="c.respuesta === 'asiste' ? CheckCircle : XCircle" :size="13" />
              {{ c.respuesta === 'asiste' ? 'Asistiré' : 'No Asistiré' }}
            </span>
          </div>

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

          <!-- Action buttons -->
          <div v-if="!c.respuesta" class="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-surface-light">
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
                : 'border-gray-300 text-gray-600 hover:border-[#E71506]/50 hover:text-[#E71506]'"
              @click="handleNoAsistir(c)"
            >
              <XCircle :size="18" />
              No Asistiré
            </button>
          </div>

          <!-- Expand justificación -->
          <div
            v-if="selectedId === c.id && respuestaSeleccionada === 'no-asiste' && !c.respuesta"
            v-auto-animate
            class="mt-4 pt-4 border-t border-gray-100 dark:border-surface-light space-y-3"
          >
            <label class="block text-xs font-semibold text-gray-500 dark:text-text-muted uppercase tracking-wider">
              Motivo de inasistencia <span class="text-[#E71506]">*</span>
            </label>
            <textarea
              v-model="c.justificacion"
              class="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
              rows="3"
              placeholder="Ingrese el motivo normativo de su inasistencia..."
            ></textarea>
            <div class="flex justify-end">
              <button
                class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl transition-all shadow-lg"
                :class="c.justificacion.trim()
                  ? 'bg-primary hover:bg-primary/90 shadow-primary/25'
                  : 'bg-gray-300 cursor-not-allowed'"
                :disabled="!c.justificacion.trim()"
                @click="enviarJustificacion(c)"
              >
                <Send :size="15" />
                Enviar Justificación
              </button>
            </div>
          </div>

          <!-- Confirmación -->
          <div
            v-if="c.respuesta"
            v-auto-animate
            class="mt-4 pt-4 border-t border-gray-100 dark:border-surface-light"
          >
            <div
              class="flex items-center gap-3 p-4 rounded-xl"
              :class="c.respuesta === 'asiste'
                ? 'bg-[#9CB34D]/5 border border-[#9CB34D]/20'
                : 'bg-[#E71506]/5 border border-[#E71506]/20'"
            >
              <component
                :is="c.respuesta === 'asiste' ? CheckCircle : XCircle"
                :size="22"
                :class="c.respuesta === 'asiste' ? 'text-[#9CB34D]' : 'text-[#E71506]'"
              />
              <div>
                <p class="text-sm font-bold" :class="c.respuesta === 'asiste' ? 'text-[#9CB34D]' : 'text-[#E71506]'">
                  {{ c.respuesta === 'asiste' ? 'Asistencia confirmada' : 'Inasistencia registrada' }}
                </p>
                <p v-if="c.respuesta === 'no-asiste' && c.justificacion" class="text-xs text-gray-500 dark:text-text-muted mt-0.5">
                  Motivo: {{ c.justificacion }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        v-if="citaciones.length === 0"
        class="flex flex-col items-center justify-center py-12 text-center bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-surface-light shadow-sm"
      >
        <CalendarDays :size="40" class="text-gray-200 dark:text-surface-light mb-3" />
        <p class="text-sm font-medium text-gray-400 dark:text-text-muted">No tienes citaciones pendientes</p>
      </div>
    </template>

    <!-- ===== TAB: REPOSITORIO DOCUMENTAL ===== -->
    <template v-if="activeTab === 'repositorio'">
      <div class="relative">
        <Search :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          v-model="busquedaDoc"
          type="text"
          class="w-64 rounded-xl border border-gray-200 bg-white pl-9 pr-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          placeholder="Buscar documentos..."
        />
      </div>

      <div class="bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-surface-light shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-gray-50/80 border-b border-gray-100 dark:border-surface-light">
                <th class="text-left px-5 py-4 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">Documento</th>
                <th class="text-left px-5 py-4 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[120px]">Tipo</th>
                <th class="text-center px-5 py-4 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[80px]">Versión</th>
                <th class="text-left px-5 py-4 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[110px]">Emisión</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-50 dark:divide-surface-light">
              <tr
                v-for="d in docsFiltrados"
                :key="d.id"
                class="hover:bg-gray-50/50 dark:hover:bg-surface-light/30 transition-colors"
              >
                <td class="px-5 py-4">
                  <div class="flex items-center gap-3">
                    <div class="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <FileText :size="17" class="text-primary" />
                    </div>
                    <span class="text-gray-900 dark:text-white font-medium text-sm">{{ d.titulo }}</span>
                  </div>
                </td>
                <td class="px-5 py-4">
                  <span class="inline-flex px-2.5 py-1 rounded-lg text-xs font-semibold"
                    :class="{
                      'bg-blue-50 text-blue-700': d.tipo === 'Reglamento',
                      'bg-amber-50 text-amber-700': d.tipo === 'Acta',
                      'bg-purple-50 text-purple-700': d.tipo === 'Informe',
                      'bg-teal-50 text-teal-700': d.tipo === 'Plan',
                      'bg-rose-50 text-rose-700': d.tipo === 'Inventario',
                      'bg-indigo-50 text-indigo-700': d.tipo === 'Convenio',
                    }"
                  >{{ d.tipo }}</span>
                </td>
                <td class="px-5 py-4 text-center text-gray-600 dark:text-text-muted font-medium text-sm">{{ d.version }}</td>
                <td class="px-5 py-4 text-gray-500 dark:text-text-muted text-sm">{{ d.fecha }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          v-if="docsFiltrados.length === 0"
          class="flex flex-col items-center justify-center py-12 text-center"
        >
          <FileText :size="40" class="text-gray-200 dark:text-surface-light mb-3" />
          <p class="text-sm font-medium text-gray-400 dark:text-text-muted">Sin resultados</p>
        </div>
      </div>

      <p class="text-xs text-gray-400 dark:text-text-muted text-center">Acceso de solo lectura · Consulte con Secretaría para solicitar documentos oficiales</p>
    </template>
  </div>
</template>

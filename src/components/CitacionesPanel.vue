<script setup>
import { ref, computed } from 'vue'
import { MapPin, Clock, CalendarDays, Users, Plus, ChevronDown } from 'lucide-vue-next'

const props = defineProps({
  citaciones: { type: Array, default: () => [] },
})

const expandedIds = ref(new Set())

function toggleExpand(id) {
  const next = new Set(expandedIds.value)
  if (next.has(id)) next.delete(id)
  else next.add(id)
  expandedIds.value = next
}

function isExpanded(id) {
  return expandedIds.value.has(id)
}

// ——— NEW CITACION FORM ———
const showForm = ref(false)
const nuevoMotivo = ref('')
const nuevaFecha = ref('')
const nuevaHora = ref('')
const nuevoLugar = ref('')
const nuevaTenida = ref('Ordinaria')

function crearCitacion() {
  if (!nuevoMotivo.value.trim() || !nuevaFecha.value || !nuevaHora.value) return

  // Crea 25 respuestas ficticias para la demo
  const nombres = [
    'Juan Pérez', 'María González', 'Carlos Soto', 'Ana Rojas', 'Pedro Muñoz',
    'Luisa Fernández', 'Diego Castro', 'Rosa Martínez', 'Miguel Ángel', 'Sofía Reyes',
    'Andrés Vega', 'Carolina Ibáñez', 'Felipe Torres', 'Valentina Soto', 'Nicolás Pizarro',
    'Francisca Díaz', 'Matías López', 'Constanza Ruiz', 'Benjamín Flores', 'Isidora Morales',
    'Tomás Castillo', 'Emilia Vargas', 'Gabriel Rivas', 'Amanda Peña', 'Joaquín Navarro',
  ]

  const nueva = {
    id: Date.now(),
    motivo: nuevoMotivo.value.trim(),
    fecha: nuevaFecha.value,
    hora: nuevaHora.value,
    lugar: nuevoLugar.value.trim() || 'Cuartel Central',
    tenida: nuevaTenida.value,
    activa: true,
    confirmados: 0,
    total: 25,
    respuestas: nombres.map((n) => ({ nombre: n, estado: 'pendiente' })),
  }

  props.citaciones.push(nueva)

  // Reset form
  nuevoMotivo.value = ''
  nuevaFecha.value = ''
  nuevaHora.value = ''
  nuevoLugar.value = ''
  nuevaTenida.value = 'Ordinaria'
  showForm.value = false
}

// ——— QUORUM COMPUTED ———
const quorumMinimo = 0.5 // 50% + 1

function calcStats(citacion) {
  const total = citacion.total
  const confirmados = citacion.respuestas.filter((r) => r.estado === 'asiste').length
  const inasistencias = citacion.respuestas.filter((r) => r.estado === 'no-asiste').length
  const pendientes = citacion.respuestas.filter((r) => r.estado === 'pendiente').length
  const requeridos = Math.ceil(total * quorumMinimo) + 1
  const cumple = confirmados >= requeridos

  return { total, confirmados, inasistencias, pendientes, requeridos, cumple }
}

function progressStyle(percent) {
  return { width: Math.min(percent, 100) + '%' }
}
</script>

<template>
  <div class="space-y-6">
    <!-- New citacion button -->
    <div class="flex justify-end">
      <button
        class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary/90 rounded-xl shadow-lg shadow-primary/25 transition-all"
        @click="showForm = !showForm"
      >
        <Plus :size="16" />
        Nueva Citación
      </button>
    </div>

    <!-- New citacion form -->
    <div
      v-if="showForm"
      v-auto-animate
      class="bg-white dark:bg-surface rounded-2xl border border-gray-200 dark:border-surface-light shadow-sm p-6"
    >
      <h3 class="text-sm font-bold text-gray-800 dark:text-white mb-4">Nueva Citación Oficial</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label class="block text-xs font-medium text-gray-500 dark:text-text-muted mb-1">Motivo *</label>
          <input
            v-model="nuevoMotivo"
            type="text"
            class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            placeholder="Ej: Asamblea Extraordinaria"
          />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-500 dark:text-text-muted mb-1">Fecha *</label>
          <input
            v-model="nuevaFecha"
            type="date"
            class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-500 dark:text-text-muted mb-1">Hora *</label>
          <input
            v-model="nuevaHora"
            type="time"
            class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-500 dark:text-text-muted mb-1">Lugar</label>
          <input
            v-model="nuevoLugar"
            type="text"
            class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            placeholder="Cuartel Central"
          />
        </div>
        <div>
          <label class="block text-xs font-medium text-gray-500 dark:text-text-muted mb-1">Tenida Exigida</label>
          <select
            v-model="nuevaTenida"
            class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-white"
          >
            <option>Ordinaria</option>
            <option>Deportiva</option>
            <option>Formal</option>
            <option>De Gala</option>
            <option>De Foco</option>
          </select>
        </div>
        <div class="flex items-end">
          <button
            class="w-full px-5 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary/90 rounded-xl transition-all"
            @click="crearCitacion"
          >
            <Plus :size="16" style="display:inline;margin-right:4px;vertical-align:middle;" />
            Crear Citación
          </button>
        </div>
      </div>
    </div>

    <!-- Citaciones activas -->
    <template v-if="citaciones.length > 0">
      <div
        v-for="c in citaciones.filter(c => c.activa)"
        :key="c.id"
        class="bg-white dark:bg-surface rounded-2xl border border-gray-200 dark:border-surface-light shadow-sm overflow-hidden"
      >
        <!-- Header (clickable) -->
        <button
          class="w-full flex items-center justify-between px-6 py-4 bg-gray-50/50 dark:bg-surface-light/50 hover:bg-gray-100/50 dark:hover:bg-surface-light transition-colors text-left"
          @click="toggleExpand(c.id)"
        >
          <div class="min-w-0">
            <h3 class="text-base font-bold text-gray-900 dark:text-white">{{ c.motivo }}</h3>
            <div class="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs text-gray-500 dark:text-text-muted">
              <span class="flex items-center gap-1.5">
                <CalendarDays :size="13" class="text-gray-400 dark:text-text-muted" />
                {{ c.fecha }}
              </span>
              <span class="flex items-center gap-1.5">
                <Clock :size="13" class="text-gray-400 dark:text-text-muted" />
                {{ c.hora }} hrs
              </span>
              <span class="flex items-center gap-1.5">
                <MapPin :size="13" class="text-gray-400 dark:text-text-muted" />
                {{ c.lugar }}
              </span>
              <span class="flex items-center gap-1.5">
                <Users :size="13" class="text-gray-400 dark:text-text-muted" />
                {{ c.tenida }}
              </span>
            </div>
          </div>
          <ChevronDown
            :size="18"
            class="shrink-0 ml-3 text-gray-400 dark:text-text-muted transition-transform duration-200"
            :class="isExpanded(c.id) ? 'rotate-180' : ''"
          />
        </button>

        <!-- Detail (collapsible) -->
        <div v-show="isExpanded(c.id)" v-auto-animate class="px-6 py-5">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
            <!-- Confirmados -->
            <div class="bg-[#9CB34D]/5 rounded-xl border border-[#9CB34D]/20 p-4">
              <p class="text-xs font-semibold uppercase tracking-wider" style="color:#9CB34D;">Confirmados</p>
              <p class="text-2xl font-bold mt-1" style="color:#9CB34D;">{{ calcStats(c).confirmados }}</p>
              <p class="text-xs text-gray-400 dark:text-text-muted mt-0.5">de {{ c.total }}</p>
            </div>
            <!-- Inasistencias -->
            <div class="bg-[#E71506]/5 rounded-xl border border-[#E71506]/20 p-4">
              <p class="text-xs font-semibold uppercase tracking-wider" style="color:#E71506;">Inasistencias</p>
              <p class="text-2xl font-bold mt-1" style="color:#E71506;">{{ calcStats(c).inasistencias }}</p>
              <p class="text-xs text-gray-400 dark:text-text-muted mt-0.5">de {{ c.total }}</p>
            </div>
            <!-- Pendientes -->
            <div class="bg-gray-50 dark:bg-surface-light rounded-xl border border-gray-200 dark:border-surface-light p-4">
              <p class="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-text-muted">Pendientes</p>
              <p class="text-2xl font-bold mt-1 text-gray-600 dark:text-text-muted">{{ calcStats(c).pendientes }}</p>
              <p class="text-xs text-gray-400 dark:text-text-muted mt-0.5">faltan {{ calcStats(c).pendientes }} respuestas</p>
            </div>
          </div>

          <!-- Progress bars -->
          <div class="space-y-3">
            <div>
              <div class="flex items-center justify-between text-xs mb-1.5">
                <span class="font-semibold text-gray-600 dark:text-text-muted">Quórum</span>
                <span class="text-gray-400 dark:text-text-muted">
                  {{ calcStats(c).confirmados }} confirmados · mínimo {{ calcStats(c).requeridos }}
                </span>
              </div>
              <div class="h-3 bg-gray-100 dark:bg-surface-light rounded-full overflow-hidden flex">
                <div
                  class="h-full transition-all duration-700"
                  :style="progressStyle((calcStats(c).confirmados / c.total) * 100)"
                  :class="calcStats(c).cumple ? 'bg-[#9CB34D]' : 'bg-amber-400'"
                ></div>
              </div>
              <p
                class="text-xs font-semibold mt-1"
                :class="calcStats(c).cumple ? 'text-[#9CB34D]' : 'text-amber-500'"
              >
                {{ calcStats(c).cumple ? '✓ Quórum alcanzado' : '⚠ Aún no se alcanza el quórum mínimo' }}
              </p>
            </div>

            <div>
              <div class="flex items-center justify-between text-xs mb-1.5">
                <span class="font-semibold text-gray-600 dark:text-text-muted">Inasistencia</span>
                <span class="text-gray-400 dark:text-text-muted">{{ calcStats(c).inasistencias }} de {{ c.total }}</span>
              </div>
              <div class="h-2 bg-gray-100 dark:bg-surface-light rounded-full overflow-hidden">
                <div
                  class="h-full bg-[#E71506] rounded-full transition-all duration-700"
                  :style="progressStyle((calcStats(c).inasistencias / c.total) * 100)"
                ></div>
              </div>
            </div>
          </div>

          <!-- Attendance table -->
          <div class="mt-5">
            <div class="text-xs font-semibold text-gray-400 dark:text-text-muted uppercase tracking-wider mb-2">Detalle de Respuestas</div>
            <div class="overflow-x-auto">
              <table class="w-full text-sm">
                <thead>
                  <tr class="bg-gray-50/80 dark:bg-surface-light/80 border-b border-gray-100 dark:border-surface-light">
                    <th class="text-left px-3 py-2 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">Voluntario</th>
                    <th class="text-left px-3 py-2 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[110px]">Estado</th>
                    <th class="text-left px-3 py-2 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">Justificación</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-50 dark:divide-surface-light">
                  <tr
                    v-for="r in c.respuestas"
                    :key="r.nombre"
                    class="hover:bg-gray-50/30 dark:hover:bg-surface-light/30 transition-colors"
                  >
                    <td class="px-3 py-2.5 text-gray-700 dark:text-white text-sm">{{ r.nombre }}</td>
                    <td class="px-3 py-2.5">
                      <span
                        class="inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-semibold"
                        :class="{
                          'bg-[#9CB34D]/10 text-[#9CB34D]': r.estado === 'asiste',
                          'bg-[#E71506]/10 text-[#E71506]': r.estado === 'no-asiste',
                          'bg-gray-100 dark:bg-surface-light text-gray-500 dark:text-text-muted': r.estado === 'pendiente',
                        }"
                      >
                        {{ r.estado === 'asiste' ? 'Asiste' : r.estado === 'no-asiste' ? 'No asiste' : 'Pendiente' }}
                      </span>
                    </td>
                    <td class="px-3 py-2.5 text-gray-400 dark:text-text-muted text-xs italic">{{ r.justificacion || '-' }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </template>

    <!-- Empty state -->
    <div
      v-else
      class="flex flex-col items-center justify-center py-12 text-center bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-surface-light shadow-sm"
    >
      <CalendarDays :size="40" class="text-gray-200 dark:text-text-muted mb-3" />
      <p class="text-sm font-medium text-gray-400 dark:text-text-muted">No hay citaciones activas</p>
      <p class="text-xs text-gray-300 dark:text-text-muted mt-1">Cree una nueva citación para comenzar</p>
    </div>
  </div>
</template>

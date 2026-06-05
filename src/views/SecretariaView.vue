<script setup>
import { ref, computed } from 'vue'
import {
  FileText, Download, Search, Plus, CalendarDays, FileEdit,
} from 'lucide-vue-next'
import EditorActas from '@/components/EditorActas.vue'
import CitacionesPanel from '@/components/CitacionesPanel.vue'
import VistaVoluntarioCitacion from '@/components/VistaVoluntarioCitacion.vue'

const activeTab = ref('documental')

// ——— GESTIÓN DOCUMENTAL ———
const busqueda = ref('')

const documentos = ref([
  { id: 1, titulo: 'Reglamento Interno 2026', tipo: 'Reglamento', version: '2.1', fecha: '2026-01-15' },
  { id: 2, titulo: 'Acta Asamblea Mayo', tipo: 'Acta', version: '1.0', fecha: '2026-05-20' },
  { id: 3, titulo: 'Informe Financiero Q1', tipo: 'Informe', version: '3.0', fecha: '2026-04-10' },
  { id: 4, titulo: 'Plan de Capacitación Anual', tipo: 'Plan', version: '1.2', fecha: '2026-03-01' },
  { id: 5, titulo: 'Inventario de Equipos', tipo: 'Inventario', version: '4.0', fecha: '2026-02-28' },
  { id: 6, titulo: 'Convenio Municipal 2026', tipo: 'Convenio', version: '1.0', fecha: '2026-01-31' },
  { id: 7, titulo: 'Acta Sesión Ordinaria Junio', tipo: 'Acta', version: '1.0', fecha: '2026-06-10' },
  { id: 8, titulo: 'Manual de Procedimientos', tipo: 'Reglamento', version: '5.2', fecha: '2026-05-01' },
])

const docsFiltrados = computed(() => {
  if (!busqueda.value.trim()) return documentos.value
  const q = busqueda.value.toLowerCase()
  return documentos.value.filter(
    (d) => d.titulo.toLowerCase().includes(q) || d.tipo.toLowerCase().includes(q)
  )
})

// ——— CITACIONES OFICIALES ———
const citaciones = ref([
  {
    id: 1,
    motivo: 'Asamblea General Ordinaria',
    fecha: '2026-06-15',
    hora: '19:00',
    lugar: 'Cuartel Central — Sala de Reuniones',
    tenida: 'Ordinaria',
    activa: true,
    confirmados: 12,
    total: 25,
    respuestas: [
      { nombre: 'Juan Pérez', estado: 'asiste' },
      { nombre: 'María González', estado: 'asiste' },
      { nombre: 'Carlos Soto', estado: 'no-asiste', justificacion: 'Feriado legal' },
      { nombre: 'Ana Rojas', estado: 'asiste' },
      { nombre: 'Pedro Muñoz', estado: 'no-asiste', justificacion: 'Enfermedad' },
      { nombre: 'Luisa Fernández', estado: 'asiste' },
      { nombre: 'Diego Castro', estado: 'pendiente' },
      { nombre: 'Rosa Martínez', estado: 'asiste' },
      { nombre: 'Miguel Ángel', estado: 'pendiente' },
      { nombre: 'Sofía Reyes', estado: 'no-asiste', justificacion: 'Motivos personales' },
      { nombre: 'Andrés Vega', estado: 'asiste' },
      { nombre: 'Carolina Ibáñez', estado: 'pendiente' },
      { nombre: 'Felipe Torres', estado: 'asiste' },
      { nombre: 'Valentina Soto', estado: 'pendiente' },
      { nombre: 'Nicolás Pizarro', estado: 'asiste' },
      { nombre: 'Francisca Díaz', estado: 'pendiente' },
      { nombre: 'Matías López', estado: 'asiste' },
      { nombre: 'Constanza Ruiz', estado: 'no-asiste', justificacion: 'Viaje programado' },
      { nombre: 'Benjamín Flores', estado: 'asiste' },
      { nombre: 'Isidora Morales', estado: 'pendiente' },
      { nombre: 'Tomás Castillo', estado: 'asiste' },
      { nombre: 'Emilia Vargas', estado: 'pendiente' },
      { nombre: 'Gabriel Rivas', estado: 'pendiente' },
      { nombre: 'Amanda Peña', estado: 'asiste' },
      { nombre: 'Joaquín Navarro', estado: 'pendiente' },
    ],
  },
  {
    id: 2,
    motivo: 'Capacitación en Primeros Auxilios',
    fecha: '2026-06-18',
    hora: '10:00',
    lugar: 'Academia de Bomberos — Aula 3',
    tenida: 'Deportiva',
    activa: true,
    confirmados: 8,
    total: 25,
    respuestas: [
      { nombre: 'Juan Pérez', estado: 'asiste' },
      { nombre: 'María González', estado: 'pendiente' },
      { nombre: 'Carlos Soto', estado: 'asiste' },
      { nombre: 'Ana Rojas', estado: 'no-asiste', justificacion: 'Turno laboral' },
      { nombre: 'Pedro Muñoz', estado: 'asiste' },
      { nombre: 'Luisa Fernández', estado: 'pendiente' },
      { nombre: 'Diego Castro', estado: 'asiste' },
      { nombre: 'Rosa Martínez', estado: 'pendiente' },
      { nombre: 'Miguel Ángel', estado: 'asiste' },
      { nombre: 'Sofía Reyes', estado: 'pendiente' },
      { nombre: 'Andrés Vega', estado: 'asiste' },
      { nombre: 'Carolina Ibáñez', estado: 'pendiente' },
      { nombre: 'Felipe Torres', estado: 'pendiente' },
      { nombre: 'Valentina Soto', estado: 'asiste' },
      { nombre: 'Nicolás Pizarro', estado: 'pendiente' },
      { nombre: 'Francisca Díaz', estado: 'asiste' },
      { nombre: 'Matías López', estado: 'pendiente' },
      { nombre: 'Constanza Ruiz', estado: 'pendiente' },
      { nombre: 'Benjamín Flores', estado: 'pendiente' },
      { nombre: 'Isidora Morales', estado: 'pendiente' },
      { nombre: 'Tomás Castillo', estado: 'pendiente' },
      { nombre: 'Emilia Vargas', estado: 'pendiente' },
      { nombre: 'Gabriel Rivas', estado: 'pendiente' },
      { nombre: 'Amanda Peña', estado: 'pendiente' },
      { nombre: 'Joaquín Navarro', estado: 'pendiente' },
    ],
  },
])

const citacionesActivas = computed(() => citaciones.value.filter((c) => c.activa))

// ——— MODAL ACTAS ———
const showEditorActas = ref(false)

// ——— VOLUNTEER VIEW ———
const showVoluntarioView = ref(false)
const voluntarioRespuesta = ref(null)

function handleVoluntarioConfirm(respuesta) {
  voluntarioRespuesta.value = respuesta
  showVoluntarioView.value = false
}
</script>

<template>
  <div v-auto-animate class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Secretaría</h1>
        <p class="text-sm text-gray-400 dark:text-text-muted mt-1">Gestión documental y control de citaciones</p>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex items-center gap-1 bg-gray-100 dark:bg-surface-light rounded-xl p-0.5 w-fit">
      <button
        class="flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-lg transition-all"
        :class="activeTab === 'documental'
          ? 'bg-white dark:bg-background text-gray-900 dark:text-white shadow-sm'
          : 'text-gray-500 dark:text-text-muted hover:text-gray-700 dark:hover:text-white'"
        @click="activeTab = 'documental'"
      >
        <FileText :size="16" />
        Gestión Documental
      </button>
      <button
        class="flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-lg transition-all"
        :class="activeTab === 'citaciones'
          ? 'bg-white dark:bg-background text-gray-900 dark:text-white shadow-sm'
          : 'text-gray-500 dark:text-text-muted hover:text-gray-700 dark:hover:text-white'"
        @click="activeTab = 'citaciones'"
      >
        <CalendarDays :size="16" />
        Citaciones oficiales
      </button>
    </div>

    <!-- ===== TAB: GESTIÓN DOCUMENTAL ===== -->
    <template v-if="activeTab === 'documental'">
      <!-- Actions row -->
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="relative">
          <Search :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            v-model="busqueda"
            type="text"
            class="w-64 rounded-xl border border-gray-200 bg-gray-50 pl-9 pr-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
            placeholder="Buscar documentos..."
          />
        </div>
        <button
          class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary/90 rounded-xl shadow-lg shadow-primary/25 transition-all"
          @click="showEditorActas = true"
        >
          <FileEdit :size="16" />
          Redactar Acta
        </button>
      </div>

      <!-- Document table -->
      <div class="bg-white dark:bg-surface rounded-2xl border border-gray-100 dark:border-surface-light shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-gray-50/80 border-b border-gray-100 dark:border-surface-light">
                <th class="text-left px-5 py-4 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">Documento</th>
                <th class="text-left px-5 py-4 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[120px]">Tipo</th>
                <th class="text-center px-5 py-4 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[80px]">Versión</th>
                <th class="text-left px-5 py-4 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[110px]">Emisión</th>
                <th class="text-center px-5 py-4 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[100px]">Acción</th>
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
                  <span
                    class="inline-flex px-2.5 py-1 rounded-lg text-xs font-semibold"
                    :class="{
                      'bg-blue-50 text-blue-700': d.tipo === 'Reglamento',
                      'bg-amber-50 text-amber-700': d.tipo === 'Acta',
                      'bg-purple-50 text-purple-700': d.tipo === 'Informe',
                      'bg-teal-50 text-teal-700': d.tipo === 'Plan',
                      'bg-rose-50 text-rose-700': d.tipo === 'Inventario',
                      'bg-indigo-50 text-indigo-700': d.tipo === 'Convenio',
                    }"
                  >
                    {{ d.tipo }}
                  </span>
                </td>
                <td class="px-5 py-4 text-center text-gray-600 dark:text-text-muted font-medium text-sm">{{ d.version }}</td>
                <td class="px-5 py-4 text-gray-500 dark:text-text-muted text-sm">{{ d.fecha }}</td>
                <td class="px-5 py-4 text-center">
                  <button
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-accent hover:text-white hover:bg-accent rounded-lg border border-accent/30 hover:border-accent transition-all"
                  >
                    <Download :size="13" />
                    PDF
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty state -->
        <div
          v-if="docsFiltrados.length === 0"
          class="flex flex-col items-center justify-center py-12 text-center"
        >
          <FileText :size="40" class="text-gray-200 dark:text-surface-light mb-3" />
          <p class="text-sm font-medium text-gray-400 dark:text-text-muted">Sin resultados</p>
          <p class="text-xs text-gray-300 dark:text-text-muted/60 mt-1">Intente con otro término de búsqueda</p>
        </div>
      </div>
    </template>

    <!-- ===== TAB: CITACIONES OFICIALES ===== -->
    <template v-if="activeTab === 'citaciones'">
      <!-- Toggle volunteer view -->
      <div class="flex items-center justify-end">
        <button
          class="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-xl border transition-all"
          :class="showVoluntarioView
            ? 'bg-primary/10 text-primary border-primary/30'
            : 'bg-white dark:bg-surface text-gray-600 dark:text-text-muted border-gray-200 dark:border-surface-light hover:border-gray-300 dark:hover:border-surface-light'"
          @click="showVoluntarioView = !showVoluntarioView"
        >
          <Eye :size="16" />
          {{ showVoluntarioView ? 'Vista Administrativa' : 'Vista Voluntario' }}
        </button>
      </div>

      <template v-if="!showVoluntarioView">
        <CitacionesPanel :citaciones="citaciones" />
      </template>

      <template v-else>
        <VistaVoluntarioCitacion
          :citaciones="citacionesActivas"
          @confirmar="handleVoluntarioConfirm"
        />
      </template>
    </template>

    <!-- ===== EDITOR ACTAS MODAL ===== -->
    <EditorActas
      :show="showEditorActas"
      @close="showEditorActas = false"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { MapPin, Clock, CalendarDays, X, Check } from 'lucide-vue-next'

const citaciones = ref([
  {
    id: 1,
    motivo: 'Asamblea General Ordinaria',
    fecha: '2026-06-15',
    hora: '19:00',
    lugar: 'Cuartel Central - Sala de Reuniones',
    respuesta: null,
    justificacion: '',
  },
  {
    id: 2,
    motivo: 'Capacitacion en Primeros Auxilios',
    fecha: '2026-06-18',
    hora: '10:00',
    lugar: 'Academia de Bomberos - Aula 3',
    respuesta: null,
    justificacion: '',
  },
  {
    id: 3,
    motivo: 'Revision de Equipamiento Anual',
    fecha: '2026-06-22',
    hora: '14:30',
    lugar: 'Cuartel Central - Patio de Maniobras',
    respuesta: null,
    justificacion: '',
  },
  {
    id: 4,
    motivo: 'Reunion de Oficiales',
    fecha: '2026-06-25',
    hora: '18:00',
    lugar: 'Cuartel Central - Comandancia',
    respuesta: null,
    justificacion: '',
  },
])

function responder(citacion, respuesta) {
  citacion.respuesta = respuesta
  if (respuesta === 'asiste') {
    citacion.justificacion = ''
  }
}
</script>

<template>
  <div v-auto-animate class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold text-gray-900">Citaciones</h1>
      <p class="text-sm text-gray-500 mt-1">Citaciones y convocatorias pendientes</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div
        v-for="c in citaciones"
        :key="c.id"
        class="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow duration-200"
      >
        <div class="flex items-start justify-between mb-4">
          <h3 class="text-base font-semibold text-gray-900 leading-snug">{{ c.motivo }}</h3>
          <span
            v-if="c.respuesta"
            class="shrink-0 ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
            :class="c.respuesta === 'asiste'
              ? 'bg-green-50 text-green-700'
              : 'bg-red-50 text-red-700'"
          >
            {{ c.respuesta === 'asiste' ? 'Confirmado' : 'No Asistira' }}
          </span>
        </div>

        <div class="space-y-2 mb-5">
          <div class="flex items-center gap-2.5 text-sm text-gray-600">
            <CalendarDays :size="16" class="text-gray-400 shrink-0" />
            <span>{{ c.fecha }}</span>
          </div>
          <div class="flex items-center gap-2.5 text-sm text-gray-600">
            <Clock :size="16" class="text-gray-400 shrink-0" />
            <span>{{ c.hora }} hrs</span>
          </div>
          <div class="flex items-center gap-2.5 text-sm text-gray-600">
            <MapPin :size="16" class="text-gray-400 shrink-0" />
            <span>{{ c.lugar }}</span>
          </div>
        </div>

        <div v-if="!c.respuesta" class="flex items-center gap-3 pt-2 border-t border-gray-100">
          <button
            class="flex items-center gap-1.5 px-4 py-2 bg-green-50 text-green-700 text-sm font-medium rounded-lg hover:bg-green-100 transition-colors"
            @click="responder(c, 'asiste')"
          >
            <Check :size="16" />
            Asiste
          </button>
          <button
            class="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-700 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors"
            @click="responder(c, 'no-asiste')"
          >
            <X :size="16" />
            No Asiste
          </button>
        </div>

        <div v-if="c.respuesta && c.respuesta === 'no-asiste'" v-auto-animate class="mt-3">
          <label class="block text-xs font-medium text-gray-500 mb-1.5">Justificacion</label>
          <textarea
            v-model="c.justificacion"
            class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-shadow resize-none"
            rows="2"
            placeholder="Indique el motivo de su inasistencia..."
          ></textarea>
        </div>
      </div>
    </div>
  </div>
</template>

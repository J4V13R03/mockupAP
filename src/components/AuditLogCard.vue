<script setup>
import { ref } from 'vue'
import { Shield, ShieldAlert, ArrowRight } from 'lucide-vue-next'

const showEmpty = ref(false) // toggle to demo empty state

const auditEntries = ref([
  {
    id: 1,
    timestamp: '15 Jun 2026, 14:30',
    usuario: 'Comandante Pérez',
    accion: 'Inicio de sesión',
    detalle: 'Acceso al panel de administración',
  },
  {
    id: 2,
    timestamp: '15 Jun 2026, 13:15',
    usuario: 'Tesorero Muñoz',
    accion: 'Registro de egreso',
    detalle: 'Monto: $320.000 — Proveedor: Materiales contra incendios',
  },
  {
    id: 3,
    timestamp: '14 Jun 2026, 11:00',
    usuario: 'Secretaria Rojas',
    accion: 'Modificación de citación',
    detalle: 'Cambio de fecha: 18 Jun → 20 Jun',
  },
  {
    id: 4,
    timestamp: '13 Jun 2026, 18:45',
    usuario: 'Comandante Pérez',
    accion: 'Cierre mensual',
    detalle: 'Periodo Mayo 2026 cerrado correctamente',
  },
  {
    id: 5,
    timestamp: '13 Jun 2026, 10:20',
    usuario: 'Tesorero Muñoz',
    accion: 'Registro de ingreso',
    detalle: 'Monto: $450.000 — Cuota social socio #1234',
  },
  {
    id: 6,
    timestamp: '12 Jun 2026, 16:00',
    usuario: 'Secretaria Rojas',
    accion: 'Confirmación de asistencia',
    detalle: 'Voluntario: García — Asiste a Asamblea General',
  },
  {
    id: 7,
    timestamp: '12 Jun 2026, 08:00',
    usuario: 'Administrador',
    accion: 'Actualización de quórum',
    detalle: 'Sistema: Recálculo automático de quórum',
  },
])

const displayEntries = auditEntries
</script>

<template>
  <div
    class="bg-white dark:bg-[#221E1A] rounded-xl border border-gray-200 dark:border-[#3B3934] shadow-sm hover:shadow-md transition-shadow duration-200"
  >
    <!-- Header -->
    <div class="flex items-center gap-3 px-6 pt-6 pb-4">
      <div class="w-9 h-9 rounded-xl bg-[#E71506]/10 flex items-center justify-center shrink-0">
        <Shield :size="18" class="text-[#E71506]" />
      </div>
      <div>
        <h3 class="text-base font-semibold text-gray-900 dark:text-white">Bitácora de Auditoría</h3>
        <p class="text-xs text-gray-400 dark:text-text-muted">Traza inmutable de actividades del sistema</p>
      </div>
    </div>

    <!-- Empty state -->
    <div
      v-if="showEmpty"
      class="flex flex-col items-center justify-center py-16 px-6"
    >
      <ShieldAlert :size="48" color="#B5AF9D" />
      <p class="mt-4 text-sm font-medium" style="color: #B5AF9D">
        No hay registros de auditoría recientes
      </p>
      <p class="mt-1 text-xs" style="color: #B5AF9D">
        Los eventos aparecerán a medida que se realicen acciones en el sistema
      </p>
    </div>

    <!-- Table -->
    <div v-else class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead>
          <tr class="border-y border-gray-100 dark:border-surface-light bg-gray-50/50">
            <th class="text-left px-6 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[150px]">
              Timestamp
            </th>
            <th class="text-left px-6 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[170px]">
              Usuario
            </th>
            <th class="text-left px-6 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[160px]">
              Acción
            </th>
            <th class="text-left px-6 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">
              Detalle
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-50 dark:divide-surface-light">
          <tr
            v-for="entry in displayEntries"
            :key="entry.id"
            class="bg-white dark:bg-transparent"
          >
            <td class="px-6 py-3.5 text-gray-500 dark:text-text-muted text-[13px] tabular-nums whitespace-nowrap font-medium">
              {{ entry.timestamp }}
            </td>
            <td class="px-6 py-3.5">
              <span class="text-gray-800 dark:text-white font-medium text-[13px]">{{ entry.usuario }}</span>
            </td>
            <td class="px-6 py-3.5">
              <span
                class="inline-flex px-2.5 py-0.5 rounded-md text-[12px] font-medium"
                :class="
                  entry.accion.includes('egreso') || entry.accion.includes('Egreso')
                    ? 'bg-[#E71506]/10 text-[#E71506]'
                    : entry.accion.includes('ingreso') || entry.accion.includes('Ingreso')
                      ? 'bg-[#9CB34D]/10 text-[#9CB34D]'
                      : 'bg-blue-50 text-blue-700'
                "
              >
                {{ entry.accion }}
              </span>
            </td>
            <td class="px-6 py-3.5 text-gray-500 dark:text-text-muted text-[13px]">{{ entry.detalle }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Footer link -->
    <div class="px-6 py-4 border-t border-gray-100 dark:border-surface-light">
      <button
        class="inline-flex items-center gap-2 text-sm font-medium transition-colors"
        style="color: #9CA3AF"
      >
        Ver bitácora completa
        <ArrowRight :size="14" />
      </button>
    </div>
  </div>
</template>

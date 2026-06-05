<script setup>
import { ref } from 'vue'
import { X, Lock, AlertTriangle, ShieldAlert } from 'lucide-vue-next'

defineProps({
  show: { type: Boolean, default: false },
  mes: { type: String, default: '' },
  anio: { type: [String, Number], default: '' },
})

const emit = defineEmits(['close', 'confirmar'])

const paso = ref(1) // 1 = primera confirmacion, 2 = confirmacion final

function reiniciar() {
  paso.value = 1
}

function cerrar() {
  reiniciar()
  emit('close')
}

function irPaso2() {
  paso.value = 2
}

function volverPaso1() {
  paso.value = 1
}

function confirmarCierre() {
  emit('confirmar')
  reiniciar()
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        @click="cerrar"
      ></div>

      <!-- Step 1: First Confirmation -->
      <div
        v-if="paso === 1"
        v-auto-animate
        class="relative w-full max-w-md bg-white dark:bg-surface rounded-2xl shadow-2xl shadow-black/20 overflow-hidden"
      >
        <div class="px-8 pt-8 pb-2">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-2xl bg-yellow-50 dark:bg-yellow-900/30 flex items-center justify-center shrink-0">
              <AlertTriangle :size="24" class="text-yellow-600" />
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Cerrar Mes Contable</h3>
              <p class="text-sm text-gray-500 dark:text-text-muted mt-1">
                Está por cerrar el mes de <strong class="text-gray-700 dark:text-white">{{ mes }} {{ anio }}</strong>.
              </p>
            </div>
            <button
              class="p-1.5 text-gray-400 dark:text-text-muted hover:text-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-surface-light transition-colors shrink-0"
              @click="cerrar"
            >
              <X :size="18" />
            </button>
          </div>
        </div>

        <div class="px-8 py-4">
          <div class="bg-yellow-50 dark:bg-yellow-900/30 rounded-xl p-4 text-sm text-yellow-800 dark:text-yellow-200 leading-relaxed">
            <p class="font-medium mb-1">¿Qué sucede al cerrar el mes?</p>
            <ul class="space-y-1 text-yellow-700 dark:text-yellow-200">
              <li class="flex items-start gap-2">
                <span class="mt-1.5 w-1 h-1 rounded-full bg-yellow-500 shrink-0"></span>
                <span>Se bloquea la creación de nuevos registros</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="mt-1.5 w-1 h-1 rounded-full bg-yellow-500 shrink-0"></span>
                <span>Se fija el saldo final del período</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="mt-1.5 w-1 h-1 rounded-full bg-yellow-500 shrink-0"></span>
                <span>Se habilita la generación del acta contable definitiva</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="flex items-center justify-end gap-3 px-8 py-5 border-t border-gray-100 dark:border-surface-light bg-gray-50/50 dark:bg-surface-light/50">
          <button
            class="px-5 py-2.5 text-sm font-medium text-gray-600 dark:text-text-muted bg-white dark:bg-surface border border-gray-200 dark:border-surface-light rounded-xl hover:bg-gray-50 dark:hover:bg-surface-light transition-colors"
            @click="cerrar"
          >
            Cancelar
          </button>
          <button
            class="px-5 py-2.5 text-sm font-semibold text-white rounded-xl transition-all shadow-lg"
            style="background-color: #E71506; box-shadow: 0 4px 14px rgba(231, 21, 6, 0.3);"
            @click="irPaso2"
          >
            Sí, continuar con el cierre
          </button>
        </div>
      </div>

      <!-- Step 2: Final Confirmation (dramatic) -->
      <div
        v-if="paso === 2"
        v-auto-animate
        class="relative w-full max-w-md bg-white dark:bg-surface rounded-2xl shadow-2xl shadow-black/20 overflow-hidden"
      >
        <div class="absolute top-0 left-0 right-0 h-1" style="background-color: #E71506;"></div>

        <div class="px-8 pt-8 pb-2">
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style="background-color: rgba(231, 21, 6, 0.1);"
            >
              <ShieldAlert :size="24" class="text-[#E71506]" />
            </div>
            <div class="flex-1 min-w-0">
              <h3 class="text-lg font-semibold text-gray-900" style="color: #E71506;">
                Confirmación Final
              </h3>
              <p class="text-sm text-gray-500 dark:text-text-muted mt-1">
                ¿Está <strong>completamente seguro</strong> de cerrar
                <strong class="text-gray-700 dark:text-white">{{ mes }} {{ anio }}</strong>?
              </p>
            </div>
            <button
              class="p-1.5 text-gray-400 dark:text-text-muted hover:text-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-surface-light transition-colors shrink-0"
              @click="cerrar"
            >
              <X :size="18" />
            </button>
          </div>
        </div>

        <div class="px-8 py-4">
          <div class="rounded-xl p-4 text-sm leading-relaxed border"
            style="background-color: rgba(231, 21, 6, 0.05); border-color: rgba(231, 21, 6, 0.15);">
            <p class="font-medium mb-1" style="color: #E71506;">
              ⚠️ Esta acción no se puede deshacer
            </p>
            <p class="text-gray-600 dark:text-text-muted">
              Una vez confirmado, el mes <strong>{{ mes }} {{ anio }}</strong> quedará cerrado
              y no podrá registrar nuevas transacciones en este período.
              El saldo final quedará fijado para la contabilidad.
            </p>
          </div>

          <div class="mt-4 flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-surface-light border border-gray-100 dark:border-surface-light">
            <Lock :size="18" class="text-gray-400 dark:text-text-muted shrink-0" />
            <div>
              <p class="text-xs font-medium text-gray-700 dark:text-white">Mes a cerrar</p>
              <p class="text-sm font-bold text-gray-900 dark:text-white">{{ mes }} {{ anio }}</p>
            </div>
          </div>
        </div>

        <div class="flex items-center justify-between gap-3 px-8 py-5 border-t border-gray-100 dark:border-surface-light bg-gray-50/50 dark:bg-surface-light/50">
          <button
            class="px-5 py-2.5 text-sm font-medium text-gray-400 dark:text-text-muted bg-white dark:bg-surface border border-gray-200 dark:border-surface-light rounded-xl transition-colors"
            @click="cerrar"
          >
            Cancelar
          </button>
          <button
            class="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white rounded-xl transition-all shadow-lg"
            style="background-color: #E71506; box-shadow: 0 4px 14px rgba(231, 21, 6, 0.3);"
            @click="confirmarCierre"
          >
            <Lock :size="16" />
            Cerrar Mes — {{ mes }} {{ anio }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

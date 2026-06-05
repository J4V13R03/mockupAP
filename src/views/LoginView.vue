<script setup>
import { ref } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { Shield, UserCircle, Wallet, FileText, Flame } from 'lucide-vue-next'

const { login } = useAuth()

const roles = [
  { key: 'director', label: 'Director', icon: Shield, desc: 'Dashboard, Tesorería (lectura), Secretaría', color: 'from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800' },
  { key: 'tesorero', label: 'Tesorero', icon: Wallet, desc: 'Tesorería (edición completa)', color: 'from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800' },
  { key: 'secretario', label: 'Secretario', icon: FileText, desc: 'Secretaría, Gestión Documental, Citaciones', color: 'from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800' },
  { key: 'voluntario', label: 'Bombero Voluntario', icon: Flame, desc: 'Citaciones personales y Repositorio', color: 'from-red-600 to-red-700 hover:from-red-700 hover:to-red-800' },
]

const animating = ref(false)

function handleLogin(roleKey) {
  animating.value = true
  setTimeout(() => login(roleKey), 400)
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center relative overflow-hidden" style="background:#0B0B02;">
    <!-- Decorative gradient overlay -->
    <div class="absolute inset-0 opacity-20">
      <div class="absolute top-1/4 -left-20 w-80 h-80 rounded-full bg-primary/30 blur-[120px]"></div>
      <div class="absolute bottom-1/4 -right-20 w-80 h-80 rounded-full bg-accent/30 blur-[120px]"></div>
    </div>

    <div
      class="relative z-10 w-full max-w-md mx-4"
      :class="animating ? 'animate-pulse' : ''"
    >
      <!-- Logo / Brand -->
      <div class="text-center mb-8">
        <div class="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto shadow-lg shadow-primary/30 mb-4">
          <Flame :size="32" class="text-white" />
        </div>
        <h1 class="text-2xl font-bold text-white tracking-tight">Bomberos</h1>
        <p class="text-sm text-gray-500 mt-1">Sistema de Gestión Institucional</p>
      </div>

      <!-- Login card -->
      <div class="rounded-2xl p-8 shadow-2xl border border-white/5" style="background:#221E1A;">
        <h2 class="text-lg font-bold text-white mb-1">Entorno de Pruebas</h2>
        <p class="text-sm text-gray-400 mb-6">Seleccione un perfil para acceder al sistema</p>

        <div class="space-y-3">
          <button
            v-for="r in roles"
            :key="r.key"
            class="w-full flex items-center gap-4 px-5 py-4 rounded-xl text-white font-semibold text-sm bg-gradient-to-r shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            :class="r.color"
            @click="handleLogin(r.key)"
          >
            <component :is="r.icon" :size="22" class="shrink-0 opacity-90" />
            <div class="text-left">
              <span class="block text-sm font-bold">{{ r.label }}</span>
              <span class="block text-[11px] font-normal opacity-75">{{ r.desc }}</span>
            </div>
          </button>
        </div>

        <p class="text-center text-[11px] text-gray-600 mt-6">
          Versión de demostración · Prototipo funcional
        </p>
      </div>
    </div>
  </div>
</template>

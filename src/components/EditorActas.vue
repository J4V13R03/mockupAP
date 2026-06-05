<script setup>
import { ref, computed } from 'vue'
import { X, Bold, Italic, List, Type, Save } from 'lucide-vue-next'

const props = defineProps({
  show: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

const titulo = ref('')
const fechaActa = ref(new Date().toISOString().split('T')[0])
const asistentes = ref('')
const contenido = ref('')

// Simulated rich text: wrap in bold/italic markers
const boldActive = ref(false)
const italicActive = ref(false)

function toggleBold() {
  boldActive.value = !boldActive.value
}
function toggleItalic() {
  italicActive.value = !italicActive.value
}

function insertList() {
  contenido.value += '\n- '
}

// APA 7 preview rendering
const lineas = computed(() => contenido.value.split('\n'))

function renderLinea(linea) {
  if (linea.trim().startsWith('- ')) {
    return `<li style="margin-left:1.5em;margin-bottom:0.25em;">${linea.trim().slice(2)}</li>`
  }
  if (linea.trim() === '') return '<br>'
  return `<p style="margin:0 0 0.5em 0;text-indent:1.27cm;line-height:2;font-family:'Times New Roman',Times,serif;font-size:12pt;">${linea}</p>`
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 z-50 flex items-start justify-center py-8"
    >
      <div class="fixed inset-0 bg-black/40" @click="emit('close')"></div>

      <div class="relative w-full max-w-6xl mx-4 bg-white dark:bg-surface rounded-2xl shadow-2xl flex flex-col" style="max-height:92vh;">
        <!-- Header -->
        <div class="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-surface-light shrink-0">
          <h2 class="text-lg font-bold text-gray-900 dark:text-white tracking-tight">Redactar Acta</h2>
          <button class="p-2 text-gray-400 dark:text-text-muted hover:text-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-surface-light transition-all" @click="emit('close')">
            <X :size="20" />
          </button>
        </div>

        <!-- Body: two columns -->
        <div class="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-200 dark:divide-surface-light">
          <!-- ===== LEFT: EDITOR ===== -->
          <div class="p-6 space-y-5">
            <!-- Title -->
            <div>
              <label class="block text-xs font-semibold text-gray-500 dark:text-text-muted uppercase tracking-wider mb-1.5">Título de Sesión</label>
              <input
                v-model="titulo"
                type="text"
                class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="Ej: Sesión Ordinaria N° 12"
              />
            </div>

            <!-- Date -->
            <div>
              <label class="block text-xs font-semibold text-gray-500 dark:text-text-muted uppercase tracking-wider mb-1.5">Fecha</label>
              <input
                v-model="fechaActa"
                type="date"
                class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
            </div>

            <!-- Asistentes -->
            <div>
              <label class="block text-xs font-semibold text-gray-500 dark:text-text-muted uppercase tracking-wider mb-1.5">Asistentes</label>
              <input
                v-model="asistentes"
                type="text"
                class="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="Ej: Juan Pérez, María González, ..."
              />
            </div>

            <!-- Rich editor toolbar -->
            <div>
              <label class="block text-xs font-semibold text-gray-500 dark:text-text-muted uppercase tracking-wider mb-1.5">Contenido del Acta</label>
              <div class="flex items-center gap-1 p-1.5 bg-gray-100 dark:bg-surface-light rounded-xl mb-2 border border-gray-200 dark:border-surface-light">
                <button
                  class="p-1.5 rounded-lg transition-all"
                  :class="boldActive ? 'bg-white dark:bg-background text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-text-muted hover:text-gray-700 dark:hover:text-white hover:bg-white/50 dark:hover:bg-surface/50'"
                  @click="toggleBold"
                  title="Negrita"
                >
                  <Bold :size="16" />
                </button>
                <button
                  class="p-1.5 rounded-lg transition-all"
                  :class="italicActive ? 'bg-white dark:bg-background text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-text-muted hover:text-gray-700 dark:hover:text-white hover:bg-white/50 dark:hover:bg-surface/50'"
                  @click="toggleItalic"
                  title="Cursiva"
                >
                  <Italic :size="16" />
                </button>
                <span class="w-px h-5 bg-gray-300 dark:bg-surface-light mx-1"></span>
                <button
                  class="p-1.5 rounded-lg text-gray-500 dark:text-text-muted hover:text-gray-700 dark:hover:text-white hover:bg-white/50 dark:hover:bg-surface/50 transition-all"
                  @click="insertList"
                  title="Insertar lista"
                >
                  <List :size="16" />
                </button>
              </div>
              <textarea
                v-model="contenido"
                class="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                rows="14"
                placeholder="Escriba el contenido del acta aquí..."
                :style="{ fontWeight: boldActive ? 'bold' : 'normal', fontStyle: italicActive ? 'italic' : 'normal' }"
              ></textarea>
              <p class="text-[11px] text-gray-400 dark:text-text-muted mt-1.5">Consejo: Use líneas que comiencen con "- " para crear listas con viñetas.</p>
            </div>

            <!-- Save button -->
            <div class="flex justify-end pt-2">
              <button
                class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary/90 rounded-xl shadow-lg shadow-primary/25 transition-all"
                @click="emit('close')"
              >
                <Save :size="16" />
                Guardar Acta
              </button>
            </div>
          </div>

          <!-- ===== RIGHT: APA 7 PREVIEW ===== -->
          <div class="p-6 bg-gray-100 dark:bg-background overflow-x-auto">
            <div class="text-xs font-semibold text-gray-400 dark:text-text-muted uppercase tracking-wider mb-3">Vista Previa APA 7</div>
            <div
              class="bg-white shadow-lg mx-auto"
              style="width:210mm;min-height:297mm;padding:2.54cm;font-family:'Times New Roman',Times,serif;font-size:12pt;line-height:2;color:#000;"
            >
              <!-- Title -->
              <h1
                v-if="titulo"
                style="text-align:center;font-size:14pt;font-weight:bold;margin:0 0 1.5em 0;line-height:2;"
              >
                {{ titulo }}
              </h1>

              <!-- Date & Asistentes info -->
              <p style="margin:0 0 0.5em 0;text-indent:1.27cm;line-height:2;">
                <strong>Fecha:</strong> {{ fechaActa }}
              </p>
              <p v-if="asistentes" style="margin:0 0 0.5em 0;text-indent:1.27cm;line-height:2;">
                <strong>Asistentes:</strong> {{ asistentes }}
              </p>

              <!-- Body content -->
              <div v-if="contenido">
                <div v-for="(linea, i) in lineas" :key="i">
                  <template v-if="linea.trim().startsWith('- ')">
                    <ul style="margin:0;padding:0;list-style:none;">
                      <li
                        v-for="(item, j) in lineas.filter(l => l.trim().startsWith('- '))"
                        :key="j"
                        style="margin-left:1.5em;margin-bottom:0.25em;line-height:2;"
                      >
                        {{ item.trim().slice(2) }}
                      </li>
                    </ul>
                  </template>
                  <p
                    v-else-if="linea.trim() !== ''"
                    style="margin:0 0 0.5em 0;text-indent:1.27cm;line-height:2;"
                  >
                    {{ linea }}
                  </p>
                  <br v-else />
                  <!-- Break between paragraphs -->
                </div>
              </div>

              <!-- Placeholder -->
              <div
                v-if="!contenido && !titulo"
                class="flex flex-col items-center justify-center h-full text-center py-20"
              >
                <p class="text-gray-300 dark:text-text-muted text-sm">El contenido aparecerá aquí</p>
                <p class="text-gray-200 dark:text-text-muted text-xs mt-1">Formato APA 7 — Times New Roman 12pt, doble espacio</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

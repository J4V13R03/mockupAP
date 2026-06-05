<script setup>
import { ref, computed } from 'vue'
import { X, Printer, FileText } from 'lucide-vue-next'

const props = defineProps({
  show: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

const activeTab = ref('egresos')

const meses = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
]

const ahora = new Date()
const mesActual = computed(() => meses[ahora.getMonth()])
const anioActual = computed(() => ahora.getFullYear())

const egresos = [
  { n: 1, boletaDoc: 'Boleta', nDoc: '1234', formaPago: 'Transferencia', nombre: 'COMERCIAL JFS LTDA', glosaOficial: 'Adquisicion, Mantenimiento y reparaciones > Materiales para Mantenimiento y Reparaciones', valor: 185000 },
  { n: 2, boletaDoc: 'Factura', nDoc: '5678', formaPago: 'Cheque', nombre: 'TALLER MECANICO PEREZ', glosaOficial: 'Adquisicion, Mantenimiento y reparaciones > Servicios de Mantencion y Reparacion de Vehiculos', valor: 420000 },
  { n: 3, boletaDoc: 'Factura', nDoc: '9123', formaPago: 'Transferencia', nombre: 'SEGUROS CHILE S.A.', glosaOficial: 'Servicios Generales > Seguros Generales y Contribuciones', valor: 320000 },
  { n: 4, boletaDoc: 'Boleta', nDoc: '4567', formaPago: 'Efectivo', nombre: 'FERRETERIA EL CAPITAN', glosaOficial: 'Elementos y servicios de consumo > Materiales y utiles de aseo', valor: 95000 },
  { n: 5, boletaDoc: 'Factura', nDoc: '8912', formaPago: 'Transferencia', nombre: 'RED DE GAS CHS', glosaOficial: 'Elementos y servicios de consumo > Consumo de Gas y otros combustibles para calefaccion', valor: 210000 },
]

const ingresos = [
  { n: 1, boletaDoc: 'Documento', nDoc: '2026001', formaPago: 'Transferencia', nombre: 'ILUSTRE MUNICIPALIDAD', banco: 'BANCO ESTADO', glosaOficial: 'Subvencion Municipal > Por Municipalidad', valor: 1500000 },
  { n: 2, boletaDoc: 'Documento', nDoc: '2026002', formaPago: 'Efectivo', nombre: 'SR. JUAN PEREZ', banco: '', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', valor: 15000 },
  { n: 3, boletaDoc: 'Documento', nDoc: '2026003', formaPago: 'Transferencia', nombre: 'EMPRESA LOCAL S.A.', banco: 'SANTANDER', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Donaciones', valor: 500000 },
  { n: 4, boletaDoc: 'Documento', nDoc: '2026004', formaPago: 'Transferencia', nombre: 'JUNTA NACIONAL DE BOMBEROS', banco: 'BANCO ESTADO', glosaOficial: 'Transferencias de Recursos contemplados en la ley de Presupuesto del Sector Publico > Ayuda Extraordinaria, Reparaciones y Mantenciones de Cuerpos de Bomberos', valor: 800000 },
  { n: 5, boletaDoc: 'Documento', nDoc: '2026005', formaPago: 'Cheque', nombre: 'CIA. SEGUROS XXX', banco: 'BCI', glosaOficial: 'Otros Ingresos > Ingresos por Resoluciones Juridicas', valor: 320000 },
]

const datosActivos = computed(() =>
  activeTab.value === 'egresos' ? egresos : ingresos
)

const labelNombre = computed(() =>
  activeTab.value === 'egresos' ? 'Nombre (Proveedor)' : 'Nombre (Aportante)'
)

const labelSeccion = computed(() =>
  activeTab.value === 'egresos' ? 'Acta de Egresos' : 'Acta de Ingresos'
)

const colorBarra = computed(() =>
  activeTab.value === 'egresos' ? 'bg-accent' : 'bg-green-500'
)

const esEgresos = computed(() => activeTab.value === 'egresos')

const totalActivo = computed(() =>
  datosActivos.value.reduce((s, item) => s + item.valor, 0)
)

function formatCurrency(value) {
  return '$ ' + value.toLocaleString('es-CL')
}

function extraerItem(glosa) {
  return glosa.split('>').pop().trim()
}

function handlePrint() {
  // Remove any previous dynamic print style
  const existing = document.getElementById('print-dynamic-style')
  if (existing) existing.remove()

  // Inject print stylesheet LAST in <head> (highest priority)
  const style = document.createElement('style')
  style.id = 'print-dynamic-style'
  style.textContent = `
    @media print {
      @page { margin: 0; }
      * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }

      body {
        background: white !important;
        margin: 0 !important;
        padding: 0 !important;
      }

      body > *:not(.print-wrapper) {
        display: none !important;
      }

      .print-wrapper {
        display: block !important;
        position: static !important;
        margin: 0 !important;
        padding: 40pt 30pt 20pt 30pt !important;
        width: auto !important;
        height: auto !important;
        overflow: visible !important;
        background: white !important;
        font-family: Arial, Helvetica, sans-serif !important;
        font-size: 11pt !important;
        color: black !important;
        line-height: 1.4 !important;
      }

      .print-wrapper h1 {
        text-align: center !important;
        font-size: 14pt !important;
        font-weight: bold !important;
        text-transform: uppercase !important;
        text-decoration: underline !important;
        margin: 0 0 24pt 0 !important;
        letter-spacing: 1px !important;
      }

      .print-wrapper p {
        margin: 0 0 8pt 0 !important;
        text-align: justify !important;
        font-size: 11pt !important;
      }

      .print-wrapper h2 {
        font-size: 11pt !important;
        font-weight: bold !important;
        text-transform: uppercase !important;
        text-decoration: underline !important;
        margin: 18pt 0 10pt 0 !important;
      }

      .print-wrapper table {
        width: 100% !important;
        border-collapse: separate !important;
        border-spacing: 0 !important;
        border: 1px solid black !important;
        font-size: 9pt !important;
        font-family: Arial, Helvetica, sans-serif !important;
      }

      .print-wrapper thead {
        display: table-header-group !important;
      }

      .print-wrapper tr {
        page-break-inside: avoid !important;
      }

      .print-wrapper th,
      .print-wrapper td {
        border: 1px solid black !important;
        padding: 4pt !important;
        font-size: 8.5pt !important;
        font-family: Arial, Helvetica, sans-serif !important;
      }

      .print-wrapper th {
        font-weight: bold !important;
        text-align: center !important;
      }
    }
  `
  document.head.appendChild(style)

  // Small delay for style injection before print dialog
  setTimeout(() => window.print(), 30)
}
</script>

<template>
  <Teleport to="body">
    <!-- ========== SCREEN MODAL (hidden in print) ========== -->
    <div
      v-if="show"
      class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto py-10 print:hidden"
    >
      <div
        class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        @click="emit('close')"
      ></div>

      <div
        v-auto-animate
        class="relative w-full max-w-6xl mx-4 bg-white rounded-2xl shadow-2xl shadow-black/20 overflow-hidden"
      >
        <div class="sticky top-0 z-10 bg-white border-b border-gray-100">
          <div class="flex items-center justify-between px-8 py-4">
            <div class="flex items-center gap-3">
              <div class="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <FileText :size="18" class="text-primary" />
              </div>
              <div>
                <h2 class="text-sm font-semibold text-gray-900">Generar Actas Mensuales</h2>
                <p class="text-xs text-gray-400">{{ mesActual }} {{ anioActual }}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button
                class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
                @click="handlePrint"
              >
                <Printer :size="16" />
                Imprimir
              </button>
              <button
                class="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-colors"
                @click="emit('close')"
              >
                <X :size="20" />
              </button>
            </div>
          </div>

          <div class="flex items-center gap-1 px-8 pb-3">
            <button
              class="px-5 py-2 text-sm font-semibold rounded-xl transition-all"
              :class="activeTab === 'egresos'
                ? 'bg-accent/10 text-accent'
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'"
              @click="activeTab = 'egresos'"
            >
              Ver Acta de Egresos
            </button>
            <button
              class="px-5 py-2 text-sm font-semibold rounded-xl transition-all"
              :class="activeTab === 'ingresos'
                ? 'bg-green-50 text-green-700'
                : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'"
              @click="activeTab = 'ingresos'"
            >
              Ver Acta de Ingresos
            </button>
          </div>
        </div>

        <div class="px-10 py-8 space-y-8">
          <div class="text-center space-y-3 pb-6 border-b-2 border-gray-200">
            <h1 class="text-xl font-bold text-gray-900 tracking-wide uppercase">
              Acta de Entrega Documentos Contables
            </h1>
            <p class="text-sm text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Se hace entrega de la siguiente documentacion contable del mes de
              <strong class="text-gray-900">{{ mesActual }}</strong> de la
              <strong class="text-gray-900">SEXTA Compañia</strong> año
              <strong class="text-gray-900">{{ anioActual }}</strong>:
            </p>
            <p class="text-sm font-medium text-gray-800">
              Se entrega los siguientes documentos:
            </p>
          </div>

          <section>
            <div class="flex items-center gap-3 mb-4">
              <div
                class="w-1 h-6 rounded-full"
                :class="colorBarra"
              ></div>
              <h2 class="text-base font-semibold text-gray-900 uppercase tracking-wide">
                {{ labelSeccion }}
              </h2>
              <span class="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                {{ datosActivos.length }} registros
              </span>
            </div>

            <div class="overflow-x-auto rounded-xl border border-gray-200">
              <table class="w-full text-xs">
                <thead>
                  <tr class="bg-gray-50 border-b border-gray-200">
                    <th class="text-center px-3 py-3 font-semibold text-gray-500 uppercase tracking-wider w-8">N</th>
                    <th class="text-left px-3 py-3 font-semibold text-gray-500 uppercase tracking-wider">Boleta/Doc</th>
                    <th class="text-left px-3 py-3 font-semibold text-gray-500 uppercase tracking-wider">N.° Documento</th>
                    <th class="text-left px-3 py-3 font-semibold text-gray-500 uppercase tracking-wider">Forma de Pago</th>
                    <th v-if="activeTab === 'ingresos'" class="text-left px-3 py-3 font-semibold text-gray-500 uppercase tracking-wider">Banco</th>
                    <th class="text-left px-3 py-3 font-semibold text-gray-500 uppercase tracking-wider">{{ labelNombre }}</th>
                    <th class="text-left px-3 py-3 font-semibold text-gray-500 uppercase tracking-wider">Glosa</th>
                    <th class="text-right px-3 py-3 font-semibold text-gray-500 uppercase tracking-wider">Valor</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-gray-100">
                  <tr
                    v-for="item in datosActivos"
                    :key="item.n"
                    class="hover:bg-gray-50/50 transition-colors"
                  >
                    <td class="text-center px-3 py-3 text-gray-400 font-medium">{{ item.n }}</td>
                    <td class="px-3 py-3">
                      <span
                        class="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium"
                        :class="activeTab === 'egresos'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-emerald-50 text-emerald-700'"
                      >
                        {{ item.boletaDoc }}
                      </span>
                    </td>
                    <td class="px-3 py-3 text-gray-800 font-medium tabular-nums">{{ item.nDoc }}</td>
                    <td class="px-3 py-3 text-gray-600">{{ item.formaPago }}</td>
                    <td v-if="activeTab === 'ingresos'" class="px-3 py-3 text-gray-600">{{ item.banco }}</td>
                    <td class="px-3 py-3 text-gray-800 font-medium">{{ item.nombre }}</td>
                    <td class="px-3 py-3 text-gray-600 max-w-[180px] truncate" :title="item.glosaOficial">{{ extraerItem(item.glosaOficial) }}</td>
                    <td class="px-3 py-3 text-right text-gray-800 font-semibold tabular-nums">
                      {{ formatCurrency(item.valor) }}
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr class="bg-gray-50 border-t-2 border-gray-200">
                    <td :colspan="activeTab === 'ingresos' ? 7 : 6" class="px-3 py-3 text-right text-sm font-semibold text-gray-700 uppercase tracking-wider">
                      Total {{ activeTab === 'egresos' ? 'Egresos' : 'Ingresos' }}
                    </td>
                    <td
                      class="px-3 py-3 text-right text-sm font-bold tabular-nums"
                      :class="activeTab === 'egresos' ? 'text-primary' : 'text-green-600'"
                    >
                      {{ formatCurrency(totalActivo) }}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>

          <div class="pt-8 border-t border-gray-200">
            <div class="grid grid-cols-3 gap-8">
              <div class="text-center">
                <div class="border-t border-gray-300 pt-2 mt-16">
                  <p class="text-sm font-medium text-gray-900">Tesorero</p>
                  <p class="text-xs text-gray-400">Nombre y Firma</p>
                </div>
              </div>
              <div class="text-center">
                <div class="border-t border-gray-300 pt-2 mt-16">
                  <p class="text-sm font-medium text-gray-900">Secretario</p>
                  <p class="text-xs text-gray-400">Nombre y Firma</p>
                </div>
              </div>
              <div class="text-center">
                <div class="border-t border-gray-300 pt-2 mt-16">
                  <p class="text-sm font-medium text-gray-900">Director</p>
                  <p class="text-xs text-gray-400">Nombre y Firma</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ========== PRINT CONTAINER (Word-document replica, hidden on screen) ========== -->
    <div
      v-if="show"
      class="print-wrapper"
    >
      <div class="print-acta">
        <div class="print-header">
          <h1>ACTA DE ENTREGA DOCUMENTOS CONTABLES</h1>
        </div>

        <p class="print-paragraph">
          Se hace entrega de la siguiente documentacion contable del mes de
          <strong>{{ mesActual }}</strong> de la
          <strong>SEXTA Compañia</strong> año
          <strong>{{ anioActual }}</strong>:
        </p>

        <p class="print-paragraph print-paragraph-docs">
          Se entrega los siguientes documentos:
        </p>

        <h2 class="print-subtitle">{{ esEgresos ? 'EGRESOS' : 'INGRESOS' }}</h2>

        <!-- EGRESOS table -->
        <table v-if="esEgresos" class="print-table" style="border-collapse: collapse; width: 100%;">
          <thead>
            <tr>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt; width:30px">N°</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt">BOLETA/FACTURA</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt">N.° DOCUMENTO</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt">FORMA DE PAGO</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt">NOMBRE PROVEEDOR</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt">GLOSA</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt; width:90px">VALOR</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in egresos" :key="item.n" class="print-tr">
              <td class="print-td print-td-c" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt; text-align: center; font-weight: bold;">{{ item.n }}</td>
              <td class="print-td" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt;">{{ item.boletaDoc.toUpperCase() }}</td>
              <td class="print-td" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt;">{{ item.nDoc }}</td>
              <td class="print-td" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt;">{{ item.formaPago.toUpperCase() }}</td>
              <td class="print-td" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt;">{{ item.nombre.toUpperCase() }}</td>
              <td class="print-td" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt;">{{ extraerItem(item.glosaOficial).toUpperCase() }}</td>
              <td class="print-td print-td-r" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt; text-align: right;">{{ formatCurrency(item.valor) }}</td>
            </tr>
          </tbody>
        </table>

        <!-- INGRESOS table -->
        <table v-else class="print-table" style="border-collapse: collapse; width: 100%;">
          <thead>
            <tr>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt; width:30px">N°</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt">N.° DE DOC TESORERIA</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt">NOMBRE APORTANTE</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt">FORMA DE PAGO</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt">BANCO</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt">GLOSA</th>
              <th class="print-th" style="border: 1px solid black; padding: 5pt 4pt; text-align: center; font-weight: bold; font-size: 8pt; width:90px">VALOR</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in ingresos" :key="item.n" class="print-tr">
              <td class="print-td print-td-c" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt; text-align: center; font-weight: bold;">{{ item.n }}</td>
              <td class="print-td" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt;">{{ item.nDoc }}</td>
              <td class="print-td" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt;">{{ item.nombre.toUpperCase() }}</td>
              <td class="print-td" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt;">{{ item.formaPago.toUpperCase() }}</td>
              <td class="print-td" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt;">{{ item.banco ? item.banco.toUpperCase() : '\u00A0' }}</td>
              <td class="print-td" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt;">{{ extraerItem(item.glosaOficial).toUpperCase() }}</td>
              <td class="print-td print-td-r" style="border: 1px solid black; padding: 4pt; font-size: 8.5pt; text-align: right;">{{ formatCurrency(item.valor) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </Teleport>
</template>

<style>
.print-wrapper {
  display: none;
}
</style>

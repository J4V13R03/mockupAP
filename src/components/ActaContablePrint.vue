<script setup>
import { ref, computed } from 'vue'
import { X, Printer } from 'lucide-vue-next'

const props = defineProps({
  show: { type: Boolean, default: false },
  mes: { type: String, default: '' },
  anio: { type: [String, Number], default: '' },
  transacciones: { type: Array, default: () => [] },
})

const emit = defineEmits(['close'])

const activeTab = ref('egresos')

const egresos = computed(() =>
  props.transacciones
    .filter((t) => t.tipo === 'Egreso')
    .map((t, i) => ({
      n: i + 1,
      boletaDoc: 'Factura',
      nDoc: t.nDoc,
      formaPago: t.formaPago,
      nombre: t.proveedor,
      glosaOficial: t.glosaOficial,
      valor: t.monto,
    }))
)

const ingresos = computed(() =>
  props.transacciones
    .filter((t) => t.tipo === 'Ingreso')
    .map((t, i) => ({
      n: i + 1,
      nDoc: t.nDoc,
      nombre: t.proveedor,
      formaPago: t.formaPago,
      banco: t.banco || '',
      glosaOficial: t.glosaOficial,
      valor: t.monto,
    }))
)

function extraerItem(glosa) {
  return glosa.split('>').pop().trim()
}

function formatCurrency(value) {
  return '$ ' + value.toLocaleString('es-CL')
}

function handlePrint() {
  const existing = document.getElementById('acta-print-style')
  if (existing) existing.remove()

  // Temporarily clear the page title so the browser doesn't print it
  const origTitle = document.title
  document.title = ''

  const style = document.createElement('style')
  style.id = 'acta-print-style'
  style.textContent = `
    @media print {
      @page { margin: 0; size: auto; }

      html, body {
        margin:0 !important; padding:0 !important;
        background:#fff !important; color:#000 !important;
        width:100% !important;
      }
      body > *:not(.acta-print-wrapper),
      nav, aside, footer, header,
      .pagination, [class*="pagination"], [class*="page-nav"],
      button, [role="navigation"], .btn-group,
      .fixed, .sticky, .modal, [class*="modal"],
      .print\\:hidden,
      template { display:none !important; }

      /* Pure B&W — only color/bg, NOT border shorthand (conflicts with table) */
      * {
        background:#fff !important;
        color:#000 !important;
        box-shadow:none !important;
        text-shadow:none !important;
      }

      .acta-print-wrapper {
        display:block !important;
        padding:12mm 15mm 12mm 15mm !important;
        font-family:Arial,Helvetica,sans-serif !important;
        font-size:11pt !important;
        line-height:1.3 !important;
      }

      .acta-print-wrapper h1 {
        text-align:center !important;
        font-size:14pt !important;
        font-weight:bold !important;
        text-transform:uppercase !important;
        text-decoration:underline !important;
        margin:0 0 10pt 0 !important;
      }
      .acta-print-wrapper h2 {
        font-size:11pt !important;
        font-weight:bold !important;
        margin:14pt 0 6pt 0 !important;
      }
      .acta-print-wrapper .acta-intro {
        margin:0 0 8pt 0 !important;
        font-size:11pt !important;
      }

      /* Table: separate + border-spacing:0 → every cell has its own square */
      .acta-print-wrapper table {
        width:100% !important;
        border-collapse:separate !important;
        border-spacing:0 !important;
        font-size:9pt !important;
        page-break-inside:auto !important;
        border:1px solid #000 !important;
      }
      .acta-print-wrapper thead {
        display:table-header-group !important;
      }
      .acta-print-wrapper tbody {
        display:table-row-group !important;
        page-break-inside:auto !important;
      }
      .acta-print-wrapper tr {
        page-break-inside:auto !important;
      }
      .acta-print-wrapper th,
      .acta-print-wrapper td {
        border:1px solid #000 !important;
        padding:3pt 5pt !important;
        font-size:8.5pt !important;
        vertical-align:middle !important;
      }
      .acta-print-wrapper th {
        text-align:center !important;
        font-weight:bold !important;
      }
      .acta-print-wrapper td {
        font-weight:normal !important;
      }
    }
  `
  document.head.appendChild(style)
  setTimeout(() => {
    window.print()
    document.title = origTitle
  }, 50)
}
</script>

<template>
  <Teleport to="body">
    <!-- ===== SCREEN POPUP ===== -->
    <div
      v-if="show"
      class="fixed inset-0 z-50 flex items-start justify-center py-10 print:hidden"
    >
      <div class="fixed inset-0 bg-black/40" @click="emit('close')"></div>

      <div class="relative w-full max-w-5xl mx-4 bg-white shadow-xl flex flex-col" style="max-height:90vh;">
        <!-- Toolbar -->
        <div class="flex items-center justify-between px-6 py-3 border-b border-gray-300 bg-gray-50">
          <div class="flex items-center gap-4">
            <span class="text-sm font-bold text-gray-700">ACTA DE ENTREGA — {{ mes }} {{ anio }}</span>
            <div class="flex items-center gap-1 text-sm">
              <button
                class="px-3 py-1 font-semibold border-b-2"
                :class="activeTab === 'egresos' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-400 hover:text-gray-600'"
                @click="activeTab = 'egresos'"
              >Egresos</button>
              <button
                class="px-3 py-1 font-semibold border-b-2"
                :class="activeTab === 'ingresos' ? 'border-gray-900 text-gray-900' : 'border-transparent text-gray-400 hover:text-gray-600'"
                @click="activeTab = 'ingresos'"
              >Ingresos</button>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button
              class="px-4 py-1.5 text-sm font-semibold text-white bg-gray-700 hover:bg-gray-800 rounded"
              @click="handlePrint"
            >
              <Printer :size="15" style="display:inline;margin-right:4px;vertical-align:middle;" />
              Imprimir
            </button>
            <button class="p-1.5 text-gray-500 hover:text-gray-700" @click="emit('close')">
              <X :size="18" />
            </button>
          </div>
        </div>

        <!-- Document preview -->
        <div class="flex-1 overflow-y-auto px-8 py-6 acta-preview">
          <h1 class="acta-title">ACTA DE ENTREGA DOCUMENTOS CONTABLES</h1>
          <p class="acta-intro">
            Se hace entrega de la siguiente documentación contable del mes de
            <strong>{{ mes }}</strong> de la
            <strong>SEXTA Compañía</strong> año
            <strong>{{ anio }}</strong>:
          </p>
          <p class="acta-intro">Se entrega los siguientes documentos:</p>

          <template v-if="activeTab === 'egresos'">
            <h2 class="acta-subtitle">EGRESOS</h2>
            <table class="acta-table">
              <thead>
                <tr>
                  <th style="width:28px;">N°</th>
                  <th>BOLETA/FACTURA</th>
                  <th>N.° DOCUMENTO</th>
                  <th>FORMA DE PAGO</th>
                  <th>NOMBRE PROVEEDOR</th>
                  <th>GLOSA</th>
                  <th style="width:80px;">VALOR</th>
                  <th style="width:65px;">COTIZACIONES</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, i) in egresos" :key="'e'+item.n">
                  <td style="width:28px;text-align:center;font-weight:bold;">{{ item.n }}</td>
                  <td>{{ item.boletaDoc.toUpperCase() }}</td>
                  <td>{{ item.nDoc }}</td>
                  <td>{{ item.formaPago.toUpperCase() }}</td>
                  <td>{{ item.nombre.toUpperCase() }}</td>
                  <td>{{ extraerItem(item.glosaOficial).toUpperCase() }}</td>
                  <td style="text-align:right;">{{ formatCurrency(item.valor) }}</td>
                  <td style="text-align:center;">-</td>
                </tr>
              </tbody>
            </table>
          </template>

          <template v-else>
            <h2 class="acta-subtitle">INGRESOS</h2>
            <table class="acta-table">
              <thead>
                <tr>
                  <th style="width:28px;">N°</th>
                  <th>N.° DOC TESORERÍA</th>
                  <th>NOMBRE APORTANTE</th>
                  <th>FORMA DE PAGO</th>
                  <th>BANCO</th>
                  <th>GLOSA</th>
                  <th style="width:80px;">VALOR</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(item, i) in ingresos" :key="'i'+item.n">
                  <td style="width:28px;text-align:center;font-weight:bold;">{{ item.n }}</td>
                  <td>{{ item.nDoc }}</td>
                  <td>{{ item.nombre.toUpperCase() }}</td>
                  <td>{{ item.formaPago.toUpperCase() }}</td>
                  <td>{{ item.banco ? item.banco.toUpperCase() : '-' }}</td>
                  <td>{{ extraerItem(item.glosaOficial).toUpperCase() }}</td>
                  <td style="text-align:right;">{{ formatCurrency(item.valor) }}</td>
                </tr>
              </tbody>
            </table>
          </template>
        </div>
      </div>
    </div>

    <!-- ===== PRINT CONTAINER ===== -->
    <div v-if="show" class="acta-print-wrapper">
      <h1>ACTA DE ENTREGA DOCUMENTOS CONTABLES</h1>
      <p class="acta-intro">
        Se hace entrega de la siguiente documentación contable del mes de
        <strong>{{ mes }}</strong> de la
        <strong>SEXTA Compañía</strong> año
        <strong>{{ anio }}</strong>:
      </p>
      <p class="acta-intro">Se entrega los siguientes documentos:</p>

      <template v-if="activeTab === 'egresos'">
        <h2>EGRESOS</h2>
        <table>
          <thead>
            <tr>
              <th style="width:28px;">N°</th>
              <th>BOLETA/FACTURA</th>
              <th style="min-width:60px;">N.° DOCUMENTO</th>
              <th>FORMA DE PAGO</th>
              <th>NOMBRE PROVEEDOR</th>
              <th>GLOSA</th>
              <th style="width:75px;">VALOR</th>
              <th style="width:60px;">COTIZACIONES</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, i) in egresos" :key="'e'+item.n">
              <td style="width:28px;text-align:center;font-weight:bold;">{{ item.n }}</td>
              <td>{{ item.boletaDoc.toUpperCase() }}</td>
              <td>{{ item.nDoc }}</td>
              <td>{{ item.formaPago.toUpperCase() }}</td>
              <td>{{ item.nombre.toUpperCase() }}</td>
              <td>{{ extraerItem(item.glosaOficial).toUpperCase() }}</td>
              <td style="text-align:right;">{{ formatCurrency(item.valor) }}</td>
              <td style="text-align:center;">-</td>
            </tr>
          </tbody>
        </table>
      </template>

      <template v-else>
        <h2>INGRESOS</h2>
        <table>
          <thead>
            <tr>
              <th style="width:28px;">N°</th>
              <th style="min-width:70px;">N.° DOC TESORERÍA</th>
              <th>NOMBRE APORTANTE</th>
              <th>FORMA DE PAGO</th>
              <th>BANCO</th>
              <th>GLOSA</th>
              <th style="width:75px;">VALOR</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, i) in ingresos" :key="'i'+item.n">
              <td style="width:28px;text-align:center;font-weight:bold;">{{ item.n }}</td>
              <td>{{ item.nDoc }}</td>
              <td>{{ item.nombre.toUpperCase() }}</td>
              <td>{{ item.formaPago.toUpperCase() }}</td>
              <td>{{ item.banco ? item.banco.toUpperCase() : '-' }}</td>
              <td>{{ extraerItem(item.glosaOficial).toUpperCase() }}</td>
              <td style="text-align:right;">{{ formatCurrency(item.valor) }}</td>
            </tr>
          </tbody>
        </table>
      </template>
    </div>
  </Teleport>
</template>

<style>
/* Global styles for screen preview — borders robustos */
.acta-preview {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 10pt;
  color: #000;
  line-height: 1.3;
}
.acta-title {
  text-align: center;
  font-size: 13pt;
  font-weight: bold;
  text-transform: uppercase;
  text-decoration: underline;
  margin: 0 0 12pt 0;
  color: #000;
}
.acta-intro {
  margin: 0 0 10pt 0;
  font-size: 10pt;
  color: #000;
}
.acta-subtitle {
  font-size: 10pt;
  font-weight: bold;
  margin: 10pt 0 6pt 0;
  color: #000;
}
.acta-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 8pt;
  font-family: Arial, sans-serif;
}
.acta-table th,
.acta-table td {
  border: 1px solid #000;
  padding: 3pt 4pt;
  font-size: 8pt;
  font-family: Arial, sans-serif;
  color: #000;
  vertical-align: middle;
  background: #fff;
}
.acta-table th {
  text-align: center;
  font-weight: bold;
  background: #E8E8E8;
}
</style>

<style scoped>
.acta-print-wrapper { display: none; }
</style>

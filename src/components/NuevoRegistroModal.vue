<script setup>
import { ref, computed } from 'vue'
import { X, Upload } from 'lucide-vue-next'

defineProps({
  show: { type: Boolean, default: false },
})

const emit = defineEmits(['close'])

const tipoRegistro = ref('Ingreso')
const nDoc = ref('')
const fecha = ref('')
const formaPago = ref('')
const proveedor = ref('')
const banco = ref('')
const detalleInterno = ref('')
const glosaOficial = ref('')
const monto = ref(null)

const CATEGORIAS_INGRESOS = [
  {
    id: 'entradas-propias',
    label: 'Entradas Propias (Ingresos No Operacionales)',
    items: [
      'Aportes de Particulares',
      'Cuotas sociales',
      'Donaciones',
      'Ingresos por Arrendamiento de Inmuebles',
      'Otros ingresos',
      'Prestación de servicios',
      'Rifas y colectas',
      'Servicio de inspecciones y cursos',
    ],
  },
  {
    id: 'fondos-publicos-leyes',
    label: 'Fondos Públicos provenientes de otras leyes',
    items: [
      'Conaf',
      'Donaciones (Ley N°19.862)',
      'Fondo Nacional de Desarrollo Regional (FNDR) y Fondo Presidente de la República',
      'Ley de Sociedades Anónimas',
      'Otros fondos públicos',
      'Polla Chilena de Beneficencia',
    ],
  },
  {
    id: 'ingresos-financieros',
    label: 'Ingresos Financieros',
    items: [
      'Intereses y reajustes financieros',
      'Inversiones Financieras',
    ],
  },
  {
    id: 'otros-ingresos',
    label: 'Otros Ingresos',
    items: [
      'Anticipos por pagos',
      'Aportes de Compañías',
      'Devolución de préstamos a Compañías',
      'Devolución de Préstamos a personal contratado',
      'Ingresos por devolución de caja chica',
      'Ingresos por devolución de viáticos',
      'Ingresos por préstamos de Compañías',
      'Ingresos por préstamo del Cuerpo de Bomberos a las Compañías',
      'Ingreso por préstamos de particulares',
      'Ingresos por préstamos Junta Nacional de Cuerpos de Bomberos',
      'Ingresos por Resoluciones Jurídicas',
      'Pago de deudores',
      'Préstamos de Instituciones Financieras',
      'Préstamos hipotecarios',
      'Sobregiros',
      'Venta de Bienes Raíces',
      'Venta de Material mayor',
      'Venta de Material menor',
    ],
  },
  {
    id: 'subvencion-municipal',
    label: 'Subvención Municipal',
    items: [
      'Por Municipalidad',
    ],
  },
  {
    id: 'transferencias-ley-presupuesto',
    label: 'Transferencias de Recursos contemplados en la ley de Presupuesto del Sector Público',
    items: [
      'Ayuda Extraordinaria, Reparaciones y Mantenciones de Cuerpos de Bomberos',
      'Gastos de Operación de Cuerpos de Bomberos',
      'Inversiones de Cuerpos de Bomberos',
      'Otros Aportes Fiscales',
    ],
  },
]

const CATEGORIAS_EGRESOS = [
  {
    id: 'adquisicion-mantenimiento',
    label: 'Adquisición, Mantenimiento y reparaciones',
    items: [
      'Adquisición de equipos de comunicaciones y audiovisuales',
      'Adquisición de Material Mayor',
      'Adquisición de Material Menor',
      'Aportes por adquisición de Material Menor',
      'Materiales para Mantenimiento y Reparaciones',
      'Reparación de material mayor',
      'Reparación de material menor',
      'Servicios de Construcción, Mantención y reparación de la infraestructura de bomberos',
      'Servicios de Mantención y Reparación de Maquinarias, Muebles y Equipos',
      'Servicios de Mantención y Reparación de Vehículos',
      'Uniformes de parada',
    ],
  },
  {
    id: 'capacitacion',
    label: 'Capacitación y Perfeccionamiento',
    items: [
      'De los miembros voluntarios',
      'Del personal contratado',
    ],
  },
  {
    id: 'consumo',
    label: 'Elementos y servicios de consumo',
    items: [
      'Alimentación y consumo',
      'Alimentos y bebidas para guardia nocturna',
      'Combustibles',
      'Consumo de Agua',
      'Consumo de Electricidad',
      'Consumo de Gas y otros combustibles para calefacción',
      'Lubricantes',
      'Materiales de Enseñanza',
      'Materiales y útiles de aseo',
      'Materiales y Útiles de Oficina',
      'Materiales y Útiles para primeros auxilios',
      'Otros Gastos',
      'Productos Químicos destinados al servicio bomberil',
      'Servicio Telefónico',
      'Uniformes del personal contratado',
    ],
  },
  {
    id: 'computacion',
    label: 'Gastos en Computación',
    items: [
      'Arriendo de Equipos Computacionales',
      'Mantenimiento y Reparaciones de Computadores',
      'Materiales Computacionales de Uso o Consumo Corriente',
    ],
  },
  {
    id: 'gastos-financieros',
    label: 'Gastos Financieros',
    items: [
      'Gastos Financieros',
      'Intereses pagados (Primas, Comisiones, etc.)',
      'Reajustes pagados',
    ],
  },
  {
    id: 'gastos-no-operacionales',
    label: 'Gastos No Operacionales o No Propios del Servicio',
    items: [
      'Alimentos y bebidas para celebración',
      'Aportes a la JNCB',
      'Combustible por actividades',
      'Honorarios por Actividades',
      'Identificación bomberil',
      'Imprevistos',
      'Otros gastos por actividades no propias del servicio',
      'Reparaciones por actividades',
    ],
  },
  {
    id: 'inversiones',
    label: 'Inversiones',
    items: [
      'Inversiones en Bienes Raíces',
      'Inversiones en valores mobiliarios',
    ],
  },
  {
    id: 'otros-egresos',
    label: 'Otros Egresos',
    items: [
      'Aportes a las Compañías',
      'Pago de deuda Bancaria',
      'Pago de Préstamo de Particulares',
      'Pago de préstamos a la Junta Nacional de Cuerpos de Bomberos',
      'Pago de Préstamos Hipotecarios',
      'Premios y trofeos',
      'Préstamos a las Compañías',
      'Préstamos de Compañías al Cuerpo',
      'Subvencionales a las Compañías',
    ],
  },
  {
    id: 'remuneraciones',
    label: 'Remuneraciones y Gastos del Personal Contratado',
    items: [
      'Cotizaciones Previsionales',
      'Devolución de Préstamos a Caja Compensación o institucionales similares',
      'Honorarios',
      'Impuesto único de 2° categoría',
      'Indemnizaciones',
      'Préstamos al personal contratado',
      'Remuneraciones del Personal Contratado',
      'Retenciones por Honorarios',
      'Viáticos destinados a personal contratado',
    ],
  },
  {
    id: 'servicios-generales',
    label: 'Servicios Generales',
    items: [
      'Arriendo de Inmuebles',
      'Caja Chica',
      'Central de Alarmas',
      'Comunicaciones, TV cable e Internet',
      'Gastos en Actividades Estatutarias y Sociales',
      'Gastos legales y notariales',
      'Movilización',
      'Otros Gastos',
      'Pasajes y Fletes',
      'Peajes',
      'Publicidad y Difusión',
      'Seguros Generales y Contribuciones',
      'Servicio de Aseo',
      'Servicio de correo',
      'Viáticos a voluntarios',
    ],
  },
]

const FORMAS_PAGO = [
  'Efectivo',
  'Cheque',
  'Transferencia Electrónica',
  'Tarjeta Débito',
  'Tarjeta Crédito',
  'Depósito Bancario',
]

const categoriasFiltradas = computed(() => {
  const groups = tipoRegistro.value === 'Ingreso' ? CATEGORIAS_INGRESOS : CATEGORIAS_EGRESOS
  const flat = []
  for (const group of groups) {
    flat.push({
      value: `header:${group.id}`,
      label: group.label,
      isHeader: true,
    })
    for (const item of group.items) {
      flat.push({
        value: `${tipoRegistro.value.toLowerCase()}:${group.id}:${item}`,
        label: item,
        isHeader: false,
      })
    }
  }
  return flat
})

const labelProveedor = computed(() =>
  tipoRegistro.value === 'Ingreso' ? 'Aportante' : 'Proveedor'
)

const toggleOptions = [
  { value: 'Ingreso', label: 'Registrar Ingreso' },
  { value: 'Egreso', label: 'Registrar Egreso' },
]

function resetForm() {
  nDoc.value = ''
  fecha.value = ''
  formaPago.value = ''
  proveedor.value = ''
  banco.value = ''
  detalleInterno.value = ''
  glosaOficial.value = ''
  monto.value = null
}

function handleSubmit() {
  // In a real app, save the transaction
  resetForm()
  emit('close')
}

function handleCancel() {
  resetForm()
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="show"
      class="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        class="absolute inset-0 bg-black/50 backdrop-blur-sm"
        @click="handleCancel"
      ></div>

      <div
        v-auto-animate
        class="relative w-full max-w-xl bg-white dark:bg-surface rounded-2xl shadow-2xl shadow-black/20 max-h-[90vh] flex flex-col"
      >
        <!-- Header -->
        <div class="flex items-center justify-between px-8 pt-8 pb-4 shrink-0">
          <div>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Nuevo Registro Contable</h3>
            <p class="text-sm text-gray-400 dark:text-text-muted mt-0.5">Complete los datos de la transacción</p>
          </div>
          <button
            class="p-2 text-gray-400 dark:text-text-muted hover:text-gray-600 rounded-xl hover:bg-gray-100 dark:hover:bg-surface-light transition-colors"
            @click="handleCancel"
          >
            <X :size="20" />
          </button>
        </div>

        <!-- Scrollable form -->
        <form @submit.prevent="handleSubmit" class="px-8 pb-8 overflow-y-auto">
          <div class="space-y-5">
            <!-- Toggle Ingreso/Egreso -->
            <div class="flex items-center gap-1 bg-gray-100 dark:bg-surface-light rounded-xl p-0.5 w-fit">
              <button
                v-for="opt in toggleOptions"
                :key="opt.value"
                type="button"
                class="px-5 py-2 text-sm font-semibold rounded-lg transition-all"
                :class="tipoRegistro === opt.value
                  ? 'bg-white dark:bg-background text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-500 dark:text-text-muted hover:text-gray-700 dark:hover:text-white'"
                @click="tipoRegistro = opt.value; glosaOficial = ''"
              >
                {{ opt.label }}
              </button>
            </div>

            <!-- Row: N° Documento + Fecha -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-text-muted mb-1.5">N° Documento</label>
                <input
                  v-model="nDoc"
                  type="text"
                  class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                  placeholder="Ej: B-001, F-045"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-text-muted mb-1.5">Fecha</label>
                <input
                  v-model="fecha"
                  type="date"
                  class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                />
              </div>
            </div>

            <!-- Forma de Pago -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-text-muted mb-1.5">Forma de Pago</label>
              <select
                v-model="formaPago"
                class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
              >
                <option value="" disabled selected>Seleccione forma de pago</option>
                <option v-for="fp in FORMAS_PAGO" :key="fp" :value="fp">{{ fp }}</option>
              </select>
            </div>

            <!-- Proveedor/Aportante + Banco (only Ingreso) -->
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-text-muted mb-1.5">{{ labelProveedor }}</label>
                <input
                  v-model="proveedor"
                  type="text"
                  class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                  :placeholder="'Nombre del ' + labelProveedor.toLowerCase()"
                />
              </div>
              <div v-if="tipoRegistro === 'Ingreso'">
                <label class="block text-sm font-medium text-gray-700 dark:text-text-muted mb-1.5">Banco</label>
                <input
                  v-model="banco"
                  type="text"
                  class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                  placeholder="Nombre del banco"
                />
              </div>
            </div>

            <!-- DETALLE INTERNO (free text) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-text-muted mb-1.5">
                Detalle Interno
                <span class="text-gray-400 dark:text-text-muted font-normal">(uso personal del tesorero)</span>
              </label>
              <input
                v-model="detalleInterno"
                type="text"
                class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                placeholder="Ej: Compra de 5 mangueras para el carro bomba"
              />
            </div>

            <!-- GLOSA OFICIAL (select obligatorio) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-text-muted mb-1.5">
                Glosa Oficial
                <span class="text-[#E71506] font-normal">*</span>
              </label>
              <select
                v-model="glosaOficial"
                class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
              >
                <option value="" disabled selected>Seleccione la glosa oficial de la transacción</option>
                <optgroup label="INGRESOS" v-if="tipoRegistro === 'Ingreso'">
                  <template v-for="cat in categoriasFiltradas" :key="cat.value">
                    <option
                      v-if="cat.isHeader"
                      disabled
                      class="font-semibold text-gray-500 dark:text-text-muted bg-gray-50 dark:bg-surface"
                    >{{ cat.label }}</option>
                    <option
                      v-else
                      :value="cat.value"
                      class="pl-4"
                    >{{ cat.label }}</option>
                  </template>
                </optgroup>
                <optgroup label="EGRESOS" v-else>
                  <template v-for="cat in categoriasFiltradas" :key="cat.value">
                    <option
                      v-if="cat.isHeader"
                      disabled
                      class="font-semibold text-gray-500 dark:text-text-muted bg-gray-50 dark:bg-surface"
                    >{{ cat.label }}</option>
                    <option
                      v-else
                      :value="cat.value"
                      class="pl-4"
                    >{{ cat.label }}</option>
                  </template>
                </optgroup>
              </select>
            </div>

            <!-- Monto -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-text-muted mb-1.5">Monto</label>
              <div class="relative">
                <span class="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-400 dark:text-text-muted font-semibold">$</span>
                <input
                  v-model.number="monto"
                  type="number"
                  class="w-full rounded-xl border border-gray-200 bg-gray-50 pl-8 pr-4 py-2.5 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
                  placeholder="0"
                />
              </div>
            </div>

            <!-- Adjuntar Boleta (HU-06) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-text-muted mb-1.5">Boleta / Documento Adjunto</label>
              <button
                type="button"
                class="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-dashed border-gray-200 dark:border-surface-light rounded-xl text-sm font-medium text-gray-500 dark:text-text-muted hover:border-primary/30 hover:text-primary hover:bg-primary/5 transition-all"
              >
                <Upload :size="18" />
                Adjuntar Boleta
              </button>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex items-center justify-end gap-3 mt-8 pt-6 border-t border-gray-100 dark:border-surface-light">
            <button
              type="button"
              class="px-5 py-2.5 text-sm font-medium text-gray-600 dark:text-text-muted bg-gray-100 dark:bg-surface-light rounded-xl hover:bg-gray-200 dark:hover:bg-surface transition-colors"
              @click="handleCancel"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="px-6 py-2.5 text-sm font-semibold text-white rounded-xl transition-all shadow-lg"
              style="background-color: #E71506; box-shadow: 0 4px 14px rgba(231, 21, 6, 0.3);"
            >
              Guardar Registro
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
select option:disabled {
  color: #6b7280;
  font-weight: 600;
  background: #f9fafb;
}
select option {
  padding: 4px 8px;
}
</style>

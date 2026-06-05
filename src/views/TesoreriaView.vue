<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuth } from '@/composables/useAuth'
import NuevoRegistroModal from '@/components/NuevoRegistroModal.vue'
import ActaContablePrint from '@/components/ActaContablePrint.vue'
import CierreMensualModal from '@/components/CierreMensualModal.vue'
import {
  Plus, FileSpreadsheet, Lock, ArrowUpRight, ArrowDownRight,
  Wallet, Search, Eye, Unlock,
} from 'lucide-vue-next'

const { canEdit, role } = useAuth()
const readOnly = computed(() => !canEdit())

const showNuevoRegistro = ref(false)
const showActa = ref(false)
const showCierre = ref(false)
const busqueda = ref('')

const meses = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
]

const ahora = new Date()
const mesActivo = ref(ahora.getMonth())     // 0-11 — confirmed
const anioActivo = ref(ahora.getFullYear()) // confirmed
const mesPreview = ref(mesActivo.value)     // carousel preview
const anioPreview = ref(anioActivo.value)
const showCarousel = ref(false)

// Tracks which months are closed: "YYYY-MM" -> bool
const mesesCerrados = ref({})

const mesCerrado = computed(() =>
  mesesCerrados.value[`${anioActivo.value}-${String(mesActivo.value + 1).padStart(2, '0')}`] ?? false
)

const mesLabel = computed(() => meses[mesActivo.value])
const anioLabel = computed(() => anioActivo.value)

// Month navigation (loops within the year, no year change)
function mesAnterior() {
  mesPreview.value = mesPreview.value === 0 ? 11 : mesPreview.value - 1
}
function mesSiguiente() {
  mesPreview.value = mesPreview.value === 11 ? 0 : mesPreview.value + 1
}
function irMes(idx) { mesPreview.value = idx }

// Year navigation (bounded, no loop)
function anioAnterior() {
  if (anioPreview.value > anioMinimo) anioPreview.value--
}
function anioSiguiente() {
  if (anioPreview.value < anioMaximo) anioPreview.value++
}
function irAnio(year) { anioPreview.value = year }

function onWheelMes(e) {
  if (e.deltaY > 0) mesSiguiente()
  else mesAnterior()
}
function onWheelAnio(e) {
  if (e.deltaY > 0) anioSiguiente()
  else anioAnterior()
}

function abrirCarousel() {
  mesPreview.value = mesActivo.value
  anioPreview.value = anioActivo.value
  showCarousel.value = true
}

function confirmarSeleccion() {
  mesActivo.value = mesPreview.value
  anioActivo.value = anioPreview.value
  showCarousel.value = false
}

function onCierreConfirmado() {
  const key = `${anioActivo.value}-${String(mesActivo.value + 1).padStart(2, '0')}`
  mesesCerrados.value = { ...mesesCerrados.value, [key]: true }
}

const transacciones = ref([
  // ═══════════════════════════════════════════
  // 2025
  // ═══════════════════════════════════════════
  // Diciembre 2025
  { id: 101, fecha: '2025-12-20', nDoc: '3147281', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'I. Municipalidad', banco: 'BancoEstado', detalleInterno: 'Subvención municipal Diciembre', glosaOficial: 'Subvención Municipal > Por Municipalidad', monto: 1500000, tieneBoleta: false },
  { id: 102, fecha: '2025-12-18', nDoc: '8792456310', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Empresa Eléctrica SA', banco: '', detalleInterno: 'Pago electricidad Diciembre', glosaOficial: 'Elementos y servicios de consumo > Consumo de Electricidad', monto: 92000, tieneBoleta: true },
  { id: 103, fecha: '2025-12-15', nDoc: '5632109', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Socios Varios', banco: '', detalleInterno: 'Cuotas sociales Diciembre', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 280000, tieneBoleta: true },
  { id: 104, fecha: '2025-12-10', nDoc: '451298736210483', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Taller Mecánico Pérez', banco: '', detalleInterno: 'Mantención mayor ZX-45', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Servicios de Mantención y Reparación de Vehículos', monto: 350000, tieneBoleta: true },
  // Noviembre 2025
  { id: 105, fecha: '2025-11-25', nDoc: '9876123450', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Gobierno Regional', banco: 'Santander', detalleInterno: 'Fondo FNDR Noviembre', glosaOficial: 'Fondos Públicos provenientes de otras leyes > Fondo Nacional de Desarrollo Regional (FNDR) y Fondo Presidente de la República', monto: 2000000, tieneBoleta: false },
  { id: 106, fecha: '2025-11-20', nDoc: '3104982', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Distribuidora de Gas SA', banco: '', detalleInterno: 'Gas cuartel Noviembre', glosaOficial: 'Elementos y servicios de consumo > Consumo de Gas y otros combustibles para calefacción', monto: 88000, tieneBoleta: true },
  { id: 107, fecha: '2025-11-15', nDoc: '62134578901', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Donante Anónimo', banco: '', detalleInterno: 'Donación equipos menores', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Donaciones', monto: 120000, tieneBoleta: false },
  { id: 108, fecha: '2025-11-10', nDoc: '7823451', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Aseo Industrial LTDA', banco: '', detalleInterno: 'Servicio aseo Noviembre', glosaOficial: 'Servicios Generales > Servicio de Aseo', monto: 65000, tieneBoleta: true },
  { id: 109, fecha: '2025-11-05', nDoc: '561239087612345', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Telecomunicaciones Chile', banco: '', detalleInterno: 'Internet y telefonía Noviembre', glosaOficial: 'Servicios Generales > Comunicaciones, TV cable e Internet', monto: 45000, tieneBoleta: true },
  // Octubre 2025
  { id: 110, fecha: '2025-10-22', nDoc: '4123987', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Cía. de Bomberos', banco: 'BancoEstado', detalleInterno: 'Aporte Cía. recibido Octubre', glosaOficial: 'Otros Ingresos > Aportes de Compañías', monto: 600000, tieneBoleta: false },
  { id: 111, fecha: '2025-10-18', nDoc: '99872345610', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Copec SA', banco: '', detalleInterno: 'Combustible flota Octubre', glosaOficial: 'Elementos y servicios de consumo > Combustibles', monto: 135000, tieneBoleta: true },
  { id: 112, fecha: '2025-10-12', nDoc: '671234098512346', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Equipos COM SPA', banco: '', detalleInterno: 'Compra mangueras 30m', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Adquisición de equipos de comunicaciones y audiovisuales', monto: 380000, tieneBoleta: true },
  { id: 113, fecha: '2025-10-05', nDoc: '2345098', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Seguros Chile SA', banco: '', detalleInterno: 'Seguro equipos bomberiles', glosaOficial: 'Servicios Generales > Seguros Generales y Contribuciones', monto: 210000, tieneBoleta: true },
  // Septiembre 2025
  { id: 114, fecha: '2025-09-28', nDoc: '34561278901', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Socios Varios', banco: '', detalleInterno: 'Cuotas sociales Septiembre', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 265000, tieneBoleta: true },
  { id: 115, fecha: '2025-09-20', nDoc: '8901234', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Empresa Eléctrica SA', banco: '', detalleInterno: 'Electricidad Septiembre', glosaOficial: 'Elementos y servicios de consumo > Consumo de Electricidad', monto: 78000, tieneBoleta: true },
  { id: 116, fecha: '2025-09-15', nDoc: '123456789012345', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Taller Mecánico Pérez', banco: '', detalleInterno: 'Reparación bomba ZX-46', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Servicios de Mantención y Reparación de Vehículos', monto: 195000, tieneBoleta: true },

  // ═══════════════════════════════════════════
  // 2026 — Enero
  // ═══════════════════════════════════════════
  { id: 201, fecha: '2026-01-28', nDoc: '4567891', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'I. Municipalidad', banco: 'BancoEstado', detalleInterno: 'Subvención municipal Enero', glosaOficial: 'Subvención Municipal > Por Municipalidad', monto: 1500000, tieneBoleta: false },
  { id: 202, fecha: '2026-01-25', nDoc: '56789123450', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Empresa Eléctrica SA', banco: '', detalleInterno: 'Pago electricidad Enero', glosaOficial: 'Elementos y servicios de consumo > Consumo de Electricidad', monto: 95000, tieneBoleta: true },
  { id: 203, fecha: '2026-01-20', nDoc: '6789012', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Socios Varios', banco: '', detalleInterno: 'Cuotas sociales Enero', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 310000, tieneBoleta: true },
  { id: 204, fecha: '2026-01-15', nDoc: '789012345678901', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Copec SA', banco: '', detalleInterno: 'Combustible flota Enero', glosaOficial: 'Elementos y servicios de consumo > Combustibles', monto: 145000, tieneBoleta: true },
  { id: 205, fecha: '2026-01-10', nDoc: '89012345601', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Cía. de Bomberos', banco: 'BancoEstado', detalleInterno: 'Aporte Cía. recibido Enero', glosaOficial: 'Otros Ingresos > Aportes de Compañías', monto: 450000, tieneBoleta: false },
  { id: 206, fecha: '2026-01-05', nDoc: '9012345', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Telecomunicaciones Chile', banco: '', detalleInterno: 'Internet y telefonía Enero', glosaOficial: 'Servicios Generales > Comunicaciones, TV cable e Internet', monto: 45000, tieneBoleta: true },

  // ═══════════════════════════════════════════
  // 2026 — Febrero
  // ═══════════════════════════════════════════
  { id: 207, fecha: '2026-02-25', nDoc: '12347890123', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Gobierno Regional', banco: 'Santander', detalleInterno: 'Fondo FNDR Febrero', glosaOficial: 'Fondos Públicos provenientes de otras leyes > Fondo Nacional de Desarrollo Regional (FNDR) y Fondo Presidente de la República', monto: 1800000, tieneBoleta: false },
  { id: 208, fecha: '2026-02-22', nDoc: '2345890', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Taller Mecánico Pérez', banco: '', detalleInterno: 'Mantención preventiva flota', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Servicios de Mantención y Reparación de Vehículos', monto: 220000, tieneBoleta: true },
  { id: 209, fecha: '2026-02-18', nDoc: '345690123456789', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Donante Anónimo', banco: '', detalleInterno: 'Donación para equipos mayores', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Donaciones', monto: 500000, tieneBoleta: false },
  { id: 210, fecha: '2026-02-15', nDoc: '4567012', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Distribuidora de Gas SA', banco: '', detalleInterno: 'Gas cuartel Febrero', glosaOficial: 'Elementos y servicios de consumo > Consumo de Gas y otros combustibles para calefacción', monto: 102000, tieneBoleta: true },
  { id: 211, fecha: '2026-02-10', nDoc: '56781234567', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Aseo Industrial LTDA', banco: '', detalleInterno: 'Servicio aseo Febrero', glosaOficial: 'Servicios Generales > Servicio de Aseo', monto: 65000, tieneBoleta: true },
  { id: 212, fecha: '2026-02-05', nDoc: '6789230', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Socios Varios', banco: '', detalleInterno: 'Cuotas sociales Febrero', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 295000, tieneBoleta: true },

  // ═══════════════════════════════════════════
  // 2026 — Marzo
  // ═══════════════════════════════════════════
  { id: 213, fecha: '2026-03-28', nDoc: '78903456789012', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'I. Municipalidad', banco: 'BancoEstado', detalleInterno: 'Subvención municipal Marzo', glosaOficial: 'Subvención Municipal > Por Municipalidad', monto: 1500000, tieneBoleta: false },
  { id: 214, fecha: '2026-03-25', nDoc: '8901456', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Equipos COM SPA', banco: '', detalleInterno: 'Compra 2 equipos de respiración', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Adquisición de equipos de comunicaciones y audiovisuales', monto: 680000, tieneBoleta: true },
  { id: 215, fecha: '2026-03-20', nDoc: '90125678901', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Sede Compañía', banco: '', detalleInterno: 'Cuotas sociales sede Marzo', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 120000, tieneBoleta: true },
  { id: 216, fecha: '2026-03-15', nDoc: '1236780', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Empresa Eléctrica SA', banco: '', detalleInterno: 'Electricidad Marzo', glosaOficial: 'Elementos y servicios de consumo > Consumo de Electricidad', monto: 88000, tieneBoleta: true },
  { id: 217, fecha: '2026-03-10', nDoc: '234789012345678', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Telecomunicaciones Chile', banco: '', detalleInterno: 'Internet y telefonía Marzo', glosaOficial: 'Servicios Generales > Comunicaciones, TV cable e Internet', monto: 45000, tieneBoleta: true },
  { id: 218, fecha: '2026-03-05', nDoc: '3458901', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Cía. de Bomberos', banco: 'BCI', detalleInterno: 'Aporte Cía. recibido Marzo', glosaOficial: 'Otros Ingresos > Aportes de Compañías', monto: 550000, tieneBoleta: false },

  // ═══════════════════════════════════════════
  // 2026 — Abril
  // ═══════════════════════════════════════════
  { id: 9, fecha: '2026-04-28', nDoc: '45690123890', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'I. Municipalidad', banco: 'BancoEstado', detalleInterno: 'Subvención municipal abril', glosaOficial: 'Subvención Municipal > Por Municipalidad', monto: 1500000, tieneBoleta: false },
  { id: 10, fecha: '2026-04-25', nDoc: '5670123', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Seguros Chile SA', banco: '', detalleInterno: 'Seguro anual vehículos bomberiles', glosaOficial: 'Servicios Generales > Seguros Generales y Contribuciones', monto: 320000, tieneBoleta: true },
  { id: 15, fecha: '2026-04-20', nDoc: '67812345678901', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Telecomunicaciones Chile', banco: '', detalleInterno: 'Pago internet y telefonía cuartel', glosaOficial: 'Servicios Generales > Comunicaciones, TV cable e Internet', monto: 45000, tieneBoleta: true },
  { id: 16, fecha: '2026-04-15', nDoc: '7892340', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Gobierno Regional', banco: 'BancoEstado', detalleInterno: 'Fondo FNDR recibido', glosaOficial: 'Fondos Públicos provenientes de otras leyes > Fondo Nacional de Desarrollo Regional (FNDR) y Fondo Presidente de la República', monto: 2500000, tieneBoleta: false },
  { id: 219, fecha: '2026-04-12', nDoc: '89034561234', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Copec SA', banco: '', detalleInterno: 'Combustible flota Abril', glosaOficial: 'Elementos y servicios de consumo > Combustibles', monto: 130000, tieneBoleta: true },
  { id: 220, fecha: '2026-04-08', nDoc: '9014567', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Socios Varios', banco: '', detalleInterno: 'Cuotas sociales Abril', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 275000, tieneBoleta: true },
  { id: 221, fecha: '2026-04-05', nDoc: '123567890123456', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Distribuidora de Gas SA', banco: '', detalleInterno: 'Gas cuartel Abril', glosaOficial: 'Elementos y servicios de consumo > Consumo de Gas y otros combustibles para calefacción', monto: 85000, tieneBoleta: true },

  // ═══════════════════════════════════════════
  // 2026 — Mayo
  // ═══════════════════════════════════════════
  { id: 2, fecha: '2026-05-28', nDoc: '2346789', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Taller Mecánico Pérez', banco: '', detalleInterno: 'Cambio de aceite y filtros ZX-45', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Servicios de Mantención y Reparación de Vehículos', monto: 180000, tieneBoleta: true },
  { id: 3, fecha: '2026-05-25', nDoc: '34578901234', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Sede Compañía', banco: '', detalleInterno: 'Cuota social sede cobrada', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 95000, tieneBoleta: false },
  { id: 4, fecha: '2026-05-20', nDoc: '4568901', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Equipos COM SPA', banco: '', detalleInterno: 'Compra 2 radios portátiles', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Adquisición de equipos de comunicaciones y audiovisuales', monto: 420000, tieneBoleta: true },
  { id: 5, fecha: '2026-05-15', nDoc: '567901234567890', formaPago: 'Cheque', tipo: 'Ingreso', proveedor: 'Cía. de Bomberos', banco: 'Santander', detalleInterno: 'Aporte extraordinario Cía. recibido', glosaOficial: 'Otros Ingresos > Aportes de Compañías', monto: 500000, tieneBoleta: false },
  { id: 6, fecha: '2026-05-10', nDoc: '6780123', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Empresa Eléctrica SA', banco: '', detalleInterno: 'Pago cuentas luz, agua, gas cuartel', glosaOficial: 'Elementos y servicios de consumo > Consumo de Electricidad', monto: 85000, tieneBoleta: true },
  { id: 7, fecha: '2026-05-05', nDoc: '78912345678', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Donante Anónimo', banco: '', detalleInterno: 'Donación particular equipos', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Donaciones', monto: 350000, tieneBoleta: false },
  { id: 8, fecha: '2026-05-02', nDoc: '8902345', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Copec SA', banco: '', detalleInterno: 'Carga combustible flota Mayo', glosaOficial: 'Elementos y servicios de consumo > Combustibles', monto: 120000, tieneBoleta: true },
  { id: 222, fecha: '2026-05-22', nDoc: '90134567890123', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Aseo Industrial LTDA', banco: '', detalleInterno: 'Servicio aseo Mayo', glosaOficial: 'Servicios Generales > Servicio de Aseo', monto: 65000, tieneBoleta: true },
  { id: 223, fecha: '2026-05-18', nDoc: '1234567', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Gobierno Regional', banco: 'BancoEstado', detalleInterno: 'Fondo FNDR Mayo', glosaOficial: 'Fondos Públicos provenientes de otras leyes > Fondo Nacional de Desarrollo Regional (FNDR) y Fondo Presidente de la República', monto: 1500000, tieneBoleta: false },
  { id: 224, fecha: '2026-05-08', nDoc: '23456789101', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Telecomunicaciones Chile', banco: '', detalleInterno: 'Internet y telefonía Mayo', glosaOficial: 'Servicios Generales > Comunicaciones, TV cable e Internet', monto: 45000, tieneBoleta: true },

  // ═══════════════════════════════════════════
  // 2026 — Junio (30 entries)
  // ═══════════════════════════════════════════
  // INGRESOS — Junio
  { id: 1, fecha: '2026-06-30', nDoc: '3456789', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Socios Varios', banco: '', detalleInterno: 'Cuotas sociales Junio', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 320000, tieneBoleta: true },
  { id: 301, fecha: '2026-06-29', nDoc: '45678901234567', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'I. Municipalidad', banco: 'BancoEstado', detalleInterno: 'Subvención municipal Junio', glosaOficial: 'Subvención Municipal > Por Municipalidad', monto: 1500000, tieneBoleta: false },
  { id: 302, fecha: '2026-06-28', nDoc: '5678901', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Gobierno Regional', banco: 'Santander', detalleInterno: 'Fondo FNDR Junio', glosaOficial: 'Fondos Públicos provenientes de otras leyes > Fondo Nacional de Desarrollo Regional (FNDR) y Fondo Presidente de la República', monto: 2200000, tieneBoleta: false },
  { id: 303, fecha: '2026-06-27', nDoc: '67890123456', formaPago: 'Cheque', tipo: 'Ingreso', proveedor: 'Cía. de Bomberos', banco: 'BancoEstado', detalleInterno: 'Aporte Cía. recibido Junio', glosaOficial: 'Otros Ingresos > Aportes de Compañías', monto: 480000, tieneBoleta: false },
  { id: 12, fecha: '2026-06-25', nDoc: '7890123', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'I. Municipalidad', banco: 'BancoEstado', detalleInterno: 'Subvención municipal extra Junio', glosaOficial: 'Subvención Municipal > Por Municipalidad', monto: 500000, tieneBoleta: false },
  { id: 304, fecha: '2026-06-24', nDoc: '89012345678901', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Donante Anónimo', banco: '', detalleInterno: 'Donación equipos menores', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Donaciones', monto: 150000, tieneBoleta: false },
  { id: 305, fecha: '2026-06-22', nDoc: '9012345', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Sede Compañía', banco: '', detalleInterno: 'Cuota social sede Junio', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 130000, tieneBoleta: true },
  { id: 306, fecha: '2026-06-20', nDoc: '12345678910', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Socios Varios', banco: '', detalleInterno: 'Cuotas sociales atrasadas', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 210000, tieneBoleta: true },
  { id: 14, fecha: '2026-06-18', nDoc: '2345678', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Donante Anónimo', banco: '', detalleInterno: 'Donación recibida para equipos', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Donaciones', monto: 180000, tieneBoleta: false },
  { id: 307, fecha: '2026-06-16', nDoc: '34567890123456', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Cía. de Bomberos', banco: 'BCI', detalleInterno: 'Aporte extraordinario Cía.', glosaOficial: 'Otros Ingresos > Aportes de Compañías', monto: 350000, tieneBoleta: false },
  { id: 308, fecha: '2026-06-14', nDoc: '4567890', formaPago: 'Cheque', tipo: 'Ingreso', proveedor: 'Gobierno Regional', banco: 'BancoEstado', detalleInterno: 'Fondo emergencia recibido', glosaOficial: 'Fondos Públicos provenientes de otras leyes > Fondo Nacional de Desarrollo Regional (FNDR) y Fondo Presidente de la República', monto: 800000, tieneBoleta: false },
  { id: 309, fecha: '2026-06-11', nDoc: '56789012345', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Socios Varios', banco: '', detalleInterno: 'Cuotas sociales quincena', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Cuotas sociales', monto: 175000, tieneBoleta: true },
  { id: 310, fecha: '2026-06-08', nDoc: '6789012', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'I. Municipalidad', banco: 'BancoEstado', detalleInterno: 'Aporte municipal extraordinario', glosaOficial: 'Subvención Municipal > Por Municipalidad', monto: 750000, tieneBoleta: false },
  { id: 311, fecha: '2026-06-04', nDoc: '78901234567890', formaPago: 'Efectivo', tipo: 'Ingreso', proveedor: 'Donante Privado', banco: '', detalleInterno: 'Donación empresa local', glosaOficial: 'Entradas Propias (Ingresos No Operacionales) > Donaciones', monto: 600000, tieneBoleta: false },
  { id: 312, fecha: '2026-06-02', nDoc: '8901234', formaPago: 'Transferencia', tipo: 'Ingreso', proveedor: 'Cía. de Bomberos', banco: 'Santander', detalleInterno: 'Aporte Cía. inicio mes', glosaOficial: 'Otros Ingresos > Aportes de Compañías', monto: 520000, tieneBoleta: false },
  // EGRESOS — Junio
  { id: 313, fecha: '2026-06-30', nDoc: '90123456789', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Empresa Eléctrica SA', banco: '', detalleInterno: 'Pago electricidad Junio', glosaOficial: 'Elementos y servicios de consumo > Consumo de Electricidad', monto: 98000, tieneBoleta: true },
  { id: 11, fecha: '2026-06-28', nDoc: '1234890', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Distribuidora de Gas SA', banco: '', detalleInterno: 'Pago cuentas gas cuartel Junio', glosaOficial: 'Elementos y servicios de consumo > Consumo de Gas y otros combustibles para calefacción', monto: 95000, tieneBoleta: true },
  { id: 314, fecha: '2026-06-26', nDoc: '23456789012345', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Copec SA', banco: '', detalleInterno: 'Combustible flota Junio', glosaOficial: 'Elementos y servicios de consumo > Combustibles', monto: 155000, tieneBoleta: true },
  { id: 315, fecha: '2026-06-24', nDoc: '3456789', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Taller Mecánico Pérez', banco: '', detalleInterno: 'Mantención preventiva ZX-45 y ZX-46', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Servicios de Mantención y Reparación de Vehículos', monto: 280000, tieneBoleta: true },
  { id: 13, fecha: '2026-06-22', nDoc: '45678901234', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Aseo Industrial LTDA', banco: '', detalleInterno: 'Servicio de aseo cuartel Junio', glosaOficial: 'Servicios Generales > Servicio de Aseo', monto: 65000, tieneBoleta: true },
  { id: 316, fecha: '2026-06-20', nDoc: '5678901', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Telecomunicaciones Chile', banco: '', detalleInterno: 'Internet y telefonía Junio', glosaOficial: 'Servicios Generales > Comunicaciones, TV cable e Internet', monto: 45000, tieneBoleta: true },
  { id: 317, fecha: '2026-06-18', nDoc: '67890123456789', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Seguros Chile SA', banco: '', detalleInterno: 'Seguro flota mayor Junio', glosaOficial: 'Servicios Generales > Seguros Generales y Contribuciones', monto: 250000, tieneBoleta: true },
  { id: 318, fecha: '2026-06-16', nDoc: '7890123', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Equipos COM SPA', banco: '', detalleInterno: 'Repuestos radios portátiles', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Adquisición de equipos de comunicaciones y audiovisuales', monto: 85000, tieneBoleta: true },
  { id: 319, fecha: '2026-06-14', nDoc: '89012345678', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Distribuidora de Gas SA', banco: '', detalleInterno: 'Gas cuartel recarga', glosaOficial: 'Elementos y servicios de consumo > Consumo de Gas y otros combustibles para calefacción', monto: 42000, tieneBoleta: true },
  { id: 320, fecha: '2026-06-12', nDoc: '9012345', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Proveedor Uniformes LTDA', banco: '', detalleInterno: 'Uniformes personal voluntario', glosaOficial: 'Elementos y servicios de consumo > Vestuarios y textiles', monto: 340000, tieneBoleta: true },
  { id: 321, fecha: '2026-06-10', nDoc: '12345678901234', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Empresa Eléctrica SA', banco: '', detalleInterno: 'Mantención instalación eléctrica', glosaOficial: 'Servicios Generales > Mantención de instalaciones', monto: 120000, tieneBoleta: true },
  { id: 322, fecha: '2026-06-08', nDoc: '2345678', formaPago: 'Efectivo', tipo: 'Egreso', proveedor: 'Ferretería Local', banco: '', detalleInterno: 'Materiales reparación cuartel', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Materiales y útimos de aseo', monto: 75000, tieneBoleta: true },
  { id: 323, fecha: '2026-06-06', nDoc: '34567890123', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Aseo Industrial LTDA', banco: '', detalleInterno: 'Limpieza profunda cuartel', glosaOficial: 'Servicios Generales > Servicio de Aseo', monto: 95000, tieneBoleta: true },
  { id: 324, fecha: '2026-06-04', nDoc: '4567890', formaPago: 'Cheque', tipo: 'Egreso', proveedor: 'Proveedor Agua SA', banco: '', detalleInterno: 'Pago consumo agua Junio', glosaOficial: 'Elementos y servicios de consumo > Consumo de Agua', monto: 32000, tieneBoleta: true },
  { id: 325, fecha: '2026-06-02', nDoc: '56789012345678', formaPago: 'Transferencia', tipo: 'Egreso', proveedor: 'Taller Mecánico Pérez', banco: '', detalleInterno: 'Alineamiento y balanceo ZX-46', glosaOficial: 'Adquisición, Mantenimiento y reparaciones > Servicios de Mantención y Reparación de Vehículos', monto: 65000, tieneBoleta: true },
])

// Filter: only transactions for the selected month/year
const transaccionesDelPeriodo = computed(() => {
  return transacciones.value.filter((t) => {
    const [y, m] = t.fecha.split('-').map(Number)
    return y === anioActivo.value && m === mesActivo.value + 1
  })
})

const transaccionesFiltradas = computed(() => {
  let resultado = transaccionesDelPeriodo.value

  if (busqueda.value.trim()) {
    const q = busqueda.value.toLowerCase()
    resultado = resultado.filter(
      (t) =>
        t.detalleInterno.toLowerCase().includes(q) ||
        t.glosaOficial.toLowerCase().includes(q) ||
        t.nDoc.toLowerCase().includes(q) ||
        t.proveedor.toLowerCase().includes(q)
    )
  }

  return resultado
})

const ingresosPanel = computed(() =>
  transaccionesFiltradas.value.filter((t) => t.tipo === 'Ingreso')
)

const egresosPanel = computed(() =>
  transaccionesFiltradas.value.filter((t) => t.tipo === 'Egreso')
)

const totalIngresos = computed(() =>
  transaccionesDelPeriodo.value.filter((t) => t.tipo === 'Ingreso').reduce((s, t) => s + t.monto, 0)
)

const totalEgresos = computed(() =>
  transaccionesDelPeriodo.value.filter((t) => t.tipo === 'Egreso').reduce((s, t) => s + t.monto, 0)
)

const saldoDisponible = computed(() => totalIngresos.value - totalEgresos.value)

const anioMinimo = 1992
const anioMaximo = 2050
const anioActual = new Date().getFullYear()

const aniosDisponibles = computed(() => {
  const years = []
  for (let y = anioActual; y >= anioMinimo; y--) {
    years.push(y)
  }
  return years
})

// Carousel helpers (based on preview)
const mesArriba = computed(() => mesPreview.value === 0 ? 11 : mesPreview.value - 1)
const mesAbajo = computed(() => mesPreview.value === 11 ? 0 : mesPreview.value + 1)
const anioArriba = computed(() => anioPreview.value < anioMaximo ? anioPreview.value + 1 : null)
const anioAbajo = computed(() => anioPreview.value > anioMinimo ? anioPreview.value - 1 : null)



// Click-outside to collapse without confirming
const carouselRef = ref(null)
function onClickOutside(e) {
  if (showCarousel.value && carouselRef.value && !carouselRef.value.contains(e.target)) {
    showCarousel.value = false
  }
}
onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))

function extraerGlosaCorta(glosa) {
  return glosa.split('>').pop().trim()
}

function formatCurrency(value) {
  return '$ ' + value.toLocaleString('es-CL')
}
</script>

<template>
  <div v-auto-animate class="space-y-6">
    <!-- Header + Period Selector -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div class="flex items-center gap-3">
          <h1 class="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Tesorería</h1>
          <span
            v-if="readOnly"
            class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200"
          >Solo Lectura</span>
        </div>
        <p class="text-sm text-gray-400 dark:text-text-muted mt-1">Libro de Caja — registro de transacciones financieras</p>
      </div>

      <!-- Period Selector: collapsed label / expanded dual carousel -->
      <div ref="carouselRef" class="relative">
        <!-- Collapsed: clickable label pill (v-show to keep in DOM for click-outside) -->
        <button
          v-show="!showCarousel"
          class="flex items-center gap-2 bg-white dark:bg-[#221E1A] rounded-xl border border-gray-200 dark:border-[#3B3934] shadow-sm px-4 py-2 hover:border-gray-300 dark:hover:border-[#3B3934] hover:shadow-md transition-all cursor-pointer select-none"
          @click="abrirCarousel"
        >
          <span class="text-sm font-bold text-gray-900 dark:text-white tracking-tight">{{ mesLabel }} {{ anioLabel }}</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-gray-400 dark:text-text-muted"><path d="M6 9l6 6 6-6"/></svg>
        </button>

        <!-- Expanded: dual carousel -->
        <div
          v-show="showCarousel"
          class="flex items-center gap-4 bg-white dark:bg-[#221E1A] rounded-xl border border-gray-200 dark:border-[#3B3934] shadow-lg px-4 py-3 select-none"
          @click.stop
        >
          <!-- Month carousel -->
          <div class="flex flex-col items-center gap-1" @wheel.prevent="onWheelMes">
            <button class="p-0.5 rounded hover:bg-gray-100 dark:hover:bg-[#3B3934] text-gray-400 dark:text-text-muted hover:text-gray-700 dark:hover:text-white transition-colors" @click="mesAnterior">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>
            </button>
            <button class="text-[11px] text-gray-300 dark:text-text-muted opacity-40 hover:opacity-80 hover:text-gray-500 dark:hover:text-white transition-all cursor-pointer" @click="irMes(mesArriba)">{{ meses[mesArriba] }}</button>
            <span class="text-sm font-bold text-gray-900 dark:text-white tracking-tight">{{ meses[mesPreview] }}</span>
            <button class="text-[11px] text-gray-300 dark:text-text-muted opacity-40 hover:opacity-80 hover:text-gray-500 dark:hover:text-white transition-all cursor-pointer" @click="irMes(mesAbajo)">{{ meses[mesAbajo] }}</button>
            <button class="p-0.5 rounded hover:bg-gray-100 dark:hover:bg-[#3B3934] text-gray-400 dark:text-text-muted hover:text-gray-700 dark:hover:text-white transition-colors" @click="mesSiguiente">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
            </button>
          </div>

          <!-- Year carousel -->
          <div class="flex flex-col items-center gap-1" @wheel.prevent="onWheelAnio">
            <button
              class="p-0.5 rounded hover:bg-gray-100 dark:hover:bg-[#3B3934] text-gray-400 dark:text-text-muted hover:text-gray-700 dark:hover:text-white transition-colors"
              :class="anioArriba === null ? 'opacity-20 pointer-events-none' : ''"
              @click="anioSiguiente"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>
            </button>
            <button
              v-if="anioArriba !== null"
              class="text-[11px] text-gray-300 dark:text-text-muted opacity-40 hover:opacity-80 hover:text-gray-500 dark:hover:text-white transition-all cursor-pointer"
              @click="irAnio(anioArriba)"
            >{{ anioArriba }}</button>
            <span v-else class="text-[11px] text-transparent">---</span>
            <span class="text-sm font-bold text-gray-900 dark:text-white tracking-tight">{{ anioPreview }}</span>
            <button
              v-if="anioAbajo !== null"
              class="text-[11px] text-gray-300 dark:text-text-muted opacity-40 hover:opacity-80 hover:text-gray-500 dark:hover:text-white transition-all cursor-pointer"
              @click="irAnio(anioAbajo)"
            >{{ anioAbajo }}</button>
            <span v-else class="text-[11px] text-transparent">---</span>
            <button
              class="p-0.5 rounded hover:bg-gray-100 dark:hover:bg-[#3B3934] text-gray-400 dark:text-text-muted hover:text-gray-700 dark:hover:text-white transition-colors"
              :class="anioAbajo === null ? 'opacity-20 pointer-events-none' : ''"
              @click="anioAnterior"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
            </button>
          </div>

          <!-- Right side: Seleccionar + status -->
          <div class="flex flex-col items-center gap-2 pl-2 border-l border-gray-100 dark:border-[#3B3934]">
            <button
              class="text-xs font-semibold text-white bg-[#9CB34D] hover:bg-[#8aa33d] px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
              @click="confirmarSeleccion"
              title="Confirmar período"
            >
              Seleccionar
            </button>
            <span
              class="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full"
              :class="mesCerrado
                ? 'bg-[#E71506]/10 text-[#E71506]'
                : 'bg-[#9CB34D]/10 text-[#9CB34D]'"
            >
              <component :is="mesCerrado ? Lock : Unlock" :size="10" />
              {{ mesCerrado ? 'Cerrado' : 'Abierto' }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Saldo KPI + Status -->
    <div
      class="relative overflow-hidden rounded-2xl border shadow-sm bg-white dark:bg-[#221E1A]"
      :class="saldoDisponible >= 0
        ? 'border-[#9CB34D]/20 dark:border-[#3B3934]'
        : 'border-[#E71506]/20 dark:border-[#3B3934]'"
    >
      <div class="relative z-10 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div class="flex items-center gap-4">
          <div
            class="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
            :class="saldoDisponible >= 0
              ? 'bg-[#9CB34D] shadow-[#9CB34D]/30'
              : 'bg-[#E71506] shadow-[#E71506]/30'"
          >
            <Wallet :size="28" class="text-white" />
          </div>
          <div>
            <p class="text-sm font-medium"
              :class="saldoDisponible >= 0 ? 'text-[#9CB34D]' : 'text-[#E71506]'"
            >Saldo Actual Disponible</p>
            <p class="text-3xl md:text-4xl font-bold tracking-tight mt-1 tabular-nums"
              :class="saldoDisponible >= 0 ? 'text-gray-900 dark:text-white' : 'text-[#E71506]'"
            >
              {{ formatCurrency(saldoDisponible) }}
            </p>
            <p class="text-xs mt-1 text-gray-400 dark:text-text-muted">
              {{ transaccionesDelPeriodo.length }} transacciones en {{ mesLabel }} {{ anioLabel }}
            </p>
          </div>
        </div>
        <div class="flex items-center gap-6">
          <div class="text-right">
            <p class="text-xs text-gray-400 dark:text-text-muted font-medium uppercase tracking-wide">Ingresos</p>
            <p class="text-lg font-bold tabular-nums" style="color: #9CB34D">{{ formatCurrency(totalIngresos) }}</p>
          </div>
          <div class="w-px h-10 bg-gray-200 dark:bg-surface-light"></div>
          <div class="text-right">
            <p class="text-xs text-gray-400 font-medium uppercase tracking-wide">Egresos</p>
            <p class="text-lg font-bold tabular-nums" style="color: #E71506">{{ formatCurrency(totalEgresos) }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex flex-wrap items-center gap-3">
      <button
        class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white rounded-xl transition-all shadow-lg bg-[#E71506] dark:bg-[#E71506] shadow-[#E71506]/30"
        @click="showNuevoRegistro = true"
        :disabled="mesCerrado || readOnly"
        :class="mesCerrado || readOnly ? 'opacity-50 cursor-not-allowed' : 'hover:brightness-110'"
        :title="readOnly ? 'Modo solo lectura — solo el Tesorero puede crear registros' : ''"
      >
        <Plus :size="18" />
        Nuevo Registro
      </button>
      <button
        class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-gray-200 dark:border-[#3B3934] bg-white dark:bg-[#221E1A] text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-[#3B3934] hover:border-gray-300 shadow-sm transition-all"
        @click="showCierre = true"
        :disabled="mesCerrado || readOnly"
        :class="mesCerrado || readOnly ? 'opacity-50 cursor-not-allowed' : ''"
        :title="readOnly ? 'Modo solo lectura' : (mesCerrado ? 'Mes cerrado' : 'Cerrar mes actual')"
      >
        <Lock :size="16" />
        Cerrar Mes
      </button>
      <button
        class="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-gray-200 dark:border-[#3B3934] bg-white dark:bg-[#221E1A] text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-[#3B3934] hover:border-gray-300 shadow-sm transition-all"
        @click="showActa = true"
      >
        <FileSpreadsheet :size="16" />
        Generar Acta de Entrega Contable
      </button>
    </div>

    <!-- Search bar (filters both panels) -->
    <div class="bg-white dark:bg-[#221E1A] rounded-2xl border border-gray-200 dark:border-[#3B3934] shadow-sm px-6 py-4">
      <div class="flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <div class="relative">
            <Search :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-text-muted" />
            <input
              v-model="busqueda"
              type="text"
              class="w-64 rounded-xl border border-gray-200 bg-gray-50 pl-9 pr-4 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white transition-all"
              placeholder="Buscar transacción..."
            />
          </div>
          <span class="text-xs font-medium text-gray-400 dark:text-text-muted bg-gray-100 dark:bg-surface-light px-2.5 py-1 rounded-full">
            {{ transaccionesFiltradas.length }} de {{ transaccionesDelPeriodo.length }}
          </span>
        </div>
      </div>
    </div>

    <!-- Two-column panel layout -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- ===== INGRESOS PANEL ===== -->
      <div class="bg-white dark:bg-[#221E1A] rounded-2xl border border-gray-200 dark:border-[#3B3934] shadow-sm overflow-hidden">
        <div class="flex items-center justify-between px-5 py-3 border-b border-[#9CB34D]/20" style="background: rgba(156, 179, 77, 0.07);">
          <div class="flex items-center gap-2">
            <ArrowUpRight :size="16" style="color: #9CB34D" />
            <h3 class="text-sm font-bold tracking-tight" style="color: #9CB34D;">INGRESOS</h3>
          </div>
          <span class="text-xs font-semibold px-2.5 py-1 rounded-full" style="background: rgba(156, 179, 77, 0.12); color: #9CB34D;">
            {{ ingresosPanel.length }}
          </span>
        </div>

        <div v-if="ingresosPanel.length > 0" class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-gray-50/80">
                <th class="text-left px-4 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">Fecha</th>
                <th class="text-left px-4 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">N.° Doc</th>
                <th class="text-left px-4 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">Detalle / Glosa</th>
                <th class="text-right px-4 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">Monto</th>
                <th class="text-center px-4 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[56px]">Doc</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100/60 dark:divide-surface-light">
              <tr
                v-for="(t, idx) in ingresosPanel"
                :key="t.id"
                class="transition-colors even:bg-gray-50/50 dark:even:bg-surface-light/30"
              >
                <td class="px-4 py-3 text-gray-500 dark:text-text-muted whitespace-nowrap text-[13px]">{{ t.fecha }}</td>
                <td class="px-4 py-3">
                  <span class="font-mono text-sm font-medium text-gray-700 dark:text-white">{{ t.nDoc }}</span>
                </td>
                <td class="px-4 py-3 max-w-[220px]">
                  <span class="text-gray-600 dark:text-text-muted text-[13px]" :title="t.glosaOficial">{{ extraerGlosaCorta(t.glosaOficial) }}</span>
                </td>
                <td class="px-4 py-3 text-right font-semibold tabular-nums whitespace-nowrap text-sm" style="color: #9CB34D;">
                  {{ formatCurrency(t.monto) }}
                </td>
                <td class="px-4 py-3 text-center">
                  <button
                    class="p-1.5 rounded-lg transition-colors"
                    :class="t.tieneBoleta
                      ? 'text-gray-400 dark:text-text-muted hover:text-[#9CB34D] hover:bg-[#9CB34D]/5'
                      : 'text-gray-200 dark:text-surface-light cursor-not-allowed'"
                    :title="t.tieneBoleta ? 'Ver boleta adjunta' : 'Sin boleta adjunta'"
                  >
                    <Eye :size="15" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          v-else
          class="flex flex-col items-center justify-center py-8 text-center"
        >
          <p class="text-sm font-medium text-gray-400 dark:text-text-muted">Sin ingresos</p>
          <p class="text-xs text-gray-300 dark:text-text-muted/60 mt-0.5">No hay ingresos registrados en este período</p>
        </div>
      </div>

      <!-- ===== EGRESOS PANEL ===== -->
      <div class="bg-white dark:bg-[#221E1A] rounded-2xl border border-gray-200 dark:border-[#3B3934] shadow-sm overflow-hidden">
        <div class="flex items-center justify-between px-5 py-3 border-b border-[#E71506]/20" style="background: rgba(231, 21, 6, 0.07);">
          <div class="flex items-center gap-2">
            <ArrowDownRight :size="16" style="color: #E71506" />
            <h3 class="text-sm font-bold tracking-tight" style="color: #E71506;">EGRESOS</h3>
          </div>
          <span class="text-xs font-semibold px-2.5 py-1 rounded-full" style="background: rgba(231, 21, 6, 0.12); color: #E71506;">
            {{ egresosPanel.length }}
          </span>
        </div>

        <div v-if="egresosPanel.length > 0" class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-gray-50/80">
                <th class="text-left px-4 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">Fecha</th>
                <th class="text-left px-4 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">N.° Doc</th>
                <th class="text-left px-4 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">Detalle / Glosa</th>
                <th class="text-right px-4 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest">Monto</th>
                <th class="text-center px-4 py-3 font-semibold text-gray-400 dark:text-text-muted text-[11px] uppercase tracking-widest w-[56px]">Doc</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100/60 dark:divide-surface-light">
              <tr
                v-for="(t, idx) in egresosPanel"
                :key="t.id"
                class="transition-colors even:bg-gray-50/50 dark:even:bg-surface-light/30"
              >
                <td class="px-4 py-3 text-gray-500 dark:text-text-muted whitespace-nowrap text-[13px]">{{ t.fecha }}</td>
                <td class="px-4 py-3">
                  <span class="font-mono text-sm font-medium text-gray-700 dark:text-white">{{ t.nDoc }}</span>
                </td>
                <td class="px-4 py-3 max-w-[220px]">
                  <span class="text-gray-600 dark:text-text-muted text-[13px]" :title="t.glosaOficial">{{ extraerGlosaCorta(t.glosaOficial) }}</span>
                </td>
                <td class="px-4 py-3 text-right font-semibold tabular-nums whitespace-nowrap text-sm" style="color: #E71506;">
                  {{ formatCurrency(t.monto) }}
                </td>
                <td class="px-4 py-3 text-center">
                  <button
                    class="p-1.5 rounded-lg transition-colors"
                    :class="t.tieneBoleta
                      ? 'text-gray-400 dark:text-text-muted hover:text-[#E71506] hover:bg-[#E71506]/5'
                      : 'text-gray-200 dark:text-surface-light cursor-not-allowed'"
                    :title="t.tieneBoleta ? 'Ver boleta adjunta' : 'Sin boleta adjunta'"
                  >
                    <Eye :size="15" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          v-else
          class="flex flex-col items-center justify-center py-8 text-center"
        >
          <p class="text-sm font-medium text-gray-400 dark:text-text-muted">Sin egresos</p>
          <p class="text-xs text-gray-300 dark:text-text-muted/60 mt-0.5">No hay egresos registrados en este período</p>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <NuevoRegistroModal
      :show="showNuevoRegistro"
      @close="showNuevoRegistro = false"
    />
    <CierreMensualModal
      :show="showCierre"
      :mes="mesLabel"
      :anio="anioLabel"
      @close="showCierre = false"
      @confirmar="onCierreConfirmado"
    />
    <ActaContablePrint
      :show="showActa"
      :mes="mesLabel"
      :anio="anioLabel"
      :transacciones="transacciones"
      @close="showActa = false"
    />
  </div>
</template>

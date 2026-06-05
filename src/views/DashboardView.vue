<script setup>
import KpiCard from '@/components/KpiCard.vue'
import BarChart from '@/components/BarChart.vue'
import QuorumStats from '@/components/QuorumStats.vue'
import AuditLogCard from '@/components/AuditLogCard.vue'
import { DollarSign, Users, CalendarClock } from 'lucide-vue-next'
</script>

<template>
  <div v-auto-animate class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white tracking-tight">Panel de Control del Director</h1>
      <p class="text-sm text-gray-400 dark:text-text-muted mt-1">Resumen financiero, asistencia y actividad del cuerpo de bomberos</p>
    </div>

    <!-- Grid layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Row 1: KPI Cards -->
      <KpiCard
        title="Saldo Final Disponible"
        value="$ 2.450.000"
        :icon="DollarSign"
        trend="Actualizado al cierre del mes"
        color="primary"
      />
      <KpiCard
        title="Cuotas Sociales Pendientes"
        value="23"
        :icon="Users"
        trend="8 cuotas con vencimiento próximo"
        color="accent"
      />
      <KpiCard
        title="Próxima Citación"
        value="15 Jun 2026"
        :icon="CalendarClock"
        trend="Asamblea General Ordinaria"
        color="primary-dark"
      />

      <!-- Row 2: BarChart (2/3) + QuorumStats (1/3) -->
      <div class="lg:col-span-2">
        <BarChart />
      </div>
      <div class="lg:col-span-1">
        <QuorumStats />
      </div>

      <!-- Row 3: AuditLogCard (full width) -->
      <div class="lg:col-span-3">
        <AuditLogCard />
      </div>
    </div>
  </div>
</template>

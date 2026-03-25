<script setup>
import { computed } from 'vue'
import { analytics } from '@/data/analytics'
import { TrendingUp, ShoppingBag, Users, CreditCard } from 'lucide-vue-next'

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(val)

const kpis = computed(() => [
  {
    label: 'Ventas del mes',
    value: formatCOP(analytics.resumenKPIs.totalVentas),
    change: '+11.8%',
    positive: true,
    icon: TrendingUp,
  },
  {
    label: 'Pedidos',
    value: String(analytics.resumenKPIs.totalPedidos),
    change: '+20%',
    positive: true,
    icon: ShoppingBag,
  },
  {
    label: 'Ticket promedio',
    value: formatCOP(analytics.resumenKPIs.ticketPromedio),
    change: '+5.2%',
    positive: true,
    icon: CreditCard,
  },
  {
    label: 'Tasa de conversión',
    value: analytics.resumenKPIs.tasaConversion + '%',
    change: '+3%',
    positive: true,
    icon: Users,
  },
])

// Opciones base compartidas
const baseOptions = {
  chart: { background: 'transparent', toolbar: { show: false }, fontFamily: 'DM Sans, sans-serif' },
  theme: { mode: 'dark' },
  grid: { borderColor: '#1f2e28', strokeDashArray: 4 },
  tooltip: { theme: 'dark' },
}

// Ventas mensuales — área
const ventasAnualesOpts = {
  ...baseOptions,
  chart: { ...baseOptions.chart, type: 'area', height: 320 },
  colors: ['#059669', '#34d399'],
  fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.02 } },
  stroke: { curve: 'smooth', width: 2 },
  xaxis: {
    categories: analytics.ventasMensuales.categorias,
    labels: { style: { colors: '#6ee7b7' } },
    axisBorder: { show: false },
  },
  yaxis: {
    labels: {
      style: { colors: '#6ee7b7' },
      formatter: (v) => '$' + (v / 1000000).toFixed(1) + 'M',
    },
  },
  legend: { labels: { colors: '#6ee7b7' } },
}
const ventasAnualesSeries = [
  { name: 'Ingresos', data: analytics.ventasMensuales.ingresos },
  { name: 'Pedidos $', data: analytics.ventasMensuales.pedidos.map((p) => p * 180000) },
]

// Ventas semana — barras
const ventasSemanaOpts = {
  ...baseOptions,
  chart: { ...baseOptions.chart, type: 'bar', height: 240 },
  colors: ['#059669'],
  plotOptions: { bar: { borderRadius: 6, columnWidth: '55%' } },
  xaxis: {
    categories: analytics.ventasSemana.categorias,
    labels: { style: { colors: '#6ee7b7' } },
    axisBorder: { show: false },
  },
  yaxis: {
    labels: { style: { colors: '#6ee7b7' }, formatter: (v) => '$' + (v / 1000).toFixed(0) + 'K' },
  },
}
const ventasSemanaSeries = [{ name: 'Ingresos', data: analytics.ventasSemana.ingresos }]

// Categorías — donut
const categoriasOpts = {
  ...baseOptions,
  chart: { ...baseOptions.chart, type: 'donut', height: 280 },
  colors: analytics.categorias.map((c) => c.color),
  labels: analytics.categorias.map((c) => c.nombre),
  legend: { position: 'bottom', labels: { colors: '#6ee7b7' } },
  plotOptions: { pie: { donut: { size: '65%' } } },
  dataLabels: { style: { colors: ['#0a0f0d'] } },
}
const categoriasSeries = analytics.categorias.map((c) => c.ventas)

// Top productos — barras horizontales
const topProductosOpts = {
  ...baseOptions,
  chart: { ...baseOptions.chart, type: 'bar', height: 320 },
  colors: ['#059669'],
  plotOptions: { bar: { horizontal: true, borderRadius: 4, barHeight: '60%' } },
  xaxis: {
    categories: analytics.topProductos.map((p) => p.nombre),
    labels: { style: { colors: '#6ee7b7' }, formatter: (v) => v + ' uds' },
  },
  yaxis: { labels: { style: { colors: '#6ee7b7' }, maxWidth: 160 } },
  dataLabels: { enabled: false },
}
const topProductosSeries = [
  { name: 'Vendidos', data: analytics.topProductos.map((p) => p.vendidos) },
]

// Métodos de pago — barras
const pagosOpts = {
  ...baseOptions,
  chart: { ...baseOptions.chart, type: 'bar', height: 200 },
  colors: ['#34d399'],
  plotOptions: { bar: { borderRadius: 6, columnWidth: '45%' } },
  xaxis: {
    categories: analytics.metodosPago.map((p) => p.metodo),
    labels: { style: { colors: '#6ee7b7' } },
    axisBorder: { show: false },
  },
  yaxis: { labels: { style: { colors: '#6ee7b7' } } },
  dataLabels: { enabled: false },
}
const pagosSeries = [
  { name: 'Transacciones', data: analytics.metodosPago.map((p) => p.transacciones) },
]

// Clientes nuevos vs recurrentes — líneas
const clientesOpts = {
  ...baseOptions,
  chart: { ...baseOptions.chart, type: 'line', height: 240 },
  colors: ['#059669', '#6ee7b7'],
  stroke: { curve: 'smooth', width: [2, 2] },
  xaxis: {
    categories: analytics.clientesNuevos.categorias,
    labels: { style: { colors: '#6ee7b7' } },
    axisBorder: { show: false },
  },
  yaxis: { labels: { style: { colors: '#6ee7b7' } } },
  legend: { labels: { colors: '#6ee7b7' } },
  markers: { size: 4 },
}
const clientesSeries = [
  { name: 'Nuevos', data: analytics.clientesNuevos.nuevos },
  { name: 'Recurrentes', data: analytics.clientesNuevos.recurrentes },
]
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Header -->
    <div>
      <h1 class="font-display text-2xl" style="color: var(--color-text)">Analíticas</h1>
      <p class="text-sm mt-1" style="color: var(--color-text-muted)">Resumen del año 2024</p>
    </div>

    <!-- KPIs -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="kpi in kpis"
        :key="kpi.label"
        class="rounded-2xl p-5 border border-border flex flex-col gap-3"
        style="background: var(--color-surface)"
      >
        <div class="flex items-center justify-between">
          <p class="text-xs font-medium" style="color: var(--color-text-muted)">{{ kpi.label }}</p>
          <component :is="kpi.icon" class="w-4 h-4" style="color: var(--color-text-muted)" />
        </div>
        <p class="font-display text-2xl" style="color: var(--color-text)">{{ kpi.value }}</p>
        <span
          class="text-xs font-medium px-2 py-0.5 rounded-full self-start bg-positive-100 text-positive-700"
        >
          {{ kpi.change }}
        </span>
      </div>
    </div>

    <!-- Ventas anuales -->
    <div class="rounded-2xl p-6 border border-border" style="background: var(--color-surface)">
      <h2 class="font-display text-lg mb-4" style="color: var(--color-text)">Ventas del año</h2>
      <apexchart
        type="area"
        height="320"
        :options="ventasAnualesOpts"
        :series="ventasAnualesSeries"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Ventas por día -->
      <div class="rounded-2xl p-6 border border-border" style="background: var(--color-surface)">
        <h2 class="font-display text-lg mb-4" style="color: var(--color-text)">
          Ventas esta semana
        </h2>
        <apexchart
          type="bar"
          height="240"
          :options="ventasSemanaOpts"
          :series="ventasSemanaSeries"
        />
      </div>

      <!-- Categorías -->
      <div class="rounded-2xl p-6 border border-border" style="background: var(--color-surface)">
        <h2 class="font-display text-lg mb-4" style="color: var(--color-text)">
          Ventas por categoría
        </h2>
        <apexchart type="donut" height="280" :options="categoriasOpts" :series="categoriasSeries" />
      </div>
    </div>

    <!-- Top productos -->
    <div class="rounded-2xl p-6 border border-border" style="background: var(--color-surface)">
      <h2 class="font-display text-lg mb-4" style="color: var(--color-text)">
        Productos más vendidos
      </h2>
      <apexchart type="bar" height="320" :options="topProductosOpts" :series="topProductosSeries" />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Métodos de pago -->
      <div class="rounded-2xl p-6 border border-border" style="background: var(--color-surface)">
        <h2 class="font-display text-lg mb-4" style="color: var(--color-text)">Métodos de pago</h2>
        <apexchart type="bar" height="200" :options="pagosOpts" :series="pagosSeries" />
        <div class="flex gap-4 mt-4">
          <div
            v-for="p in analytics.metodosPago"
            :key="p.metodo"
            class="flex-1 rounded-xl p-3 border border-border text-center"
            style="background: var(--color-background)"
          >
            <p class="font-display text-xl" style="color: var(--color-text)">{{ p.porcentaje }}%</p>
            <p class="text-xs mt-1" style="color: var(--color-text-muted)">{{ p.metodo }}</p>
          </div>
        </div>
      </div>

      <!-- Clientes nuevos vs recurrentes -->
      <div class="rounded-2xl p-6 border border-border" style="background: var(--color-surface)">
        <h2 class="font-display text-lg mb-4" style="color: var(--color-text)">
          Nuevos vs recurrentes
        </h2>
        <apexchart type="line" height="240" :options="clientesOpts" :series="clientesSeries" />
      </div>
    </div>

    <!-- Ciudades -->
    <div class="rounded-2xl p-6 border border-border" style="background: var(--color-surface)">
      <h2 class="font-display text-lg mb-6" style="color: var(--color-text)">
        Clientes por ciudad
      </h2>
      <div class="flex flex-col gap-3">
        <div
          v-for="ciudad in analytics.ciudades"
          :key="ciudad.ciudad"
          class="flex items-center gap-4"
        >
          <p class="text-sm w-28 shrink-0" style="color: var(--color-text)">{{ ciudad.ciudad }}</p>
          <div class="flex-1 h-2 rounded-full" style="background: var(--color-border)">
            <div
              class="h-2 rounded-full"
              style="background: var(--color-accent-500)"
              :style="{ width: Math.round((ciudad.ingresos / 685000) * 100) + '%' }"
            />
          </div>
          <p class="text-sm w-24 text-right shrink-0" style="color: var(--color-text-muted)">
            {{ formatCOP(ciudad.ingresos) }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

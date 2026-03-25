<!-- src/pages/dashboard/DashboardPage.vue -->
<script setup>
import { ref, computed, onMounted } from 'vue'
import StatCard from '@/components/StatCard.vue'
import { Wallet, TrendingUp, TrendingDown, Users } from 'lucide-vue-next'
import { products } from '@/data/products'
import { orders } from '@/data/orders'
import { clients } from '@/data/clients'

const store = ref(JSON.parse(localStorage.getItem('store') || '{}'))

const totalVentas = computed(() =>
  orders
    .filter((o) => o.estado.toLowerCase() === 'completado')
    .reduce((sum, o) => sum + Number(o.monto), 0),
)
const totalPedidos = computed(() => orders.length)
const totalProductos = computed(() => products.length)
const totalClientes = computed(() => clients.length)

const pedidosRecientes = computed(() =>
  [...orders].sort((a, b) => new Date(b.fecha) - new Date(a.fecha)).slice(0, 5),
)
const productosDestacados = computed(() =>
  [...products].sort((a, b) => b.vendidos - a.vendidos).slice(0, 4),
)

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(val)

const estadoClases = {
  completado: 'bg-positive-100 text-positive-700',
  pendiente: 'bg-negative-100 text-negative-700',
  enviado: 'bg-accent-100  text-accent-700',
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Saludo -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-display text-2xl" style="color: var(--color-text)">
          {{ store.name || 'Mi Tienda' }}
        </h1>
        <p class="text-sm mt-1" style="color: var(--color-text-muted)">
          mitienda.co/{{ store.slug || 'mi-tienda' }}
        </p>
      </div>
      <RouterLink
        :to="`/tienda/${store.slug || 'mi-tienda'}`"
        class="text-sm font-medium px-4 py-2 rounded-full border transition-colors"
        style="color: var(--color-accent-400); border-color: var(--color-accent-500)"
      >
        Ver mi tienda →
      </RouterLink>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Ventas del mes"
        :value="totalVentas"
        change="+12.5%"
        :positive="true"
        :icon="TrendingUp"
      />
      <StatCard
        label="Pedidos"
        :value="totalPedidos"
        change="+4.2%"
        :positive="true"
        :icon="Wallet"
      />
      <StatCard
        label="Productos"
        :value="totalProductos"
        change="+2"
        :positive="true"
        :icon="TrendingDown"
      />
      <StatCard
        label="Clientes"
        :value="totalClientes"
        change="+3"
        :positive="true"
        :icon="Users"
      />
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Pedidos recientes -->
      <div
        class="lg:col-span-2 rounded-2xl p-6 border border-border"
        style="background: var(--color-surface)"
      >
        <div class="flex items-center justify-between mb-6">
          <h2 class="font-display text-xl" style="color: var(--color-text)">Pedidos recientes</h2>
          <RouterLink to="/dashboard/orders" class="text-xs" style="color: var(--color-accent-400)">
            Ver todos
          </RouterLink>
        </div>

        <div class="flex flex-col gap-3">
          <div
            v-for="pedido in pedidosRecientes"
            :key="pedido.id"
            class="flex items-center justify-between p-4 rounded-xl border border-border"
            style="background: var(--color-background)"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium shrink-0"
                style="background: var(--color-accent-800); color: var(--color-accent-400)"
              >
                {{ pedido.cliente.nombre.charAt(0) }}
              </div>
              <div>
                <p class="text-sm font-medium" style="color: var(--color-text)">
                  {{ pedido.cliente.nombre }}
                </p>
                <p class="text-xs" style="color: var(--color-text-muted)">
                  {{ pedido.producto.nombre }} ·
                  {{ new Date(pedido.fecha).toLocaleDateString('es-CO') }}
                </p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <span
                class="text-xs font-medium px-2 py-1 rounded-full"
                :class="estadoClases[pedido.estado]"
              >
                {{ pedido.estado }}
              </span>
              <p class="text-sm font-medium" style="color: var(--color-text)">
                {{ formatCOP(pedido.monto) }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Productos top -->
      <div class="rounded-2xl p-6 border border-border" style="background: var(--color-surface)">
        <div class="flex items-center justify-between mb-6">
          <h2 class="font-display text-xl" style="color: var(--color-text)">Más vendidos</h2>
          <RouterLink
            to="/dashboard/products"
            class="text-xs"
            style="color: var(--color-accent-400)"
          >
            Ver todos
          </RouterLink>
        </div>

        <div class="flex flex-col gap-4">
          <div
            v-for="producto in productosDestacados"
            :key="producto.id"
            class="flex flex-col gap-2"
          >
            <div class="flex items-center justify-between">
              <p
                class="text-sm font-medium truncate max-w-[160px]"
                style="color: var(--color-text)"
              >
                {{ producto.nombre }}
              </p>
              <span
                class="text-xs font-medium px-2 py-0.5 rounded-full"
                :class="
                  producto.stock > 0
                    ? 'bg-positive-100 text-positive-700'
                    : 'bg-negative-100 text-negative-700'
                "
              >
                {{ producto.stock > 0 ? `${producto.stock} en stock` : 'Agotado' }}
              </span>
            </div>
            <div class="flex items-center gap-3">
              <div class="flex-1 h-1.5 rounded-full" style="background: var(--color-border)">
                <div
                  class="h-1.5 rounded-full"
                  style="background: var(--color-accent-500)"
                  :style="{ width: Math.min((producto.vendidos / 30) * 100, 100) + '%' }"
                />
              </div>
              <p class="text-xs shrink-0" style="color: var(--color-text-muted)">
                {{ producto.vendidos }}
              </p>
            </div>
          </div>
        </div>

        <RouterLink
          to="/dashboard/products"
          class="mt-6 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-dashed text-sm transition-colors"
          style="border-color: var(--color-border); color: var(--color-text-muted)"
        >
          + Agregar producto
        </RouterLink>
      </div>
    </div>
  </div>
</template>

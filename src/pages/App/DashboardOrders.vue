<!-- src/pages/dashboard/OrdersPage.vue -->
<script setup>
import { ref, computed } from 'vue'
import { orders } from '@/data/orders'
import { Search, ShoppingBag } from 'lucide-vue-next'

const search = ref('')
const filtro = ref('todos')

const filtrados = computed(() => {
  return orders
    .filter((o) => (filtro.value === 'todos' ? true : o.estado === filtro.value))
    .filter(
      (o) =>
        o.cliente.nombre.toLowerCase().includes(search.value.toLowerCase()) ||
        o.producto.nombre.toLowerCase().includes(search.value.toLowerCase()),
    )
    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
})

const totalFiltrado = computed(() => filtrados.value.reduce((sum, o) => sum + o.monto, 0))

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(val)

const estadoClases = {
  completado: 'bg-positive-100 text-positive-700',
  pendiente: 'bg-negative-100 text-negative-700',
  enviado: 'bg-accent-100 text-accent-700',
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-display text-2xl" style="color: var(--color-text)">Pedidos</h1>
        <p class="text-sm mt-1" style="color: var(--color-text-muted)">
          {{ filtrados.length }} pedidos · {{ formatCOP(totalFiltrado) }} en total
        </p>
      </div>
    </div>

    <!-- Filtros -->
    <div class="flex items-center gap-4 flex-wrap">
      <div
        class="flex items-center gap-2 px-4 py-2 rounded-xl border border-border flex-1 min-w-48"
        style="background: var(--color-surface)"
      >
        <Search class="w-4 h-4 shrink-0" style="color: var(--color-text-muted)" />
        <input
          v-model="search"
          type="text"
          placeholder="Buscar por cliente o producto..."
          class="bg-transparent text-sm outline-none w-full"
          style="color: var(--color-text)"
        />
      </div>

      <div class="flex gap-2">
        <button
          v-for="f in ['todos', 'pendiente', 'enviado', 'completado']"
          :key="f"
          @click="filtro = f"
          class="text-xs font-medium px-3 py-2 rounded-full border transition-colors capitalize"
          :style="
            filtro === f
              ? 'background: var(--color-accent-500); color: white; border-color: var(--color-accent-500)'
              : 'background: var(--color-surface); color: var(--color-text-muted); border-color: var(--color-border)'
          "
        >
          {{ f }}
        </button>
      </div>
    </div>

    <!-- Tabla -->
    <div
      v-if="filtrados.length > 0"
      class="rounded-2xl border border-border overflow-hidden"
      style="background: var(--color-surface)"
    >
      <table class="w-full text-sm">
        <thead>
          <tr class="border-b border-border">
            <th
              class="text-left px-6 py-4 text-xs font-medium"
              style="color: var(--color-text-muted)"
            >
              Pedido
            </th>
            <th
              class="text-left px-6 py-4 text-xs font-medium"
              style="color: var(--color-text-muted)"
            >
              Cliente
            </th>
            <th
              class="text-left px-6 py-4 text-xs font-medium"
              style="color: var(--color-text-muted)"
            >
              Producto
            </th>
            <th
              class="text-left px-6 py-4 text-xs font-medium"
              style="color: var(--color-text-muted)"
            >
              Pago
            </th>
            <th
              class="text-left px-6 py-4 text-xs font-medium"
              style="color: var(--color-text-muted)"
            >
              Estado
            </th>
            <th
              class="text-right px-6 py-4 text-xs font-medium"
              style="color: var(--color-text-muted)"
            >
              Monto
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="pedido in filtrados"
            :key="pedido.id"
            class="border-b border-border last:border-0 hover:opacity-80 transition-opacity"
          >
            <td class="px-6 py-4">
              <p class="font-medium" style="color: var(--color-text)">#{{ pedido.id }}</p>
              <p class="text-xs" style="color: var(--color-text-muted)">
                {{ new Date(pedido.fecha).toLocaleDateString('es-CO') }}
              </p>
            </td>
            <td class="px-6 py-4">
              <div class="flex items-center gap-2">
                <div
                  class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium shrink-0"
                  style="background: var(--color-accent-800); color: var(--color-accent-400)"
                >
                  {{ pedido.cliente.nombre.charAt(0) }}
                </div>
                <div>
                  <p style="color: var(--color-text)">{{ pedido.cliente.nombre }}</p>
                  <p class="text-xs" style="color: var(--color-text-muted)">
                    {{ pedido.cliente.ciudad }}
                  </p>
                </div>
              </div>
            </td>
            <td class="px-6 py-4">
              <p class="max-w-[180px] truncate" style="color: var(--color-text)">
                {{ pedido.producto.nombre }}
              </p>
            </td>
            <td class="px-6 py-4">
              <p style="color: var(--color-text-muted)">{{ pedido.pago }}</p>
            </td>
            <td class="px-6 py-4">
              <span
                class="text-xs font-medium px-2 py-1 rounded-full"
                :class="estadoClases[pedido.estado]"
              >
                {{ pedido.estado }}
              </span>
            </td>
            <td class="px-6 py-4 text-right">
              <p class="font-medium" style="color: var(--color-text)">
                {{ formatCOP(pedido.monto) }}
              </p>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Empty state -->
    <div v-else class="flex flex-col items-center justify-center py-24 gap-4">
      <ShoppingBag class="w-12 h-12" style="color: var(--color-text-muted)" />
      <p class="text-sm" style="color: var(--color-text-muted)">No se encontraron pedidos</p>
    </div>
  </div>
</template>

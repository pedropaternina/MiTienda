<!-- src/pages/dashboard/ClientsPage.vue -->
<script setup>
import { ref, computed } from 'vue'
import { clients } from '@/data/clients'
import { Search, Users } from 'lucide-vue-next'

const search = ref('')
const orden = ref('total')

const filtrados = computed(() => {
  return clients
    .filter(
      (c) =>
        c.nombre.toLowerCase().includes(search.value.toLowerCase()) ||
        c.email.toLowerCase().includes(search.value.toLowerCase()) ||
        c.ciudad.toLowerCase().includes(search.value.toLowerCase()),
    )
    .sort((a, b) => {
      if (orden.value === 'total') return b.total_gastado - a.total_gastado
      if (orden.value === 'pedidos') return b.pedidos - a.pedidos
      if (orden.value === 'nuevo') return new Date(b.fecha_registro) - new Date(a.fecha_registro)
      return 0
    })
})

const totalClientes = computed(() => clients.length)
const totalIngresos = computed(() => clients.reduce((sum, c) => sum + c.total_gastado, 0))
const promedioGasto = computed(() => Math.round(totalIngresos.value / totalClientes.value))
const clienteTop = computed(() => [...clients].sort((a, b) => b.total_gastado - a.total_gastado)[0])

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(val)

const avatarColor = (nombre) => {
  const colors = [
    'background: #064e3b; color: #6ee7b7',
    'background: #1e3a5f; color: #93c5fd',
    'background: #3b1f5e; color: #c4b5fd',
    'background: #5e1f1f; color: #fca5a5',
    'background: #3d2e00; color: #fcd34d',
  ]
  return colors[nombre.charCodeAt(0) % colors.length]
}
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-display text-2xl" style="color: var(--color-text)">Clientes</h1>
        <p class="text-sm mt-1" style="color: var(--color-text-muted)">
          {{ totalClientes }} clientes registrados
        </p>
      </div>
    </div>

    <!-- Stats rápidas -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div
        class="rounded-2xl p-5 border border-border flex flex-col gap-1"
        style="background: var(--color-surface)"
      >
        <p class="text-xs font-medium" style="color: var(--color-text-muted)">Total clientes</p>
        <p class="font-display text-3xl" style="color: var(--color-text)">{{ totalClientes }}</p>
      </div>
      <div
        class="rounded-2xl p-5 border border-border flex flex-col gap-1"
        style="background: var(--color-surface)"
      >
        <p class="text-xs font-medium" style="color: var(--color-text-muted)">Ingresos generados</p>
        <p class="font-display text-3xl" style="color: var(--color-text)">
          {{ formatCOP(totalIngresos) }}
        </p>
      </div>
      <div
        class="rounded-2xl p-5 border border-border flex flex-col gap-1"
        style="background: var(--color-surface)"
      >
        <p class="text-xs font-medium" style="color: var(--color-text-muted)">Gasto promedio</p>
        <p class="font-display text-3xl" style="color: var(--color-text)">
          {{ formatCOP(promedioGasto) }}
        </p>
      </div>
    </div>

    <!-- Búsqueda y orden -->
    <div class="flex items-center gap-4 flex-wrap">
      <div
        class="flex items-center gap-2 px-4 py-2 rounded-xl border border-border flex-1 min-w-48"
        style="background: var(--color-surface)"
      >
        <Search class="w-4 h-4 shrink-0" style="color: var(--color-text-muted)" />
        <input
          v-model="search"
          type="text"
          placeholder="Buscar por nombre, email o ciudad..."
          class="bg-transparent text-sm outline-none w-full"
          style="color: var(--color-text)"
        />
      </div>

      <div class="flex gap-2">
        <button
          v-for="o in [
            { key: 'total', label: 'Mayor gasto' },
            { key: 'pedidos', label: 'Más pedidos' },
            { key: 'nuevo', label: 'Más recientes' },
          ]"
          :key="o.key"
          @click="orden = o.key"
          class="text-xs font-medium px-3 py-2 rounded-full border transition-colors"
          :style="
            orden === o.key
              ? 'background: var(--color-accent-500); color: white; border-color: var(--color-accent-500)'
              : 'background: var(--color-surface); color: var(--color-text-muted); border-color: var(--color-border)'
          "
        >
          {{ o.label }}
        </button>
      </div>
    </div>

    <!-- Lista de clientes -->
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
              Cliente
            </th>
            <th
              class="text-left px-6 py-4 text-xs font-medium"
              style="color: var(--color-text-muted)"
            >
              Ciudad
            </th>
            <th
              class="text-left px-6 py-4 text-xs font-medium"
              style="color: var(--color-text-muted)"
            >
              Pedidos
            </th>
            <th
              class="text-left px-6 py-4 text-xs font-medium"
              style="color: var(--color-text-muted)"
            >
              Desde
            </th>
            <th
              class="text-right px-6 py-4 text-xs font-medium"
              style="color: var(--color-text-muted)"
            >
              Total gastado
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="cliente in filtrados"
            :key="cliente.id"
            class="border-b border-border last:border-0 hover:opacity-80 transition-opacity"
          >
            <!-- Cliente -->
            <td class="px-6 py-4">
              <div class="flex items-center gap-3">
                <div
                  class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium shrink-0"
                  :style="avatarColor(cliente.nombre)"
                >
                  {{ cliente.nombre.charAt(0) }}
                </div>
                <div>
                  <p class="font-medium" style="color: var(--color-text)">{{ cliente.nombre }}</p>
                  <p class="text-xs" style="color: var(--color-text-muted)">{{ cliente.email }}</p>
                </div>
              </div>
            </td>

            <!-- Ciudad -->
            <td class="px-6 py-4" style="color: var(--color-text)">{{ cliente.ciudad }}</td>

            <!-- Pedidos -->
            <td class="px-6 py-4">
              <div class="flex items-center gap-2">
                <span
                  class="text-xs font-medium px-2 py-1 rounded-full"
                  style="background: var(--color-accent-800); color: var(--color-accent-400)"
                >
                  {{ cliente.pedidos }} pedidos
                </span>
              </div>
            </td>

            <!-- Fecha registro -->
            <td class="px-6 py-4" style="color: var(--color-text-muted)">
              {{ new Date(cliente.fecha_registro).toLocaleDateString('es-CO') }}
            </td>

            <!-- Total gastado -->
            <td class="px-6 py-4 text-right">
              <p class="font-medium" style="color: var(--color-text)">
                {{ formatCOP(cliente.total_gastado) }}
              </p>
              <!-- Barra proporcional al cliente top -->
              <div
                class="h-1 rounded-full mt-1.5 ml-auto"
                style="background: var(--color-border); width: 80px"
              >
                <div
                  class="h-1 rounded-full"
                  style="background: var(--color-accent-500)"
                  :style="{
                    width:
                      Math.round((cliente.total_gastado / clienteTop.total_gastado) * 100) + '%',
                  }"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Empty state -->
    <div v-else class="flex flex-col items-center justify-center py-24 gap-4">
      <Users class="w-12 h-12" style="color: var(--color-text-muted)" />
      <p class="text-sm" style="color: var(--color-text-muted)">No se encontraron clientes</p>
    </div>
  </div>
</template>

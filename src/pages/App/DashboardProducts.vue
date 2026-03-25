<!-- src/pages/dashboard/ProductsPage.vue -->
<script setup>
import { ref, computed } from 'vue'
import { products } from '@/data/products'
import { Search, Package } from 'lucide-vue-next'

const search = ref('')
const filtro = ref('todos')

const filtrados = computed(() => {
  return products
    .filter((p) =>
      filtro.value === 'todos'
        ? true
        : filtro.value === 'activo'
          ? p.activo && p.stock > 0
          : filtro.value === 'agotado'
            ? p.stock === 0
            : true,
    )
    .filter((p) => p.nombre.toLowerCase().includes(search.value.toLowerCase()))
})

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(val)
</script>

<template>
  <div class="flex flex-col gap-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-display text-2xl" style="color: var(--color-text)">Productos</h1>
        <p class="text-sm mt-1" style="color: var(--color-text-muted)">
          {{ products.length }} productos en tu catálogo
        </p>
      </div>
      <button
        class="bg-accent-500 hover:bg-accent-600 text-white text-sm font-medium px-4 py-2 rounded-full transition-colors"
      >
        + Nuevo producto
      </button>
    </div>

    <!-- Filtros y búsqueda -->
    <div class="flex items-center gap-4 flex-wrap">
      <div
        class="flex items-center gap-2 px-4 py-2 rounded-xl border border-border flex-1 min-w-48"
        style="background: var(--color-surface)"
      >
        <Search class="w-4 h-4 shrink-0" style="color: var(--color-text-muted)" />
        <input
          v-model="search"
          type="text"
          placeholder="Buscar producto..."
          class="bg-transparent text-sm outline-none w-full"
          style="color: var(--color-text)"
        />
      </div>

      <div class="flex gap-2">
        <button
          v-for="f in ['todos', 'activo', 'agotado']"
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

    <!-- Grid de productos -->
    <div
      v-if="filtrados.length > 0"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
    >
      <div
        v-for="producto in filtrados"
        :key="producto.id"
        class="flex flex-col rounded-2xl border border-border overflow-hidden"
        style="background: var(--color-surface)"
      >
        <!-- Imagen -->
        <div class="relative">
          <img :src="producto.imagen" :alt="producto.nombre" class="w-full h-48 object-cover" />
          <span
            class="absolute top-3 right-3 text-xs font-medium px-2 py-1 rounded-full"
            :class="
              producto.stock > 0
                ? 'bg-positive-100 text-positive-700'
                : 'bg-negative-100 text-negative-700'
            "
          >
            {{ producto.stock > 0 ? `${producto.stock} en stock` : 'Agotado' }}
          </span>
        </div>

        <!-- Info -->
        <div class="flex flex-col gap-3 p-4 flex-1">
          <div>
            <p class="text-xs font-medium mb-1" style="color: var(--color-text-muted)">
              {{ producto.categoria }}
            </p>
            <h3 class="text-sm font-medium leading-snug" style="color: var(--color-text)">
              {{ producto.nombre }}
            </h3>
          </div>

          <div class="flex items-center justify-between mt-auto">
            <p class="font-display text-lg" style="color: var(--color-text)">
              {{ formatCOP(producto.precio) }}
            </p>
            <p class="text-xs" style="color: var(--color-text-muted)">
              {{ producto.vendidos }} vendidos
            </p>
          </div>

          <!-- Acciones -->
          <div class="flex gap-2 pt-2 border-t border-border">
            <button
              class="flex-1 text-xs font-medium py-2 rounded-lg border border-border hover:border-accent-500 transition-colors"
              style="color: var(--color-text)"
            >
              Editar
            </button>
            <button
              class="flex-1 text-xs font-medium py-2 rounded-lg transition-colors"
              style="background: var(--color-accent-800); color: var(--color-accent-400)"
            >
              Ver en tienda
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div v-else class="flex flex-col items-center justify-center py-24 gap-4">
      <Package class="w-12 h-12" style="color: var(--color-text-muted)" />
      <p class="text-sm" style="color: var(--color-text-muted)">No se encontraron productos</p>
    </div>
  </div>
</template>

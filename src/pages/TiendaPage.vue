<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { products } from '@/data/products'
import { ShoppingCart, X, Plus, Minus, Search } from 'lucide-vue-next'

const route = useRoute()
const store = ref(JSON.parse(localStorage.getItem('store') || '{}'))

// Si el slug no coincide con el del localStorage igual muestra la tienda demo
const tienda = computed(() => ({
  name: store.value.slug === route.params.slug ? store.value.name : 'Tienda Demo',
  slug: route.params.slug,
}))

// Carrito
const carrito = ref([])
const carritoOpen = ref(false)
const busqueda = ref('')
const categoriaActiva = ref('Todos')

const categorias = computed(() => ['Todos', ...new Set(products.map((p) => p.categoria))])

const productosFiltrados = computed(() =>
  products
    .filter((p) => p.activo || p.stock > 0)
    .filter((p) => categoriaActiva.value === 'Todos' || p.categoria === categoriaActiva.value)
    .filter((p) => p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())),
)

const totalItems = computed(() => carrito.value.reduce((sum, i) => sum + i.cantidad, 0))
const totalPrecio = computed(() => carrito.value.reduce((sum, i) => sum + i.precio * i.cantidad, 0))

function agregarAlCarrito(producto) {
  const existe = carrito.value.find((i) => i.id === producto.id)
  if (existe) {
    existe.cantidad++
  } else {
    carrito.value.push({ ...producto, cantidad: 1 })
  }
  carritoOpen.value = true
}

function cambiarCantidad(id, delta) {
  const item = carrito.value.find((i) => i.id === id)
  if (!item) return
  item.cantidad += delta
  if (item.cantidad <= 0) carrito.value = carrito.value.filter((i) => i.id !== id)
}

function eliminarDelCarrito(id) {
  carrito.value = carrito.value.filter((i) => i.id !== id)
}

const formatCOP = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(val)
</script>

<template>
  <div
    class="min-h-screen"
    style="background: #ffffff; color: #111827; font-family: 'DM Sans', sans-serif"
  >
    <!-- Navbar de la tienda -->
    <header
      class="sticky top-0 z-40 border-b px-6 py-4 flex items-center justify-between"
      style="background: #ffffff; border-color: #e5e7eb"
    >
      <div>
        <p
          class="font-display text-xl"
          style="font-family: 'DM Serif Display', serif; color: #111827"
        >
          {{ tienda.name }}
        </p>
        <p class="text-xs" style="color: #6b7280">mitienda.co/{{ tienda.slug }}</p>
      </div>

      <div class="flex items-center gap-4">
        <!-- Búsqueda -->
        <div
          class="hidden md:flex items-center gap-2 px-3 py-2 rounded-xl border"
          style="border-color: #e5e7eb; background: #f9fafb"
        >
          <Search style="width: 14px; height: 14px; color: #6b7280" />
          <input
            v-model="busqueda"
            type="text"
            placeholder="Buscar productos..."
            class="bg-transparent text-sm outline-none w-48"
            style="color: #111827"
          />
        </div>

        <!-- Carrito -->
        <button
          @click="carritoOpen = true"
          class="relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors"
          style="background: #059669; color: white"
        >
          <ShoppingCart style="width: 16px; height: 16px" />
          <span>Carrito</span>
          <span
            v-if="totalItems > 0"
            class="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
            style="background: #064e3b; color: #6ee7b7"
          >
            {{ totalItems }}
          </span>
        </button>
      </div>
    </header>

    <!-- Hero banner -->
    <div
      class="px-6 py-16 text-center"
      style="background: linear-gradient(135deg, #064e3b 0%, #059669 100%)"
    >
      <p class="text-sm font-medium mb-2" style="color: #6ee7b7">Bienvenido a</p>
      <h1
        class="text-4xl md:text-5xl mb-4"
        style="font-family: 'DM Serif Display', serif; color: white"
      >
        {{ tienda.name }}
      </h1>
      <p class="text-base max-w-md mx-auto" style="color: #a7f3d0">
        Descubrí nuestra colección. Pagá con Nequi, PSE o tarjeta.
      </p>
    </div>

    <!-- Contenido -->
    <div class="max-w-6xl mx-auto px-6 py-12">
      <!-- Filtros por categoría -->
      <div class="flex gap-3 mb-8 overflow-x-auto pb-2 scrollbar-hide">
        <button
          v-for="cat in categorias"
          :key="cat"
          @click="categoriaActiva = cat"
          class="text-sm font-medium px-4 py-2 rounded-full border whitespace-nowrap transition-colors"
          :style="
            categoriaActiva === cat
              ? 'background: #059669; color: white; border-color: #059669'
              : 'background: white; color: #6b7280; border-color: #e5e7eb'
          "
        >
          {{ cat }}
        </button>
      </div>

      <!-- Grid de productos -->
      <div
        v-if="productosFiltrados.length > 0"
        class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
      >
        <div
          v-for="producto in productosFiltrados"
          :key="producto.id"
          class="flex flex-col rounded-2xl overflow-hidden border transition-shadow hover:shadow-md"
          style="border-color: #e5e7eb; background: white"
        >
          <!-- Imagen -->
          <div class="relative overflow-hidden">
            <img
              :src="producto.imagen"
              :alt="producto.nombre"
              class="w-full h-52 object-cover transition-transform hover:scale-105"
            />
            <span
              v-if="producto.stock === 0"
              class="absolute inset-0 flex items-center justify-center text-sm font-medium"
              style="background: rgba(0, 0, 0, 0.5); color: white"
            >
              Agotado
            </span>
            <span
              v-else-if="producto.vendidos >= 15"
              class="absolute top-3 left-3 text-xs font-medium px-2 py-1 rounded-full"
              style="background: #059669; color: white"
            >
              Popular
            </span>
          </div>

          <!-- Info -->
          <div class="flex flex-col gap-3 p-4 flex-1">
            <div>
              <p class="text-xs mb-1" style="color: #6b7280">{{ producto.categoria }}</p>
              <h3 class="text-sm font-medium leading-snug" style="color: #111827">
                {{ producto.nombre }}
              </h3>
            </div>

            <p
              class="text-xl font-display mt-auto"
              style="font-family: 'DM Serif Display', serif; color: #111827"
            >
              {{ formatCOP(producto.precio) }}
            </p>

            <button
              @click="agregarAlCarrito(producto)"
              :disabled="producto.stock === 0"
              class="w-full py-2.5 rounded-xl text-sm font-medium transition-colors"
              :style="
                producto.stock > 0
                  ? 'background: #059669; color: white'
                  : 'background: #f5f5f5; color: #a3a3a3; cursor: not-allowed'
              "
            >
              {{ producto.stock > 0 ? 'Agregar al carrito' : 'Sin stock' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Empty -->
      <div v-else class="text-center py-24">
        <p style="color: #6b7280">No se encontraron productos</p>
      </div>
    </div>

    <!-- Carrito lateral -->
    <Transition name="slide">
      <div v-if="carritoOpen" class="fixed inset-0 z-50 flex justify-end">
        <!-- Overlay -->
        <div
          class="absolute inset-0"
          style="background: rgba(0, 0, 0, 0.4)"
          @click="carritoOpen = false"
        />

        <!-- Panel -->
        <div
          class="relative w-full max-w-sm flex flex-col h-full shadow-2xl"
          style="background: white"
        >
          <!-- Header carrito -->
          <div
            class="flex items-center justify-between px-6 py-4 border-b"
            style="border-color: #e5e7eb"
          >
            <h2 style="font-family: 'DM Serif Display', serif; font-size: 20px; color: #111827">
              Tu carrito ({{ totalItems }})
            </h2>
            <button
              @click="carritoOpen = false"
              class="p-2 rounded-xl transition-colors hover:bg-gray-100"
            >
              <X style="width: 18px; height: 18px; color: #6b7280" />
            </button>
          </div>

          <!-- Items -->
          <div class="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
            <div
              v-if="carrito.length === 0"
              class="flex flex-col items-center justify-center h-full gap-3"
            >
              <ShoppingCart style="width: 40px; height: 40px; color: #d4d4d4" />
              <p class="text-sm" style="color: #6b7280">Tu carrito está vacío</p>
            </div>

            <div
              v-for="item in carrito"
              :key="item.id"
              class="flex gap-3 pb-4 border-b"
              style="border-color: #f5f5f5"
            >
              <img
                :src="item.imagen"
                :alt="item.nombre"
                class="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div class="flex flex-col gap-1 flex-1 min-w-0">
                <p class="text-sm font-medium truncate" style="color: #111827">{{ item.nombre }}</p>
                <p class="text-sm font-medium" style="color: #059669">
                  {{ formatCOP(item.precio) }}
                </p>
                <div class="flex items-center gap-2 mt-1">
                  <button
                    @click="cambiarCantidad(item.id, -1)"
                    class="w-6 h-6 rounded-full border flex items-center justify-center"
                    style="border-color: #e5e7eb"
                  >
                    <Minus style="width: 10px; height: 10px; color: #6b7280" />
                  </button>
                  <span class="text-sm font-medium w-4 text-center" style="color: #111827">{{
                    item.cantidad
                  }}</span>
                  <button
                    @click="cambiarCantidad(item.id, 1)"
                    class="w-6 h-6 rounded-full border flex items-center justify-center"
                    style="border-color: #e5e7eb"
                  >
                    <Plus style="width: 10px; height: 10px; color: #6b7280" />
                  </button>
                  <button @click="eliminarDelCarrito(item.id)" class="ml-auto">
                    <X style="width: 14px; height: 14px; color: #a3a3a3" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Footer carrito -->
          <div v-if="carrito.length > 0" class="px-6 py-4 border-t" style="border-color: #e5e7eb">
            <div class="flex items-center justify-between mb-4">
              <p class="text-sm" style="color: #6b7280">Total</p>
              <p
                class="text-xl font-medium"
                style="font-family: 'DM Serif Display', serif; color: #111827"
              >
                {{ formatCOP(totalPrecio) }}
              </p>
            </div>

            <!-- Métodos de pago -->
            <div class="flex gap-2 mb-4">
              <span
                v-for="pago in ['Nequi', 'PSE', 'Tarjeta']"
                :key="pago"
                class="flex-1 text-center text-xs py-1.5 rounded-lg border font-medium"
                style="border-color: #e5e7eb; color: #6b7280; background: #f9fafb"
              >
                {{ pago }}
              </span>
            </div>

            <RouterLink
              to="/auth/register"
              class="block w-full text-center py-3 rounded-full text-sm font-medium transition-colors"
              style="background: #059669; color: white"
            >
              Finalizar compra
            </RouterLink>

            <p class="text-xs text-center mt-3" style="color: #a3a3a3">
              Pago seguro · Envío a todo Colombia
            </p>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>

<script setup>
import { ref, onMounted } from 'vue'
import { createTransaccion } from '@/services/transactions'
import { getCategorias } from '@/services/categories'

const isOpen = ref(false)
const isSubmitting = ref(false)
const categorias = ref([])
const errorMessage = ref('')

const form = ref({
  categoria: '',
  tipo: 'gasto',
  monto: '',
  descripcion: '',
  fecha: new Date().toISOString().split('T')[0], //formato YYYY-MM-DD
})

const cargarCategorias = async () => {
  try {
    const response = await getCategorias()
    categorias.value = response.data
  } catch (error) {
    console.error('Error cargando categorías:', error)
  }
}

const onSubmit = async () => {
  if (isSubmitting.value) return
  isSubmitting.value = true
  errorMessage.value = ''

  try {
    // exite la categoria?
    const categoriaSeleccionada = categorias.value.find((cat) => cat.id == form.value.categoria)
    if (!categoriaSeleccionada) {
      throw new Error('Selecciona una categoría válida')
    }
    if (categoriaSeleccionada.tipo !== form.value.tipo) {
      throw new Error('El tipo de la transacción debe coincidir con el tipo de la categoría')
    }

    const data = {
      categoria: form.value.categoria,
      tipo: form.value.tipo,
      monto: parseFloat(form.value.monto),
      descripcion: form.value.descripcion || '',
      fecha: form.value.fecha,
    }

    await createTransaccion(data)

    form.value = {
      categoria: '',
      tipo: 'gasto',
      monto: '',
      descripcion: '',
      fecha: new Date().toISOString().split('T')[0],
    }

    isOpen.value = false

    window.location.reload()
  } catch (error) {
    const backendMessage = error?.data?.errors || error?.data?.error || error.message
    errorMessage.value = backendMessage || 'Error al crear la transacción'
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  cargarCategorias()
})
</script>

<template>
  <div>
    <button
      @click="isOpen = true"
      class="fixed bottom-6 right-6 w-14 h-14 bg-accent-500 hover:bg-accent-600 text-white rounded-full shadow-lg transition-colors flex items-center justify-center"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M12 4v16m8-8H4"
        ></path>
      </svg>
    </button>

    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <div
        v-if="isOpen"
        class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
      >
        <div
          class="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-600 rounded-2xl shadow-2xl w-full max-w-md p-6"
        >
          <div class="flex items-center justify-between mb-6">
            <h2 class="font-display text-xl text-text">Nueva Transacción</h2>
            <button @click="isOpen = false" class="text-text-muted hover:text-text">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>

          <form @submit.prevent="onSubmit" class="space-y-4">
            <div
              v-if="errorMessage"
              class="bg-negative-50 border border-negative-200 rounded-xl p-4"
            >
              <p class="text-sm text-negative-800">{{ errorMessage }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-text mb-2">Tipo</label>
              <select
                v-model="form.tipo"
                required
                class="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500"
              >
                <option value="ingreso">Ingreso</option>
                <option value="gasto">Gasto</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-text mb-2">Categoría</label>
              <select
                v-model="form.categoria"
                required
                class="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500"
              >
                <option value="">Selecciona una categoría</option>
                <option
                  v-for="categoria in categorias.filter((cat) => cat.tipo === form.tipo)"
                  :key="categoria.id"
                  :value="categoria.id"
                >
                  {{ categoria.nombre }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-text mb-2">Monto</label>
              <input
                v-model="form.monto"
                type="number"
                step="0.01"
                min="0"
                required
                placeholder="0.00"
                class="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-text mb-2">Descripción (opcional)</label>
              <input
                v-model="form.descripcion"
                type="text"
                placeholder="Descripción de la transacción"
                class="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-text mb-2">Fecha</label>
              <input
                v-model="form.fecha"
                type="date"
                required
                class="w-full bg-surface border border-border rounded-xl px-4 py-3 text-text outline-none focus:ring-2 focus:ring-accent-500/30 focus:border-accent-500"
              />
            </div>

            <div class="flex gap-3 pt-4">
              <button
                type="button"
                @click="isOpen = false"
                class="flex-1 bg-surface hover:bg-surface/80 text-text font-medium px-6 py-3 rounded-full transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                :disabled="isSubmitting"
                class="flex-1 bg-accent-500 hover:bg-accent-600 disabled:bg-accent-500/70 disabled:cursor-not-allowed text-white font-medium px-6 py-3 rounded-full transition-colors"
              >
                {{ isSubmitting ? 'Creando...' : 'Crear' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

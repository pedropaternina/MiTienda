<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isSubmitting = ref(false)
const errorMessage = ref('')

const form = reactive({
  username: '',
  email: '',
  password: '',
  store_name: '',
  store_slug: '',
})

// Genera el slug automáticamente desde el nombre
function generateSlug(name) {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // quita tildes
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

function onStoreNameInput() {
  form.store_slug = generateSlug(form.store_name)
}

async function onSubmit() {
  isSubmitting.value = true
  errorMessage.value = ''

  try {
    // Por ahora guarda en localStorage para la demo
    localStorage.setItem(
      'store',
      JSON.stringify({
        name: form.store_name,
        slug: form.store_slug,
        owner: form.username,
      }),
    )
    router.push('/dashboard')
  } catch (e) {
    errorMessage.value = 'No se pudo crear la cuenta.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form class="flex flex-col gap-5" @submit.prevent="onSubmit">
    <div v-if="errorMessage" class="bg-negative-50 border border-negative-200 rounded-xl p-4">
      <p class="text-sm text-negative-800">{{ errorMessage }}</p>
    </div>

    <!-- Datos del usuario -->
    <p class="text-xs font-medium uppercase tracking-widest" style="color: var(--color-text-muted)">
      Tu cuenta
    </p>

    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium" style="color: var(--color-text)">Usuario</label>
      <input
        v-model.trim="form.username"
        type="text"
        required
        placeholder="Elige tu usuario"
        class="w-full border rounded-xl px-4 py-3 text-sm outline-none transition"
        style="
          background: var(--color-background);
          border-color: var(--color-border);
          color: var(--color-text);
        "
      />
    </div>

    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium" style="color: var(--color-text)">
        Correo <span style="color: var(--color-text-muted)">(opcional)</span>
      </label>
      <input
        v-model.trim="form.email"
        type="email"
        placeholder="tu@correo.com"
        class="w-full border rounded-xl px-4 py-3 text-sm outline-none transition"
        style="
          background: var(--color-background);
          border-color: var(--color-border);
          color: var(--color-text);
        "
      />
    </div>

    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium" style="color: var(--color-text)">Contraseña</label>
      <input
        v-model="form.password"
        type="password"
        required
        placeholder="Crea una contraseña"
        class="w-full border rounded-xl px-4 py-3 text-sm outline-none transition"
        style="
          background: var(--color-background);
          border-color: var(--color-border);
          color: var(--color-text);
        "
      />
    </div>

    <!-- Datos de la tienda -->
    <p
      class="text-xs font-medium uppercase tracking-widest mt-2"
      style="color: var(--color-text-muted)"
    >
      Tu tienda
    </p>

    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium" style="color: var(--color-text)"
        >Nombre de tu tienda</label
      >
      <input
        v-model="form.store_name"
        @input="onStoreNameInput"
        type="text"
        required
        placeholder="Ej: Ropa Linda de María"
        class="w-full border rounded-xl px-4 py-3 text-sm outline-none transition"
        style="
          background: var(--color-background);
          border-color: var(--color-border);
          color: var(--color-text);
        "
      />
    </div>

    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium" style="color: var(--color-text)">URL de tu tienda</label>
      <div
        class="flex items-center border rounded-xl overflow-hidden"
        style="background: var(--color-background); border-color: var(--color-border)"
      >
        <span
          class="px-3 py-3 text-sm border-r"
          style="
            color: var(--color-text-muted);
            border-color: var(--color-border);
            background: var(--color-surface);
          "
        >
          mitienda.co/
        </span>
        <input
          v-model="form.store_slug"
          type="text"
          required
          placeholder="tu-tienda"
          class="flex-1 px-3 py-3 text-sm outline-none"
          style="background: transparent; color: var(--color-text)"
        />
      </div>
      <p class="text-xs" style="color: var(--color-text-muted)">
        Tu tienda quedará en: mitienda.co/{{ form.store_slug || 'tu-tienda' }}
      </p>
    </div>

    <button
      type="submit"
      :disabled="isSubmitting"
      class="mt-2 bg-accent-500 hover:bg-accent-600 text-white font-medium px-6 py-3 rounded-full transition-colors"
    >
      {{ isSubmitting ? 'Creando...' : 'Crear mi tienda' }}
    </button>

    <p class="text-sm text-center" style="color: var(--color-text-muted)">
      ¿Ya tenés cuenta?
      <RouterLink to="/auth/login" class="text-accent-400 hover:text-accent-300 font-medium">
        Iniciá sesión
      </RouterLink>
    </p>
  </form>
</template>

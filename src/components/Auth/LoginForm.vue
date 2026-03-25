<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { users } from '@/data/users'

const router = useRouter()
const isSubmitting = ref(false)
const errorMessage = ref('')

const form = reactive({
  username: '',
  password: '',
})

async function onSubmit() {
  isSubmitting.value = true
  errorMessage.value = ''

  try {
    // Buscar en usuarios estáticos
    const usuario = users.find(
      (u) =>
        (u.username === form.username || u.email === form.username) && u.password === form.password,
    )

    if (!usuario) {
      errorMessage.value = 'Usuario o contraseña incorrectos.'
      return
    }

    // Guardar sesión en localStorage
    localStorage.setItem('user', JSON.stringify(usuario))
    localStorage.setItem('store', JSON.stringify(usuario.store))
    localStorage.setItem('isLoggedIn', 'true')

    router.push('/dashboard')
  } catch (e) {
    errorMessage.value = 'No se pudo iniciar sesión.'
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

    <div class="flex flex-col gap-2">
      <label class="text-sm font-medium" style="color: var(--color-text)">Usuario o correo</label>
      <input
        v-model.trim="form.username"
        type="text"
        required
        placeholder="Tu usuario o correo"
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
        placeholder="Tu contraseña"
        class="w-full border rounded-xl px-4 py-3 text-sm outline-none transition"
        style="
          background: var(--color-background);
          border-color: var(--color-border);
          color: var(--color-text);
        "
      />
    </div>

    <!-- Hint para la demo -->
    <div
      class="rounded-xl p-3 border border-border text-xs"
      style="background: var(--color-surface); color: var(--color-text-muted)"
    >
      <p class="font-medium mb-1" style="color: var(--color-text)">Usuarios de prueba:</p>
      <p>
        usuario: <span style="color: var(--color-accent-400)">demo</span> · contraseña:
        <span style="color: var(--color-accent-400)">demo1234</span>
      </p>
      <p>
        usuario: <span style="color: var(--color-accent-400)">maria123</span> · contraseña:
        <span style="color: var(--color-accent-400)">123456</span>
      </p>
    </div>

    <button
      type="submit"
      :disabled="isSubmitting"
      class="mt-2 bg-accent-500 hover:bg-accent-600 text-white font-medium px-6 py-3 rounded-full transition-colors"
    >
      {{ isSubmitting ? 'Ingresando...' : 'Iniciar sesión' }}
    </button>

    <p class="text-sm text-center" style="color: var(--color-text-muted)">
      ¿No tenés cuenta?
      <RouterLink to="/auth/register" class="text-accent-400 hover:text-accent-300 font-medium">
        Registrate
      </RouterLink>
    </p>
  </form>
</template>

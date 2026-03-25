<script setup>
import { Search, Bell } from 'lucide-vue-next'
import { computed } from 'vue'

const username = computed(() => {
  const user = localStorage.getItem('user')
  if (user) {
    try {
      const userData = JSON.parse(user)
      return userData.username
    } catch {
      return 'Usuario'
    }
  }
  return 'Usuario'
})

const greeting = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Buenos días'
  if (h < 18) return 'Buenas tardes'
  return 'Buenas noches'
}
</script>

<template>
  <header class="flex items-center justify-between px-8 py-4 bg-background border-b border-border">
    <div>
      <h1 class="font-display text-xl text-text">{{ greeting() }}, {{ username }}! 👋</h1>
      <p class="text-sm text-text-muted">Esto es lo que pasa con tu dinero hoy.</p>
    </div>

    <div class="flex items-center gap-4">
      <!--buscador-->
      <div
        class="flex items-center gap-2 bg-surface border border-border rounded-xl px-4 py-2 w-56"
      >
        <Search class="w-4 h-4 text-text-muted shrink-0" />
        <input
          type="text"
          placeholder="Buscar transacciones..."
          class="bg-transparent text-sm text-text placeholder:text-text-muted outline-none w-full"
        />
      </div>

      <!--notis-->
      <button class="relative p-2 rounded-xl hover:bg-surface transition-colors">
        <Bell class="w-5 h-5 text-text-muted" />
        <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-500 rounded-full"></span>
      </button>

      <!--usuario-->
      <div class="flex items-center gap-2">
        <div
          class="w-9 h-9 rounded-full bg-accent-500 flex items-center justify-center text-white text-sm font-bold"
        >
          {{ username.charAt(0).toUpperCase() }}
        </div>
        <div class="flex flex-col">
          <span class="text-sm font-medium text-text">{{ username }}</span>
          <span class="text-xs text-text-muted">Plan Gratuito</span>
        </div>
      </div>
    </div>
  </header>
</template>

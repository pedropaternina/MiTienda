<script setup>
import { RouterLink, useRoute } from 'vue-router'
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  BarChart2,
  Settings,
  LogOut,
  Store,
} from 'lucide-vue-next'

const route = useRoute()

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/dashboard/products', label: 'Productos', icon: Package },
  { to: '/dashboard/orders', label: 'Pedidos', icon: ShoppingBag },
  { to: '/dashboard/clients', label: 'Clientes', icon: Users },
  { to: '/dashboard/analytics', label: 'Analíticas', icon: BarChart2 },
]

const bottom = [
  { to: '/dashboard/settings', label: 'Configuración', icon: Settings },
  { to: '/auth/login', label: 'Cerrar sesión', icon: LogOut },
]
</script>

<template>
  <aside
    class="w-64 min-h-screen flex flex-col py-6 px-4 gap-2"
    style="background: var(--color-brand-500)"
  >
    <!-- Logo -->
    <RouterLink to="/" class="font-display text-xl text-white px-3 mb-2"> MiTienda </RouterLink>

    <!-- Link a tienda pública -->
    <RouterLink
      to="/tienda/mi-tienda"
      class="flex items-center gap-2 mx-3 mb-4 px-3 py-2 rounded-xl text-xs font-medium border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-colors"
    >
      <Store class="w-3.5 h-3.5" />
      Ver mi tienda →
    </RouterLink>

    <!-- Links principales -->
    <nav class="flex flex-col gap-1 flex-1">
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors"
        :class="
          route.path === link.to
            ? 'bg-white/15 text-white'
            : 'text-white/60 hover:bg-white/10 hover:text-white'
        "
      >
        <component :is="link.icon" class="w-4 h-4 shrink-0" />
        {{ link.label }}
      </RouterLink>
    </nav>

    <!-- Links inferiores -->
    <nav class="flex flex-col gap-1 border-t border-white/10 pt-4">
      <RouterLink
        v-for="link in bottom"
        :key="link.to"
        :to="link.to"
        class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:bg-white/10 hover:text-white transition-colors"
      >
        <component :is="link.icon" class="w-4 h-4 shrink-0" />
        {{ link.label }}
      </RouterLink>
    </nav>
  </aside>
</template>

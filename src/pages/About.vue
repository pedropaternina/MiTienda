<!-- src/pages/About.vue -->
<template>
  <section class="px-8 py-24" style="background: var(--color-background)">
    <div class="max-w-5xl mx-auto flex flex-col gap-20">
      <!-- Hero -->
      <div class="flex flex-col gap-6 items-start">
        <span
          class="text-xs font-medium px-3 py-1 rounded-full border border-border"
          style="color: var(--color-accent-400); background: var(--color-surface)"
        >
          Sobre MiTienda
        </span>
        <h1
          class="font-display text-5xl md:text-6xl max-w-3xl leading-tight"
          style="color: var(--color-text)"
        >
          Le devolvemos el comercio
          <span class="text-accent-400">a quien lo trabaja</span>
        </h1>
        <p class="text-lg max-w-2xl leading-relaxed" style="color: var(--color-text-muted)">
          Colombia tiene más de 2.5 millones de microcomercantes que venden por WhatsApp e Instagram
          sin una tienda propia. MiTienda existe para cambiar eso — una plataforma hecha desde
          Colombia, para Colombia.
        </p>
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="stat in stats"
          :key="stat.label"
          class="flex flex-col gap-2 rounded-2xl p-8 border border-border"
          style="background: var(--color-surface)"
        >
          <p class="font-display text-5xl text-accent-400">{{ stat.value }}</p>
          <p class="text-sm leading-relaxed" style="color: var(--color-text-muted)">
            {{ stat.label }}
          </p>
        </div>
      </div>

      <!-- Problema -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div class="flex flex-col gap-4">
          <h2 class="font-display text-4xl leading-tight" style="color: var(--color-text)">
            El problema que
            <span class="text-accent-400">decidimos resolver</span>
          </h2>
          <p class="text-base leading-relaxed" style="color: var(--color-text-muted)">
            Contratar un desarrollador para una tienda personalizada cuesta entre $3.000.000 y
            $15.000.000 COP — inaccesible para un microempresario. Las plataformas internacionales
            como Shopify están en inglés y cobran en dólares. Y vender por redes sociales significa
            perder datos, perder historial, perder control.
          </p>
          <p class="text-base leading-relaxed" style="color: var(--color-text-muted)">
            MiTienda elimina esas barreras con una solución en español, con pesos colombianos y con
            los medios de pago que tus clientes ya usan.
          </p>
        </div>
        <div class="flex flex-col gap-4">
          <div
            v-for="problem in problems"
            :key="problem.title"
            class="flex items-start gap-4 rounded-xl p-4 border border-border"
            style="background: var(--color-surface)"
          >
            <div
              class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
              style="background: var(--color-accent-800)"
            >
              <component
                :is="problem.icon"
                style="width: 16px; height: 16px; color: var(--color-accent-400)"
              />
            </div>
            <div>
              <p class="text-sm font-medium mb-1" style="color: var(--color-text)">
                {{ problem.title }}
              </p>
              <p class="text-xs leading-relaxed" style="color: var(--color-text-muted)">
                {{ problem.desc }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Valores -->
      <div class="flex flex-col gap-8">
        <h2 class="font-display text-4xl leading-tight" style="color: var(--color-text)">
          Lo que nos guía
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            v-for="value in values"
            :key="value.title"
            class="flex flex-col gap-3 rounded-2xl p-6 border border-border"
            style="background: var(--color-surface)"
          >
            <div
              class="w-10 h-10 rounded-xl flex items-center justify-center"
              style="background: var(--color-accent-800)"
            >
              <component
                :is="value.icon"
                style="width: 20px; height: 20px; color: var(--color-accent-400)"
              />
            </div>
            <h3 class="font-display text-xl" style="color: var(--color-text)">{{ value.title }}</h3>
            <p class="text-sm leading-relaxed" style="color: var(--color-text-muted)">
              {{ value.desc }}
            </p>
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div
        class="flex flex-col items-center text-center gap-6 rounded-2xl p-16 border border-border"
        style="background: var(--color-surface)"
      >
        <h2 class="font-display text-4xl max-w-xl leading-tight" style="color: var(--color-text)">
          ¿Listo para tener tu
          <span class="text-accent-400">tienda propia?</span>
        </h2>
        <p class="text-base max-w-md leading-relaxed" style="color: var(--color-text-muted)">
          Creá tu cuenta gratis hoy y publicá tu primera tienda en menos de 60 minutos.
        </p>
        <RouterLink
          to="/auth/register"
          class="bg-accent-500 hover:bg-accent-600 text-white font-medium px-8 py-3 rounded-full transition-colors text-base"
        >
          Crear mi tienda gratis
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ShoppingBag, CreditCard, Package, Shield, Zap, Heart } from 'lucide-vue-next'

const stats = [
  { value: '2.5M+', label: 'microcomercantes en Colombia sin tienda digital propia' },
  { value: '68%', label: 'de negocios pequeños carece de sitio web propio' },
  { value: '54%', label: 'vende únicamente por WhatsApp como canal principal' },
]

const problems = [
  {
    icon: CreditCard,
    title: 'Costo prohibitivo',
    desc: 'Desarrollo a medida entre $3M y $15M COP, inaccesible para la mayoría.',
  },
  {
    icon: ShoppingBag,
    title: 'Plataformas en inglés',
    desc: 'Shopify y WooCommerce requieren conocimientos técnicos y cobran en dólares.',
  },
  {
    icon: Package,
    title: 'Sin pagos locales',
    desc: 'PSE, Nequi y Bancolombia no están integrados en soluciones extranjeras.',
  },
  {
    icon: Shield,
    title: 'Dependencia de redes sociales',
    desc: 'Vender por Instagram implica perder datos, historial y control del proceso.',
  },
]

const values = [
  {
    icon: Zap,
    title: 'Accesibilidad',
    desc: 'Precio justo en pesos colombianos, sin costos ocultos ni cobros en dólares.',
  },
  {
    icon: Heart,
    title: 'Simplicidad',
    desc: 'Diseñado para personas sin conocimientos técnicos. Si podés usar WhatsApp, podés usar MiTienda.',
  },
  {
    icon: Shield,
    title: 'Local primero',
    desc: 'Hecho en Colombia, con los medios de pago que tus clientes ya conocen y usan.',
  },
]
</script>

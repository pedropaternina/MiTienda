<!-- src/pages/Pricing.vue -->
<template>
  <section class="px-8 py-24" style="background: var(--color-background)">
    <div class="max-w-5xl mx-auto flex flex-col gap-16">
      <!-- Hero -->
      <div class="flex flex-col items-center text-center gap-4">
        <span
          class="text-xs font-medium px-3 py-1 rounded-full border border-border"
          style="color: var(--color-accent-400); background: var(--color-surface)"
        >
          Planes y precios
        </span>
        <h1
          class="font-display text-5xl md:text-6xl max-w-2xl leading-tight"
          style="color: var(--color-text)"
        >
          Simple, justo y
          <span class="text-accent-400">en pesos colombianos</span>
        </h1>
        <p class="text-lg max-w-xl leading-relaxed" style="color: var(--color-text-muted)">
          Sin cobros en dólares, sin sorpresas. Elegí el plan que se adapta a tu negocio y cancelá
          cuando quieras.
        </p>
      </div>

      <!-- Planes -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <div
          v-for="plan in plans"
          :key="plan.name"
          class="flex flex-col gap-6 rounded-2xl p-8 border transition-colors"
          :style="
            plan.featured
              ? 'background: var(--color-accent-800); border-color: var(--color-accent-500)'
              : 'background: var(--color-surface); border-color: var(--color-border)'
          "
        >
          <!-- Badge -->
          <div
            v-if="plan.featured"
            class="self-start text-xs font-medium px-3 py-1 rounded-full bg-accent-500 text-white"
          >
            Más popular
          </div>

          <!-- Nombre y precio -->
          <div class="flex flex-col gap-1">
            <p class="text-sm font-medium" style="color: var(--color-text-muted)">
              {{ plan.name }}
            </p>
            <p class="font-display text-4xl" style="color: var(--color-text)">{{ plan.price }}</p>
            <p class="text-xs" style="color: var(--color-text-muted)">{{ plan.period }}</p>
          </div>

          <p class="text-sm leading-relaxed" style="color: var(--color-text-muted)">
            {{ plan.desc }}
          </p>

          <!-- Features -->
          <ul class="flex flex-col gap-3">
            <li
              v-for="feature in plan.features"
              :key="feature"
              class="flex items-start gap-3 text-sm"
              style="color: var(--color-text)"
            >
              <Check
                style="
                  width: 16px;
                  height: 16px;
                  color: var(--color-accent-400);
                  shrink: 0;
                  margin-top: 2px;
                "
              />
              {{ feature }}
            </li>
          </ul>

          <!-- CTA -->
          <RouterLink
            to="/auth/register"
            class="text-center font-medium px-6 py-3 rounded-full transition-colors text-sm mt-auto"
            :class="
              plan.featured
                ? 'bg-accent-500 hover:bg-accent-600 text-white'
                : 'border border-border hover:border-accent-500'
            "
            :style="!plan.featured ? 'color: var(--color-text)' : ''"
          >
            {{ plan.cta }}
          </RouterLink>
        </div>
      </div>

      <!-- Comparativa -->
      <div class="flex flex-col gap-6">
        <h2 class="font-display text-3xl" style="color: var(--color-text)">Comparativa completa</h2>
        <div
          class="rounded-2xl border border-border overflow-hidden"
          style="background: var(--color-surface)"
        >
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-border">
                <th class="text-left p-4 font-medium" style="color: var(--color-text-muted)">
                  Característica
                </th>
                <th
                  v-for="plan in plans"
                  :key="plan.name"
                  class="text-center p-4 font-medium"
                  style="color: var(--color-text)"
                >
                  {{ plan.name }}
                </th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="row in comparison"
                :key="row.feature"
                class="border-b border-border last:border-0"
              >
                <td class="p-4" style="color: var(--color-text-muted)">{{ row.feature }}</td>
                <td
                  v-for="val in row.values"
                  :key="val"
                  class="text-center p-4"
                  style="color: var(--color-text)"
                >
                  <Check
                    v-if="val === true"
                    style="
                      width: 16px;
                      height: 16px;
                      color: var(--color-accent-400);
                      margin: 0 auto;
                    "
                  />
                  <X
                    v-else-if="val === false"
                    style="
                      width: 16px;
                      height: 16px;
                      color: var(--color-text-muted);
                      margin: 0 auto;
                    "
                  />
                  <span v-else>{{ val }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- FAQ -->
      <div class="flex flex-col gap-6">
        <h2 class="font-display text-3xl" style="color: var(--color-text)">Preguntas frecuentes</h2>
        <div class="flex flex-col gap-3">
          <div
            v-for="faq in faqs"
            :key="faq.q"
            class="rounded-xl p-6 border border-border"
            style="background: var(--color-surface)"
          >
            <p class="text-sm font-medium mb-2" style="color: var(--color-text)">{{ faq.q }}</p>
            <p class="text-sm leading-relaxed" style="color: var(--color-text-muted)">
              {{ faq.a }}
            </p>
          </div>
        </div>
      </div>

      <!-- CTA final -->
      <div
        class="flex flex-col items-center text-center gap-6 rounded-2xl p-16 border border-border"
        style="background: var(--color-surface)"
      >
        <h2 class="font-display text-4xl max-w-xl leading-tight" style="color: var(--color-text)">
          Empezá gratis,
          <span class="text-accent-400">sin tarjeta de crédito</span>
        </h2>
        <p class="text-base max-w-md leading-relaxed" style="color: var(--color-text-muted)">
          30 días de prueba en el plan Básico. Sin compromisos.
        </p>
        <RouterLink
          to="/auth/register"
          class="bg-accent-500 hover:bg-accent-600 text-white font-medium px-8 py-3 rounded-full transition-colors"
        >
          Crear mi tienda gratis
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Check, X } from 'lucide-vue-next'

const plans = [
  {
    name: 'Gratuito',
    price: '$0',
    period: 'para siempre',
    desc: 'Para emprendedores que están comenzando y quieren probar la plataforma.',
    featured: false,
    cta: 'Empezar gratis',
    features: [
      'Hasta 10 productos',
      'Tienda pública con slug propio',
      'Pagos con Nequi y PSE',
      'Soporte por email',
    ],
  },
  {
    name: 'Básico',
    price: '$29.900',
    period: 'por mes en COP',
    desc: 'Para negocios activos que quieren crecer y gestionar su tienda profesionalmente.',
    featured: true,
    cta: 'Comenzar prueba gratis',
    features: [
      'Productos ilimitados',
      'Dominio personalizado',
      'PSE, Nequi y tarjetas',
      'Gestión de pedidos e inventario',
      'Reportes de ventas',
      'Soporte prioritario',
    ],
  },
  {
    name: 'Pro',
    price: '$59.900',
    period: 'por mes en COP',
    desc: 'Para comerciantes establecidos que necesitan herramientas avanzadas.',
    featured: false,
    cta: 'Contactar ventas',
    features: [
      'Todo lo del plan Básico',
      'Múltiples tiendas',
      'Constructor visual avanzado',
      'Integraciones con redes sociales',
      'Analíticas avanzadas',
      'Soporte 24/7',
    ],
  },
]

const comparison = [
  { feature: 'Productos', values: ['10', 'Ilimitados', 'Ilimitados'] },
  { feature: 'Tienda pública', values: [true, true, true] },
  { feature: 'Dominio propio', values: [false, true, true] },
  { feature: 'PSE y Nequi', values: [true, true, true] },
  { feature: 'Tarjetas débito/crédito', values: [false, true, true] },
  { feature: 'Gestión de pedidos', values: [false, true, true] },
  { feature: 'Múltiples tiendas', values: [false, false, true] },
  { feature: 'Analíticas avanzadas', values: [false, false, true] },
]

const faqs = [
  {
    q: '¿Necesito saber programar para usar MiTienda?',
    a: 'No. MiTienda está diseñado para personas sin conocimientos técnicos. Si podés usar WhatsApp, podés crear tu tienda.',
  },
  {
    q: '¿Puedo cancelar mi suscripción en cualquier momento?',
    a: 'Sí. Podés cancelar cuando quieras sin penalizaciones. Tu tienda seguirá activa hasta el final del período pagado.',
  },
  {
    q: '¿Cómo recibo los pagos de mis clientes?',
    a: 'Los pagos se procesan a través de Wompi y se transfieren directamente a tu cuenta bancaria colombiana.',
  },
  {
    q: '¿Qué pasa si supero el límite de productos del plan gratuito?',
    a: 'Podés actualizar a un plan pago en cualquier momento. Tus productos y datos se conservan.',
  },
]
</script>

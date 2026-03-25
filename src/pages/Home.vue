<script setup>
import { ShoppingBag, TrendingUp, Package, CreditCard, Star } from 'lucide-vue-next'

const goals = [
  { key: 'fashion', label: 'Moda y ropa', icon: ShoppingBag },
  { key: 'food', label: 'Alimentos', icon: Package },
  { key: 'beauty', label: 'Belleza', icon: Star },
  { key: 'crafts', label: 'Artesanías', icon: TrendingUp },
  { key: 'accesorios', label: 'Accesorios', icon: CreditCard },
]
</script>

<template>
  <!-- Hero -->
  <section
    class="flex flex-col items-center justify-center text-center px-8 py-24 gap-8 bg-background"
  >
    <h2
      class="font-display text-5xl md:text-6xl max-w-3xl leading-tight"
      style="color: var(--color-text)"
    >
      Tu negocio merece una
      <span class="text-accent-400">tienda en línea propia.</span>
      Sin código. Sin complicaciones.
    </h2>

    <p class="text-lg max-w-xl leading-relaxed" style="color: var(--color-text-muted)">
      MiTienda te permite crear, personalizar y operar tu tienda virtual en menos de 60 minutos. Con
      pagos colombianos integrados y sin necesidad de conocimientos técnicos.
    </p>

    <button
      class="bg-accent-500 hover:bg-accent-600 text-white font-medium px-8 py-3 rounded-full transition-colors text-lg"
    >
      Crea tu tienda gratis
    </button>

    <div
      class="w-[45vw] h-[45vh] rounded-2xl border border-border flex items-center justify-center"
      style="background: var(--color-surface)"
    >
      <div class="flex flex-col items-center gap-3" style="color: var(--color-text-muted)">
        <ShoppingBag style="width: 48px; height: 48px; color: var(--color-accent-400)" />
        <p class="text-sm">Vista previa de tu tienda</p>
      </div>
    </div>
  </section>

  <!-- Categorías -->
  <section
    class="flex flex-col items-center text-center px-8 py-24 gap-12"
    style="background: var(--color-surface)"
  >
    <h3
      class="font-display text-4xl md:text-5xl max-w-2xl leading-tight"
      style="color: var(--color-text)"
    >
      Para todo tipo de negocio,
      <span class="text-accent-400">en cualquier sector</span>
    </h3>

    <p class="text-lg max-w-xl leading-relaxed" style="color: var(--color-text-muted)">
      Desde emprendedores emergentes hasta comerciantes establecidos. Si vendés por WhatsApp o
      Instagram, MiTienda es tu siguiente paso.
    </p>

    <div class="flex gap-6 overflow-x-auto pb-4 w-full max-w-5xl scrollbar-hide">
      <div
        v-for="goal in goals"
        :key="goal.key"
        class="flex flex-col items-center gap-3 shrink-0 rounded-2xl p-6 border border-border"
        style="background: var(--color-background); width: 192px"
      >
        <div
          class="w-16 h-16 rounded-xl flex items-center justify-center"
          style="background: var(--color-accent-800)"
        >
          <component
            :is="goal.icon"
            style="width: 28px; height: 28px; color: var(--color-accent-400)"
          />
        </div>
        <p class="text-sm font-medium" style="color: var(--color-text)">{{ goal.label }}</p>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section class="px-8 py-24" style="background: var(--color-background)">
    <div class="max-w-5xl mx-auto flex flex-col gap-6">
      <div class="flex flex-col gap-4 items-start text-left">
        <h4
          class="font-display text-4xl md:text-5xl max-w-2xl leading-tight"
          style="color: var(--color-text)"
        >
          Todo lo que necesitás
          <span class="text-accent-400">para vender en línea</span>
        </h4>
        <p class="text-lg max-w-xl leading-relaxed" style="color: var(--color-text-muted)">
          MiTienda centraliza tu catálogo, tus pedidos y tus pagos en un solo lugar. Dejá de perder
          ventas en conversaciones de WhatsApp.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-6">
        <div
          class="flex flex-col gap-4 rounded-2xl p-6 text-left border border-border"
          style="background: var(--color-surface)"
        >
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center"
            style="background: var(--color-accent-800)"
          >
            <Package style="width: 20px; height: 20px; color: var(--color-accent-400)" />
          </div>
          <h5 class="font-display text-2xl" style="color: var(--color-text)">
            Gestión de productos
          </h5>
          <p class="text-sm leading-relaxed" style="color: var(--color-text-muted)">
            Cargá tu catálogo con fotos, precios y stock. Actualizá en segundos desde cualquier
            dispositivo.
          </p>
          <div
            class="w-full h-52 rounded-xl border border-border flex items-center justify-center"
            style="background: var(--color-background)"
          >
            <p class="text-xs" style="color: var(--color-text-muted)">Vista previa del catálogo</p>
          </div>
        </div>

        <div
          class="flex flex-col gap-4 rounded-2xl p-6 text-left border border-border"
          style="background: var(--color-surface)"
        >
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center"
            style="background: var(--color-accent-800)"
          >
            <CreditCard style="width: 20px; height: 20px; color: var(--color-accent-400)" />
          </div>
          <h5 class="font-display text-2xl" style="color: var(--color-text)">Pagos colombianos</h5>
          <p class="text-sm leading-relaxed" style="color: var(--color-text-muted)">
            PSE, Nequi y tarjetas débito/crédito integradas. Tus clientes pagan como prefieren, vos
            recibís sin fricción.
          </p>
          <div
            class="w-full h-52 rounded-xl border border-border flex items-center justify-center"
            style="background: var(--color-background)"
          >
            <p class="text-xs" style="color: var(--color-text-muted)">Vista previa del checkout</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

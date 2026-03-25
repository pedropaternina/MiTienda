<script setup>
import { TrendingUp, TrendingDown } from 'lucide-vue-next' // ← acá

defineProps({
  label: { type: String, required: true },
  value: { type: Number, required: true },
  change: { type: String, default: null },
  positive: { type: Boolean, default: true },
  icon: { type: Object, default: null },
})

const formatMoney = (val) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(val)
</script>

<template>
  <div class="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-3">
    <div class="flex items-center justify-between">
      <p class="text-sm text-text-muted font-medium">{{ label }}</p>
      <component v-if="icon" :is="icon" class="w-5 h-5 text-text-muted" />
    </div>

    <p class="font-display text-3xl text-text">{{ formatMoney(value) }}</p>

    <div v-if="change" class="flex items-center gap-1">
      <span
        class="text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1"
        :class="
          positive ? 'bg-positive-100 text-positive-700' : 'bg-negative-100 text-negative-700'
        "
      >
        <TrendingUp v-if="positive" class="w-3 h-3" />
        <TrendingDown v-else class="w-3 h-3" />
        {{ change }}
      </span>
      <span class="text-xs text-text-muted">vs mes anterior</span>
    </div>
  </div>
</template>

<script>
import { TrendingUp, TrendingDown } from 'lucide-vue-next'
</script>

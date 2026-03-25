<script setup>
import SkeletonLoader from '@/components/SkeletonLoader.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const title = computed(() => route.meta?.title ?? 'Bienvenido')
const subtitle = computed(
  () =>
    route.meta?.subtitle ??
    'Accede a tu cuenta o crea una nueva para empezar a organizar tus finanzas.',
)
</script>

<template>
  <div class="min-h-screen flex bg-background">
    <div
      class="hidden md:flex w-1/2 bg-background flex-col p-12 border-r border-border items-center justify-center"
    >
      <div class="flex flex-col gap-10 w-full max-w-xl">
        <div class="flex flex-col gap-3">
          <h2 class="font-display text-4xl text-text leading-tight">
            {{ title }}
          </h2>
          <p class="text-text-muted text-base leading-relaxed max-w-md">
            {{ subtitle }}
          </p>
        </div>

        <div class="w-full h-[520px] rounded-3xl overflow-hidden">
          <img src="/MiTienda/1.jpeg" class="w-full h-full object-cover" />
        </div>
      </div>
    </div>

    <div class="flex flex-1 items-center justify-center px-8 py-12">
      <div class="w-full max-w-md bg-surface border border-border rounded-2xl p-8 shadow-sm">
        <RouterLink to="/" class="font-display text-2xl text-accent-500 mb-8 block">
          SmartBudget
        </RouterLink>

        <RouterView />
      </div>
    </div>
  </div>
</template>

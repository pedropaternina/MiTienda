<script setup>
import AppSidebar from '@/components/App/AppSidebar.vue'
import AppHeader from '@/components/App/AppHeader.vue'
</script>

<template>
  <div class="flex min-h-screen bg-background">
    <AppSidebar />

    <div class="flex flex-col flex-1">
      <AppHeader username="Alex" />

      <main class="flex-1 p-8">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import RegisterForm from '@/components/Auth/RegisterForm.vue'
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <h1 class="font-display text-3xl text-text">Crear cuenta</h1>
      <p class="text-text-muted text-sm">Completa tus datos para empezar a usar SmartBudget.</p>
    </div>

    <RegisterForm />
  </div>
</template>

<script setup>
import LoginForm from '@/components/Auth/LoginForm.vue'
</script>

<template>
  <div class="flex flex-col gap-6">
    <div class="flex flex-col gap-2">
      <h1 class="font-display text-3xl text-text">Iniciar sesión</h1>
      <p class="text-text-muted text-sm">Ingresa con tu correo y contraseña para continuar.</p>
    </div>

    <LoginForm />
  </div>
</template>

<script setup lang="ts">
import { profile } from '../../data/profile'
</script>

<template>
  <footer class="border-t border-white/10">
    <div class="mx-auto w-full max-w-5xl px-5 py-6 text-xs text-zinc-400">
      <div class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p>© {{ new Date().getFullYear() }} {{ profile.name }}. All rights reserved.</p>
        <p class="text-zinc-500">Built with Vue 3 + Vite + Tailwind.</p>
      </div>
    </div>
  </footer>
</template>


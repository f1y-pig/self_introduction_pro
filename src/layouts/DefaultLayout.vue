<script setup lang="ts">
import AppHeader from '../components/common/AppHeader.vue'
import AppFooter from '../components/common/AppFooter.vue'
</script>

<template>
  <div class="relative min-h-dvh bg-zinc-950 text-zinc-100">
    <div
      class="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:52px_52px]"
    />
    <AppHeader />

    <main class="relative mx-auto w-full max-w-5xl px-5 py-10">
      <router-view />
    </main>

    <AppFooter />
  </div>
</template>


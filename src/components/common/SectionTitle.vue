<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <div class="flex items-end justify-between gap-4">
    <div class="space-y-1">
      <h2 class="font-[var(--font-display)] text-2xl tracking-tight text-white md:text-3xl">
        {{ title }}
      </h2>
      <p v-if="subtitle" class="text-sm text-zinc-400">
        {{ subtitle }}
      </p>
    </div>
    <div class="hidden h-px flex-1 bg-gradient-to-r from-white/10 to-transparent md:block" />
  </div>
</template>


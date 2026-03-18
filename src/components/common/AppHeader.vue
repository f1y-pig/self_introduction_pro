<script setup lang="ts">
import { profile } from '../../data/profile'

const nav = [
  { to: '/', label: '首页' },
  { to: '/about', label: '关于我' },
  { to: '/skills', label: '技能' },
  { to: '/projects', label: '项目' },
  { to: '/contact', label: '联系' },
]
</script>

<template>
  <header class="border-b border-white/10 bg-zinc-950/70 backdrop-blur">
    <div class="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4">
      <router-link to="/" class="font-semibold tracking-wide text-white">
        {{ profile.name }}
      </router-link>

      <nav class="hidden items-center gap-1 md:flex">
        <router-link
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="rounded-full px-3 py-1.5 text-sm text-zinc-300 transition hover:text-white"
          active-class="bg-white/10 text-white"
          exact-active-class="bg-white/10 text-white"
        >
          {{ item.label }}
        </router-link>
      </nav>
    </div>
  </header>
</template>


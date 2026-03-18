<script setup lang="ts">
import { profile } from '../../data/profile'
</script>

<template>
  <section class="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 md:p-10">
    <div
      class="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_circle_at_10%_10%,rgba(244,244,245,0.10),transparent_55%),radial-gradient(700px_circle_at_90%_20%,rgba(56,189,248,0.10),transparent_60%),radial-gradient(700px_circle_at_60%_120%,rgba(244,63,94,0.12),transparent_55%)]"
    />

    <div class="relative">
      <p class="text-xs font-medium tracking-[0.22em] text-zinc-400">
        {{ profile.role }} · 个人作品集
      </p>

      <h1
        class="mt-4 text-balance font-[var(--font-display)] text-4xl leading-[1.02] tracking-tight text-white md:text-6xl"
      >
        你好，我是
        <span class="underline decoration-white/20 underline-offset-8">{{ profile.name }}</span>
      </h1>

      <p class="mt-4 max-w-2xl text-pretty text-base text-zinc-300 md:text-lg">
        {{ profile.tagline }}
      </p>
      <p class="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400 md:text-base">
        {{ profile.summary }}
      </p>

      <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <router-link
          to="/projects"
          class="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
        >
          查看项目
        </router-link>
        <router-link
          to="/contact"
          class="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          联系我
        </router-link>
      </div>

      <dl class="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div
          v-for="h in profile.highlights"
          :key="h.label"
          class="rounded-2xl border border-white/10 bg-black/20 p-4"
        >
          <dt class="text-sm font-semibold text-white">{{ h.label }}</dt>
          <dd class="mt-1 text-sm text-zinc-400">{{ h.desc }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<template>
  <section class="space-y-8">
    <header class="space-y-2">
      <p class="text-xs font-medium tracking-[0.22em] text-zinc-400">ABOUT</p>
      <h1 class="font-[var(--font-display)] text-3xl tracking-tight text-white md:text-5xl">
        关于我
      </h1>
    </header>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div class="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:col-span-2">
        <h2 class="text-sm font-semibold text-white">简介</h2>
        <div class="mt-3 space-y-3 text-sm leading-relaxed text-zinc-300 md:text-base">
          <p v-for="(p, idx) in profile.about.intro" :key="idx">{{ p }}</p>
        </div>
      </div>

      <div class="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
        <h2 class="text-sm font-semibold text-white">教育信息</h2>
        <dl class="mt-3 space-y-2 text-sm text-zinc-300">
          <div class="flex items-start justify-between gap-4">
            <dt class="text-zinc-500">学校</dt>
            <dd class="text-right text-white/90">{{ profile.about.education.school }}</dd>
          </div>
          <div class="flex items-start justify-between gap-4">
            <dt class="text-zinc-500">学院</dt>
            <dd class="text-right text-white/90">{{ profile.about.education.college }}</dd>
          </div>
          <div class="flex items-start justify-between gap-4">
            <dt class="text-zinc-500">专业</dt>
            <dd class="text-right text-white/90">{{ profile.about.education.major }}</dd>
          </div>
          <div class="flex items-start justify-between gap-4">
            <dt class="text-zinc-500">学历</dt>
            <dd class="text-right text-white/90">{{ profile.about.education.degree }}</dd>
          </div>
          <div v-if="profile.about.education.highlight" class="pt-2 text-xs text-zinc-400">
            {{ profile.about.education.highlight }}
          </div>
        </dl>
      </div>
    </div>

    <div class="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <h2 class="text-sm font-semibold text-white">荣誉与证书</h2>
      <ul class="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
        <li
          v-for="h in profile.about.honors"
          :key="`${h.title}-${h.year}`"
          class="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/20 px-4 py-3"
        >
          <span class="text-sm text-white/90">{{ h.title }}</span>
          <span class="text-xs text-zinc-500">{{ h.year }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { profile } from '../data/profile'
</script>


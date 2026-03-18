<script setup lang="ts">
import { skillGroups } from '../data/skills'

const levelColor: Record<string, string> = {
  '熟练': 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  '进阶': 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  '了解': 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30',
}
</script>

<template>
  <div class="min-h-screen px-6 py-24 max-w-4xl mx-auto">
    <h1 class="font-display text-4xl md:text-5xl font-bold text-white mb-3">技能</h1>
    <p class="text-zinc-400 text-lg mb-16">掌握的技术栈与工具，按方向分组展示。</p>

    <div class="space-y-12">
      <section v-for="group in skillGroups" :key="group.title">
        <h2 class="text-xs font-semibold tracking-[0.2em] text-zinc-500 uppercase mb-5">
          {{ group.title }}
        </h2>
        <div class="flex flex-wrap gap-3">
          <div
            v-for="skill in group.items"
            :key="skill.name"
            class="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:bg-white/[0.06]"
          >
            <span class="text-sm font-medium text-white">{{ skill.name }}</span>
            <span
              v-if="skill.level"
              class="rounded-full border px-2 py-0.5 text-xs"
              :class="levelColor[skill.level] ?? levelColor['了解']"
            >
              {{ skill.level }}
            </span>
            <span
              v-if="skill.keywords?.length"
              class="hidden text-xs text-zinc-600 sm:inline"
            >
              · {{ skill.keywords.join(' · ') }}
            </span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

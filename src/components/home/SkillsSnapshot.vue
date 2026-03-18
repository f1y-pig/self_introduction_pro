<script setup lang="ts">
import { skillGroups } from '../../data/skills'
import SectionTitle from '../common/SectionTitle.vue'
</script>

<template>
  <section class="space-y-5">
    <SectionTitle title="技能摘要" subtitle="按领域快速扫一眼我的技术栈。" />

    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
      <div
        v-for="g in skillGroups"
        :key="g.title"
        class="rounded-3xl border border-white/10 bg-white/[0.02] p-5"
      >
        <div class="flex items-center justify-between">
          <h3 class="text-sm font-semibold text-white">{{ g.title }}</h3>
          <span class="text-xs text-zinc-500">{{ g.items.length }} 项</span>
        </div>

        <div class="mt-3 flex flex-wrap gap-2">
          <span
            v-for="s in g.items"
            :key="s.name"
            class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-zinc-300"
          >
            <span class="text-white/90">{{ s.name }}</span>
            <span v-if="s.level" class="text-[11px] text-zinc-500">· {{ s.level }}</span>
          </span>
        </div>

        <router-link
          to="/skills"
          class="mt-4 inline-flex text-sm font-semibold text-white/70 transition hover:text-white"
        >
          展开查看 →
        </router-link>
      </div>
    </div>
  </section>
</template>


<script setup lang="ts">
import { projects } from '../data/projects'
</script>

<template>
  <div class="min-h-screen px-6 py-24 max-w-4xl mx-auto">
    <h1 class="font-display text-4xl md:text-5xl font-bold text-white mb-3">项目</h1>
    <p class="text-zinc-400 text-lg mb-16">独立或协作完成的代表性项目。</p>

    <div class="space-y-8">
      <article
        v-for="p in projects"
        :key="p.slug"
        class="group rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:bg-white/[0.05]"
      >
        <div class="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div class="flex-1 space-y-3">
            <div class="flex items-center gap-3">
              <h2 class="text-xl font-bold text-white">{{ p.title }}</h2>
              <span v-if="p.period" class="text-xs text-zinc-500">{{ p.period }}</span>
            </div>
            <p class="text-sm leading-relaxed text-zinc-400">{{ p.desc }}</p>

            <ul v-if="p.highlights?.length" class="space-y-1.5 pt-1">
              <li
                v-for="h in p.highlights"
                :key="h"
                class="flex items-start gap-2 text-sm text-zinc-400"
              >
                <span class="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-amber-400"></span>
                {{ h }}
              </li>
            </ul>

            <div class="flex flex-wrap gap-2 pt-1">
              <span
                v-for="t in p.tags"
                :key="t"
                class="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300"
              >
                {{ t }}
              </span>
            </div>
          </div>

          <div v-if="p.links?.repo || p.links?.demo" class="flex gap-3 md:flex-col md:items-end">
            <a
              v-if="p.links?.repo"
              :href="p.links.repo"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              GitHub →
            </a>
            <a
              v-if="p.links?.demo"
              :href="p.links.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              演示 →
            </a>
          </div>
        </div>
      </article>
    </div>
  </div>
</template>

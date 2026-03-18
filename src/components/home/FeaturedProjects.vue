<script setup lang="ts">
import { computed } from 'vue'
import { projects } from '../../data/projects'
import SectionTitle from '../common/SectionTitle.vue'

const featured = computed(() => projects.filter((p) => p.featured).slice(0, 3))
</script>

<template>
  <section class="space-y-5">
    <SectionTitle title="精选项目" subtitle="3 个代表性作品，更多见项目页。" />

    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
      <article
        v-for="p in featured"
        :key="p.slug"
        class="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:bg-white/[0.05]"
      >
        <div
          class="pointer-events-none absolute -inset-24 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100"
          :class="[
            'bg-[radial-gradient(380px_circle_at_40%_40%,rgba(56,189,248,0.18),transparent_60%)]',
          ]"
        />

        <div class="relative space-y-3">
          <header class="space-y-2">
            <h3 class="text-base font-semibold text-white">
              {{ p.title }}
            </h3>
            <p class="text-sm leading-relaxed text-zinc-400">
              {{ p.desc }}
            </p>
          </header>

          <ul class="flex flex-wrap gap-2">
            <li
              v-for="t in p.tags.slice(0, 4)"
              :key="t"
              class="rounded-full border border-white/10 bg-black/20 px-2.5 py-1 text-xs text-zinc-300"
            >
              {{ t }}
            </li>
          </ul>

          <footer class="pt-1">
            <router-link
              to="/projects"
              class="inline-flex items-center gap-2 text-sm font-semibold text-white/80 transition group-hover:text-white"
            >
              查看详情
              <span aria-hidden="true" class="translate-x-0 transition group-hover:translate-x-0.5">→</span>
            </router-link>
          </footer>
        </div>
      </article>
    </div>
  </section>
</template>


<script setup lang="ts">
import { profile } from '../data/profile'

const items = [
  {
    label: '邮箱',
    icon: '✉️',
    value: profile.contact.email || '1609049019@qq.com',
    href: profile.contact.email ? `mailto:${profile.contact.email}` : '',
  },
  {
    label: 'GitHub',
    icon: '🐙',
    value: profile.contact.github || 'https://github.com/f1y-pig?tab=repositories',
    href: profile.contact.github,
  },
  {
    label: '所在地',
    icon: '📍',
    value: profile.contact.location,
    href: '',
  },
].filter((item) => item.value)
</script>

<template>
  <div class="min-h-screen px-6 py-24 max-w-3xl mx-auto">
    <h1 class="font-display text-4xl md:text-5xl font-bold text-white mb-3">联系我</h1>
    <p class="text-zinc-400 text-lg mb-16">
      如果你有合作意向、内推机会或任何想法，欢迎随时联系。
    </p>

    <div class="space-y-4">
      <component
        v-for="item in items"
        :key="item.label"
        :is="item.href ? 'a' : 'div'"
        v-bind="item.href ? { href: item.href, target: item.href.startsWith('http') ? '_blank' : undefined, rel: item.href.startsWith('http') ? 'noopener noreferrer' : undefined } : {}"
        class="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5 transition"
        :class="item.href ? 'hover:border-amber-400/50 hover:bg-white/[0.06] cursor-pointer group' : 'cursor-default'"
      >
        <span class="text-2xl">{{ item.icon }}</span>
        <div>
          <p class="text-xs font-medium tracking-widest text-zinc-500 uppercase mb-1">{{ item.label }}</p>
          <p class="text-white text-base transition" :class="item.href ? 'group-hover:text-amber-300' : ''">{{ item.value }}</p>
        </div>
      </component>
    </div>

    <p class="mt-16 text-xs text-zinc-600 text-center">
      你也可以直接发邮件，我会在 24 小时内回复。
    </p>
  </div>
</template>

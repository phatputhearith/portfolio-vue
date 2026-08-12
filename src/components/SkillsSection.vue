<script setup>
import { skills, tagAccent } from '../composables/usePortfolioData'
import AppIcon from './AppIcon.vue'
import SectionHeading from './SectionHeading.vue'

const accentClasses = {
  blue: {
    iconBox: 'bg-blue-500/15 text-blue-400',
    hover: 'hover:border-blue-500/40 hover:shadow-blue-500/5',
  },
  emerald: {
    iconBox: 'bg-emerald-500/15 text-emerald-400',
    hover: 'hover:border-emerald-500/40 hover:shadow-emerald-500/5',
  },
}

const chipAccent = (tag) => (tagAccent(tag) === 'blue' ? 'hover:border-blue-500/50' : 'hover:border-emerald-500/50')
</script>

<template>
  <section id="skills" class="bg-slate-900/40 py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading index="02" kicker="skills" title="Skills &amp; Technologies" />

      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(group, i) in skills"
          :key="group.category"
          v-reveal
          :style="{ transitionDelay: `${i * 80}ms` }"
          class="group rounded-2xl border border-white/5 bg-slate-900/70 p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
          :class="accentClasses[group.accent].hover"
        >
          <div
            class="mb-5 flex h-12 w-12 items-center justify-center rounded-lg"
            :class="accentClasses[group.accent].iconBox"
          >
            <AppIcon :name="group.icon" :size="24" />
          </div>
          <h3 class="text-lg font-bold text-white">{{ group.category }}</h3>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li v-for="item in group.items" :key="item" class="chip" :class="chipAccent(item)">
              {{ item }}
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
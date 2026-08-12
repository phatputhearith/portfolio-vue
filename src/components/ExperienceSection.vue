<script setup>
import { experience } from '../composables/usePortfolioData'
import SectionHeading from './SectionHeading.vue'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <section id="experience" class="bg-slate-900/40 py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading index="04" kicker="experience" title="Work Experience" />

      <div v-reveal class="border-l-2 border-slate-800 pl-8">
        <div class="relative">
          <span class="absolute -left-[41px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-blue-500 bg-slate-950"></span>
          <div class="rounded-2xl border border-white/5 bg-slate-900/70 p-7 transition duration-300 hover:border-blue-500/30">
            <div class="flex flex-wrap items-center gap-3">
              <h3 class="text-lg font-bold text-white">{{ experience.role }}</h3>
              <span class="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 font-mono text-xs text-emerald-400">
                {{ experience.period }}
              </span>
            </div>
            <p class="mt-1 font-medium text-blue-400">{{ experience.company }}</p>
            <ul class="mt-5 space-y-3 text-sm leading-relaxed text-slate-400">
              <li
                v-for="(point, i) in experience.highlights"
                :key="i"
                class="flex gap-3"
              >
                <AppIcon name="check" :size="14" stroke-width="2.4" class="mt-0.5 shrink-0 text-emerald-400" />
                {{ point }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { education, certifications } from '../composables/usePortfolioData'
import SectionHeading from './SectionHeading.vue'
import AppIcon from './AppIcon.vue'
</script>

<template>
  <section id="education" class="py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading index="05" kicker="education" title="Education &amp; Certifications" />

      <div class="grid gap-8 lg:grid-cols-2">
        <article v-reveal class="rounded-2xl border border-white/5 bg-slate-900/60 p-7">
          <div class="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
            <AppIcon name="history" :size="24" />
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <h3 class="text-lg font-bold text-white">{{ education.degree }}</h3>
            <span class="rounded-full bg-slate-800 px-3 py-0.5 font-mono text-xs text-slate-300">
              {{ education.period }}
            </span>
          </div>
          <p class="mt-1 font-medium text-blue-400">{{ education.school }}</p>
          <p class="mt-3 text-sm leading-relaxed text-slate-400">{{ education.focus }}</p>
        </article>

        <article v-reveal class="rounded-2xl border border-white/5 bg-slate-900/60 p-7">
          <div class="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
            <AppIcon name="gauge" :size="24" />
          </div>
          <h3 class="text-lg font-bold text-white">Certifications</h3>
          <ul class="mt-5 space-y-4">
            <li
              v-for="cert in certifications"
              :key="cert.title"
              class="flex items-center gap-3 rounded-xl border border-white/5 bg-slate-950/50 p-4 transition hover:border-emerald-500/40"
            >
              <AppIcon name="check" :size="20" stroke-width="2" class="shrink-0 text-emerald-400" />
              <div>
                <p class="font-semibold text-white">{{ cert.title }}</p>
                <p class="text-xs text-slate-500">{{ cert.type }}</p>
              </div>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { about } from '../composables/usePortfolioData'
import SectionHeading from './SectionHeading.vue'

const counts = ref(about.stats.map(() => 0))
const started = ref(false)

let observer
onMounted(() => {
  const el = document.querySelector('[data-stats]')
  if (!el) return
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !started.value) {
        started.value = true
        animate()
        observer.disconnect()
      }
    },
    { threshold: 0.4 }
  )
  observer.observe(el)
})

onBeforeUnmount(() => observer?.disconnect())

function animate() {
  const duration = 1200
  const start = performance.now()
  const tick = (now) => {
    const p = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - p, 3)
    counts.value = about.stats.map((s) => Math.round(s.value * eased))
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}
</script>

<template>
  <section id="about" class="py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading index="01" kicker="about" title="About Me" />

      <div class="grid gap-12 lg:grid-cols-5">
        <div v-reveal class="lg:col-span-3">
          <p class="leading-relaxed text-slate-300">
            {{ about.lead }}
          </p>
          <p v-for="(para, i) in about.paragraphs" :key="i" class="mt-4 leading-relaxed text-slate-400">
            {{ para }}
          </p>

          <div class="mt-8 rounded-xl border border-white/5 bg-slate-900/60 p-5 font-mono text-sm">
            <div class="text-emerald-400">{{ about.terminal.prompt }}</div>
            <p v-for="(line, i) in about.terminal.outputs" :key="i" class="mt-2 text-slate-300">
              {{ line }}
            </p>
          </div>
        </div>

        <div ref="stats" data-stats class="lg:col-span-2" v-reveal>
          <div class="grid grid-cols-2 gap-4">
            <div
              v-for="(stat, i) in about.stats"
              :key="stat.label"
              class="rounded-xl border border-white/5 bg-slate-900/60 p-5 text-center"
            >
              <p class="text-3xl font-bold" :class="i % 2 === 0 ? 'text-blue-400' : 'text-emerald-400'">
                {{ counts[i] }}
              </p>
              <p class="mt-1 text-sm text-slate-400">{{ stat.label }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
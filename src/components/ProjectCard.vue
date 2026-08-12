<script setup>
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { tagAccent } from '../composables/usePortfolioData'

const props = defineProps({
  project: { type: Object, required: true },
  index: { type: Number, required: true },
})

const emit = defineEmits(['open'])

const accentMap = {
  blue: {
    banner: 'from-blue-500/20 via-slate-900 to-emerald-500/10',
    icon: 'text-blue-400',
    hover: 'hover:border-blue-500/40 hover:shadow-blue-500/10',
  },
  emerald: {
    banner: 'from-emerald-500/20 via-slate-900 to-blue-500/10',
    icon: 'text-emerald-400',
    hover: 'hover:border-emerald-500/40 hover:shadow-emerald-500/10',
  },
}

const styles = computed(() => accentMap[props.project.accent] ?? accentMap.blue)
const chipAccent = (tag) => (tagAccent(tag) === 'blue' ? 'hover:border-blue-500/50' : 'hover:border-emerald-500/50')
</script>

<template>
  <article
    v-reveal
    :style="{ transitionDelay: `${index * 90}ms` }"
    class="group flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-slate-900/60 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
    :class="styles.hover"
  >
    <div
      class="flex h-36 items-center justify-center bg-gradient-to-br"
      :class="styles.banner"
    >
      <AppIcon
        :name="project.icon"
        :size="52"
        class="opacity-80 transition duration-300 group-hover:scale-110"
        :class="styles.icon"
      />
    </div>

    <div class="flex flex-1 flex-col p-6">
      <div class="flex items-center justify-between gap-3">
        <span class="font-mono text-xs text-slate-500">{{ project.category }} · {{ project.year }}</span>
        <span class="rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-400">
          shipped
        </span>
      </div>

      <h3 class="mt-3 text-lg font-bold leading-snug text-white">{{ project.title }}</h3>
      <p class="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{{ project.summary }}</p>

      <ul class="mt-5 flex flex-wrap gap-2">
        <li v-for="tag in project.tags" :key="tag" class="chip" :class="chipAccent(tag)">
          {{ tag }}
        </li>
      </ul>

      <button
        @click="emit('open', project)"
        class="mt-5 inline-flex w-fit items-center gap-1.5 font-semibold text-blue-400 transition hover:text-blue-300"
      >
        Project details
        <AppIcon name="arrowRight" :size="14" class="transition group-hover:translate-x-0.5" />
      </button>
    </div>
  </article>
</template>
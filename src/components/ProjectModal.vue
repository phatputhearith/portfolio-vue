<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import AppIcon from './AppIcon.vue'
import { tagAccent } from '../composables/usePortfolioData'

const props = defineProps({
  open: { type: Boolean, default: false },
  project: { type: Object, default: null },
})

const emit = defineEmits(['close'])

const accentMap = {
  blue: {
    icon: 'text-blue-400',
    iconBox: 'bg-blue-500/15',
    ring: 'hover:border-blue-500/50',
  },
  emerald: {
    icon: 'text-emerald-400',
    iconBox: 'bg-emerald-500/15',
    ring: 'hover:border-emerald-500/50',
  },
}

const chipAccent = (tag) => (tagAccent(tag) === 'blue' ? 'hover:border-blue-500/50' : 'hover:border-emerald-500/50')

function close() {
  emit('close')
}

function onKeydown(e) {
  if (e.key === 'Escape') close()
}

watch(
  () => props.open,
  (open) => {
    document.body.style.overflow = open ? 'hidden' : ''
  }
)

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="open && project"
        class="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label="Project details"
      >
        <div class="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" @click="close"></div>

        <div
          class="modal-pop relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl"
        >
          <div
            class="flex items-center justify-end border-b border-white/5 px-6 py-4"
          >
            <button
              @click="close"
              aria-label="Close project details"
              class="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <AppIcon name="close" :size="20" stroke-width="2" />
            </button>
          </div>

          <div class="overflow-y-auto px-6 py-6 sm:px-8">
            <div class="flex flex-wrap items-center gap-3">
              <span
                class="flex h-12 w-12 items-center justify-center rounded-lg"
                :class="accentMap[project.accent || 'blue'].iconBox"
              >
                <AppIcon :name="project.icon" :size="24" :class="accentMap[project.accent || 'blue'].icon" />
              </span>
              <div>
                <p class="font-mono text-xs text-slate-500">{{ project.category }} · {{ project.year }}</p>
                <h3 class="text-xl font-bold text-white sm:text-2xl">{{ project.title }}</h3>
              </div>
            </div>

            <p class="mt-6 leading-relaxed text-slate-300">{{ project.details }}</p>

            <h4 class="mt-8 font-mono text-sm text-emerald-400">key features</h4>
            <ul class="mt-4 space-y-3">
              <li v-for="feature in project.features" :key="feature" class="flex gap-3 text-sm leading-relaxed text-slate-400">
                <AppIcon name="check" :size="16" stroke-width="2.2" class="mt-0.5 shrink-0 text-emerald-400" />
                {{ feature }}
              </li>
            </ul>

            <h4 class="mt-8 font-mono text-sm text-emerald-400">tech stack</h4>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li v-for="tag in project.tags" :key="tag" class="chip" :class="chipAccent(tag)">
                {{ tag }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
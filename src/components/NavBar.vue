<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { navLinks } from '../composables/usePortfolioData'
import AppIcon from './AppIcon.vue'

const scrolled = ref(false)
const scrolledUp = ref(false) // hides navbar while scrolling down, reveals on up
const mobileOpen = ref(false)
const active = ref('home')

let lastY = 0

function scrollTo(target) {
  const el = document.getElementById(target)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${target}`)
  }
  mobileOpen.value = false
}

function onScroll() {
  const y = window.scrollY
  scrolled.value = y > 20
  scrolledUp.value = y > lastY && y > 240
  lastY = y
}

let observer
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })

  const sections = [...document.querySelectorAll('section[id]')]

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) active.value = entry.target.id
      })
    },
    { rootMargin: '-45% 0px -50% 0px' }
  )
  sections.forEach((s) => observer.observe(s))

  if (location.hash) {
    const target = location.hash.replace('#', '')
    setTimeout(() => scrollToEl(target), 100)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})

function scrollToEl(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-slate-950/85 backdrop-blur-md transition-all duration-300"
    :class="[
      scrolled ? 'shadow-lg shadow-blue-500/5' : '',
      scrolledUp ? '-translate-y-full' : 'translate-y-0',
    ]"
  >
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
      <button
        class="font-bold text-white"
        @click="scrollTo('home')"
        aria-label="Back to top"
      >
        <span class="font-mono text-blue-500">&lt;</span>Pputhearith<span class="font-mono text-blue-500">/&gt;</span>
      </button>

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="link in navLinks.filter((l) => !l.cta)" :key="link.target">
          <button
            @click="scrollTo(link.target)"
            class="rounded-md px-3 py-2 text-sm font-medium transition"
            :class="
              active === link.target
                ? 'bg-white/5 text-white'
                : 'text-slate-400 hover:text-white'
            "
          >
            {{ link.label }}
          </button>
        </li>
        <li class="ml-2">
          <button
            @click="scrollTo('contact')"
            class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:bg-blue-500"
          >
            Contact Me
          </button>
        </li>
      </ul>

      <button
        class="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-300 transition hover:bg-white/10 md:hidden"
        @click="mobileOpen = !mobileOpen"
        :aria-expanded="mobileOpen"
        aria-label="Toggle navigation menu"
      >
        <AppIcon :name="mobileOpen ? 'close' : 'menu'" :size="22" stroke-width="2" />
      </button>
    </nav>

    <Transition name="fade-slide">
      <div v-if="mobileOpen" class="border-t border-white/5 bg-slate-950/95 backdrop-blur-md md:hidden">
        <ul class="flex flex-col gap-1 px-5 py-4">
          <li v-for="(link, i) in navLinks" :key="link.target">
            <button
              :class="
                link.cta
                  ? 'mt-1 block w-full rounded-lg bg-blue-600 px-3 py-2.5 text-center text-sm font-semibold text-white'
                  : 'block w-full rounded-md px-3 py-2 text-left text-sm font-medium transition hover:bg-white/5 hover:text-white'
              "
              @click="scrollTo(link.target)"
            >
              {{ link.label }}
            </button>
            <span v-if="mobileOpen && i < navLinks.length - 1" class="sr-only">Menu item {{ i + 1 }}</span>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.25s ease;
}
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
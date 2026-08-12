<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile } from '../composables/usePortfolioData'
import AppIcon from './AppIcon.vue'

const typed = ref('')

let roleIdx = 0
let charIdx = 0
let deleting = false
let timer

function runType() {
  const role = profile.typedRoles[roleIdx]
  typed.value = role.slice(0, charIdx)

  if (!deleting) {
    if (charIdx < role.length) {
      charIdx++
      timer = setTimeout(runType, 70)
    } else {
      deleting = true
      timer = setTimeout(runType, 1900)
    }
  } else {
    if (charIdx > 0) {
      charIdx--
      timer = setTimeout(runType, 35)
    } else {
      deleting = false
      roleIdx = (roleIdx + 1) % profile.typedRoles.length
      timer = setTimeout(runType, 400)
    }
  }
}

onMounted(() => {
  runType()
})

onBeforeUnmount(() => clearTimeout(timer))

function scrollTo(target) {
  document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section id="home" class="relative flex min-h-screen items-center overflow-hidden pt-16">
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.15),transparent_55%)]"></div>
    <div class="absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"></div>
    <div class="absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"></div>

    <div class="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8">
      <p
        v-reveal
        class="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 font-mono text-sm text-blue-400"
      >
        <span class="relative flex h-2 w-2">
          <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
        </span>
        {{ profile.availability }}
      </p>

      <h1
        v-reveal
        class="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
      >
        {{ profile.name.split(' ')[0] }}
        <span class="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          {{ profile.name.split(' ')[1] }}
        </span>
      </h1>

      <p v-reveal class="mt-4 font-mono text-base text-emerald-400 sm:text-lg">
        <span class="text-slate-500">&gt;</span>
        <span>{{ typed }}</span><span class="typed-caret">|</span>
      </p>

      <h2 v-reveal class="mt-6 max-w-2xl text-xl font-semibold leading-snug text-white sm:text-2xl">
        {{ profile.headline }}
      </h2>

      <p v-reveal class="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
        {{ profile.bio }}
      </p>

      <div v-reveal class="mt-10 flex flex-wrap gap-4">
        <button
          @click="scrollTo('projects')"
          class="group inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-500"
        >
          View Projects
          <AppIcon name="arrowDown" :size="16" stroke-width="2.2"
            class="transition group-hover:translate-y-0.5" />
        </button>
        <button
          @click="scrollTo('contact')"
          class="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-white/5 px-6 py-3 font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-slate-500 hover:bg-white/10"
        >
          Contact Me
          <AppIcon name="mail" :size="16" />
        </button>
      </div>

      <div class="mt-16 flex items-center gap-6 font-mono text-xs text-slate-500">
        <button
          @click="scrollTo('about')"
          class="flex items-center gap-2 transition hover:text-blue-400"
        >
          <span class="h-px w-10 bg-slate-700"></span> scroll to explore
        </button>
        <div class="flex gap-3">
          <a
            :href="profile.github"
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
            class="rounded-md p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <AppIcon name="github" :size="18" />
          </a>
          <a
            :href="profile.linkedin"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
            class="rounded-md p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <AppIcon name="linkedin" :size="18" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
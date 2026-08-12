<script setup>
import { contact, profile } from '../composables/usePortfolioData'
import { useClipboard } from '../composables/useClipboard'
import AppIcon from './AppIcon.vue'

const { copiedKey, toasted, copy } = useClipboard()
</script>

<template>
  <section id="contact" class="relative overflow-hidden py-24">
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(16,185,129,0.12),transparent_55%)]"></div>

    <div class="relative mx-auto max-w-6xl px-5 sm:px-8">
      <div v-reveal class="text-center">
        <p class="font-mono text-sm text-emerald-400">06 · contact</p>
        <h2 class="mt-2 text-3xl font-bold text-white sm:text-4xl">{{ contact.title }}</h2>
        <p class="mx-auto mt-4 max-w-xl text-slate-400">{{ contact.subtitle }}</p>
      </div>

      <div class="mt-14 grid gap-6 sm:grid-cols-2">
        <button
          v-for="item in contact.items"
          :key="item.key"
          v-reveal
          @click="copy(item.value, item.key)"
          class="group rounded-2xl border border-white/5 bg-slate-900/70 p-7 text-left transition duration-300 hover:-translate-y-1 hover:border-blue-500/40"
        >
          <div class="flex items-center gap-4">
            <div
              class="flex h-12 w-12 items-center justify-center rounded-lg"
              :class="item.key === 'email' ? 'bg-blue-500/15 text-blue-400' : 'bg-emerald-500/15 text-emerald-400'"
            >
              <AppIcon :name="item.key === 'email' ? 'mail' : 'phone'" :size="22" />
            </div>
            <span class="text-sm text-slate-500">{{ item.label }}</span>
            <AppIcon
              :name="copiedKey === item.key ? 'check' : 'copy'"
              :size="20"
              class="ml-auto text-slate-500 transition group-hover:text-blue-400"
              :class="copiedKey === item.key ? 'text-emerald-400' : ''"
            />
          </div>
          <p class="mt-4 break-all font-mono text-sm text-slate-200">{{ item.value }}</p>
        </button>

        <div v-reveal class="flex items-center gap-4 rounded-2xl border border-white/5 bg-slate-900/70 p-7 sm:col-span-2">
          <div class="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
            <AppIcon name="pin" :size="22" />
          </div>
          <div>
            <p class="text-sm text-slate-500">Location</p>
            <p class="mt-1 font-medium text-white">{{ profile.location }}</p>
          </div>
          <a
            :href="profile.github"
            target="_blank"
            rel="noopener"
            class="ml-auto inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-white"
          >
            <AppIcon name="github" :size="18" /> GitHub
          </a>
          <a
            :href="profile.linkedin"
            target="_blank"
            rel="noopener"
            class="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-white"
          >
            <AppIcon name="linkedin" :size="18" /> LinkedIn
          </a>
        </div>
      </div>
    </div>

    <Transition name="toast">
      <div
        v-if="toasted"
        class="pointer-events-none fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/30"
      >
        <AppIcon name="check" :size="16" stroke-width="2.4" />
        Copied to clipboard!
      </div>
    </Transition>
  </section>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition:
    opacity 0.3s ease,
    transform 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, 16px);
}
</style>
<script setup>
import { profile } from '../composables/usePortfolioData'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-white/5 bg-slate-950 py-8">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-slate-500 sm:flex-row sm:px-8">
      <p>
        &copy; {{ year }}
        <span class="text-slate-300">{{ profile.name }}</span>. Built with care in Cambodia.
      </p>
      <div class="flex items-center gap-5">
        <button
          class="transition hover:text-white"
          @click="document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })"
        >
          Back to top &uarr;
        </button>
        <span class="font-mono text-xs text-slate-600">&lt;/&gt; Vue 3 · Flutter</span>
      </div>
    </div>
  </footer>
</template>
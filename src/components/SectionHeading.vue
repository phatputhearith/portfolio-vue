<script setup>
defineProps({
  index: { type: String, required: true },
  kicker: { type: String, required: true },
  title: { type: String, required: true },
})
</script>

<template>
  <div v-reveal class="mb-14">
    <p class="font-mono text-sm text-blue-400">{{ index }} · {{ kicker }}</p>
    <h2 class="mt-2 text-3xl font-bold text-white sm:text-4xl">{{ title }}</h2>
    <span class="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-blue-500 to-emerald-400"></span>
  </div>
</template>
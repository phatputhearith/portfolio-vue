<script setup>
import { computed } from 'vue'

const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 24 },
  strokeWidth: { type: [Number, String], default: 1.8 },
})

const icons = {
  mobile: '<rect x="7" y="2" width="10" height="20" rx="2"></rect><path d="M12 18h.01"></path>',
  code: '<path d="M10 20l4-16"></path><path d="M16 8l4 4-4 4"></path><path d="M8 16l-4-4 4-4"></path>',
  server: '<rect x="2" y="7" width="20" height="10" rx="2"></rect><path d="M6 12h.01M10 12h.01M14 12h.01M18 12h.01"></path>',
  dumbbell:
    '<path d="M6.5 6.5l11 11"></path><path d="M21 21l-1-1"></path><path d="M3 3l1 1"></path><path d="M18 22l4-4"></path><path d="M2 6l4-4"></path><path d="M3 10l7-7"></path><path d="M14 21l7-7"></path>',
  droplet: '<path d="M12 22a7 7 0 007-7c0-5-4-9-7-13-3 4-7 8-7 13a7 7 0 007 7z"></path>',
  receipt:
    '<path d="M5 8V5a2 2 0 012-2h10a2 2 0 012 2v16l-3-2-2 2-2-2-2 2-2-2-3 2V8z"></path><path d="M9 8h6M9 12h6"></path>',
  gauge: '<path d="M12 15l3.5-5"></path><path d="M20.3 18a10 10 0 10-16.6 0"></path>',
  mail: '<path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8"></path><path d="M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>',
  phone:
    '<path d="M3 5a2 2 0 012-2h.372c.86 0 1.61.55 1.873 1.34l.417 1.67a2 2 0 01-.87 2.236l-1.133.68a13.87 13.87 0 006.63 6.63l.68-1.133a2 2 0 012.236-.87l1.67.417A2 2 0 0121 15.628V20a2 2 0 01-2 2h-1a18 18 0 01-18-18V5z"></path>',
  pin: '<path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>',
  external:
    '<path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"></path><path d="M15 3h6v6"></path><path d="M10 14L21 3"></path>',
  github:
    '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"></path>',
  linkedin:
    '<path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>',
  copy: '<path d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2"></path><path d="M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"></path>',
  check: '<path d="M5 13l4 4L19 7"></path>',
  close: '<path d="M6 18L18 6M6 6l12 12"></path>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"></path>',
  arrowDown: '<path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>',
  arrowUp: '<path d="M5 15l7-7 7 7"></path>',
  arrowRight: '<path d="M5 12h14m0 0l-6-6m6 6l-6 6"></path>',
  history:
    '<path d="M3 12a9 9 0 109.23-9"></path><path d="M3 3v4h4"></path><path d="M12 7v5l4 2"></path>',
}

const innerXml = computed(() => icons[props.name] ?? '')
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
    v-html="innerXml"
    aria-hidden="true"
  ></svg>
</template>
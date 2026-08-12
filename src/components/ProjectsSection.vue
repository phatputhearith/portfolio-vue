<script setup>
import { ref, computed, watch } from 'vue'
import { projects } from '../composables/usePortfolioData'
import SectionHeading from './SectionHeading.vue'
import ProjectCard from './ProjectCard.vue'
import ProjectModal from './ProjectModal.vue'

const activeFilter = ref('All')
const activeProject = ref(null)
const modalOpen = ref(false)

const filters = computed(() => [
  'All',
  ...new Set(projects.flatMap((p) => [p.category, ...p.tags])),
])

const filteredProjects = computed(() =>
  activeFilter.value === 'All'
    ? projects
    : projects.filter(
        (p) =>
          p.category === activeFilter.value || p.tags.includes(activeFilter.value)
      )
)

function openProject(project) {
  activeProject.value = project
  modalOpen.value = true
}

function closeModal() {
  modalOpen.value = false
}

// Keep modal content tied to the last opened project during the close transition
watch(modalOpen, (open) => {
  if (!open) setTimeout(() => (activeProject.value = null), 220)
})
</script>

<template>
  <section id="projects" class="py-24">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading index="03" kicker="featured projects" title="Featured Projects" />

      <div v-reveal class="mb-10 flex flex-wrap items-center gap-2">
        <button
          v-for="filter in filters"
          :key="filter"
          @click="activeFilter = filter"
          class="rounded-full border px-4 py-1.5 font-mono text-xs transition"
          :class="
            activeFilter === filter
              ? 'border-blue-500 bg-blue-500/15 text-blue-300'
              : 'border-white/10 bg-white/5 text-slate-400 hover:border-blue-500/40 hover:text-white'
          "
        >
          {{ filter }}
        </button>
      </div>

      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <ProjectCard
          v-for="(project, i) in filteredProjects"
          :key="project.id"
          :project="project"
          :index="i"
          @open="openProject"
        />
      </div>

      <p v-if="filteredProjects.length === 0" class="py-10 text-center text-slate-500">
        No projects match this filter yet.
      </p>

      <ProjectModal
        v-if="modalOpen"
        :open="modalOpen"
        :project="activeProject"
        @close="closeModal"
      />
    </div>
  </section>
</template>
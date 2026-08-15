<script setup>
import { projects } from '../data/portfolio'
import SectionLabel from './SectionLabel.vue'

// Two digits, so the panel numerals sit in an even column like a print index.
function marker(project, index) {
  return project.year || String(index + 1).padStart(2, '0')
}
</script>

<template>
  <section id="projects" class="max-w-container-max mx-auto px-margin-edge py-section-gap">
    <div class="grid grid-cols-4 md:grid-cols-12 gap-gutter mb-16">
      <div class="col-span-4 md:col-span-3">
        <SectionLabel :text="projects.label" :sticky="false" />
      </div>
    </div>

    <div class="grid grid-cols-4 md:grid-cols-12 gap-gutter">
      <article
        v-for="(project, index) in projects.items"
        :key="project.name"
        class="col-span-4 md:col-span-12 group border-t border-outline-variant pt-8 pb-16 last:pb-0"
      >
        <div class="grid grid-cols-4 md:grid-cols-12 gap-gutter">
          <div class="col-span-4 md:col-span-5 md:col-start-2">
            <h3
              class="font-headline-md text-headline-md text-primary mb-4 group-hover:text-secondary transition-colors"
            >
              {{ project.name }}
            </h3>

            <p class="font-body-md text-body-md text-on-surface-variant mb-4">
              {{ project.summary }}
            </p>

            <p class="font-body-md text-body-md text-on-surface-variant">
              {{ project.detail }}
            </p>
          </div>

          <!-- Typographic panel in place of the mockup's stock photograph:
               the same 4:3 well, filled with type instead of an image. -->
          <div class="col-span-4 md:col-span-5 md:col-start-8 mt-8 md:mt-0">
            <div
              class="aspect-[4/3] w-full bg-surface-container border border-outline-variant p-8 flex flex-col justify-between"
            >
              <div class="flex items-start justify-between gap-4">
                <span
                  class="font-display-lg text-display-lg leading-none text-outline group-hover:text-secondary transition-colors duration-500"
                  aria-hidden="true"
                >
                  {{ marker(project, index) }}
                </span>

                <!-- DESIGN.md sanctions the accent for "category tags or
                     active states" — this is both. -->
                <span
                  v-if="project.status"
                  class="font-label-caps text-label-caps uppercase tracking-widest bg-secondary text-on-secondary px-3 py-2 whitespace-nowrap"
                >
                  {{ project.status }}
                </span>
              </div>

              <div>
                <div class="flex flex-wrap gap-2 mb-6">
                  <span
                    v-for="tech in project.stack"
                    :key="tech"
                    class="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant bg-background border border-outline-variant px-3 py-2"
                  >
                    {{ tech }}
                  </span>
                </div>

                <span
                  class="font-label-caps text-label-caps uppercase tracking-widest text-secondary"
                >
                  {{ project.kind }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

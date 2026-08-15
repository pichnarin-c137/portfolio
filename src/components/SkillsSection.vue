<script setup>
import { skills } from '../data/portfolio'
import SectionLabel from './SectionLabel.vue'
</script>

<template>
  <section
    id="skills"
    class="max-w-container-max mx-auto px-margin-edge py-section-gap grid grid-cols-4 md:grid-cols-12 gap-gutter"
  >
    <div class="col-span-4 md:col-span-3">
      <SectionLabel :text="skills.label" />
    </div>

    <div class="col-span-4 md:col-span-8 md:col-start-5">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div v-for="group in skills.groups" :key="group.heading">
          <h3
            class="font-headline-md text-headline-md text-primary mb-6 border-b border-outline-variant pb-4"
          >
            {{ group.heading }}
          </h3>

          <ul>
            <li
              v-for="skill in group.items"
              :key="skill.name"
              class="font-body-lg text-body-lg text-on-surface-variant flex items-center justify-between gap-4 py-3 border-b border-outline-variant last:border-b-0"
            >
              <span>{{ skill.name }}</span>
              <!-- Renders only when a level is filled in; see portfolio.js -->
              <span
                v-if="skill.level"
                class="font-label-caps text-label-caps uppercase tracking-widest text-secondary whitespace-nowrap"
              >
                {{ skill.level }}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { experience } from '../data/portfolio'
import SectionLabel from './SectionLabel.vue'
</script>

<template>
  <section
    id="experience"
    class="max-w-container-max mx-auto px-margin-edge py-section-gap grid grid-cols-4 md:grid-cols-12 gap-gutter"
  >
    <div class="col-span-4 md:col-span-3">
      <SectionLabel :text="experience.label" />
    </div>

    <div class="col-span-4 md:col-span-8 md:col-start-5">
      <!-- Each role opens on a hairline, the way a magazine separates entries
           in a masthead or index. -->
      <article
        v-for="role in experience.roles"
        :key="role.organisation + role.period"
        class="border-t border-outline-variant pt-8 pb-12 last:pb-0"
      >
        <div class="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-6">
          <h3 class="font-headline-md text-headline-md text-primary">
            {{ role.title }}
          </h3>
          <span
            class="font-label-caps text-label-caps uppercase tracking-widest text-secondary whitespace-nowrap"
          >
            {{ role.period }}
          </span>
        </div>

        <p class="font-body-md text-body-md text-on-surface-variant mb-6">
          {{ role.organisation }} &middot; {{ role.location }}
        </p>

        <ul class="space-y-3">
          <li
            v-for="(bullet, i) in role.bullets"
            :key="i"
            class="font-body-md text-body-md text-primary pl-6 relative"
          >
            <span class="absolute left-0 top-0 text-secondary" aria-hidden="true">&mdash;</span>
            {{ bullet }}
          </li>
        </ul>
      </article>

      <div class="border-t border-outline-variant pt-8 mt-12">
        <span
          class="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant block mb-6"
        >
          {{ experience.education.heading }}
        </span>

        <div class="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-3">
          <h3 class="font-headline-md text-headline-md text-primary">
            {{ experience.education.institution }}
          </h3>
          <span
            class="font-label-caps text-label-caps uppercase tracking-widest text-secondary whitespace-nowrap"
          >
            {{ experience.education.period }}
          </span>
        </div>

        <p class="font-body-md text-body-md text-on-surface-variant italic">
          {{ experience.education.qualification }} &middot; {{ experience.education.location }}
        </p>
      </div>
    </div>
  </section>
</template>

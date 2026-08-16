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
      <SectionLabel :label="experience.label" />
    </div>

    <div class="col-span-4 md:col-span-8 md:col-start-5">
      <article
        v-for="role in experience.roles"
        :key="role.organisation + role.period"
        class="border-t border-outline-variant pt-10 pb-16 last:pb-0"
      >
        <div class="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-6">
          <h3 class="font-headline-md text-headline-md text-primary">
            {{ role.title }}
          </h3>
          <span
            class="font-label-caps text-label-caps uppercase text-on-surface-variant whitespace-nowrap"
          >
            {{ role.period }}
          </span>
        </div>

        <p class="font-body-md text-body-md text-on-surface-variant mb-8">
          {{ role.organisation }} &middot; {{ role.location }}
        </p>

        <ul class="space-y-4">
          <!-- DESIGN.md: "Bullet markers are a small vermilion square, not an
               em-dash or a disc." The em-dash was a Western editorial tic. -->
          <li
            v-for="(bullet, i) in role.bullets"
            :key="i"
            class="font-body-md text-body-md text-primary pl-7 relative"
          >
            <!-- 6px, and positioned off the 1.9 leading so it sits on the
                 optical centre of the first line rather than its box top. -->
            <span
              class="absolute left-0 top-[0.62em] w-1.5 h-1.5 bg-secondary"
              aria-hidden="true"
            />
            {{ bullet }}
          </li>
        </ul>
      </article>

      <div class="border-t border-outline-variant pt-10 mt-16">
        <span class="font-label-caps text-label-caps uppercase text-on-surface-variant block mb-8">
          {{ experience.education.heading }}
        </span>

        <div class="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-4">
          <h3 class="font-headline-md text-headline-md text-primary">
            {{ experience.education.institution }}
          </h3>
          <span
            class="font-label-caps text-label-caps uppercase text-on-surface-variant whitespace-nowrap"
          >
            {{ experience.education.period }}
          </span>
        </div>

        <p class="font-body-md text-body-md text-on-surface-variant">
          {{ experience.education.qualification }} &middot; {{ experience.education.location }}
        </p>
      </div>
    </div>
  </section>
</template>

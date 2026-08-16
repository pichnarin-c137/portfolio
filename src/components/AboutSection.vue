<script setup>
import { about } from '../data/portfolio'
import SectionLabel from './SectionLabel.vue'
</script>

<template>
  <section
    id="about"
    class="max-w-container-max mx-auto px-margin-edge py-section-gap grid grid-cols-4 md:grid-cols-12 gap-gutter"
  >
    <div class="col-span-4 md:col-span-3">
      <!-- No portrait here any more: the hero now leads with it at full height,
           and running the same photograph twice on one page made the second one
           read as filler. This column carries the marker alone, like every other
           section. -->
      <SectionLabel :label="about.label" />
    </div>

    <div class="col-span-4 md:col-span-7 md:col-start-5">
      <p
        v-for="(paragraph, i) in about.paragraphs"
        :key="i"
        class="font-body-lg text-body-lg text-primary mb-10 last:mb-0"
      >
        {{ paragraph }}
      </p>
    </div>
  </section>
</template>

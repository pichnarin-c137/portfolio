<script setup>
import { profile, about } from '../data/portfolio'
import SectionLabel from './SectionLabel.vue'
</script>

<template>
  <section
    id="about"
    class="max-w-container-max mx-auto px-margin-edge py-section-gap grid grid-cols-4 md:grid-cols-12 gap-gutter"
  >
    <div class="col-span-4 md:col-span-3">
      <SectionLabel :text="about.label" :sticky="false" />

      <!-- Portrait sits in the margin column, the way a magazine runs a
           contributor photo beside the standfirst. Full colour — the mockup's
           grayscale treatment drained the skin tones. -->
      <figure class="mt-8">
        <img
          :src="profile.portrait"
          :alt="profile.portraitAlt"
          width="640"
          height="640"
          loading="lazy"
          decoding="async"
          class="w-full aspect-square object-cover bg-surface-container border border-outline-variant"
        />
        <figcaption
          class="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant mt-4"
        >
          {{ profile.name }} &middot; {{ profile.role }}
        </figcaption>
      </figure>
    </div>

    <div class="col-span-4 md:col-span-7 md:col-start-5">
      <p
        v-for="(paragraph, i) in about.paragraphs"
        :key="i"
        class="font-body-lg text-body-lg text-primary mb-8 leading-relaxed last:mb-0"
      >
        {{ paragraph }}
      </p>
    </div>
  </section>
</template>

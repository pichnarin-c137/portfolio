<script setup>
import { profile } from '../data/portfolio'
</script>

<template>
  <section
    id="top"
    class="max-w-container-max mx-auto px-margin-edge pt-24 md:pt-32 pb-section-gap grid grid-cols-4 md:grid-cols-12 gap-gutter"
  >
    <div class="col-span-4 md:col-span-9 md:col-start-2 flex flex-col justify-center">
      <span class="font-label-caps text-label-caps uppercase text-secondary mb-8 block tracking-widest">
        {{ profile.wordmark }}
      </span>

      <!-- The mockup pins this to 72px at every width; DESIGN.md supplies a
           32px mobile step for exactly this headline. -->
      <h1
        class="font-display-lg text-headline-lg-mobile md:text-display-lg text-primary mb-12 text-balance"
      >
        {{ profile.headline }}
      </h1>

      <p
        class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl border-l-2 border-secondary pl-6 italic"
      >
        {{ profile.standfirst }}
      </p>
    </div>
  </section>
</template>

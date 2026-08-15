<script setup>
import { contact } from '../data/portfolio'
import SectionLabel from './SectionLabel.vue'
</script>

<template>
  <section
    id="contact"
    class="max-w-container-max mx-auto px-margin-edge py-section-gap grid grid-cols-4 md:grid-cols-12 gap-gutter"
  >
    <div class="col-span-4 md:col-span-3">
      <SectionLabel :text="contact.label" />
    </div>

    <div class="col-span-4 md:col-span-8 md:col-start-5">
      <h3 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-6">
        {{ contact.heading }}
      </h3>

      <p class="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-xl">
        {{ contact.blurb }}
      </p>

      <dl>
        <div
          v-for="channel in contact.channels"
          :key="channel.label"
          class="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-8 py-5 border-t border-outline-variant"
        >
          <dt
            class="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant md:w-32 shrink-0"
          >
            {{ channel.label }}
          </dt>
          <dd class="font-body-lg text-body-lg text-primary">
            <a
              v-if="channel.href"
              :href="channel.href"
              :target="channel.href.startsWith('http') ? '_blank' : undefined"
              :rel="channel.href.startsWith('http') ? 'noopener noreferrer' : undefined"
              class="hover:text-secondary transition-colors underline decoration-outline-variant underline-offset-4 hover:decoration-secondary"
            >
              {{ channel.value }}
            </a>
            <span v-else>{{ channel.value }}</span>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

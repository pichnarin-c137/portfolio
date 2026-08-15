<script setup>
import { profile, footer } from '../data/portfolio'
</script>

<template>
  <footer class="w-full border-t border-outline-variant bg-background">
    <div
      class="flex flex-col md:flex-row justify-between items-start md:items-center w-full px-margin-edge py-gutter max-w-container-max mx-auto gap-8"
    >
      <div class="font-headline-md text-headline-md text-primary">
        {{ profile.wordmark }}
      </div>

      <div class="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
        {{ footer.copyright }}
      </div>

      <div class="flex gap-6">
        <a
          v-for="link in footer.links"
          :key="link.label"
          class="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant hover:text-secondary transition-colors underline underline-offset-4 opacity-80 hover:opacity-100"
          :href="link.href"
          :target="link.href.startsWith('http') ? '_blank' : undefined"
          :rel="link.href.startsWith('http') ? 'noopener noreferrer' : undefined"
        >
          {{ link.label }}
        </a>
      </div>
    </div>
  </footer>
</template>

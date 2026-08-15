<script setup>
import { ref } from 'vue'
import { profile, nav } from '../data/portfolio'

// The mockup's hamburger was decorative. Here it drives a real panel.
const menuOpen = ref(false)

function close() {
  menuOpen.value = false
}
</script>

<template>
  <nav
    class="w-full sticky top-0 z-50 border-b border-outline-variant bg-background transition-all duration-200 ease-in-out"
  >
    <div
      class="flex justify-between items-center w-full px-margin-edge py-6 max-w-container-max mx-auto"
    >
      <a
        class="font-headline-md text-headline-md tracking-tighter font-medium text-primary"
        href="#top"
      >
        {{ profile.wordmark }}
      </a>

      <div class="hidden md:flex gap-8 items-center">
        <a
          v-for="link in nav.links"
          :key="link.href"
          class="font-body-md text-body-md text-on-surface-variant hover:text-secondary transition-colors duration-300"
          :href="link.href"
        >
          {{ link.label }}
        </a>
      </div>

      <a
        class="hidden md:inline-flex px-6 py-3 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest hover:bg-inverse-surface transition-colors"
        :href="nav.cta.href"
      >
        {{ nav.cta.label }}
      </a>

      <button
        class="md:hidden text-primary"
        :aria-expanded="menuOpen"
        aria-controls="mobile-menu"
        aria-label="Toggle navigation menu"
        @click="menuOpen = !menuOpen"
      >
        <svg
          v-if="!menuOpen"
          class="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M3 6h18M3 12h18M3 18h18" stroke-linecap="square" />
        </svg>
        <svg
          v-else
          class="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          aria-hidden="true"
        >
          <path d="M5 5l14 14M19 5L5 19" stroke-linecap="square" />
        </svg>
      </button>
    </div>

    <div
      v-show="menuOpen"
      id="mobile-menu"
      class="md:hidden border-t border-outline-variant px-margin-edge pb-8"
    >
      <a
        v-for="link in nav.links"
        :key="link.href"
        class="block font-body-lg text-body-lg text-on-surface-variant hover:text-secondary transition-colors py-4 border-b border-outline-variant"
        :href="link.href"
        @click="close"
      >
        {{ link.label }}
      </a>
      <a
        class="inline-flex mt-8 px-6 py-3 bg-primary text-on-primary font-label-caps text-label-caps uppercase tracking-widest"
        :href="nav.cta.href"
        @click="close"
      >
        {{ nav.cta.label }}
      </a>
    </div>
  </nav>
</template>

<script setup>
/**
 * The hanko (判子) — a sharp vermilion square with the mark carved out of it in
 * paper tone, the way a shuin seal prints on a document.
 *
 * DESIGN.md permits exactly one of these per page. Its whole effect is scarcity:
 * a second one turns a signature into a pattern.
 *
 * Decorative by construction, so it is hidden from assistive tech — the name it
 * stands for is already set in text beside it.
 */
import { profile } from '../data/portfolio'
</script>

<template>
  <span
    aria-hidden="true"
    class="inline-flex items-center justify-center w-16 h-16 shrink-0 bg-secondary text-on-secondary select-none"
  >
    <span class="font-kanji-mark text-kanji-mark writing-vertical-rl text-upright">
      {{ profile.seal }}
    </span>
  </span>
</template>

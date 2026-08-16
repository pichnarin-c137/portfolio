<script setup>
/**
 * The marker that opens every section: kanji numeral, kanji name, English name.
 *
 * The heading element wraps both scripts, so its accessible name comes out as
 * "概要 About" — the English is always present rather than left implicit in a
 * glyph an English reader cannot sound out. The numeral is an ornament and is
 * hidden from assistive tech; document order already conveys it.
 *
 * Sticky on desktop so the marker stays with the reader down a long column.
 */
defineProps({
  // { num, kanji, en } — see the section exports in data/portfolio.js
  label: { type: Object, required: true },
  sticky: { type: Boolean, default: true },
  /**
   * 'ink' on paper, 'inverse' on the sumi closing block. Without this the kanji
   * renders sumi-on-sumi and disappears entirely, and the accent has to move to
   * shinshu because ginshu fails contrast on that ground.
   */
  tone: { type: String, default: 'ink' },
})
</script>

<template>
  <div :class="sticky ? 'md:sticky md:top-32' : ''">
    <span
      lang="ja"
      class="font-kanji-mark text-kanji-mark block mb-6"
      :class="tone === 'inverse' ? 'text-secondary-bright' : 'text-secondary'"
      aria-hidden="true"
    >
      {{ label.num }}
    </span>

    <h2>
      <span
        lang="ja"
        class="font-headline-md text-headline-md block font-palt"
        :class="tone === 'inverse' ? 'text-inverse-on-surface' : 'text-primary'"
      >
        {{ label.kanji }}
      </span>
      <span
        class="font-label-caps text-label-caps uppercase block mt-3"
        :class="tone === 'inverse' ? 'text-on-primary-container' : 'text-on-surface-variant'"
      >
        {{ label.en }}
      </span>
    </h2>
  </div>
</template>

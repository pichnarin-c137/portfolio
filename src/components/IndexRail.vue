<script setup>
/**
 * The navigation, after the bar was removed.
 *
 * A fixed column on the right edge with each section's kanji set in tategaki
 * (vertical-rl), marking whichever section is crossing the middle of the
 * viewport. Desktop only — 72px of vertical type does not survive a phone, so
 * below `md` the footer index takes over.
 */
import { ref, onMounted, onUnmounted } from 'vue'
import { nav } from '../data/portfolio'

const activeId = ref('')
const overFooter = ref(false)

let observer = null

function isActive(link) {
  return `#${activeId.value}` === link.href
}

onMounted(() => {
  const sections = new Set(nav.links.map((link) => document.querySelector(link.href)).filter(Boolean))
  const closing = document.querySelector('[data-closing-block]')
  // A Set, because the closing block is also the Contact section — observing one
  // element twice is a no-op, and it needs handling by both branches below.
  const targets = new Set(closing ? [...sections, closing] : [...sections])

  if (!targets.size) return

  // One observer for both jobs, on one rule: -45%/-45% leaves a thin band across
  // the viewport's middle, and whatever crosses that band is what the reader is
  // actually looking at. A truer signal than "topmost visible element".
  //
  // The closing block rides along in the same observer rather than getting its
  // own. It is sumi ground, and a rail in ink-on-paper colours would vanish
  // against it — so once it reaches the middle of the viewport the rail retires,
  // which is also just correct: you have reached the end of the document and it
  // carries its own index.
  //
  // The two checks below are deliberately not an if/else: the closing block is
  // the Contact section, so its one entry has to both mark 連絡 active and
  // retire the rail. Chained as else-if, whichever ran first would silently
  // swallow the other, and scrolling back up would return a rail with nothing
  // marked.
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.target === closing) {
          overFooter.value = entry.isIntersecting
        }
        if (entry.isIntersecting && sections.has(entry.target)) {
          activeId.value = entry.target.id
        }
      }
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
  )

  targets.forEach((el) => observer.observe(el))
})

onUnmounted(() => observer?.disconnect())
</script>

<template>
  <nav
    aria-label="Section index"
    class="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 w-rail-width flex-col items-center transition-opacity duration-500"
    :class="overFooter ? 'opacity-0 pointer-events-none' : 'opacity-100'"
    :aria-hidden="overFooter ? 'true' : undefined"
  >
    <!-- `aria-label` carries the English name, so assistive tech announces
         "About" rather than reading the kanji. The kanji is one text node, never
         split per character — splitting it would make a screen reader spell the
         word out one glyph at a time. -->
    <a
      v-for="link in nav.links"
      :key="link.href"
      :href="link.href"
      :aria-label="link.en"
      :aria-current="isActive(link) ? 'location' : undefined"
      class="flex flex-col items-center pt-6 transition-colors duration-300"
      :class="isActive(link) ? 'text-secondary' : 'text-on-surface-variant hover:text-primary'"
    >
      <span
        lang="ja"
        class="font-kanji-mark text-kanji-mark writing-vertical-rl text-upright font-palt"
      >
        {{ link.kanji }}
      </span>

      <!-- Doubles as the rhythm mark between items and the active indicator:
           it lengthens and turns vermilion on the current section. -->
      <span
        class="h-px mt-6 transition-all duration-300"
        :class="isActive(link) ? 'w-6 bg-secondary' : 'w-2 bg-outline-variant'"
        aria-hidden="true"
      />
    </a>
  </nav>
</template>

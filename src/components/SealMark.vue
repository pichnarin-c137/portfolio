<script setup>
/**
 * The hanko (判子) — a carved vermilion seal, the way a 朱印 prints on paper.
 *
 * Drawn in SVG rather than as a coloured div so it can carry the three things
 * that make a real stamp read as one:
 *
 *   1. A carved frame. Solid seals are 陽刻 (yōkoku) — the characters and the
 *      border are cut *out* of the stone, so they print in paper tone against a
 *      red field, with a gap between the field and the frame.
 *   2. Rough edges. A hand-cut seal pressed into paper never lands as a clean
 *      rectangle; the ink breaks up along the border. feTurbulence into
 *      feDisplacementMap roughens every edge at once, frame and glyphs included.
 *   3. A tilt. Nobody stamps square.
 *
 * DESIGN.md permits exactly one of these per page, which is also why the filter
 * id can be a constant — there is never a second instance to collide with.
 *
 * `profile.seal` can hold any short string; the layout below re-centres and
 * re-sizes itself for however many characters it gets, so swapping the initials
 * for a katakana name (ナリン) needs no change here.
 */
import { computed } from 'vue'
import { profile } from '../data/portfolio'

const chars = computed(() => [...String(profile.seal ?? '')])

// Characters stack down the middle of the carved field (y 16→84 of a 100 box).
// The field runs nearly to the frame on purpose: on a real seal the carving
// fills the stone, and leaving a polite margin makes it look like a logo.
const FIELD_TOP = 16
const FIELD_HEIGHT = 68

const step = computed(() => FIELD_HEIGHT / Math.max(chars.value.length, 1))

// Shrink as the string grows so three characters fit the same stone as two.
const fontSize = computed(() => Math.min(30, step.value * 0.92))

function centreY(i) {
  return FIELD_TOP + (i + 0.5) * step.value
}
</script>

<template>
  <span
    aria-hidden="true"
    class="inline-flex w-24 h-24 shrink-0 select-none rotate-[-3deg] text-secondary"
  >
    <svg viewBox="0 0 100 100" class="w-full h-full overflow-visible">
      <defs>
        <filter id="hanko-ink" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.075"
            numOctaves="3"
            seed="7"
            result="grain"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="grain"
            scale="2.6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>

      <g filter="url(#hanko-ink)">
        <!-- The inked field. -->
        <rect x="1" y="1" width="98" height="98" fill="currentColor" />

        <!-- The carved gap: paper showing through between field and frame. -->
        <rect
          x="8"
          y="8"
          width="84"
          height="84"
          fill="none"
          stroke="#f5f2ea"
          stroke-width="4"
        />

        <text
          v-for="(char, i) in chars"
          :key="i"
          lang="ja"
          x="50"
          :y="centreY(i)"
          :font-size="fontSize"
          fill="#f5f2ea"
          text-anchor="middle"
          dominant-baseline="central"
          font-family="Shippori Mincho B1, ui-serif, Georgia, serif"
          font-weight="600"
        >
          {{ char }}
        </text>
      </g>
    </svg>
  </span>
</template>

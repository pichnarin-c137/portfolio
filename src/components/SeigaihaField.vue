<script setup>
/**
 * 青海波 (seigaiha) — "blue sea waves", the overlapping-arc pattern that has been
 * on Japanese textiles and ceramics since the Heian period.
 *
 * Drawn as an SVG <pattern> rather than a data-URI background so it inherits
 * `currentColor` from whatever it sits on and needs no URL escaping.
 *
 * Tile geometry: fans of radius R, spaced R apart horizontally so each overlaps
 * its neighbour by half, in rows R/2 apart with alternate rows offset by half a
 * period. `<pattern>` clips to the tile, so a fan running off an edge is
 * completed by its counterpart in the neighbouring tile — which is why centres
 * appear at both y=R/2 and y=3R/2, and at x=0 and x=2R. Drop any one of them and
 * a seam opens.
 *
 * R is large deliberately. At R=40 with four nested arcs the rings land ~10px
 * apart and the whole thing reads as grey noise rather than waves; at this scale
 * the fans are legible as fans.
 */
const R = 96
const RINGS = 3

const TILE_W = R * 2
const TILE_H = R

// Upper semicircle: start at the left end of the diameter, sweep over the top.
function fan(cx, cy) {
  return Array.from(
    { length: RINGS },
    (_, i) => R - (i * R) / RINGS,
  )
    .map((r) => `M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}`)
    .join('')
}

const CENTRES = [
  [0, TILE_H],
  [R, TILE_H],
  [TILE_W, TILE_H],
  [R / 2, TILE_H / 2],
  [R * 1.5, TILE_H / 2],
  [R / 2, TILE_H * 1.5],
  [R * 1.5, TILE_H * 1.5],
]

const paths = CENTRES.map(([cx, cy]) => fan(cx, cy))
</script>

<template>
  <svg class="absolute inset-0 w-full h-full" aria-hidden="true" focusable="false">
    <defs>
      <pattern id="seigaiha" :width="TILE_W" :height="TILE_H" patternUnits="userSpaceOnUse">
        <g fill="none" stroke="currentColor" stroke-width="1.25">
          <path v-for="(d, i) in paths" :key="i" :d="d" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#seigaiha)" />
  </svg>
</template>

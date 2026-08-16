<script setup>
import { profile } from '../data/portfolio'
import SealMark from './SealMark.vue'
</script>

<template>
  <section
    id="top"
    class="relative min-h-screen flex flex-col justify-center overflow-hidden pt-32 pb-20 md:py-0 lg:pb-28"
  >
    <div
      class="relative w-full max-w-container-max mx-auto px-margin-edge grid grid-cols-4 md:grid-cols-12 gap-gutter"
    >
      <!-- 仕事 (shigoto) — "work", running down the margin like a book spine. -->
      <div class="hidden md:block md:col-span-1 pt-2">
        <span
          lang="ja"
          class="animate-rise font-kanji-mark text-kanji-mark writing-vertical-rl text-upright font-palt text-on-surface-variant"
        >
          {{ profile.heroMark }}
        </span>
      </div>

      <!-- Wide while the portrait is stacked below; narrows once the portrait
           goes alongside at `lg`, so the copy never runs under the figure. -->
      <div class="col-span-4 md:col-span-10 md:col-start-2 lg:col-span-6 xl:col-span-7">
        <!-- Bilingual masthead. Both halves set in mincho so they read as one
             mark rather than a label with a translation stuck under it; the
             katakana steps down a size and lightens to sit as the second voice. -->
        <div class="animate-rise mb-12" style="animation-delay: 90ms">
          <span
            class="font-headline-md text-body-lg md:text-headline-md uppercase tracking-[0.14em] text-primary block"
          >
            {{ profile.wordmark }}
          </span>
          <span
            lang="ja"
            class="font-kanji-mark text-body-md md:text-kanji-mark font-palt text-on-surface-variant block mt-3"
          >
            {{ profile.wordmarkJa }}
          </span>
        </div>

        <h1
          class="animate-rise font-display-lg text-headline-lg-mobile md:text-display-lg xl:text-display-xl text-primary mb-12 text-balance"
          style="animation-delay: 180ms"
        >
          {{ profile.headline }}
        </h1>

        <p
          class="animate-rise font-body-lg text-body-lg text-on-surface-variant max-w-md mb-14"
          style="animation-delay: 300ms"
        >
          {{ profile.standfirst }}
        </p>

        <SealMark class="animate-stamp" style="animation-delay: 560ms" />
      </div>
    </div>

    <!--
      One image, two layouts. On a phone it stays in flow and sits under the copy;
      from `md` it goes absolute and bleeds to the right edge of <main> — which is
      the rail's inner edge, so it fills the dead space without ever running
      underneath the rail.

      `mix-blend-multiply` is what makes the treatment work: the studio backdrop
      is near white, and multiplied against the kinari paper it *becomes* the
      paper. The rectangle disappears and only the figure is left standing on the
      page. `mask-fade-b` dissolves the photo's own bottom crop, which is
      otherwise a hard cut.

      Deliberately NOT desaturated. Grayscale suits the ink palette on paper but
      drains the skin tones and makes the subject look embalmed — a call this
      repo had already made once before and which got re-broken here. Multiply
      against the warm kinari ground ties the photograph to the page well enough
      on its own; the paper does the tinting, no filter required.
    -->
    <div
      class="w-full h-64 md:h-80 mt-16 lg:mt-0 lg:h-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[46%] xl:w-[50%] pointer-events-none select-none"
    >
      <img
        :src="profile.portrait"
        :alt="profile.portraitAlt"
        width="640"
        height="640"
        fetchpriority="high"
        class="w-full h-full object-contain object-bottom mix-blend-multiply mask-fade-b"
      />
    </div>

    <!-- Scroll affordance. Only meaningful to a sighted mouse user on a screen
         tall enough to hide what follows, so it is hidden from assistive tech
         and below `md`. -->
    <div class="hidden lg:block absolute bottom-10 inset-x-0" aria-hidden="true">
      <div class="max-w-container-max mx-auto px-margin-edge flex items-center gap-4">
        <span class="font-label-caps text-label-caps uppercase text-outline"> Scroll </span>
        <span class="animate-drift w-1.5 h-1.5 bg-secondary" />
      </div>
    </div>
  </section>
</template>

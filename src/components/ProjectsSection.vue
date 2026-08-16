<script setup>
import { projects } from '../data/portfolio'
import SectionLabel from './SectionLabel.vue'

const KANJI_NUMERALS = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十']

/**
 * 第一, 第二, 第三 — the ordinal form, "No. 1" and so on.
 *
 * The bare numeral does not survive display size: 一 is a single horizontal
 * stroke and at 40px reads as a stray rule rather than a number, which left the
 * panel looking unmarked. 第 is a dense glyph that anchors the corner, and the
 * pair is also the form Japanese actually uses to number things.
 */
function marker(project, index) {
  if (project.year) return project.year
  const numeral = KANJI_NUMERALS[index]
  return numeral ? `第${numeral}` : String(index + 1)
}

// A year sets in Arabic digits and must not be announced as Japanese.
function markerLang(project) {
  return project.year ? undefined : 'ja'
}
</script>

<template>
  <section id="projects" class="max-w-container-max mx-auto px-margin-edge py-section-gap">
    <div class="grid grid-cols-4 md:grid-cols-12 gap-gutter mb-24">
      <div class="col-span-4 md:col-span-3">
        <SectionLabel :label="projects.label" :sticky="false" />
      </div>
    </div>

    <div class="grid grid-cols-4 md:grid-cols-12 gap-gutter">
      <article
        v-for="(project, index) in projects.items"
        :key="project.name"
        class="col-span-4 md:col-span-12 group border-t border-outline-variant pt-10 pb-24 last:pb-0"
      >
        <div class="grid grid-cols-4 md:grid-cols-12 gap-gutter">
          <div class="col-span-4 md:col-span-5 md:col-start-2">
            <h3
              class="font-headline-md text-headline-md text-primary mb-6 group-hover:text-secondary transition-colors"
            >
              {{ project.name }}
            </h3>

            <p class="font-body-md text-body-md text-on-surface-variant mb-5">
              {{ project.summary }}
            </p>

            <p class="font-body-md text-body-md text-on-surface-variant">
              {{ project.detail }}
            </p>
          </div>

          <!-- Typographic panel in place of the mockup's stock photograph: the
               same 4:3 well, filled with type on a washi tint one step up from
               the base surface. -->
          <div class="col-span-4 md:col-span-5 md:col-start-8 mt-10 md:mt-0">
            <div
              class="aspect-[4/3] w-full bg-surface-container border border-outline-variant p-10 flex flex-col justify-between"
            >
              <div class="flex items-start justify-between gap-4">
                <span
                  :lang="markerLang(project)"
                  class="font-headline-lg text-headline-lg leading-none font-palt text-outline group-hover:text-secondary transition-colors duration-500"
                  aria-hidden="true"
                >
                  {{ marker(project, index) }}
                </span>

                <!-- The one tag that inverts to solid vermilion — the tag
                     equivalent of a seal, so only status gets it. -->
                <span
                  v-if="project.status"
                  class="font-label-caps text-label-caps uppercase bg-secondary text-on-secondary px-3 py-2 whitespace-nowrap"
                >
                  {{ project.status }}
                </span>
              </div>

              <div>
                <div class="flex flex-wrap gap-2 mb-8">
                  <span
                    v-for="tech in project.stack"
                    :key="tech"
                    class="font-label-caps text-label-caps uppercase text-on-surface-variant bg-background border border-outline-variant px-3 py-2"
                  >
                    {{ tech }}
                  </span>
                </div>

                <span class="font-label-caps text-label-caps uppercase text-on-surface-variant">
                  {{ project.kind }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
/**
 * The closing block — the one dark field on the page. It works as sumi because
 * it terminates the document rather than interrupting it.
 *
 * It also carries the 目次 index, which is the only navigation on mobile: the
 * fixed rail is hidden below `md`, so this is where a phone reader finds the
 * sections. IndexRail watches for `#site-footer` and retires itself when this
 * comes into view.
 */
import { footer, nav } from '../data/portfolio'
</script>

<template>
  <footer id="site-footer" class="w-full bg-inverse-surface text-inverse-on-surface">
    <div class="max-w-container-max mx-auto px-margin-edge py-24">
      <nav aria-label="Page index" class="mb-20">
        <div class="flex items-center gap-6 mb-10">
          <span lang="ja" class="font-kanji-mark text-kanji-mark font-palt" aria-hidden="true">
            {{ nav.index.kanji }}
          </span>
          <span class="font-label-caps text-label-caps uppercase text-on-primary-container">
            {{ nav.index.en }}
          </span>
        </div>

        <!-- Kanji is the visible mark; the English span is the only child left
             visible to assistive tech, so each link announces as "About",
             "Experience", and so on. -->
        <ul class="grid grid-cols-1 md:grid-cols-2 gap-x-gutter">
          <li v-for="link in nav.links" :key="link.href">
            <a
              :href="link.href"
              class="group flex items-baseline gap-6 py-5 border-b border-on-primary-container/20"
            >
              <span
                lang="ja"
                class="font-kanji-mark text-kanji-mark text-on-primary-container group-hover:text-secondary-bright transition-colors"
                aria-hidden="true"
              >
                {{ link.num }}
              </span>
              <span
                lang="ja"
                class="font-headline-md text-headline-md font-palt group-hover:text-secondary-bright transition-colors"
                aria-hidden="true"
              >
                {{ link.kanji }}
              </span>
              <span
                class="font-label-caps text-label-caps uppercase text-on-primary-container ml-auto"
              >
                {{ link.en }}
              </span>
            </a>
          </li>
        </ul>
      </nav>

      <div
        class="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pt-10 border-t border-on-primary-container/20"
      >
        <div class="font-label-caps text-label-caps uppercase text-on-primary-container">
          {{ footer.copyright }}
        </div>

        <!-- secondary-bright, not secondary: base ginshu only reaches 3.3:1 on
             sumi and fails AA. See DESIGN.md. -->
        <div class="flex gap-8">
          <a
            v-for="link in footer.links"
            :key="link.label"
            class="font-label-caps text-label-caps uppercase text-on-primary-container hover:text-secondary-bright transition-colors underline underline-offset-4 decoration-on-primary-container/40"
            :href="link.href"
            :target="link.href.startsWith('http') ? '_blank' : undefined"
            :rel="link.href.startsWith('http') ? 'noopener noreferrer' : undefined"
          >
            {{ link.label }}
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

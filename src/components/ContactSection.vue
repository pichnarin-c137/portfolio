<script setup>
/**
 * The closing block — contact panel and page sign-off in one.
 *
 * Nothing is submitted anywhere. `send` assembles a `mailto:` URL and hands it
 * to the reader's own mail client, so no message passes through a server, there
 * is no endpoint to secure, and the panel keeps working on a static host.
 *
 * Marked `data-closing-block` as well as `id="contact"`. IndexRail watches that
 * attribute to retire itself, since its ink-on-paper colours would vanish
 * against this ground — an attribute rather than a second id, because one
 * element cannot carry two, and the footer now lives inside contact.
 */
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { contact, footer, nav } from '../data/portfolio'
import SectionLabel from './SectionLabel.vue'
import SeigaihaField from './SeigaihaField.vue'

const subject = ref('')
const message = ref('')
const copied = ref(false)
const localTime = ref('')

let copyTimer = null
let clockTimer = null

const links = computed(() => contact.links.filter((l) => l.href))

const mailtoHref = computed(() => {
  const params = new URLSearchParams()
  if (subject.value.trim()) params.set('subject', subject.value.trim())
  if (message.value.trim()) params.set('body', message.value.trim())
  const query = params.toString()
  return `mailto:${contact.address}${query ? `?${query}` : ''}`
})

function send() {
  window.location.href = mailtoHref.value
}

async function copyAddress() {
  // Needs a secure context; fails closed on plain http rather than throwing.
  try {
    await navigator.clipboard.writeText(contact.address)
    copied.value = true
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => (copied.value = false), 2000)
  } catch {
    copied.value = false
  }
}

function tick() {
  localTime.value = new Intl.DateTimeFormat('en-GB', {
    timeZone: contact.timezone,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
}

onMounted(() => {
  tick()
  // Half a minute, so the displayed minute is never more than 30s stale.
  clockTimer = setInterval(tick, 30000)
})

onUnmounted(() => {
  clearInterval(clockTimer)
  clearTimeout(copyTimer)
})
</script>

<template>
  <section
    id="contact"
    data-closing-block
    class="relative isolate overflow-hidden bg-inverse-surface text-inverse-on-surface md:-mr-rail-width"
  >
    <!-- Sits behind everything, tinted to barely-there so it reads as texture
         rather than decoration. -->
    <SeigaihaField class="text-on-primary-container opacity-[0.07]" />

    <div class="relative max-w-container-max mx-auto px-margin-edge py-section-gap">
      <div class="grid grid-cols-4 md:grid-cols-12 gap-gutter">
        <div class="col-span-4 md:col-span-2">
          <SectionLabel :label="contact.label" :sticky="false" tone="inverse" />
        </div>

        <!-- Compose panel -->
        <div class="col-span-4 md:col-span-6 md:col-start-4 mt-14 md:mt-0">
          <form class="flex flex-col gap-8" @submit.prevent="send">
            <div class="flex items-baseline gap-6">
              <label
                class="font-terminal text-terminal text-on-primary-container w-20 shrink-0"
                for="contact-to"
              >
                To
              </label>
              <input
                id="contact-to"
                class="font-terminal text-terminal bg-transparent flex-1 min-w-0 border-b border-on-primary-container/25 pb-3 focus:outline-none focus:border-secondary-bright"
                :value="contact.address"
                readonly
              />
              <button
                type="button"
                class="font-terminal text-terminal text-on-primary-container border border-on-primary-container/25 px-4 py-1.5 hover:text-secondary-bright hover:border-secondary-bright transition-colors shrink-0"
                @click="copyAddress"
              >
                {{ copied ? 'copied' : 'copy' }}
              </button>
              <!-- Announced without moving focus, so keyboard users hear the
                   result of a copy they cannot see. -->
              <span class="sr-only" role="status" aria-live="polite">
                {{ copied ? 'Address copied to clipboard' : '' }}
              </span>
            </div>

            <div class="flex items-baseline gap-6">
              <label
                class="font-terminal text-terminal text-on-primary-container w-20 shrink-0"
                for="contact-subject"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                v-model="subject"
                type="text"
                :placeholder="contact.subjectPlaceholder"
                class="font-terminal text-terminal bg-transparent flex-1 min-w-0 border-b border-on-primary-container/25 pb-3 placeholder:text-on-primary-container/40 focus:outline-none focus:border-secondary-bright"
              />
            </div>

            <div class="flex gap-6">
              <label
                class="font-terminal text-terminal text-on-primary-container w-20 shrink-0 pt-1"
                for="contact-message"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                v-model="message"
                rows="5"
                :placeholder="contact.messagePlaceholder"
                class="font-terminal text-terminal bg-transparent flex-1 min-w-0 resize-none border-b border-on-primary-container/25 pb-3 placeholder:text-on-primary-container/40 focus:outline-none focus:border-secondary-bright"
              />
            </div>

            <div class="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="submit"
                class="font-terminal text-terminal bg-secondary text-on-secondary px-7 py-3 hover:bg-secondary-bright transition-colors"
              >
                send &crarr;
              </button>
              <span class="font-terminal text-terminal text-on-primary-container/70">
                {{ contact.sendHint }}
              </span>
            </div>
          </form>
        </div>

        <!-- Status column -->
        <div class="col-span-4 md:col-span-3 md:col-start-10 mt-16 md:mt-0">
          <p class="font-terminal text-terminal flex items-center gap-3">
            <span
              class="w-2 h-2 shrink-0"
              :class="contact.status.available ? 'bg-secondary-bright' : 'bg-on-primary-container'"
              aria-hidden="true"
            />
            {{ contact.status.label }}
          </p>

          <p class="font-terminal text-terminal text-on-primary-container mt-6">
            {{ contact.place }}
            <!-- `time` carries no datetime attribute on purpose: this is a
                 wall-clock reading, not a fixed instant. -->
            <time>{{ localTime }}</time>
            ICT
          </p>

          <p lang="ja" class="font-body-md text-body-md font-palt text-on-primary-container mt-8">
            {{ contact.ja }}
          </p>

          <ul class="mt-16 space-y-3">
            <li v-for="link in links" :key="link.label">
              <a
                :href="link.href"
                :target="link.href.startsWith('http') ? '_blank' : undefined"
                :rel="link.href.startsWith('http') ? 'noopener noreferrer' : undefined"
                class="font-terminal text-terminal text-secondary-bright hover:text-inverse-on-surface transition-colors"
              >
                {{ link.label }} <span aria-hidden="true">&#8599;</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Sign-off: the 目次 index is the only navigation below `md`, where the
           rail is hidden, so it has to live somewhere that always renders. -->
      <div class="mt-32 pt-12 border-t border-on-primary-container/20">
        <nav aria-label="Page index">
          <ul class="grid grid-cols-2 md:grid-cols-5 gap-x-gutter gap-y-4">
            <li v-for="link in nav.links" :key="link.href">
              <a :href="link.href" class="group flex items-baseline gap-3 py-2">
                <span
                  lang="ja"
                  class="font-kanji-mark text-kanji-mark font-palt group-hover:text-secondary-bright transition-colors"
                  aria-hidden="true"
                >
                  {{ link.kanji }}
                </span>
                <span class="font-label-caps text-label-caps uppercase text-on-primary-container">
                  {{ link.en }}
                </span>
              </a>
            </li>
          </ul>
        </nav>

        <p class="font-label-caps text-label-caps uppercase text-on-primary-container mt-14">
          {{ footer.copyright }}
        </p>
      </div>
    </div>
  </section>
</template>

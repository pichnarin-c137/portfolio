<script setup>
// The numbered overline that opens every section ("01 / ABOUT"). Sticky on
// desktop so the marker stays with the reader down a long column, which is the
// editorial convention the mockup borrows from print sidenotes.
defineProps({
  text: { type: String, required: true },
  sticky: { type: Boolean, default: true },
})
</script>

<template>
  <h2
    class="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant"
    :class="sticky ? 'md:sticky md:top-32' : ''"
  >
    {{ text }}
  </h2>
</template>

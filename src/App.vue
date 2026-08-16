<script setup>
import IndexRail from './components/IndexRail.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'
</script>

<template>
  <div
    class="bg-background text-on-background antialiased selection:bg-secondary selection:text-on-secondary min-h-screen flex flex-col"
  >
    <IndexRail />

    <!-- The rail is fixed to the right edge, so the document reserves its width
         rather than letting content slide underneath it. -->
    <!-- No dividers between sections: the 180px gap does the separating on its
         own, which is the ma principle taken at its word. -->
    <main class="flex-grow md:pr-rail-width">
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <!-- Closing block: contact panel and sign-off in one. It bleeds past the
           rail's reserved width on its own, so it stays inside <main>. -->
      <ContactSection />
    </main>
  </div>
</template>

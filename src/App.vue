<script setup>
import TopNav from './components/TopNav.vue'
import HairRule from './components/HairRule.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ContactSection from './components/ContactSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <div
    class="bg-background text-on-background antialiased selection:bg-secondary selection:text-on-secondary min-h-screen flex flex-col"
  >
    <TopNav />

    <main class="flex-grow">
      <HeroSection />
      <HairRule />
      <AboutSection />
      <HairRule />
      <ExperienceSection />
      <HairRule />
      <ProjectsSection />
      <HairRule />
      <SkillsSection />
      <HairRule />
      <ContactSection />
    </main>

    <SiteFooter />
  </div>
</template>

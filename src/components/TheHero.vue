<script setup>
import cover from '@/assets/images/cover.jpeg'

function scrollToVideos() {
  document.querySelector('#videos')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section
    id="home"
    class="relative min-h-screen flex items-end sm:items-center overflow-hidden"
    aria-label="Hero"
  >
    <!-- ── Full-bleed cover image ──────────────────────────────────────────────── -->
    <div class="absolute inset-0" aria-hidden="true">
      <img
        :src="cover"
        alt=""
        class="w-full h-full object-cover object-right-top"
        loading="eager"
        fetchpriority="high"
      />
      <!-- Mobile: bottom-to-top → doctor visible at top, text readable at bottom -->
      <div class="absolute inset-0 sm:hidden bg-gradient-to-t from-brand-950 via-brand-950/85 to-brand-950/15"></div>
      <!-- Desktop: left-to-right → text crisp on left, doctor visible on right -->
      <div class="absolute inset-0 hidden sm:block bg-gradient-to-r from-brand-950 via-brand-950/75 lg:via-brand-950/60 to-brand-950/30 lg:to-brand-950/10"></div>
      <!-- Top vignette (both) -->
      <div class="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-brand-950/60 to-transparent"></div>
    </div>

    <!-- Ambient glows -->
    <div aria-hidden="true" class="pointer-events-none absolute inset-0 overflow-hidden">
      <div class="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-brand-600/20 blur-3xl"></div>
      <div class="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-teal-500/10 blur-3xl"></div>
    </div>

    <!-- ── Text content ─────────────────────────────────────────────────────────── -->
    <div class="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-40 lg:pb-32">
      <div class="max-w-xl lg:max-w-2xl">

        <!-- Live badge -->
        <div class="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-7 backdrop-blur-sm">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true"></span>
          <span class="text-white/90 text-xs sm:text-sm font-medium tracking-wide">
            FCPS · MRCPS Glasgow 🇬🇧 · MACG USA 🇺🇸
          </span>
        </div>

        <!-- Name -->
        <h1 class="font-black text-white leading-[1.05] mb-5"
            style="font-size: clamp(2.5rem, 6vw, 4.5rem);">
          Dr. Syed Asif<br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-300 to-teal-200">
            Raza Zaidi
          </span>
        </h1>

        <!-- Specialty -->
        <p class="text-xl sm:text-2xl font-semibold text-white/85 mb-1.5">
          Gastroenterologist &amp; Hepatologist
        </p>
        <p class="text-sm sm:text-base font-medium text-teal-300/90 mb-8">
          Assoc. Professor of Gastroenterology · Sheikh Zayed Hospital, Lahore
        </p>
        <p class="text-base sm:text-lg text-white/55 max-w-lg mb-10 leading-relaxed">
          20+ years helping patients understand and overcome gut &amp; liver
          conditions in Lahore, Pakistan — in Urdu and English.
        </p>

        <!-- CTA buttons -->
        <div class="flex flex-col sm:flex-row gap-3">
          <a
            href="https://wa.me/923033551115?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20with%20Dr.%20Zaidi."
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-brand-800 font-bold text-base shadow-2xl hover:shadow-white/20 hover:-translate-y-0.5 transition-all active:scale-95 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-800"
          >
            <svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Book Appointment
          </a>
          <button
            @click="scrollToVideos"
            class="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border-2 border-white/30 text-white font-semibold text-base hover:bg-white/10 hover:border-white/60 transition-all active:scale-95 backdrop-blur-sm focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-800"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch Health Videos
          </button>
        </div>

        <!-- Stats strip -->
        <div class="mt-14 flex flex-wrap gap-x-8 gap-y-5">
          <div>
            <p class="text-3xl sm:text-4xl font-black text-white leading-none">20<span class="text-teal-300">+</span></p>
            <p class="text-white/50 text-xs sm:text-sm font-medium mt-1">Years Experience</p>
          </div>
          <div class="hidden sm:block w-px bg-white/15 self-stretch"></div>
          <div>
            <p class="text-3xl sm:text-4xl font-black text-white leading-none">100<span class="text-teal-300">%</span></p>
            <p class="text-white/50 text-xs sm:text-sm font-medium mt-1">Patient Satisfaction</p>
          </div>
          <div class="hidden sm:block w-px bg-white/15 self-stretch"></div>
          <div>
            <p class="text-3xl sm:text-4xl font-black text-white leading-none">Rs.<span class="text-teal-300">4K</span></p>
            <p class="text-white/50 text-xs sm:text-sm font-medium mt-1">Starting Fee</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Wave separator -->
    <div class="absolute bottom-0 inset-x-0 overflow-hidden leading-none" aria-hidden="true">
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        class="w-full h-8 sm:h-12 lg:h-14 text-white fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0,56 C240,0 480,56 720,28 C960,0 1200,56 1440,28 L1440,56 Z"/>
      </svg>
    </div>
  </section>
</template>

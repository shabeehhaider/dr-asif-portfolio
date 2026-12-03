<script setup>
import { useFadeIn } from '@/composables/useFadeIn'
import { FACEBOOK_PAGE_URL, facebookVideos } from '@/data/facebookVideos'

const { el: headerEl, isVisible: headerVisible } = useFadeIn()

const enc = encodeURIComponent

// Official Facebook embed endpoints — no API key or app ID needed.
const videoEmbedUrl = (url) =>
  `https://www.facebook.com/plugins/video.php?href=${enc(url)}&show_text=false&width=560`

const pageFeedUrl =
  `https://www.facebook.com/plugins/page.php?href=${enc(FACEBOOK_PAGE_URL)}` +
  '&tabs=timeline&width=500&height=720&small_header=false' +
  '&adapt_container_width=true&hide_cover=false&show_facepile=false'

const FB_ICON = 'M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07'
</script>

<template>
  <section
    id="facebook-videos"
    class="py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-white to-slate-50"
    aria-labelledby="facebook-videos-heading"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      <!-- Section header -->
      <div
        ref="headerEl"
        :class="['text-center mb-12 sm:mb-14 transition-all duration-700', headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6']"
      >
        <span class="inline-block text-[#1877F2] font-semibold text-xs uppercase tracking-widest mb-3">
          On Facebook
        </span>
        <h2
          id="facebook-videos-heading"
          class="text-3xl sm:text-4xl font-extrabold text-slate-900"
        >
          Facebook Videos &amp; Health Tips
        </h2>
        <p class="text-slate-500 mt-3 max-w-2xl mx-auto text-base sm:text-lg">
          Short videos and reels from Dr. Asif Raza Zaidi on gut and liver health, in Urdu
          and English. Watch them right here or follow the page for new uploads.
        </p>
      </div>

      <!-- ── Hand-picked videos: grid of inline players ── -->
      <div
        v-if="facebookVideos.length"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-start"
      >
        <article
          v-for="video in facebookVideos"
          :key="video.url"
          class="rounded-2xl overflow-hidden border border-slate-100 bg-white shadow-sm hover:shadow-lg transition-shadow"
        >
          <div :class="['bg-black', video.vertical ? 'aspect-[9/16]' : 'aspect-video']">
            <iframe
              :src="videoEmbedUrl(video.url)"
              :title="video.title || 'Dr. Asif Raza Zaidi – Facebook video'"
              class="w-full h-full"
              style="border:none;overflow:hidden"
              scrolling="no"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowfullscreen
              loading="lazy"
            ></iframe>
          </div>
          <div v-if="video.title" class="p-4">
            <h3 class="font-semibold text-slate-900 text-sm sm:text-base leading-snug">{{ video.title }}</h3>
          </div>
        </article>
      </div>

      <!-- ── Live page feed: updates automatically, videos play inline ── -->
      <div
        v-else
        class="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center"
      >
        <div class="lg:col-span-2 text-center lg:text-left">
          <div class="w-14 h-14 rounded-2xl bg-[#1877F2]/10 flex items-center justify-center mb-5 mx-auto lg:mx-0">
            <svg class="w-8 h-8 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path :d="FB_ICON" />
            </svg>
          </div>
          <h3 class="text-xl sm:text-2xl font-bold text-slate-900 mb-3">Latest from Dr. Asif Raza Zaidi</h3>
          <p class="text-slate-500 leading-relaxed mb-6">
            Scroll the feed to watch his latest videos and reels without leaving this page.
            It updates automatically whenever a new video is posted.
          </p>
          <a
            :href="FACEBOOK_PAGE_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white font-semibold text-sm shadow hover:shadow-md transition-all active:scale-95"
          >
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path :d="FB_ICON" />
            </svg>
            Follow on Facebook
          </a>
        </div>

        <div class="lg:col-span-3 flex justify-center">
          <div class="w-full max-w-[500px] rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-white">
            <iframe
              :src="pageFeedUrl"
              title="Dr. Asif Raza Zaidi – Facebook page videos and posts"
              class="w-full block"
              height="720"
              style="border:none;overflow:hidden"
              scrolling="no"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowfullscreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      <!-- Bottom CTA (grid mode) -->
      <div v-if="facebookVideos.length" class="mt-10 text-center">
        <a
          :href="FACEBOOK_PAGE_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-slate-200 text-slate-700 hover:border-[#1877F2] hover:text-[#1877F2] hover:bg-blue-50 font-semibold text-sm transition-all active:scale-95"
        >
          <svg class="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path :d="FB_ICON" />
          </svg>
          See All Videos on Facebook
        </a>
      </div>

    </div>
  </section>
</template>

<script setup>
import { h } from 'vue'
import { faqs, faqJsonLd } from '@/data/faq'

// Rendered into the page (and the prerendered HTML) so the FAQPage
// structured data always matches the visible questions and answers.
const jsonLd = JSON.stringify(faqJsonLd).replace(/</g, '\\u003c')
const FaqJsonLd = () => h('script', { type: 'application/ld+json', innerHTML: jsonLd })
</script>

<template>
  <section
    id="faq"
    class="py-20 sm:py-24 lg:py-32 bg-white"
    aria-labelledby="faq-heading"
  >
    <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-10 sm:mb-12">
        <span class="inline-block text-brand-600 font-semibold text-xs uppercase tracking-widest mb-3">
          Patient Questions
        </span>
        <h2
          id="faq-heading"
          class="text-3xl sm:text-4xl font-extrabold text-slate-900"
        >
          Frequently Asked Questions
        </h2>
        <p class="text-slate-500 mt-3 text-base sm:text-lg">
          Quick answers about Dr. Asif Raza Zaidi, his clinic, timings, fees and appointments.
        </p>
      </div>

      <div class="space-y-3">
        <details
          v-for="(item, index) in faqs"
          :key="item.q"
          :open="index === 0"
          class="group rounded-2xl border border-slate-100 bg-slate-50 open:bg-white open:shadow-sm transition-colors"
        >
          <summary class="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 font-semibold text-slate-900 text-base sm:text-lg [&::-webkit-details-marker]:hidden">
            <h3 class="text-left">{{ item.q }}</h3>
            <svg class="w-5 h-5 flex-shrink-0 text-brand-600 transition-transform duration-200 group-open:rotate-180" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <p class="px-5 sm:px-6 pb-5 sm:pb-6 -mt-1 text-slate-600 leading-relaxed">
            {{ item.a }}
          </p>
        </details>
      </div>
    </div>

    <FaqJsonLd />
  </section>
</template>

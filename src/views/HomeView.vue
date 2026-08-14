<script setup lang="ts">
import { startFeatureTour } from '../composables/useFeatureTour'
import { useLocale } from '../composables/useLocale'

const { t } = useLocale()

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
</script>

<template>
  <div class="home-view">
    <section class="hero site-shell">
      <div class="hero-copy">
        <p class="eyebrow"><span aria-hidden="true">✦</span> {{ t('home.eyebrow') }}</p>
        <h1>{{ t('home.title') }}<br /><em>{{ t('home.titleEmphasis') }}</em></h1>
        <p class="hero-deck">{{ t('home.deck') }}</p>
        <div class="hero-actions">
          <RouterLink class="primary-button" to="/search">{{ t('home.explore') }} <span aria-hidden="true">→</span></RouterLink>
          <button class="secondary-button" type="button" @click="startFeatureTour"><span aria-hidden="true">✦</span> {{ t('home.guide') }}</button>
        </div>
        <div class="hero-proof">
          <span><strong>7</strong> {{ t('home.proof.photos') }}</span>
          <span><strong>2</strong> {{ t('home.proof.languages') }}</span>
          <span><strong>0</strong> {{ t('home.proof.uploads') }}</span>
        </div>
      </div>

      <div class="hero-collage" :aria-label="t('home.collage')">
        <figure class="hero-photo photo-one">
          <img :src="asset('photos/thumbs/IMG00462.jpg')" :alt="t('home.photo.sunsetAlt')" />
          <figcaption>{{ t('home.photo.sunsetCaption') }}</figcaption>
        </figure>
        <figure class="hero-photo photo-two">
          <img :src="asset('photos/thumbs/IMG00457.jpg')" :alt="t('home.photo.streetAlt')" />
          <figcaption>{{ t('home.photo.streetCaption') }}</figcaption>
        </figure>
        <figure class="hero-photo photo-three">
          <img :src="asset('photos/thumbs/IMG00219.jpg')" :alt="t('home.photo.cloudAlt')" />
          <figcaption>{{ t('home.photo.cloudCaption') }}</figcaption>
        </figure>
        <div class="lens-orbit" aria-hidden="true"><span></span></div>
      </div>
    </section>

    <section class="memory-strip" :aria-label="t('home.examples')">
      <div class="site-shell">
        <p>{{ t('home.remember') }}</p>
        <span>{{ t('home.prompt.quiet') }}</span>
        <span>{{ t('home.prompt.sunset') }}</span>
        <span>{{ t('home.prompt.architecture') }}</span>
      </div>
    </section>

    <section class="story-section site-shell">
      <div class="story-heading">
        <p class="eyebrow">{{ t('home.story.eyebrow') }}</p>
        <h2>{{ t('home.story.title') }}</h2>
        <p>{{ t('home.story.copy') }}</p>
      </div>
      <div class="story-grid">
        <article>
          <span class="story-number">01</span>
          <div class="story-icon" aria-hidden="true">⌕</div>
          <h3>{{ t('home.story.describe.title') }}</h3>
          <p>{{ t('home.story.describe.copy') }}</p>
        </article>
        <article>
          <span class="story-number">02</span>
          <div class="story-icon" aria-hidden="true">◒</div>
          <h3>{{ t('home.story.visual.title') }}</h3>
          <p>{{ t('home.story.visual.copy') }}</p>
        </article>
        <article>
          <span class="story-number">03</span>
          <div class="story-icon" aria-hidden="true">▱</div>
          <h3>{{ t('home.story.context.title') }}</h3>
          <p>{{ t('home.story.context.copy') }}</p>
        </article>
      </div>
    </section>

    <section class="closing-cta">
      <div class="site-shell">
        <p class="eyebrow">{{ t('home.closing.eyebrow') }}</p>
        <h2>{{ t('home.closing.title') }}<br />{{ t('home.closing.second') }}</h2>
        <RouterLink class="primary-button light" to="/search">{{ t('home.closing.action') }} <span aria-hidden="true">→</span></RouterLink>
      </div>
    </section>
  </div>
</template>

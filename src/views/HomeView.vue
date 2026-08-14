<script setup lang="ts">
import { startFeatureTour } from '../composables/useFeatureTour'

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`
</script>

<template>
  <div class="home-view">
    <section class="hero site-shell">
      <div class="hero-copy">
        <p class="eyebrow"><span aria-hidden="true">✦</span> A semantic photo archive</p>
        <h1>Find the photo<br /><em>you remember.</em></h1>
        <p class="hero-deck">Files have names. Memories have places, colors, people, and feelings. semantic lens lets photographers search the way they actually recall a moment.</p>
        <div class="hero-actions">
          <RouterLink class="primary-button" to="/search">Explore the archive <span aria-hidden="true">→</span></RouterLink>
          <button class="secondary-button" type="button" @click="startFeatureTour"><span aria-hidden="true">✦</span> Guide me through it</button>
        </div>
        <div class="hero-proof">
          <span><strong>7</strong> real field notes</span>
          <span><strong>2</strong> languages understood</span>
          <span><strong>0</strong> uploads in this demo</span>
        </div>
      </div>

      <div class="hero-collage" aria-label="A small stack of photographs from the demo archive">
        <figure class="hero-photo photo-one">
          <img :src="asset('photos/thumbs/IMG00462.jpg')" alt="Colorful sunset crossed by power lines" />
          <figcaption>the colorful sky behind the wall</figcaption>
        </figure>
        <figure class="hero-photo photo-two">
          <img :src="asset('photos/thumbs/IMG00457.jpg')" alt="Sunlit sidewalk under a tree" />
          <figcaption>quiet streets that felt familiar</figcaption>
        </figure>
        <figure class="hero-photo photo-three">
          <img :src="asset('photos/thumbs/IMG00219.jpg')" alt="Pink clouds over a cultural center" />
          <figcaption>pink clouds at blue hour</figcaption>
        </figure>
        <div class="lens-orbit" aria-hidden="true"><span></span></div>
      </div>
    </section>

    <section class="memory-strip" aria-label="Example searches">
      <div class="site-shell">
        <p>Try remembering…</p>
        <span>“a quiet street before dark”</span>
        <span>“pôr do sol na cidade”</span>
        <span>“warm light and architecture”</span>
      </div>
    </section>

    <section class="story-section site-shell">
      <div class="story-heading">
        <p class="eyebrow">From folder to feeling</p>
        <h2>Your archive already knows more than its filenames say.</h2>
        <p>This showcase uses the project’s own Kodak photographs and local semantic metadata. Search is fully interactive; infrastructure-dependent moments are transparently previewed.</p>
      </div>
      <div class="story-grid">
        <article>
          <span class="story-number">01</span>
          <div class="story-icon" aria-hidden="true">⌕</div>
          <h3>Describe the memory</h3>
          <p>Use natural clues—subject, place, atmosphere, time, or color—in English or Portuguese.</p>
        </article>
        <article>
          <span class="story-number">02</span>
          <div class="story-icon" aria-hidden="true">◒</div>
          <h3>Follow visual signals</h3>
          <p>Layer palette, date, and themes when words alone are not quite enough.</p>
        </article>
        <article>
          <span class="story-number">03</span>
          <div class="story-icon" aria-hidden="true">▱</div>
          <h3>Recover the context</h3>
          <p>Turn each digital print over to find the place, camera, and note that made it meaningful.</p>
        </article>
      </div>
    </section>

    <section class="closing-cta">
      <div class="site-shell">
        <p class="eyebrow">The archive is open</p>
        <h2>Start with a detail.<br />See where memory takes you.</h2>
        <RouterLink class="primary-button light" to="/search">Search the collection <span aria-hidden="true">→</span></RouterLink>
      </div>
    </section>
  </div>
</template>

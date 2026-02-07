<template>
  <header class="app-header">
    <div class="container">
      <div class="logo">
        <img src="/src/assets/port-icon-nobg.png" alt="My Photo Collection Logo" width="40" height="40" />
        <router-link to="/">My Photo Collection</router-link>
      </div>
      
      <button 
        class="menu-toggle" 
        @click="isMenuOpen = !isMenuOpen"
        :aria-expanded="isMenuOpen"
        aria-label="Toggle navigation menu"
      >
        <span v-if="!isMenuOpen">☰</span>
        <span v-else>✕</span>
      </button>

      <nav class="nav" :class="{ 'nav-open': isMenuOpen }">
        <router-link to="/" @click="closeMenu">Home</router-link>
        <router-link to="/search" @click="closeMenu">Search</router-link>
        <router-link to="/this-should-go-to-blog" @click="closeMenu">← Blog</router-link>
        <router-link to="/this-should-go-to-portfolio" @click="closeMenu">← Back</router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<style scoped>
.app-header {
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(0.5rem, 2vw, 1rem) clamp(1rem, 4vw, 2rem);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0; /* Previne encolhimento */
}

.logo img {
  width: clamp(30px, 8vw, 40px);
  height: clamp(30px, 8vw, 40px);
  flex-shrink: 0;
}

.logo a {
  font-size: clamp(0.875rem, 2.5vw, 1.5rem);
  font-weight: bold;
  text-decoration: none;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.nav {
  display: flex;
  flex-direction: row;
  gap: clamp(1rem, 3vw, 1.5rem);
  align-items: center;
}

.nav a {
  text-decoration: none;
  color: #666;
  transition: color 0.3s;
  font-size: clamp(0.875rem, 2vw, 1rem);
  white-space: nowrap;
}

.nav a:hover,
.nav a.router-link-active {
  color: #007bff;
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  color: #333;
}

@media (max-width: 768px) {
  .menu-toggle {
    display: block;
  }
  
  .nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background-color: #fff;
    flex-direction: column;
    gap: 0;
    padding: 1rem 0;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: transform 0.3s ease, opacity 0.3s ease, visibility 0.3s;
  }

  .nav.nav-open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  .nav a {
    padding: 1rem 2rem;
    width: 100%;
    display: block;
    border-bottom: 1px solid #f0f0f0;
  }

  .nav a:last-child {
    border-bottom: none;
  }
}

@media (max-width: 480px) {
  .logo a {
    font-size: clamp(0.75rem, 3vw, 1rem);
    max-width: calc(100vw - 120px); /* Espaço para logo e botão menu */
  }
}
</style>
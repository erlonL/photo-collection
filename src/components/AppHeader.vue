<template>
  <header class="app-header">
    <div class="container">
      <div class="logo">
        <img src="/src/assets/port-icon-nobg.png" alt="My Photo Collection Logo" width="40" height="40" />
        <router-link to="/">My Photo Collection</router-link>
      </div>
      
      <nav class="nav flex flex-row gap-6">
        <router-link to="/">Home</router-link>
        <router-link to="/search">Search</router-link>
        <router-link to="/this-should-go-to-blog"><- Blog</router-link>
        <router-link to="/this-should-go-to-portfolio">
          <!-- SVG icon for back (<-) -->
          <p><- Back</p>
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
</script>

<style scoped>
.app-header {
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  min-height: fit-content;
}

.container {
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.logo a {
  font-size: 1.5rem;
  font-weight: bold;
  text-decoration: none;
  color: #333;
}

.nav a {
  text-decoration: none;
  color: #666;
  transition: color 0.3s;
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
}

@media (max-width: 768px) {
  .menu-toggle {
    display: block;
  }
  
  .nav {
    display: none;
  }
}
</style>
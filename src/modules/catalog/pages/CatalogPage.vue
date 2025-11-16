<script setup lang="ts">
import { useRouter } from 'vue-router';
import NavBar from '@/components/NavBar.vue'

const router = useRouter();

function onAddProduct() {
  // Navigate to product creation page
  router.push('/admin/products/new');
}
</script>

<template>
  <div class="catalog-page">
    <NavBar>
      <template #actions>
        <button class="btn btn--secondary" @click="onAddProduct">
          <span class="btn__icon">➕</span>
          <span class="btn__text">Afegir producte</span>
        </button>
      </template>
    </NavBar>

    <main class="catalog-content">
      <div class="placeholder-container">
        <h2>Catàleg de productes</h2>
        <p class="placeholder-text">
          Aquí anirà el catàleg de productes de Photo&Film4You 🎬
        </p>
        <p class="placeholder-subtitle">
          (Walking skeleton - Implementació en desenvolupament)
        </p>
      </div>
    </main>
  </div>
</template>

<style scoped>
.catalog-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--color-surface);
}

.catalog-content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

.placeholder-container {
  text-align: center;
  max-width: 500px;
}

.placeholder-container h2 {
  color: var(--color-text);
  margin-bottom: 1rem;
}

.placeholder-text {
  color: var(--color-text);
  font-size: 1.2rem;
  margin-bottom: 0.5rem;
}

.placeholder-subtitle {
  color: var(--color-text);
  opacity: 0.7;
  font-size: 0.9rem;
  font-style: italic;
}

/* Button styles for NavBar actions */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border: none;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
}

.btn--secondary {
  background-color: var(--color-secondary);
  color: var(--color-text-on-secondary);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.btn--secondary:hover {
  background-color: var(--color-secondary-light);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.btn--secondary:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.btn__icon {
  font-size: 1rem;
  line-height: 1;
}

.btn__text {
  line-height: 1;
}
</style>
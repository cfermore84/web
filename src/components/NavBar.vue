<script setup lang="ts">
// Props for customization
interface Props {
  title?: string;
  subtitle?: string;
  showBackButton?: boolean;
}

withDefaults(defineProps<Props>(), {
  title: 'Photo&Film4You',
  subtitle: 'Material audiovisual professional',
  showBackButton: false,
});

// Events
defineEmits<{
  'back': [];
}>();
</script>

<template>
  <header class="navbar">
    <!-- Left side: Back button (slot) + Logo -->
    <div class="navbar__left">
      <!-- Back button slot -->
      <div v-if="showBackButton || $slots.back" class="navbar__back">
        <slot name="back">
          <button
            v-if="showBackButton"
            class="btn btn--ghost"
            @click="$emit('back')"
          >
            <span class="btn__icon">←</span>
            <span class="btn__text">Tornar</span>
          </button>
        </slot>
      </div>

      <!-- Logo -->
      <div class="navbar__logo">
        <h1 class="logo-text">{{ title }}</h1>
        <p v-if="subtitle" class="logo-subtitle">{{ subtitle }}</p>
      </div>
    </div>

    <!-- Right side: Action buttons -->
    <nav class="navbar__actions">
      <slot name="actions">
        <!-- Default: no actions -->
      </slot>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background-color: var(--color-primary);
  color: white;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.15);
  border-bottom: 3px solid var(--color-secondary);
}

.navbar__left {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.navbar__back {
  display: flex;
  align-items: center;
}

.navbar__logo {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.logo-text {
  font-size: 1.4rem;
  font-weight: 700;
  margin: 0;
  color: white;
  letter-spacing: -0.025em;
}

.logo-subtitle {
  font-size: 0.75rem;
  font-weight: 400;
  margin: 0;
  color: rgba(255, 255, 255, 0.8);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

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

.btn--ghost {
  background-color: transparent;
  color: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn--ghost:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
  color: white;
  transform: translateY(-1px);
}

.btn--ghost:active {
  transform: translateY(0);
  background-color: rgba(255, 255, 255, 0.05);
}

.btn__icon {
  font-size: 1rem;
  line-height: 1;
}

.btn__text {
  line-height: 1;
}

/* Responsive */
@media (max-width: 768px) {
  .navbar {
    padding: 1rem;
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }

  .logo-subtitle {
    display: none;
  }

  .btn__text {
    display: none;
  }

  .btn {
    padding: 0.75rem;
    min-width: 44px;
    justify-content: center;
  }
}
</style>
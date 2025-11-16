<script setup lang="ts">
import { useRouter, useRoute } from 'vue-router';
import NavBar from '@/components/NavBar.vue';

const router = useRouter();
const route = useRoute();

// Props interface
interface Props {
  code?: string;
  message?: string;
}

const props = withDefaults(defineProps<Props>(), {
  code: '500',
  message: 'Ha ocorregut un error inesperat'
});

const errorCode = (route.query.code as string) || props.code;
const errorMessage = (route.query.message as string) || props.message

function goHome() {
  router.push('/');
}

function goBack() {
  if (window.history.length > 1) {
    router.go(-1);
  } else {
    goHome();
  }
}

// Error configurations
const errorConfig = {
  '404': {
    title: 'Pàgina no trobada',
    icon: '🔍',
    description: 'La pàgina que cerques no existeix o ha estat moguda.',
    suggestions: [
      'Comprova que l\'URL sigui correcta',
      'Torna a la pàgina principal',
      'Utilitza el menú de navegació'
    ]
  },
  '403': {
    title: 'Accés denegat',
    icon: '🚫',
    description: 'No tens permís per accedir a aquesta pàgina.',
    suggestions: [
      'Inicia sessió amb les credencials correctes',
      'Contacta amb l\'administrador si necessites accés',
      'Torna a la pàgina principal'
    ]
  },
  '500': {
    title: 'Error del servidor',
    icon: '⚠️',
    description: 'S\'ha produït un error intern al servidor.',
    suggestions: [
      'Torna-ho a intentar en uns minuts',
      'Comprova la teva connexió a internet',
      'Contacta amb el suport tècnic si el problema persisteix'
    ]
  },
  'network': {
    title: 'Error de connexió',
    icon: '📡',
    description: 'No s\'ha pogut connectar amb el servidor.',
    suggestions: [
      'Comprova la teva connexió a internet',
      'Torna-ho a intentar en uns moments',
      'Contacta amb el suport tècnic si el problema persisteix'
    ]
  }
};

const currentError = errorConfig[errorCode as keyof typeof errorConfig] || errorConfig['500'];
</script>

<template>
  <div class="error-page">
    <NavBar
      title="Error"
      subtitle="Alguna cosa ha anat malament"
      :show-back-button="true"
      @back="goBack"
    />

    <main class="error-content">
      <div class="error-container">
        <!-- Error Icon -->
        <div class="error-icon">
          {{ currentError.icon }}
        </div>

        <!-- Error Code -->
        <div class="error-code">
          Error {{ errorCode }}
        </div>

        <!-- Error Title -->
        <h1 class="error-title">
          {{ currentError.title }}
        </h1>

        <!-- Error Description -->
        <p class="error-description">
          {{ errorMessage || currentError.description }}
        </p>

        <!-- Suggestions -->
        <div class="error-suggestions">
          <h3>Què pots fer:</h3>
          <ul>
            <li v-for="suggestion in currentError.suggestions" :key="suggestion">
              {{ suggestion }}
            </li>
          </ul>
        </div>

        <!-- Action Buttons -->
        <div class="error-actions">
          <button class="btn btn--primary" @click="goHome">
            <span class="btn__icon">🏠</span>
            <span class="btn__text">Pàgina principal</span>
          </button>

          <button class="btn btn--secondary" @click="goBack">
            <span class="btn__icon">←</span>
            <span class="btn__text">Tornar enrere</span>
          </button>
        </div>

        <!-- Walking skeleton note -->
        <div class="error-note">
          <p>
            <em>Walking skeleton - Pàgina d'error per a desenvolupament</em>
          </p>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  background-color: var(--color-surface);
  display: flex;
  flex-direction: column;
}

.error-content {
  flex: 1;
  padding: 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
}

.error-container {
  text-align: center;
  max-width: 600px;
  padding: 2rem;
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
  display: block;
}

.error-code {
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--color-error);
  margin-bottom: 0.5rem;
}

.error-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: var(--color-text);
  margin-bottom: 1rem;
  line-height: 1.2;
}

.error-description {
  font-size: 1.1rem;
  color: var(--color-text-secondary);
  margin-bottom: 2rem;
  line-height: 1.6;
}

.error-suggestions {
  text-align: left;
  margin-bottom: 2rem;
  padding: 1.5rem;
  background-color: var(--color-surface-alt);
  border-radius: 8px;
  border-left: 4px solid var(--color-info);
}

.error-suggestions h3 {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: 1rem;
}

.error-suggestions ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.error-suggestions li {
  padding: 0.5rem 0;
  color: var(--color-text-secondary);
  position: relative;
  padding-left: 1.5rem;
}

.error-suggestions li::before {
  content: "→";
  position: absolute;
  left: 0;
  color: var(--color-info);
  font-weight: bold;
}

.error-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  min-width: 150px;
  justify-content: center;
}

.btn--primary {
  background-color: var(--color-primary);
  color: var(--color-text-on-primary);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.btn--primary:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn--secondary {
  background-color: var(--color-surface-alt);
  color: var(--color-text);
  border: 1px solid var(--color-border);
}

.btn--secondary:hover {
  background-color: var(--color-surface-dark);
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.btn__icon {
  font-size: 1rem;
  line-height: 1;
}

.btn__text {
  line-height: 1;
}

.error-note {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border-light);
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

/* Responsive */
@media (max-width: 768px) {
  .error-content {
    padding: 1rem;
  }

  .error-container {
    padding: 1rem;
  }

  .error-title {
    font-size: 2rem;
  }

  .error-actions {
    flex-direction: column;
    align-items: center;
  }

  .btn {
    width: 100%;
    max-width: 250px;
  }
}
</style>
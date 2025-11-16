<script setup lang="ts" />

<template>
  <footer class="footer">
    <div class="footer__content">
      <div class="footer__section">
        <h3 class="footer__title">Photo&Film4You</h3>
        <p class="footer__description">
          Material audiovisual professional per a rodatges i sessions fotogràfiques
        </p>
      </div>

      <div class="footer__section">
        <h4 class="footer__subtitle">Serveis</h4>
        <ul class="footer__links">
          <!-- TODO: Per implementar més endavant -->
          <li><a href="#" class="footer__link">Lloguer d'equips</a></li>
          <li><a href="#" class="footer__link">Sessions professionals</a></li>
        </ul>
      </div>
    </div>

    <div class="footer__bottom">
      <p class="footer__copyright">
        {{ new Date().getFullYear() }} Photo&Film4You - UOC PDP
      </p>
      <p class="footer__dev">
        Walking skeleton - Desenvolupament en curs
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: var(--color-primary);
  color: white;
  padding: 2rem 0 1rem;
  margin-top: auto;
}

.footer__content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 2rem;
}

.footer__section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer__title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  color: var(--color-secondary);
}

.footer__description {
  font-size: 0.9rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.9);
  margin: 0;
}

.footer__subtitle {
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
  color: white;
}

.footer__links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.footer__link {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s ease;
}

.footer__link:hover {
  color: var(--color-secondary-light);
}

.footer__bottom {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1.5rem 2rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer__copyright {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.footer__dev {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
  font-style: italic;
  margin: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .footer__content {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    text-align: center;
  }

  .footer__bottom {
    flex-direction: column;
    text-align: center;
    gap: 0.5rem;
  }
}

@media (max-width: 480px) {
  .footer {
    padding: 1.5rem 0 1rem;
  }

  .footer__content {
    padding: 0 1rem;
    gap: 1rem;
  }

  .footer__bottom {
    padding: 1rem 1rem 0;
  }
}
</style>
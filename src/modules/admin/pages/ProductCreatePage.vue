<script setup lang="ts">
import {useRouter} from 'vue-router';
import NavBar from '@/components/NavBar.vue';
import {computed, onMounted, reactive, ref} from "vue";
import type {Category} from "@/modules/shared/models/Category.ts";
import {categoryService} from "@/modules/shared/services/categoryService.ts";
import {adminProductService} from "@/modules/admin/services/adminProductService.ts";
import type {CreateProduct} from "@/modules/shared/models/Product.ts";

const router = useRouter();

// Routing

function goBack() {
  router.push('/');
}

// Categories & Subcategories

const categories = ref<Category[]>([]);
const subcategories = computed(() => {
  const categorySelected = categories.value.find((category) => (category.id.toString() === form.categoryId))
  return categorySelected?.subcategories ?? []
})

onMounted(async () => categories.value = await categoryService.getCategories())

// Form

const form = reactive({
  name: '',
  description: '',
  brand: '',
  model: '',
  categoryId: '',
  subcategoryId: '',
  pricePerDay: 0,
})

const errors = reactive({
  name: '',
  description: '',
  brand: '',
  model: '',
  categoryId: '',
  pricePerDay: '',
})

async function onSubmit() {
  if (!validateForm()) return
  const category = categories.value.find(c => (c.id.toString() === form.categoryId))
  const subcategory = category?.subcategories.find(c => (c.id.toString() === form.subcategoryId))

  const product = {
    name: form.name,
    description: form.description,
    brand: form.brand,
    model: form.model,
    pricePerDay: form.pricePerDay,
    category: subcategory ?? category,
  } as CreateProduct

  const success = await adminProductService.createProduct(product)

  if (success) {
    alert("Producte creat")
  } else {
    alert("Error al crear el producte")
  }
}

function validateForm(): boolean {

  Object.keys(errors).forEach(key => errors[key as keyof typeof errors] = '');

  let valid = true;
  const mandatoryCharsRegex = /[a-zA-Z0-9À-ÿñÑ]+/
  const invalidCharsRegex = /[%$@#&*+=<>{}\[\]\\|;:"'`´¨~]/;

  // Name validation
  if (form.name.trim() === '') {
    valid = false;
    errors.name = 'Camp obligatori'
  } else if (form.name.length < 3 || form.name.length > 50) {
    valid = false;
    errors.name = 'El nom ha de tenir una longitud mínima de 3 i màxima de 50'
  } else if (invalidCharsRegex.test(form.name)) {
    valid = false;
    errors.name = 'El nom no pot contenir caràcters no suportats (%$@#&*+=<>{}[]\\|;:"\'`´¨~)'
  } else if (!mandatoryCharsRegex.test(form.name)) {
    valid = false;
    errors.name = 'El nom ha de tenir caràcters vàlids'
  }

  // Description validation
  if (form.description.trim() === '') {
    valid = false;
    errors.description = 'Camp obligatori'
  } else if (form.description.length < 3 || form.description.length > 500) {
    valid = false;
    errors.description = 'La descripció ha de tenir una longitud mínima de 3 i màxima de 500'
  } else if (invalidCharsRegex.test(form.description)) {
    valid = false;
    errors.description = 'La descripció no pot contenir caràcters no suportats (%$@#&*+=<>{}[]\\|;:"\'`´¨~)'
  } else if (!mandatoryCharsRegex.test(form.description)) {
    valid = false;
    errors.name = 'La descripció ha de tenir caràcters vàlids'
  }

  // Brand validation
  if (form.brand.trim() === '') {
    valid = false;
    errors.brand = 'Camp obligatori'
  } else if (form.brand.length < 3 || form.brand.length > 20) {
    valid = false;
    errors.brand = 'La marca ha de tenir una longitud mínima de 3 i màxima de 20'
  } else if (invalidCharsRegex.test(form.brand)) {
    valid = false;
    errors.brand = 'La marca no pot contenir caràcters no suportats (%$@#&*+=<>{}[]\\|;:"\'`´¨~)'
  } else if (!mandatoryCharsRegex.test(form.brand)) {
    valid = false;
    errors.name = 'La marca ha de tenir caràcters vàlids'
  }

  // Model validation
  if (form.model.trim() === '') {
    valid = false;
    errors.model = 'Camp obligatori'
  } else if (form.model.length < 3 || form.model.length > 20) {
    valid = false;
    errors.model = 'El model ha de tenir una longitud mínima de 3 i màxima de 20'
  } else if (invalidCharsRegex.test(form.model)) {
    valid = false;
    errors.model = 'El model no pot contenir caràcters no suportats (%$@#&*+=<>{}[]\\|;:"\'`´¨~)'
  } else if (!mandatoryCharsRegex.test(form.model)) {
    valid = false;
    errors.name = 'El model ha de tenir caràcters vàlids'
  }

  // Category validation
  if (form.categoryId.trim() === '') {
    valid = false;
    errors.categoryId = 'Camp obligatori'
  } else if (categories.value.find(cat => cat.id.toString() === form.categoryId.trim()) === null) {
    valid = false;
    errors.categoryId = 'Categoria incorrecte, no correspont a cap del sistema.'
  }

  // Price validation
  if (isNaN(form.pricePerDay)) {
    valid = false;
    errors.pricePerDay = 'Preu per dia invàlid'
  } else if (form.pricePerDay <= 0 || form.pricePerDay > 1000000) {
    valid = false;
    errors.pricePerDay = 'El preu per dia no pot ser negatiu, 0 o superior a 1M'
  }

  return valid
}

</script>

<template>
  <div class="create-page">
    <NavBar
        title="Crear producte"
        subtitle="Afegir nou producte al catàleg"
        :show-back-button="true"
        @back="goBack"
    />

    <main class="content">
      <div class="container">
        <div class="header">
          <h2>Informació del producte</h2>
          <p class="subtitle">
            Omple tots els camps per afegir un nou producte al catàleg
          </p>
        </div>

        <form class="form" @submit.prevent="onSubmit" novalidate>
          <!-- info bàsica -->
          <div class="section">
            <h3 class="section-title">Informació bàsica</h3>

            <div class="field">
              <label for="name">Nom del producte *</label>
              <input
                  id="name"
                  v-model="form.name"
                  :class="{ error: errors.name }"
                  type="text"
                  placeholder="Sony A7III, Canon C200..."
                  required
              />
              <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
            </div>

            <div class="field">
              <label for="description">Descripció *</label>
              <textarea
                  id="description"
                  v-model="form.description"
                  :class="{ error: errors.description }"
                  rows="3"
                  placeholder="Descripció del producte"
                  required
              />
              <span v-if="errors.description" class="error-message">{{ errors.description }}</span>
            </div>

            <div class="row">
              <div class="field">
                <label for="brand">Marca *</label>
                <input
                    id="brand"
                    v-model="form.brand"
                    :class="{ error: errors.brand }"
                    type="text"
                    placeholder="Sony, Canon..."
                    required
                />
                <span v-if="errors.brand" class="error-message">{{ errors.brand }}</span>
              </div>

              <div class="field">
                <label for="model">Model *</label>
                <input
                    id="model"
                    v-model="form.model"
                    :class="{ error: errors.model }"
                    type="text"
                    placeholder="A7III"
                    required
                />
                <span v-if="errors.model" class="error-message">{{ errors.model }}</span>
              </div>
            </div>
          </div>

          <!-- categories -->
          <div class="section">
            <h3 class="section-title">Categorització</h3>

            <div class="row">
              <div class="field">
                <label for="category">Categoria *</label>
                <select
                    id="category"
                    v-model="form.categoryId"
                    :class="{ error: errors.categoryId }"
                    required
                >
                  <option value="">Selecciona categoria</option>
                  <option
                      v-for="category in categories"
                      :key="category.id"
                      :value="category.id.toString()">
                    {{ category.name }}
                  </option>
                </select>
                <span v-if="errors.categoryId" class="error-message">{{ errors.categoryId }}</span>
              </div>

              <div class="field">
                <label for="subcategory">Subcategoria *</label>
                <select
                    id="subcategory"
                    v-model="form.subcategoryId"
                    :disabled="subcategories.length === 0"
                    required>
                  <option value="">Primer selecciona categoria</option>
                  <option
                      v-for="subcategory in subcategories"
                      :key="subcategory.id"
                      :value="subcategory.id.toString()">
                    {{ subcategory.name }}
                  </option>
                </select>
              </div>
            </div>
          </div>

          <div class="section">
            <h3 class="section-title">Preu</h3>

            <div class="price-field">
              <label for="price">Preu per dia *</label>
              <div class="price-input">
                <input
                    id="price"
                    v-model="form.pricePerDay"
                    :class="{ error: errors.pricePerDay }"
                    type="number"
                    placeholder="25.00"
                    min="0"
                    step="0.01"
                    required
                />
                <span class="currency">€</span>
              </div>
              <small>Preu en euros per dia</small>
              <span v-if="errors.pricePerDay" class="error-message">{{ errors.pricePerDay }}</span>
            </div>
          </div>

          <div class="actions">
            <button type="button" class="btn-cancel" @click="goBack">
              Cancel·lar
            </button>

            <button type="submit" class="btn-submit">
              Crear producte
            </button>
          </div>
        </form>
      </div>
    </main>
  </div>
</template>

<style scoped>
.create-page {
  min-height: 100vh;
  background: var(--color-surface);
  display: flex;
  flex-direction: column;
}

.content {
  flex: 1;
  padding: 2rem;
  display: flex;
  justify-content: center;
}

.container {
  width: 100%;
  max-width: 800px;
  background: var(--color-surface-alt);
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  padding: 2rem;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
  border-bottom: 1px solid var(--color-border-light);
  padding-bottom: 1.5rem;
}

.header h2 {
  color: var(--color-text);
  margin-bottom: 0.5rem;
  font-size: 1.8rem;
  font-weight: 700;
}

.subtitle {
  color: var(--color-text-secondary);
  margin: 0;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.section {
  margin-bottom: 1.5rem;
}

.section-title {
  color: var(--color-text);
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0 0 1rem 0;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--color-primary);
}

.field {
  margin-bottom: 1rem;
}

.field label {
  display: block;
  color: var(--color-text);
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.field input,
.field textarea,
.field select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-size: 1rem;
  background: var(--color-surface);
  color: var(--color-text);
  box-sizing: border-box;
}

.field input.error,
.field textarea.error,
.field select.error {
  border-color: var(--color-error);
  box-shadow: 0 0 0 2px rgba(244, 67, 54, 0.1);
}

.error-message {
  display: block;
  color: var(--color-error);
  font-size: 0.85rem;
  margin-top: 0.25rem;
  font-weight: 500;
}

.field input:focus,
.field textarea:focus,
.field select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px rgba(30, 136, 229, 0.1);
}

.field textarea {
  resize: vertical;
  min-height: 80px;
}

.row {
  display: flex;
  gap: 1rem;
}

.row .field {
  flex: 1;
}

.price-field {
  margin-bottom: 1rem;
}

.price-field label {
  display: block;
  color: var(--color-text);
  font-weight: 500;
  margin-bottom: 0.5rem;
}

.price-input {
  position: relative;
  display: inline-block;
  width: 200px;
}

.price-input input {
  width: 100%;
  padding: 0.75rem;
  padding-right: 2.5rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  font-size: 1rem;
  background: var(--color-surface);
  color: var(--color-text);
  box-sizing: border-box;
}

.price-input input.error {
  border-color: var(--color-error);
  box-shadow: 0 0 0 2px rgba(244, 67, 54, 0.1);
}

.currency {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-secondary);
  font-weight: 600;
  pointer-events: none;
}

.price-field small {
  display: block;
  color: var(--color-text-muted);
  font-size: 0.85rem;
  margin-top: 0.3rem;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-border-light);
}

.btn-cancel {
  padding: 0.75rem 1.5rem;
  background: transparent;
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
}

.btn-cancel:hover {
  background: var(--color-surface-dark);
}

.btn-submit {
  padding: 0.75rem 1.5rem;
  background: var(--color-primary);
  color: var(--color-text-on-primary);
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
}

.btn-submit:hover {
  background: var(--color-primary-dark);
  transform: translateY(-1px);
}

/* responsive */
@media (max-width: 768px) {
  .content {
    padding: 1rem;
  }

  .container {
    padding: 1.5rem;
  }

  .row {
    flex-direction: column;
    gap: 0;
  }

  .actions {
    flex-direction: column-reverse;
  }

  .btn-cancel,
  .btn-submit {
    width: 100%;
  }

  .price-input {
    width: 100%;
  }
}
</style>
# Guía de Pruebas - Photo Film 4 You

## Índice
- [Tipos de Pruebas](#tipos-de-pruebas)
- [Pruebas Unitarias vs Integración](#pruebas-unitarias-vs-integración)
- [Configuración y Ejecución](#configuración-y-ejecución)
- [Mejores Prácticas](#mejores-prácticas)

---

## Tipos de Pruebas

Este proyecto incluye dos tipos principales de pruebas con Cypress:

### 1. Pruebas Unitarias (ProvesUnitaries.cy.js)
Pruebas aisladas que verifican el comportamiento del frontend de forma independiente.

### 2. Pruebas de Integración (ProvesIntegracio.cy.js)
Pruebas que verifican la integración completa entre frontend y backend.

---

## Pruebas Unitarias vs Integración

### Pruebas Unitarias (`ProvesUnitaries.cy.js`)

#### Características:
- ✅ **Usan mocks** - `cy.intercept()` para simular respuestas del backend
- ✅ **Rápidas** - No dependen de servicios externos
- ✅ **Aisladas** - Solo prueban el frontend
- ✅ **Sin efectos secundarios** - No modifican datos reales
- ✅ **No requieren backend** - Pueden ejecutarse sin servidor

#### Cuándo usar:
- Validar lógica de UI (mostrar/ocultar elementos)
- Probar validaciones del frontend
- Verificar el flujo de datos en componentes
- Desarrollo rápido sin dependencias

#### Ejemplo:
```javascript
// Mock de la llamada API
cy.intercept("GET", `${API_BASE}/categories`, {
    statusCode: 200,
    fixture: "categories.json",
}).as("getCategories");

// Prueba con datos simulados
cy.visit(ROUTE);
cy.wait("@getCategories");
```

#### Ventajas:
- 🚀 **Velocidad**: Ejecutan en milisegundos
- 🔒 **Confiabilidad**: Resultados consistentes
- 🎯 **Enfoque**: Aíslan problemas específicos de UI
- 💰 **Coste**: No requieren infraestructura adicional

#### Limitaciones:
- ❌ No verifican integración real
- ❌ No detectan errores de comunicación con backend
- ❌ No validan persistencia de datos
- ❌ Pueden tener mocks desactualizados

---

### Pruebas de Integración (`ProvesIntegracio.cy.js`)

#### Características:
- ✅ **NO usan mocks** - Llamadas reales al backend
- ✅ **End-to-end real** - Prueban el flujo completo
- ✅ **Verifican persistencia** - Validan que los datos se guardan
- ✅ **Detectan problemas de integración** - Errores de comunicación, formatos, etc.
- ⚠️ **Requieren backend activo** - Deben ejecutarse con servidor corriendo

#### Cuándo usar:
- Verificar integración frontend-backend
- Validar persistencia de datos
- Probar flujos completos de usuario
- Antes de despliegues a producción
- Testing de regresión

#### Ejemplo:
```javascript
// SIN MOCKS - Llamada real al backend
cy.visit(ROUTE);

// Los datos vienen del backend real
cy.get(sel.category, { timeout: 10000 })
    .find("option")
    .should("have.length.greaterThan", 1);

// Crea un producto REAL en la base de datos
cy.get(sel.submitBtn).click();
cy.wait("@createProductReal", { timeout: 15000 });
```

#### Ventajas:
- ✅ **Realismo**: Prueban comportamiento real
- ✅ **Cobertura completa**: Incluyen toda la stack
- ✅ **Confianza**: Garantizan que el sistema funciona end-to-end
- ✅ **Detectan problemas de integración**: Errores que mocks no detectarían

#### Limitaciones:
- 🐌 **Más lentas**: Dependen de red y BD
- 💾 **Efectos secundarios**: Modifican datos reales
- 🏗️ **Requieren infraestructura**: Backend + BD activos
- 🔄 **Menos predecibles**: Pueden fallar por problemas de red/BD

---

## Tabla Comparativa

| Aspecto | Pruebas Unitarias | Pruebas de Integración |
|---------|------------------|----------------------|
| **Mocks** | ✅ Sí (`cy.intercept`) | ❌ No |
| **Backend necesario** | ❌ No | ✅ Sí |
| **Velocidad** | 🚀 Rápidas (ms) | 🐌 Lentas (segundos) |
| **Datos reales** | ❌ Simulados | ✅ Reales |
| **Persistencia** | ❌ No verifica | ✅ Verifica |
| **Efectos secundarios** | ❌ No | ✅ Sí (modifica BD) |
| **Cobertura** | 🎯 Frontend solo | 🌐 End-to-end |
| **Mantenimiento** | 🔧 Fixtures a actualizar | 🔧 BD de test a mantener |
| **Confiabilidad** | 📊 Alta (determinista) | 📊 Media (depende de infraestructura) |
| **Cuándo ejecutar** | ⚡ Cada commit | 🕐 Antes de releases |

---

## Configuración y Ejecución

### Prerequisitos

#### Para Pruebas Unitarias:
```bash
# Solo frontend
npm run dev
```

#### Para Pruebas de Integración:
```bash
# Backend (Spring Boot)
# En el directorio del backend:
./mvnw spring-boot:run

# Frontend (Vite)
# En el directorio del frontend:
npm run dev
```

### Ejecutar Pruebas

#### Modo Interactivo (Cypress UI):
```bash
npm run cy:open
```
Luego seleccionar el archivo de pruebas deseado:
- `ProvesUnitaries.cy.js` - Pruebas unitarias
- `ProvesIntegracio.cy.js` - Pruebas de integración

#### Modo Headless (CI/CD):
```bash
# Todas las pruebas
npm run cy:run

# Solo unitarias
npx cypress run --spec "cypress/e2e/ProvesUnitaries.cy.js"

# Solo integración
npx cypress run --spec "cypress/e2e/ProvesIntegracio.cy.js"
```

### Variables de Entorno

Para pruebas de integración, configurar en `.env`:
```bash
# URL del backend
VITE_API_URL=http://localhost:8080/api
```

---

## Mejores Prácticas

### Para Pruebas Unitarias:

1. **Mantener fixtures actualizados**
   - Los fixtures deben reflejar el schema real del backend
   - Actualizar cuando cambien los DTOs

2. **Mocks precisos**
   - Simular respuestas reales del backend
   - Incluir casos de error (400, 404, 500)

3. **Independencia**
   - Cada test debe ser independiente
   - No depender del estado de otros tests

4. **Velocidad**
   - Evitar `cy.wait()` innecesarios
   - Usar tiempos de timeout mínimos

### Para Pruebas de Integración:

1. **Base de datos de test**
   - ⚠️ **NUNCA** usar base de datos de producción
   - Usar perfiles de Spring (application-test.yml)

2. **Cleanup de datos**
   - Considerar limpiar datos de test después de ejecutar
   - O usar timestamps únicos para evitar conflictos

3. **Timeouts apropiados**
   - Usar timeouts más largos (10-15 segundos)
   - Considerar latencia de red y BD

4. **Verificación de prerequisitos**
   - Verificar que backend está activo antes de ejecutar
   - Validar que BD tiene datos necesarios (categorías)

5. **Manejo de errores**
   - Probar tanto casos de éxito como de error
   - Verificar respuestas reales del backend

6. **Idempotencia**
   - Los tests deben poder ejecutarse múltiples veces
   - Usar timestamps o IDs únicos para evitar conflictos

---

## Estrategia de Testing Recomendada

### Desarrollo (Ciclo Corto):
1. ✅ Ejecutar **pruebas unitarias** frecuentemente
2. 🔄 Desarrollo rápido con feedback inmediato
3. 🐛 Debug de problemas de UI

### Pre-commit:
1. ✅ Ejecutar **pruebas unitarias** completas
2. ✅ Verificar que no se rompa funcionalidad existente

### Pre-release / CI/CD:
1. ✅ Ejecutar **pruebas unitarias** completas
2. ✅ Ejecutar **pruebas de integración** completas
3. ✅ Verificar integración end-to-end
4. 🚀 Confianza para deploy

### Pirámide de Testing:
```
         /\
        /  \      E2E Tests (Pocas)
       /____\
      /      \    Pruebas Integración (Medianas)
     /________\
    /          \  Pruebas Unitarias (Muchas)
   /____________\
```

**Proporción recomendada:**
- 70% Pruebas Unitarias (rápidas, muchas)
- 20% Pruebas de Integración (moderadas)
- 10% E2E completas (lentas, críticas)

---

## Archivo de Ejemplo de Configuración CI/CD

### GitHub Actions (`.github/workflows/tests.yml`):
```yaml
name: Tests

on: [push, pull_request]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install dependencies
        run: npm install
      - name: Run frontend
        run: npm run dev &
      - name: Run unit tests
        run: npx cypress run --spec "cypress/e2e/ProvesUnitaries.cy.js"

  integration-tests:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: test
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
    steps:
      - uses: actions/checkout@v3
      - name: Start backend
        run: |
          cd ../backend
          ./mvnw spring-boot:run -Dspring.profiles.active=test &
      - name: Install frontend dependencies
        run: npm install
      - name: Run frontend
        run: npm run dev &
      - name: Run integration tests
        run: npx cypress run --spec "cypress/e2e/ProvesIntegracio.cy.js"
```

---

## Resumen

| Tipo de Prueba | Objetivo | Frecuencia | Requiere Backend |
|----------------|----------|------------|------------------|
| **Unitarias** | Verificar frontend aislado | Alta (cada cambio) | ❌ No |
| **Integración** | Verificar sistema completo | Media (pre-release) | ✅ Sí |

**Ambos tipos son complementarios y necesarios para garantizar la calidad del software.**

---

## Contacto y Soporte

Para dudas sobre las pruebas:
1. Revisar esta documentación
2. Consultar los comentarios en los archivos de prueba
3. Verificar configuración de Cypress (`cypress.config.js`)

**Happy Testing! 🧪✨**

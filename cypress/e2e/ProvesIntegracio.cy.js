/// <reference types="cypress" />

/**
 * PROVES D'INTEGRACIÓ per ProductCreatePage.vue
 *
 * DIFERÈNCIES AMB PROVES UNITÀRIES:
 * ===================================
 * - NO s'utilitzen mocks (cy.intercept) per les crides API
 * - Es fan crides REALS al backend en http://localhost:8080/api
 * - Es valida la integració completa entre frontend i backend
 * - Es verifica que les dades es persisteixen correctament
 * - Requereix que el backend estigui en execució
 *
 * PREREQUISITS:
 * =============
 * 1. Backend executant-se a http://localhost:8080
 * 2. Base de dades amb dades de test (categories, etc.)
 * 3. Frontend executant-se a http://localhost:5173
 *
 * ENDPOINTS UTILITZATS:
 * ====================
 * - GET /api/categories  → Obté categories reals de la BD
 * - POST /api/products   → Crea producte REAL a la BD
 *
 * NOTES:
 * ======
 * - Aquestes proves modifiquen dades reals al backend
 * - Utilitzar una BD de test, NO producció
 * - Els productes creats quedaran a la BD (considerar cleanup)
 */

const ROUTE = "/admin/products/new";

const sel = {
    name: "#name",
    description: "#description",
    brand: "#brand",
    model: "#model",
    category: "#category",
    subcategory: "#subcategory",
    price: "#price",
    submitBtn: "button.btn-submit",
};

describe("Proves d'Integració — Alta de Producte (ProductCreatePage)", () => {

    /**
     * Test 1: Integració completa de càrrega de categories
     * Verifica que les categories es carreguen des del backend REAL
     */
    it("INT-01: Càrrega REAL de categories des del backend", () => {
        cy.visit(ROUTE);

        // Esperar que la crida real es completi (sense mock)
        cy.get(sel.category, { timeout: 10000 })
            .find("option")
            .should("have.length.greaterThan", 1);

        // Verificar que tenim categories reals (segons schema.sql)
        cy.get(sel.category)
            .find("option")
            .first()
            .next() // Saltar l'opció "Selecciona..."
            .should("contain.text"); // Hauria de tenir text real

        // El selector de subcategories ha d'estar deshabilitat inicialment
        cy.get(sel.subcategory).should("be.disabled");
    });

    /**
     * Test 2: Integració completa del flux de selecció de categoria/subcategoria
     * Verifica la relació jeràrquica real entre categories del backend
     */
    it("INT-02: Selecció de categoria activa subcategories REALS del backend", () => {
        cy.visit(ROUTE);

        // Esperar càrrega de categories
        cy.get(sel.category, { timeout: 10000 })
            .find("option")
            .should("have.length.greaterThan", 1);

        // Seleccionar primera categoria real (id=1 segons schema.sql: "Cámaras")
        cy.get(sel.category).select("1");

        // Verificar que subcategories es carreguen i habiliten
        cy.get(sel.subcategory).should("not.be.disabled");
        cy.get(sel.subcategory)
            .find("option")
            .should("have.length.greaterThan", 1);

        // Verificar que les subcategories són les correctes per aquesta categoria
        // Segons schema.sql, categoria 1 hauria de tenir subcategories com "Cámaras de Fotos" (id=2)
        cy.get(sel.subcategory)
            .find("option[value='2']")
            .should("exist");
    });

    /**
     * Test 3: Validació de formulari abans d'enviar al backend
     * Verifica que les validacions del frontend eviten crides innecessàries
     */
    it("INT-03: Validació de camps obligatoris bloqueja enviament al backend", () => {
        cy.visit(ROUTE);

        // Esperar càrrega
        cy.get(sel.category, { timeout: 10000 })
            .find("option")
            .should("have.length.greaterThan", 1);

        // Intentar enviar formulari buit
        cy.get(sel.submitBtn).click();

        // Verificar que apareixen errors de validació
        cy.get(".error-message").should("exist");

        // Els camps haurien de mantenir-se buits/sense seleccionar
        cy.get(sel.name).should("have.value", "");
        cy.get(sel.category).should("have.value", "");
    });

    /**
     * Test 4: Integració completa - Creació REAL de producte al backend
     * ATENCIÓ: Aquest test crea un producte REAL a la base de dades
     */
    it("INT-04: Alta completa de producte — POST REAL al backend i persistència", () => {
        cy.visit(ROUTE);

        // Esperar càrrega de categories
        cy.get(sel.category, { timeout: 10000 })
            .find("option")
            .should("have.length.greaterThan", 1);

        // Dades del producte a crear
        const timestamp = Date.now();
        const productData = {
            name: `Test Integration Camera ${timestamp}`,
            description: `Camera de test d'integració creada a ${new Date().toISOString()}`,
            brand: "Test Brand",
            model: `Model-${timestamp}`,
            dailyPrice: 99.99,
            categoryId: 2, // Cámaras de Fotos (segons schema.sql)
        };

        // Emplenar formulari
        cy.get(sel.name).type(productData.name);
        cy.get(sel.description).type(productData.description);
        cy.get(sel.brand).type(productData.brand);
        cy.get(sel.model).type(productData.model);
        cy.get(sel.category).select("1"); // Cámaras (categoria pare)
        cy.get(sel.subcategory).select(String(productData.categoryId)); // Subcategoria
        cy.get(sel.price).clear().type(String(productData.dailyPrice));

        // Interceptar NOMÉS per verificar, NO per mockear la resposta
        cy.intercept("POST", "/api/products*").as("createProductReal");

        // El component mostra alert en èxit
        cy.on("window:alert", (txt) => {
            expect(txt).to.contain("Producte creat");
        });

        // Enviar formulari - Crida REAL al backend
        cy.get(sel.submitBtn).click();

        // Esperar resposta REAL del backend
        cy.wait("@createProductReal", { timeout: 15000 }).then((interception) => {
            // Verificar que el backend va respondre correctament
            expect(interception.response.statusCode).to.be.oneOf([200, 201]);

            // Verificar que el backend va retornar un ID
            expect(interception.response.body).to.be.a("number");
            expect(interception.response.body).to.be.greaterThan(0);

            // Verificar que el cos de la petició conté les dades correctes
            const requestBody = interception.request.body;
            expect(requestBody.name).to.equal(productData.name);
            expect(requestBody.description).to.equal(productData.description);
            expect(requestBody.brand).to.equal(productData.brand);
            expect(requestBody.model).to.equal(productData.model);
            expect(requestBody.dailyPrice).to.equal(productData.dailyPrice);
            expect(requestBody.categoryId).to.equal(productData.categoryId);

            // Guardar l'ID per possibles proves futures o cleanup
            cy.log(`✓ Producte creat amb ID: ${interception.response.body}`);
        });
    });

    /**
     * Test 5: Integració amb errors REALS del backend
     * Verifica com el frontend gestiona errors reals del servidor
     */
    it("INT-05: Gestió d'errors REALS del backend — categoria inexistent", () => {
        cy.visit(ROUTE);

        // Esperar càrrega de categories
        cy.get(sel.category, { timeout: 10000 })
            .find("option")
            .should("have.length.greaterThan", 1);

        // Emplenar formulari amb categoria invàlida
        const timestamp = Date.now();
        cy.get(sel.name).type(`Test Error Product ${timestamp}`);
        cy.get(sel.description).type("Test d'error de backend");
        cy.get(sel.brand).type("Error Brand");
        cy.get(sel.model).type(`Error-${timestamp}`);
        cy.get(sel.category).select("1");

        // NOTA: Intentarem enviar amb una subcategoria que probablement no existeix
        // o modificar el DOM per forçar un ID invàlid
        cy.get(sel.subcategory).then($select => {
            // Afegir temporalment una opció invàlida
            $select.append('<option value="99999">Categoria Inexistent (Test)</option>');
        });
        cy.get(sel.subcategory).select("99999");

        cy.get(sel.price).clear().type("50");

        // Interceptar per verificar error REAL
        cy.intercept("POST", "/api/products*").as("createProductError");

        // Esperar alert d'error
        cy.on("window:alert", (txt) => {
            expect(txt).to.match(/Error al crear el producte/i);
        });

        // Enviar formulari
        cy.get(sel.submitBtn).click();

        // Verificar resposta d'error REAL del backend
        cy.wait("@createProductError", { timeout: 15000 }).then((interception) => {
            // El backend hauria de retornar 400 o 404
            expect(interception.response.statusCode).to.be.oneOf([400, 404]);

            // Verificar que els dades es mantenen per correcció
            cy.get(sel.name).should("contain.value", "Test Error Product");
            cy.get(sel.submitBtn).should("be.enabled");
        });
    });

    /**
     * Test 6: Integració de validació de preu negatiu
     * Verifica que el frontend valida abans d'enviar al backend
     */
    it("INT-06: Validació de preu negatiu bloqueja crida al backend", () => {
        cy.visit(ROUTE);

        // Esperar càrrega
        cy.get(sel.category, { timeout: 10000 })
            .find("option")
            .should("have.length.greaterThan", 1);

        // Interceptar per assegurar que NO es fa crida
        let postCallMade = false;
        cy.intercept("POST", "/api/products*", () => {
            postCallMade = true;
        }).as("postProduct");

        // Emplenar amb preu negatiu
        const timestamp = Date.now();
        cy.get(sel.name).type(`Test Price ${timestamp}`);
        cy.get(sel.description).type("Test de preu negatiu");
        cy.get(sel.brand).type("Price Brand");
        cy.get(sel.model).type(`Price-${timestamp}`);
        cy.get(sel.category).select("1");
        cy.get(sel.subcategory).select("2");
        cy.get(sel.price).clear().type("-10"); // Preu negatiu

        cy.get(sel.submitBtn).click();

        // Verificar que apareix error de validació
        cy.get(".error-message").should("exist");

        // Verificar que NO s'ha fet crida al backend
        cy.wrap(null).then(() => {
            expect(postCallMade).to.be.false;
        });
    });

    /**
     * Test 7: Integració de timeout del backend
     * Verifica com el sistema gestiona latències reals del servidor
     */
    it("INT-07: Sistema gestiona correctament latència del backend", () => {
        cy.visit(ROUTE);

        // Configurar timeout més llarg per aquest test
        cy.get(sel.category, { timeout: 15000 })
            .find("option")
            .should("have.length.greaterThan", 1);

        // Emplenar formulari ràpidament
        const timestamp = Date.now();
        cy.get(sel.name).type(`Latency Test ${timestamp}`);
        cy.get(sel.description).type("Test de latència");
        cy.get(sel.brand).type("Latency");
        cy.get(sel.model).type(`LAT-${timestamp}`);
        cy.get(sel.category).select("1");
        cy.get(sel.subcategory).select("2");
        cy.get(sel.price).clear().type("75");

        // Monitoritzar temps de resposta
        const startTime = Date.now();

        cy.intercept("POST", "/api/products*").as("createProductLatency");

        cy.get(sel.submitBtn).click();

        cy.wait("@createProductLatency", { timeout: 15000 }).then((interception) => {
            const endTime = Date.now();
            const responseTime = endTime - startTime;

            // Verificar que va respondre (independentment del temps)
            expect(interception.response.statusCode).to.be.oneOf([200, 201]);

            // Log del temps de resposta per anàlisi
            cy.log(`⏱ Temps de resposta del backend: ${responseTime}ms`);

            // Verificar que el sistema va gestionar la latència correctament
            expect(responseTime).to.be.lessThan(10000); // Màxim 10 segons
        });
    });

    /**
     * Test 8: Integració completa amb múltiples categories
     * Verifica que el sistema funciona amb diferents categories reals
     */
    it("INT-08: Creació de productes en diferents categories REALS", () => {
        cy.visit(ROUTE);

        cy.get(sel.category, { timeout: 10000 })
            .find("option")
            .should("have.length.greaterThan", 1);

        // Obtenir totes les categories disponibles
        cy.get(sel.category).find("option").then($options => {
            const categoryIds = [];
            $options.each((index, option) => {
                const value = option.value;
                if (value && value !== "") {
                    categoryIds.push(value);
                }
            });

            // Seleccionar una categoria random (que no sigui la primera opció buida)
            const randomCategoryId = categoryIds[Math.floor(Math.random() * categoryIds.length)];

            cy.get(sel.category).select(randomCategoryId);

            // Esperar que les subcategories es carreguin
            cy.get(sel.subcategory, { timeout: 5000 }).should("not.be.disabled");

            // Seleccionar primera subcategoria disponible
            cy.get(sel.subcategory).find("option").then($subOptions => {
                const subcategoryIds = [];
                $subOptions.each((index, option) => {
                    const value = option.value;
                    if (value && value !== "") {
                        subcategoryIds.push(value);
                    }
                });

                if (subcategoryIds.length > 0) {
                    const timestamp = Date.now();
                    const subcategoryId = subcategoryIds[0];

                    // Crear producte
                    cy.get(sel.name).type(`Multi-Category Test ${timestamp}`);
                    cy.get(sel.description).type(`Test en categoria ${randomCategoryId}, subcategoria ${subcategoryId}`);
                    cy.get(sel.brand).type("Multi-Brand");
                    cy.get(sel.model).type(`MULTI-${timestamp}`);
                    cy.get(sel.subcategory).select(subcategoryId);
                    cy.get(sel.price).clear().type("88");

                    cy.intercept("POST", "/api/products*").as("createMultiCategory");

                    cy.get(sel.submitBtn).click();

                    cy.wait("@createMultiCategory", { timeout: 15000 }).then((interception) => {
                        expect(interception.response.statusCode).to.be.oneOf([200, 201]);
                        cy.log(`✓ Producte creat en categoria ${randomCategoryId}, subcategoria ${subcategoryId}`);
                    });
                }
            });
        });
    });
});

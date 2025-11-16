/// <reference types="cypress" />

/**
 * E2E specs for ProductCreatePage.vue (ruta: /admin/products/new)
 * Frontend: Vite en http://localhost:5173 (config baseUrl)
 * Orchestrator: /api (axiosClient baseURL)
 *
 * Endpoints reales (según repos):
 *  - GET /api/categories  -> devuelve CategoryDTO[] {id, name, description, parentId}
 *  - POST /api/products   -> crea producto con body { name, description, brand, model, dailyPrice, categoryId }
 *
 * Notas de UI (según el .vue):
 *  - Selectores de inputs por id: #name, #description, #brand, #model, #category, #subcategory, #price
 *  - Botón guardar: .btn-submit
 *  - Mensajes de alerta (Catalán): "Producte creat" / "Error al crear el producte"
 */

const ROUTE = "/admin/products/new";
const API_BASE = "/api";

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

// Stub GET /api/categories con el fixture (español, según schema.sql)
const stubCategories = (fixture = "categories.json", statusCode = 200) => {
    cy.intercept("GET", `${API_BASE}/categories`, {
        statusCode,
        fixture,
    }).as("getCategories");
};

describe("Alta de producto — ProductCreatePage", () => {
    beforeEach(() => {
        stubCategories();
        cy.visit(ROUTE);
        cy.wait("@getCategories");
    });

    it("Càrrega inicial de categories — GET /categories y rellena selectors", () => {
        cy.get(sel.category).find("option").should("have.length.greaterThan", 1);
        cy.get(sel.subcategory).should("be.disabled");

        cy.get(sel.category).select("1"); // Cámaras
        cy.get(sel.subcategory).should("not.be.disabled");
        cy.get(sel.subcategory).find("option").should("have.length.greaterThan", 1);
    });

    it("Camps obligatoris buits — bloquea l'enviament y marca errors", () => {
        // Espiem POST per assegurar-nos que no es realitza
        cy.intercept("POST", `${API_BASE}/products*`).as("postProduct");

        cy.get(sel.submitBtn).click();

        // Ens asegurem que no s'ha fet un POST
        cy.get("@postProduct.all").should("have.length", 0);

        // Presencia d'errors
        cy.get(".error-message").should("exist");
    });

    it("Preu negatiu — validación local y NO se envía petición", () => {
        cy.intercept("POST", `${API_BASE}/products*`).as("postProduct");

        // Rellenamos datos válidos salvo precio
        cy.get(sel.name).type("Sony A7III");
        cy.get(sel.description).type("Cámara full frame");
        cy.get(sel.brand).type("Sony");
        cy.get(sel.model).type("A7III");
        cy.get(sel.category).select("1"); // Cámaras
        cy.get(sel.subcategory).select("2"); // Cámaras de Fotos
        cy.get(sel.price).clear().type("-5");

        cy.get(sel.submitBtn).click();

        cy.get("@postProduct.all").should("have.length", 0);
        cy.get(".error-message").should("exist"); // el .vue contiene validación y muestra errores
    });

    it("Selecció de categoria obligatòria — bloquea alta e informa", () => {
        cy.intercept("POST", `${API_BASE}/products*`).as("postProduct");

        cy.get(sel.name).type("Canon R5");
        cy.get(sel.description).type("Cámara mirrorless");
        cy.get(sel.brand).type("Canon");
        cy.get(sel.model).type("R5");
        cy.get(sel.price).clear().type("45");

        cy.get(sel.submitBtn).click();

        cy.get("@postProduct.all").should("have.length", 0);
        cy.get(".error-message").should("exist");
    });

    it("Alta correcta — envía POST /products y dona resposta 200", () => {
        const expectedBody = {
            name: "Canon R5",
            description: "Cámara mirrorless",
            brand: "Canon",
            model: "R5",
            dailyPrice: 45,
            categoryId: 2, // Cámaras de Fotos (según schema.sql)
        };

        cy.intercept("POST", `${API_BASE}/products*`, (req) => {
            expect(req.body).to.deep.equal(expectedBody);
            req.reply({ statusCode: 200, body: 123 }); // id nuevo
        }).as("createProduct");

        cy.get(sel.name).type(expectedBody.name);
        cy.get(sel.description).type(expectedBody.description);
        cy.get(sel.brand).type(expectedBody.brand);
        cy.get(sel.model).type(expectedBody.model);
        cy.get(sel.category).select("1");   // Cámaras
        cy.get(sel.subcategory).select(String(expectedBody.categoryId)); // Cámaras de Fotos
        cy.get(sel.price).clear().type(String(expectedBody.dailyPrice));

        // El component utilitza alert("Producte creat") en éxito
        cy.on("window:alert", (txt) => {
            expect(txt).to.contain("Producte creat");
        });

        cy.get(sel.submitBtn).click();
        cy.wait("@createProduct");
    });

    it("Gestió de l’error de categoria inexistent — muestra mensaje y mantiene formulario", () => {
        // El microservei fa un BAD_REQUEST si la categoryId no existeix. Simulem 400.
        cy.intercept("POST", `${API_BASE}/products*`, {
            statusCode: 400,
            body: { message: "Category with id 999 does not exist." },
        }).as("createProductFail");

        cy.get(sel.name).type("Canon R5");
        cy.get(sel.description).type("Cámara mirrorless");
        cy.get(sel.brand).type("Canon");
        cy.get(sel.model).type("R5");
        cy.get(sel.category).select("1");
        cy.get(sel.subcategory).select("999"); // id inexistente a efectos del backend
        cy.get(sel.price).clear().type("45");

        cy.on("window:alert", (txt) => {
            expect(txt).to.match(/Error al crear el producte/i);
        });

        cy.get(sel.submitBtn).click();
        cy.wait("@createProductFail");

        // Datos permanecen para corrección
        cy.get(sel.name).should("have.value", "Canon R5");
        cy.get(sel.description).should("have.value", "Cámara mirrorless");
        cy.get(sel.price).should("have.value", "45");
        cy.get(sel.submitBtn).should("be.enabled");
    });

    it("Alta amb categoria inexistent — intercepta 400 y mantiene datos", () => {
        cy.intercept("POST", `${API_BASE}/products*`, {
            statusCode: 400,
            body: { message: "Category with id 999 does not exist." },
        }).as("post400");

        cy.get(sel.name).type("Producto X");
        cy.get(sel.description).type("Desc");
        cy.get(sel.brand).type("Marca");
        cy.get(sel.model).type("Model");
        cy.get(sel.category).select("1");
        cy.get(sel.subcategory).select("999");
        cy.get(sel.price).clear().type("1");

        cy.on("window:alert", (txt) => {
            expect(txt).to.match(/Error al crear el producte/i);
        });

        cy.get(sel.submitBtn).click();
        cy.wait("@post400");

        cy.get(sel.name).should("have.value", "Producto X");
        cy.get(sel.category).should("have.value", "1");
    });
});

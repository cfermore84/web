const { defineConfig } = require("cypress");

module.exports = defineConfig({
    projectId: '3gwhid',
    e2e: {
        baseUrl: "http://localhost:5173",
        setupNodeEvents(on, config) {
            // implement node event listeners here
        },
    },
});
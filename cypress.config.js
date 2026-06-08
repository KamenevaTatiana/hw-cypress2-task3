const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: '6db7g2',
  allowCypressEnv: false,
  e2e: {
    baseUrl: "http://localhost:8080",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,
  
  // 1. Agregamos el reporter y sus opciones
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'Reporte QA - Challenge XAcademy',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },

  e2e: {
    baseUrl: 'https://automationintesting.online',
    setupNodeEvents(on, config) {
      // 2. Registramos el plugin acá adentro
      require('cypress-mochawesome-reporter/plugin')(on);
    },
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
  },
  
  env: {
    username: process.env.CYPRESS_USERNAME,
    password: process.env.CYPRESS_PASSWORD
  }
});
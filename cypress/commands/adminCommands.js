// cypress/commands/adminCommands.js
//import adminPage from '../pages/adminPage';

//Cypress.Commands.add('loginAdmin', (username, password) => {
//  adminPage.visit();
// adminPage.login(username, password);
//  adminPage.verificarLoginExitoso();
//});

// cypress/commands/adminCommands.js
import adminPage from '../pages/adminPage';

Cypress.Commands.add('loginAdmin', (username, password) => {
  // Si el test no nos pasa credenciales, usamos las variables de entorno seguras
  if (!username && !password) {
    cy.env(['username', 'password']).then((env) => {
      adminPage.visit();
      adminPage.login(env.username, env.password);
      // Opcional: podríamos dejar que el test verifique el éxito, o hacerlo acá.
      // Como el TC-Adm-02 espera un fallo, es mejor no hardcodear el "verificarLoginExitoso" acá,
      // sino en el test específico. Pero si el 99% de tus tests esperan éxito, lo dejamos.
      adminPage.verificarLoginExitoso();
    });
  } else {
    // Si el test nos pasa credenciales (ej. TC-Adm-02), usamos esas
    adminPage.visit();
    adminPage.login(username, password);
  }
});
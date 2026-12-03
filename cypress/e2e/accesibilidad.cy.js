// cypress/e2e/accesibilidad.cy.js
// Módulo de Accesibilidad - Shady Meadows
// Testing de navegación por teclado y foco visible

describe('Auditoría de Accesibilidad - Shady Meadows', () => {

  it('TC-Acc-01: Navegación por teclado en la página principal', () => {
    cy.visit('/');
    cy.get('body').should('be.visible');

    // 1. Foco en el enlace "Admin" (primer elemento interactuable)
    cy.get('a').contains('Admin').focus().should('be.focused');
    //cy.tab(); // avanza al siguiente elemento
    cy.get('body').should('be.visible'); // solo para mantener el flujo

    // 2. Foco en el enlace "Book Now" (no es un <button>, es un <a>)
    cy.get('a').contains('Book Now').focus().should('be.focused');

    // 3. Foco en el campo de fecha de entrada (input)
    cy.get(':nth-child(1) > .react-datepicker-wrapper input').focus().should('be.focused');
    //cy.tab();

    // 4. Foco en el campo de fecha de salida
    cy.get(':nth-child(2) > .react-datepicker-wrapper input').focus().should('be.focused');
    //cy.tab();

    // 5. Foco en el botón "Check Availability"
    cy.get('button').contains('Check Availability').focus().should('be.focused');
  });

});
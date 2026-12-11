// cypress/e2e/reservas.cy.js
// Módulo de Reservas - Shady Meadows
// Challenge Final QA Automation - Team Aragón (Solo Edition)
import reservationPage from '../pages/reservationPage';

describe('Módulo de Reservas - Shady Meadows', () => {

  // TC-Res-01: Reserva exitosa como usuario invitado
  it('TC-Res-01: Reserva exitosa con datos válidos', () => {
    cy.fixture('reservas').then((reservas) => {
      const datos = reservas.invitadoValido;
      reservationPage.visit();
      cy.get('.card').should('have.length.at.least', 1); // Verifica habitaciones visibles
      reservationPage.seleccionarFechas(21, 23);
      cy.intercept('POST', '**/booking*').as('crearReserva');
      cy.completarReserva(datos);
      cy.wait('@crearReserva', { timeout: 10000 }).its('response.statusCode').should('eq', 201);
      reservationPage.verConfirmacionReserva();
    });
  });

  // TC-Res-02: Intento de reserva con formulario vacío
  it('TC-Res-02: Formulario vacío muestra errores de validación', () => {
    reservationPage.visit();
    reservationPage.seleccionarFechas(4, 6);
    reservationPage.buscarDisponibilidad();
    reservationPage.seleccionarPrimeraHabitacion();
    reservationPage.irAResumenReserva();
    // No llenamos ningún campo, solo click en Reserve Now
    reservationPage.hacerClickEnReserveNow();
    cy.contains('size must be between 3 and 18').should('be.visible');
    cy.contains('size must be between 3 and 30').should('be.visible');
    cy.contains('must not be empty').should('be.visible');
  });

});
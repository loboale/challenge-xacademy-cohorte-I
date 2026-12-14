// cypress/e2e/api-tests.cy.js
import roomApi from '../api/roomApi';

describe('API Testing - Shady Meadows', () => {
  
  it('TC-API-01: GET - Obtener lista de habitaciones', () => {
    roomApi.getRooms().then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.rooms).to.be.an('array');
      cy.log(JSON.stringify(response.body.rooms[0]));
    });
  });

  it('TC-API-02: POST - Crear una reserva directo a la API', () => {
    const nuevaReserva = {
      roomid: 1,
      firstname: "Alexis",
      lastname: "Automation",
      depositpaid: true,
      bookingdates: {
        checkin: "2026-12-20",
        checkout: "2026-12-22"
      },
      email: "api@test.com",
      phone: "12345678901"
    };

    roomApi.createBooking(nuevaReserva).then((response) => {
      expect(response.status).to.eq(201);
      expect(response.body).to.have.property('bookingid');
      cy.log(`Reserva creada con ID: ${response.body.bookingid}`);
    });
  });

});
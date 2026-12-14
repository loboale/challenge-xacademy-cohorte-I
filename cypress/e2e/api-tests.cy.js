// cypress/e2e/api-tests.cy.js
import roomApi from '../api/roomApi';

describe('API Testing - Shady Meadows', () => {
  
  // Función auxiliar para generar fechas dinámicas
  const obtenerFechaFutura = (diasASumar) => {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + diasASumar);
    return fecha.toISOString().split('T')[0]; // Devuelve "YYYY-MM-DD"
  };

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
        checkin: obtenerFechaFutura(30),  // Siempre 30 días en el futuro
        checkout: obtenerFechaFutura(32)  // Siempre 32 días en el futuro
      },
      email: "api@test.com",
      phone: "12345678901"
    };

    roomApi.createBooking(nuevaReserva).then((response) => {
      // Aceptamos 201 (creada) o 409 (ocupada)
      expect(response.status).to.be.oneOf([201, 409]);
      
      if (response.status === 201) {
        expect(response.body).to.have.property('bookingid');
        cy.log(`Reserva creada con ID: ${response.body.bookingid}`);
      } else {
        cy.log('La habitación ya estaba reservada en el servidor público (Error 409 esperado).');
      }
    });
  });

});
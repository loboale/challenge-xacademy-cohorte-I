// cypress/api/roomApi.js
const baseUrl = 'https://automationintesting.online/api';

class RoomApi {
  getRooms() {
    return cy.request({
      method: 'GET',
      url: `${baseUrl}/room`,
    });
  }

  createBooking(bookingData) {
    return cy.request({
      method: 'POST',
      url: `${baseUrl}/booking`,
      body: bookingData,
      failOnStatusCode: false, 
    });
  }
}

export default new RoomApi();
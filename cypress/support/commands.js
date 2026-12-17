// cypress/support/commands.js
// Small helpers ("custom commands") so the tests read like sentences.

// A random pair of dates far in the future (between 2030 and 2080).
// Every run gets new dates, so a booking from an earlier run
// never blocks the room in the next run.
export function randomStay(nights = 3) {
  const start = new Date(Date.UTC(2030, 0, 1));
  start.setUTCDate(start.getUTCDate() + Math.floor(Math.random() * 18000));
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + nights);
  const toIso = (d) => d.toISOString().slice(0, 10); // "YYYY-MM-DD"
  return { checkIn: toIso(start), checkOut: toIso(end), nights };
}

// cy.searchDates("2031-05-01", "2031-05-04")
// Fills the two date fields on the rooms page and clicks Search.
Cypress.Commands.add("searchDates", (checkIn, checkOut) => {
  cy.get('input[type="date"]').eq(0).clear().type(checkIn);
  cy.get('input[type="date"]').eq(1).clear().type(checkOut);
  cy.contains("button", "Search").click();
});

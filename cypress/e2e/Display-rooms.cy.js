describe("Room Availability Search", () => {

  const homePath = "http://localhost:5173";

  it("Open the page to display all rooms", () => {
    
    // Listen for the API call
    cy.intercept("GET", "**/api/rooms").as("getRooms");
    
    // Open the page
    cy.visit(homePath + "/rooms");
    
    // Wait for rooms to load
    cy.wait("@getRooms");
    
    // Verify that 5 room cards are displayed
    cy.get('[data-cy="room-card"]')
      .should("have.length", 5);
  });

  it("Display all 5 available rooms for the selected dates, 5 available", () => {

    // Listen for the API call
    cy.intercept("GET", "**/api/rooms?checkIn=2027-06-01&checkOut=2027-06-07").as("getRooms");

    // Open the page with query parameters
    cy.visit(homePath + "/rooms?checkIn=2027-06-01&checkOut=2027-06-07");
    
    // Wait for rooms to load
    cy.wait("@getRooms");
    
    // Verify that 5 room cards are displayed
    cy.get('[data-cy="room-card"]')
      .should("have.length", 5);
  });

  it("Display only available rooms for the selected dates, 3 available", () => {
    
    // Listen for the API call
    cy.intercept("GET", "**/api/rooms?checkIn=2027-07-01&checkOut=2027-07-07").as("getRooms");

    // Open the page with query parameters
    cy.visit(homePath + "/rooms?checkIn=2027-07-01&checkOut=2027-07-07");
    
    // Wait for rooms to load
    cy.wait("@getRooms");
    
    // Verify that 3 room cards are displayed
    cy.get('[data-cy="room-card"]')
      .should("have.length", 3);

  });

  it("Display only available rooms for the selected dates, 0 available", () => {
    
    // Listen for the API call
    cy.intercept("GET", "**/api/rooms?checkIn=2027-07-15&checkOut=2027-07-22").as("getRooms");

    // Open the page with query parameters
    cy.visit(homePath + "/rooms?checkIn=2027-07-15&checkOut=2027-07-22");
    
    // Wait for rooms to load
    cy.wait("@getRooms");   

    // Verify that 0 room cards are displayed
    cy.get('[data-cy="room-card"]')
      .should("have.length", 0);
  });


  

});
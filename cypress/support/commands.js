Cypress.Commands.add("createUser", (userInfo) => {
  cy.request({
    method: "POST",
    url: "/users",
    body: userInfo,
  });
});

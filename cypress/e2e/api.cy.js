const user = require("../fixtures/user.json");
const updatedUser = require("../fixtures/updatedUser.json");
let createdUserId;

describe("User tests", () => {
  it("Create user", () => {
    cy.createUser(user).then((response) => {
      cy.log(JSON.stringify(response.body));
      expect(response.status).to.eq(200);
    });
  });

  it("Edit user", () => {
    cy.createUser(user)
      .then((response) => {
        createdUserId = response.body.id;
      })
      .then(() => {
        const url = `http://localhost:8080/users/${createdUserId}?firstName=${updatedUser.firstName}&surName=${updatedUser.surName}`;

        cy.request({
          method: "PUT",
          url: url,
        }).then((response) => {
          cy.log(JSON.stringify(response.body));
          expect(response.status).to.eq(200);
        });
      });
  });

  it("Delete user", () => {
    cy.createUser(user).then((response) => {
      createdUserId = response.body.id;

      cy.request({
        method: "DELETE",
        url: `/users/${createdUserId}`,
      }).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  });
});

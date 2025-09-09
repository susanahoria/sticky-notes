describe("Notas sticky", () => {
  it("carga la aplicación", () => {
    cy.visit("/");                // abre tu app en http://localhost:5173
    cy.get("textarea").should("exist");
  });

  it("guarda el texto en localStorage", () => {
    cy.visit("/");
    cy.get("textarea").clear().type("Hola Cypress!", { delay: 200 });
    cy.reload();
    cy.get("textarea").should("have.value", "Hola Cypress!");
  });
});

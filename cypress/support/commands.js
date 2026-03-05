// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('registerUser', (mail, name, password) => {
  cy.contains('button', 'Registrar').click();
  cy.get('.card__register').find('input[name="email"]').type(mail, { force: true });
  cy.get('.card__register').find('input[name="name"]').type(name, { force: true });
  cy.get('.card__register').find('input[name="password"]').type(password, { force: true });
  cy.get('.card__register').find('input[name="passwordConfirmation"]').type(password, { force: true });
  cy.get('#toggleAddBalance').click( {force: true} );
  cy.contains('button', 'Cadastrar').click({ force: true });
  cy.get('#modalText').should('contain', 'foi criada com sucesso');

  return cy.get('#modalText')
    .invoke('text')
    .then((text) => {
      const match = text.match(/\d+-\d+/)
      const accountNumber = match[0]

      cy.get('#btnCloseModal')
        .click({ force: true })
        .then(() => {
          return cy.wrap(accountNumber)
        })
    })
})

Cypress.Commands.add('login', (mail, password) => {
  cy.get('.card__login').find('input[name="email"]').type(mail, { force: true });
  cy.get('.card__login').find('input[name="password"]').type(password,  { force: true });
  cy.contains('button', 'Acessar').click();
})

Cypress.Commands.add('transfer', (accountNumber, digit, transferValue, msg) => {
        cy.get('#btn-TRANSFERÊNCIA').click();
        cy.get('input[name="accountNumber"]').type(accountNumber);
        cy.get('input[name="digit"]').type(digit);
        cy.get('input[name="transferValue"]').type(transferValue);
        cy.get('input[name="description"]').type('Tax');
        cy.contains('button', 'Transferir agora').click();
        cy.get('#modalText').contains(msg).should('be.visible');
})
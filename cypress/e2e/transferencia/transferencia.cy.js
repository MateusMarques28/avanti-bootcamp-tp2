describe('Transferência', () => {
  beforeEach(() => {
    cy.visit('https://bugbank.netlify.app/')
  })

    it('Realizar Transferência para uma conta inválida', () => {
    cy.get('.ihdmxA').click()
    cy.get(':nth-child(2) > [name="email"]').type('teste@gmail.com', { force: true })
    cy.get('[name="name"]').type('Teste', { force: true })
    cy.get(':nth-child(4) > .style__ContainerFieldInput-sc-s3e9ea-0 > [name="password"]').type('teste123', { force: true })
    cy.get('[name="passwordConfirmation"]').type('teste123', { force: true })
    cy.get('#toggleAddBalance').click({ force: true })
    cy.get('button[type="submit"]').contains('Cadastrar').click({ force: true })
    cy.get('#btnCloseModal').click()
  })  

  afterEach(() => {
    cy.get(':nth-child(1) > [name="email"]').type('teste@gmail.com')
    cy.get('.style__ContainerFormLogin-sc-1wbjw6k-0 > .login__password > .style__ContainerFieldInput-sc-s3e9ea-0 > [name="password"]').type('teste123')
    cy.get('.otUnI').click()

    cy.get('#btn-TRANSFERÊNCIA').click()
    cy.get('[name="accountNumber"]').type('519')
    cy.get('[name="digit"]').type('1')
    cy.get('[name="transferValue"]').type('100')
    cy.get('[name="description"]').type('Transferência Teste')
    cy.get('.style__ContainerButton-sc-1wsixal-0').click()
    cy.get('#modalText').contains('Conta inválida ou inexistente').should('be.visible')
  }) 
})

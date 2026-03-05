import { faker } from '@faker-js/faker';

describe('Transferência', () => {

  it('Validar transferencia com sucesso', () => {
    
    const mailPayment = 'teste@gmail.com';
    const namePayment = faker.person.firstName();
    const passwordPayment = '1234';

    const mailDestination = 'teste2@gmail.com';
    const nameDestination = faker.person.firstName();
    const passwordDestination = '1234';

    cy.visit('https://bugbank.netlify.app/');

    cy.registerUser(mailPayment, namePayment, passwordPayment);

    cy.visit('https://bugbank.netlify.app/')

    cy.registerUser(mailDestination, nameDestination, passwordDestination)
      .then((accountNumberDesetino) => {
        const [accountNumber, digit] = accountNumberDesetino.split('-')
        cy.login(mailPayment, passwordPayment);
        cy.transfer(accountNumber, digit, '123.45', 'Transferencia realizada com sucesso');
      });
  });

  it('Realizar Transferência para uma conta inválida', () => {

    const mailPayment = 'teste@gmail.com';
    const namePayment = faker.person.firstName();
    const passwordPayment = '1234';

    cy.visit('https://bugbank.netlify.app/');

    cy.registerUser(mailPayment, namePayment, passwordPayment).then(() => {
      cy.visit('https://bugbank.netlify.app/');
      cy.login(mailPayment, passwordPayment);
      cy.transfer('123', '5', '109', 'Conta inválida ou inexistente');
    });
  });

  it('Validar tranferencia sem saldo disponivel', () => {

    const mailPayment = 'teste@gmail.com';
    const namePayment = faker.person.firstName();
    const passwordPayment = '1234';

    const mailDestination = 'teste2@gmail.com';
    const nameDestination = faker.person.firstName();
    const passwordDestination = '1234';

    cy.visit('https://bugbank.netlify.app/');

    cy.registerUser(mailPayment, namePayment, passwordPayment)

    cy.visit('https://bugbank.netlify.app/')

    cy.registerUser(mailDestination, nameDestination, passwordDestination)
      .then((accountNumberDesetino) => {
        const [accountNumber, digit] = accountNumberDesetino.split('-');
        cy.login(mailPayment, passwordPayment);
        cy.transfer(accountNumber, digit, '1000.99', 'Você não tem saldo suficiente para essa transação');
      });
  });
})

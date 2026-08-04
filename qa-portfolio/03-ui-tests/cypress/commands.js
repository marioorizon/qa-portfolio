// Custom command de login, reutilizado em todas as specs
Cypress.Commands.add('login', (email, senha) => {
  cy.session([email, senha], () => {
    cy.visit('/login');
    cy.get('[data-cy=email]').type(email);
    cy.get('[data-cy=senha]').type(senha);
    cy.get('[data-cy=btn-login]').click();
    cy.url().should('include', '/dashboard');
  });
});

// Intercepta chamada de cadastro de ativo para validar payload sem depender do backend real
Cypress.Commands.add('interceptCadastroAtivo', () => {
  cy.intercept('POST', '**/ativos', (req) => {
    expect(req.body).to.have.property('tipo');
    expect(req.body).to.have.property('numero_serie');
  }).as('cadastroAtivo');
});

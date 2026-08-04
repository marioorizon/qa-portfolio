describe('Login', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('deve logar com credenciais válidas', () => {
    cy.get('[data-cy=email]').type('qa@teste.com');
    cy.get('[data-cy=senha]').type('SenhaValida123');
    cy.get('[data-cy=btn-login]').click();

    cy.url().should('include', '/dashboard');
    cy.get('[data-cy=usuario-logado]').should('be.visible');
  });

  it('deve exibir erro com credenciais inválidas', () => {
    cy.get('[data-cy=email]').type('qa@teste.com');
    cy.get('[data-cy=senha]').type('senhaErrada');
    cy.get('[data-cy=btn-login]').click();

    cy.get('[data-cy=erro-login]')
      .should('be.visible')
      .and('contain.text', 'Credenciais inválidas');
  });

  it('não deve permitir login com campos vazios', () => {
    cy.get('[data-cy=btn-login]').click();
    cy.get('[data-cy=email]').should('have.attr', 'required');
  });
});

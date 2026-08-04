describe('Gestão de Ativos', () => {
  beforeEach(() => {
    cy.login('qa@teste.com', 'SenhaValida123'); // custom command, ver commands.js
    cy.visit('/ativos/novo');
  });

  it('deve cadastrar um ativo físico com sucesso', () => {
    cy.get('[data-cy=tipo-ativo]').select('Notebook');
    cy.get('[data-cy=modelo]').type('Dell Latitude 5420');
    cy.get('[data-cy=numero-serie]').type('SN-987654');
    cy.get('[data-cy=btn-salvar]').click();

    cy.get('[data-cy=toast-sucesso]').should('contain.text', 'Ativo cadastrado');
    cy.get('[data-cy=qr-code]').should('be.visible');
  });

  it('deve movimentar um ativo para outro colaborador', () => {
    cy.fixture('ativo-existente').then((ativo) => {
      cy.visit(`/ativos/${ativo.id}`);
      cy.get('[data-cy=btn-movimentar]').click();
      cy.get('[data-cy=select-colaborador]').select('Colaborador B');
      cy.get('[data-cy=btn-confirmar-movimentacao]').click();

      cy.get('[data-cy=responsavel-atual]').should('contain.text', 'Colaborador B');
      cy.get('[data-cy=historico]').should('contain.text', 'Movimentado para Colaborador B');
    });
  });

  it('deve dar baixa em um ativo exigindo motivo', () => {
    cy.fixture('ativo-existente').then((ativo) => {
      cy.visit(`/ativos/${ativo.id}`);
      cy.get('[data-cy=btn-baixa]').click();
      cy.get('[data-cy=btn-confirmar-baixa]').click(); // sem preencher motivo

      cy.get('[data-cy=erro-motivo]').should('be.visible');

      cy.get('[data-cy=motivo-baixa]').select('Fim de ciclo de vida');
      cy.get('[data-cy=btn-confirmar-baixa]').click();

      cy.get('[data-cy=status-ativo]').should('contain.text', 'Baixado');
    });
  });
});

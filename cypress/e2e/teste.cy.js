

describe('Pagina incial', () => {
    it('Deve exibir o titulo correto', () => {
        cy.visit('http://localhost:3000')
        cy.contains('Teste cypress').should('be.visible')
    })
})
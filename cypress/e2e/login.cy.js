
describe('Funcionalidade de Login', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')
    })

    context('Autenticação de usuários', () => {

        it('CT01 - Deve realizar login com dados válidos', () => {

            cy.get('[data-test="username"]').type('standard_user')

            cy.get('[data-test="password"]').type('secret_sauce')

            cy.get('[data-test="login-button"]').click()

            cy.url().should('include', '/inventory.html')

        })

        it('CT02 - Deve impedir login com senha incorreta', () => {

            cy.get('[data-test="username"]').type('standard_user')

            cy.get('[data-test="password"]').type('senha_errada')

            cy.get('[data-test="login-button"]').click()

            cy.get('[data-test="error"]')
                .should('be.visible')
                .and('contain.text', 'Username and password do not match')

            cy.url().should('not.include', '/inventory.html')

        })

        it('CT03 - Deve impedir login com campos vazios', () => {

            cy.get('[data-test="login-button"]').click()

            cy.get('[data-test="error"]')
                .should('be.visible')
                .and('contain.text', 'Username is required')

            cy.url().should('not.include', '/inventory.html')

        })

    })

})

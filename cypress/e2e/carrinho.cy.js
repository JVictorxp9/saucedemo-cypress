
describe('Funcionalidade de Carrinho', () => {

    beforeEach(() => {

        cy.visit('https://www.saucedemo.com/')

        cy.get('[data-test="username"]').type('standard_user')

        cy.get('[data-test="password"]').type('secret_sauce')

        cy.get('[data-test="login-button"]').click()

        cy.url().should('include', '/inventory.html')

    })

    context('Gerenciamento de produtos', () => {

        it('CT04 - Deve adicionar um produto ao carrinho', () => {

            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

            cy.get('[data-test="shopping-cart-badge"]')
                .should('have.text', '1')

            cy.get('[data-test="shopping-cart-link"]').click()

            cy.url().should('include', '/cart.html')

            cy.get('[data-test="inventory-item-name"]')
                .should('have.text', 'Sauce Labs Backpack')

        })

        it('CT05 - Deve remover um produto do carrinho', () => {

            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

            cy.get('[data-test="shopping-cart-badge"]')
                .should('have.text', '1')

            cy.get('[data-test="shopping-cart-link"]').click()

            cy.get('[data-test="remove-sauce-labs-backpack"]').click()

            cy.get('[data-test="inventory-item-name"]')
                .should('not.exist')

            cy.get('[data-test="shopping-cart-badge"]')
                .should('not.exist')

        })

        it('CT06 - Deve adicionar dois produtos ao carrinho', () => {

            cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

            cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

            cy.get('[data-test="shopping-cart-badge"]')
                .should('have.text', '2')

            cy.get('[data-test="shopping-cart-link"]').click()

            cy.url().should('include', '/cart.html')

            cy.get('[data-test="inventory-item-name"]')
                .should('have.length', 2)

            cy.contains('[data-test="inventory-item-name"]', 
                'Sauce Labs Backpack').should('be.visible')

            cy.contains('[data-test="inventory-item-name"]', 
                'Sauce Labs Bike Light').should('be.visible')

        })

    })

})

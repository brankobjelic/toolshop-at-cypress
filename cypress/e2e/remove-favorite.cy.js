describe('remove favorite', () => {
    it('should remove a tool from favorites', () => {
        cy.login('customer@practicesoftwaretesting.com', 'welcome01');

        cy.intercept('GET', '**/favorites').as('getFavorites');
        cy.get('[data-test="nav-favorites"]').click();
        cy.wait('@getFavorites').then(({ response }) => {
            expect(response.body.length, 'expected at least one favorite to exist for this test').to.be.greaterThan(0);
            const firstFavorite = response.body[0];
            const productName = firstFavorite.product.name;
            const favoriteId = firstFavorite.id;

            cy.intercept('DELETE', `**/favorites/${favoriteId}`).as('deleteFavorite');
            cy.intercept('GET', '**/favorites').as('refetchFavorites');

            cy.get(`[data-test="favorite-${favoriteId}"]`)
                .find('[data-test="delete"]')
                .click();

            cy.wait('@deleteFavorite').its('response.statusCode').should('eq', 204);

            cy.wait('@refetchFavorites').then(({ response }) => {
                const remainingNames = response.body.map(fav => fav.product.name);
                expect(remainingNames).to.not.include(productName);
            });

            cy.get('[data-test^="favorite-"]')
                .find('[data-test="product-name"]')
                .should('not.contain.text', productName);
        });
    });
});
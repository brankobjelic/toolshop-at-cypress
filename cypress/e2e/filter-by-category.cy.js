describe('filter by category', () => {
    it('should filter products by category', () => {
        cy.visit('/');

        cy.intercept('**/products', (req) => {
            if (req.body && req.body.by_category) {
                req.alias = 'filterProducts';
            }
        });
        cy.contains('label', 'Hand Tools').find('input[type="checkbox"]').click();

        cy.wait('@filterProducts').then(({ request, response }) => {
            const allowedCategoryIds = request.body.by_category.split(',');

            expect(response.body.data.length).to.be.greaterThan(0);

            response.body.data.forEach((product) => {
                expect(allowedCategoryIds).to.include(product.category.id);
            });
            response.body.data.forEach((product) => {
                cy.get('[data-test="product-name"]')
                    .contains(new RegExp(`^\\s*${product.name}\\s*$`))
                    .should('be.visible');
            });
        });
    });
});
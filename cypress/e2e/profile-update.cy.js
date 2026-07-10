describe('profile update', () => {
    it('should update personal details', () => {

        const profile = {
            firstName: 'Johnny',
            lastName: 'Black',
            phone: '1111122222',
            street: 'Grove ave',
            postalCode: '11111',
            city: 'Menjon',
            state: 'Tunguy',
            country: 'Ruthenia',
        };

        cy.login('customer2@practicesoftwaretesting.com', 'welcome01');

        cy.intercept('GET', '**/users/me').as('getProfile');
        cy.get('[data-test="nav-profile"]').click();
        cy.wait('@getProfile').then(({ response }) => {
            const existingProfile = response.body;
            cy.get('[data-test="first-name"]').should('be.visible')
                .and('be.enabled')
                .and('have.value', existingProfile.first_name);
        });

        cy.get('[data-test="first-name"]').clear().type(profile.firstName);
        cy.get('[data-test="last-name"]').clear().type(profile.lastName);
        cy.get('[data-test="phone"]').clear().type(profile.phone);
        cy.get('[data-test="street"]').clear().type(profile.street);
        cy.get('[data-test="postal_code"]').clear().type(profile.postalCode);
        cy.get('[data-test="city"]').clear().type(profile.city);
        cy.get('[data-test="state"]').clear().type(profile.state);
        cy.get('[data-test="country"]').clear().type(profile.country);

        cy.intercept('PUT', '**/users/*').as('updateProfile');
        cy.get('[data-test="update-profile-submit"]').click();
        cy.wait('@updateProfile').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);
        });

        cy.get('[data-test="first-name"]').should('have.value', profile.firstName);
        cy.get('[data-test="last-name"]').should('have.value', profile.lastName);
        cy.get('[data-test="phone"]').should('have.value', profile.phone);
        cy.get('[data-test="street"]').should('have.value', profile.street);
        cy.get('[data-test="postal_code"]').should('have.value', profile.postalCode);
        cy.get('[data-test="city"]').should('have.value', profile.city);
        cy.get('[data-test="state"]').should('have.value', profile.state);
        cy.get('[data-test="country"]').should('have.value', profile.country);
    })
})
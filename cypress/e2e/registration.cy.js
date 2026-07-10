describe('registration', () => {
    it('should register a new account', () => {
        const uniqueEmail = `john.snow.${Date.now()}@gmail.ad`;
        cy.visit('/');
        cy.get('[data-test="nav-sign-in"]').click();
        cy.get('[data-test="register-link"]').click();
        cy.get('[data-test="first-name"]').type('John');
        cy.get('[data-test="last-name"]').type('Snow');
        cy.get('[data-test="dob"]').type('1999-02-02');
        cy.get('[data-test="country"]').select('AD');
        cy.get('[data-test="postal_code"]').type('21000');
        cy.get('[data-test="house_number"]').type('24');
        cy.get('[data-test="street"]').type('Sunset Boulevard');
        cy.get('[data-test="city"]').type('Andorra');
        cy.get('[data-test="state"]').type('Andorra');
        cy.get('[data-test="phone"]').type('1111155556');
        cy.get('[data-test="email"]').type(uniqueEmail);
        cy.get('[data-test="password"]').type('qAbdrH$1%112');
        cy.intercept('POST', '**/users/register').as('registerRequest');
        cy.get('[data-test="register-submit"]').click();
        cy.wait('@registerRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(201);
        })
        cy.get('[data-test="login-submit"]').should("be.visible");
    })
})
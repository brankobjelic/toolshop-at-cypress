# Toolshop Demo - Cypress Automation

E2E tests for [practicesoftwaretesting.com](https://practicesoftwaretesting.com/), automating 4 BDD scenarios from Module 2.

## Setup

```bash
npm install
```

## Running tests

```bash
npx cypress open              # interactive mode
npx cypress run --browser chrome --headless
npx cypress run --browser firefox --headless
npx cypress run --browser edge --headless
```

## Scenarios covered

1. Successful user registration with valid details
2. Successful profile update
3. Successfully remove an item from favorites
4. Filter products by category

## Test Results

### Chrome (headless)

```
Cypress:        15.18.1
Browser:        Chrome 150 (headless)
Node Version:   v22.17.1
Specs:          4 found (filter-by-category.cy.js, profile-update.cy.js, registration.cy.js, remove-favorite.cy.js)

       Spec                                              Tests  Passing  Failing  Pending  Skipped
  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ √  filter-by-category.cy.js                 00:03        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  profile-update.cy.js                     00:05        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  registration.cy.js                       00:04        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  remove-favorite.cy.js                    00:02        1        1        -        -        - │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘
    √  All specs passed!                        00:15        4        4        -        -        -
```

### Firefox (headless)

```
Cypress:        15.18.1
Browser:        Firefox 152 (headless)
Node Version:   v22.17.1
Specs:          4 found (filter-by-category.cy.js, profile-update.cy.js, registration.cy.js, remove-favorite.cy.js)

       Spec                                              Tests  Passing  Failing  Pending  Skipped
  ┌─────────────────────────────────────────────────────────────────────────��──────────────────────┐
  │ √  filter-by-category.cy.js                 00:03        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  profile-update.cy.js                     00:05        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  registration.cy.js                       00:04        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  remove-favorite.cy.js                    00:02        1        1        -        -        - │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘
    √  All specs passed!                        00:17        4        4        -        -        -
```

### Edge (headless)

```
Cypress:        15.18.1
Browser:        Edge 150 (headless)
Node Version:   v22.17.1
Specs:          4 found (filter-by-category.cy.js, profile-update.cy.js, registration.cy.js, remove-favorite.cy.js)

       Spec                                              Tests  Passing  Failing  Pending  Skipped
  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ √  filter-by-category.cy.js                 00:02        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  profile-update.cy.js                     00:05        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  registration.cy.js                       00:04        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ √  remove-favorite.cy.js                    00:03        1        1        -        -        - │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘
    √  All specs passed!                        00:15        4        4        -        -        -
```

## Known Limitations

- `remove-favorite.cy.js` depends on the seeded test account (`customer@practicesoftwaretesting.com`) having at least one existing favorite item. Running the full suite repeatedly across multiple browsers may deplete favorites over time. If this test fails with "expected at least one favorite to exist," manually add a few favorites via the UI before rerunning.
- `registration.cy.js` verifies successful registration via API response status code (201) rather than a UI notification, since the site does not display a visible success toast/message after registration.
---
id: product-details-match-listing
title: Opening a product shows its details and allows returning to the list
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click the product name "Sauce Labs Backpack"'
    expected: 'The details page shows the name "Sauce Labs Backpack", the price $29.99, a description starting with "carry.allTheThings()" and an "Add to cart" button'
  - action: 'Click "Back to products"'
    expected: 'The "Products" page is displayed with all six products'
tags:
  - regression
  - inventory
  - product-details
  - web
target: web
priority: p1
---

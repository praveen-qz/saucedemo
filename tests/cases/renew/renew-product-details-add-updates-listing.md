---
id: renew-product-details-add-updates-listing
title: 'A product added on its details page shows "Remove" on the Products page'
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Open "Sauce Labs Onesie" and click "Add to cart"'
    expected: 'The cart badge shows "1"'
  - action: 'Click "Back to products"'
    expected: 'The "Products" page shows a "Remove" button for "Sauce Labs Onesie"'
tags:
  - regression
  - product
  - cart
  - web
target: web
priority: p2
---

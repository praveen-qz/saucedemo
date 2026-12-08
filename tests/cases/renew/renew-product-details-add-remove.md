---
id: renew-product-details-add-remove
title: A product can be added and removed from its details page
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click the "Sauce Labs Fleece Jacket" product name'
    expected: 'The product details page shows "Sauce Labs Fleece Jacket" priced $49.99'
  - action: 'Click "Add to cart"'
    expected: 'The button changes to "Remove" and the cart badge shows "1"'
  - action: 'Click "Remove"'
    expected: 'The button changes to "Add to cart" and the cart badge is no longer shown'
tags:
  - regression
  - product
  - web
target: web
priority: p2
---

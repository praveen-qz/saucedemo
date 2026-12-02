---
id: remove-product-from-inventory
title: Removing a product on the Products page clears the cart badge
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click "Add to cart" on "Sauce Labs Backpack"'
    expected: 'The cart badge shows "1"'
  - action: 'Click "Remove" on "Sauce Labs Backpack"'
    expected: 'The cart badge is no longer shown and the button changes back to "Add to cart"'
tags:
  - regression
  - cart
  - web
target: web
priority: p1
---

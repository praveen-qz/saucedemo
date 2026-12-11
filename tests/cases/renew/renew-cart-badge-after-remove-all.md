---
id: renew-cart-badge-after-remove-all
title: The cart badge disappears when every added product is removed on the Products page
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click "Add to cart" on "Sauce Labs Bike Light"'
    expected: 'The cart badge shows "1"'
  - action: 'Click "Add to cart" on "Sauce Labs Bolt T-Shirt"'
    expected: 'The cart badge shows "2"'
  - action: 'Click "Remove" on both products'
    expected: The cart badge is no longer shown
tags:
  - regression
  - cart
  - web
target: web
priority: p2
---

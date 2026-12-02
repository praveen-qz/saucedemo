---
id: continue-shopping-keeps-cart
title: Continue Shopping returns to Products and keeps the cart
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
  - action: Click the cart icon
    expected: 'The "Your Cart" page lists "Sauce Labs Backpack"'
  - action: 'Click "Continue Shopping"'
    expected: 'The "Products" page is displayed, the cart badge shows "1" and "Sauce Labs Backpack" still has a "Remove" button'
tags:
  - regression
  - cart
  - web
target: web
priority: p2
---

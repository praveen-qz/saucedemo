---
id: add-products-updates-cart-badge
title: Adding products increases the cart badge count
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: Check the cart icon
    expected: No cart badge is shown
  - action: 'Click "Add to cart" on "Sauce Labs Backpack"'
    expected: 'The cart badge shows "1" and the button for that product changes to "Remove"'
  - action: 'Click "Add to cart" on "Sauce Labs Bike Light"'
    expected: 'The cart badge shows "2" and the button for that product changes to "Remove"'
tags:
  - smoke
  - cart
  - web
target: web
priority: p0
---

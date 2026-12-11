---
id: renew-cart-badge-across-pages
title: The cart badge stays the same on the Products, details and cart pages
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
  - action: 'Click "Add to cart" on "Sauce Labs Bike Light"'
    expected: 'The cart badge shows "2"'
  - action: 'Open "Sauce Labs Fleece Jacket"'
    expected: 'The cart badge shows "2" on the details page'
  - action: Click the cart icon
    expected: 'The cart badge shows "2" and the cart lists 2 products'
tags:
  - regression
  - cart
  - web
target: web
priority: p2
---

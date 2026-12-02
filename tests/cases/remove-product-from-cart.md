---
id: remove-product-from-cart
title: Removing a product in the cart leaves the other product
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
  - action: Click the cart icon
    expected: 'The "Your Cart" page lists "Sauce Labs Backpack" and "Sauce Labs Bike Light"'
  - action: 'Click "Remove" on "Sauce Labs Backpack"'
    expected: 'Only "Sauce Labs Bike Light" remains in the cart and the cart badge shows "1"'
tags:
  - regression
  - cart
  - web
target: web
priority: p1
---

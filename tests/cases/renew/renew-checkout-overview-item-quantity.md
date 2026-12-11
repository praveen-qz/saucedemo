---
id: renew-checkout-overview-item-quantity
title: The checkout overview shows the quantity and price of each product
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click "Add to cart" on "Sauce Labs Fleece Jacket"'
    expected: 'The cart badge shows "1"'
  - action: Click the cart icon
    expected: 'The "Your Cart" page lists "Sauce Labs Fleece Jacket"'
  - action: 'Click "Checkout"'
    expected: 'The "Checkout: Your Information" page is displayed'
  - action: 'Enter First Name "Test", Last Name "User", Zip/Postal Code "12345" and click "Continue"'
    expected: 'The "Checkout: Overview" page lists "Sauce Labs Fleece Jacket"'
  - action: Check the product row
    expected: 'Quantity "1" and price $49.99 are shown'
tags:
  - regression
  - checkout
  - web
target: web
priority: p3
---

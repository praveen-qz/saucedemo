---
id: renew-checkout-two-items-totals
title: The checkout overview totals the Bolt T-Shirt and Bike Light correctly
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click "Add to cart" on "Sauce Labs Bolt T-Shirt"'
    expected: 'The cart badge shows "1"'
  - action: 'Click "Add to cart" on "Sauce Labs Bike Light"'
    expected: 'The cart badge shows "2"'
  - action: Click the cart icon
    expected: 'The "Your Cart" page lists "Sauce Labs Bolt T-Shirt" and "Sauce Labs Bike Light"'
  - action: 'Click "Checkout"'
    expected: 'The "Checkout: Your Information" page is displayed'
  - action: 'Enter First Name "Test", Last Name "User", Zip/Postal Code "12345" and click "Continue"'
    expected: 'The "Checkout: Overview" page lists both products'
  - action: Check the price summary
    expected: 'It shows "Item total: $25.98", "Tax: $2.08" and "Total: $28.06"'
tags:
  - regression
  - checkout
  - web
target: web
priority: p1
---

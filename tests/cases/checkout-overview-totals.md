---
id: checkout-overview-totals
title: The checkout overview shows the correct item total, tax and total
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
  - action: 'Click "Checkout"'
    expected: 'The "Checkout: Your Information" page is displayed'
  - action: 'Enter First Name "Test", Last Name "User", Zip/Postal Code "12345" and click "Continue"'
    expected: 'The "Checkout: Overview" page lists "Sauce Labs Backpack" and "Sauce Labs Bike Light"'
  - action: Check the price summary
    expected: 'It shows "Item total: $39.98", "Tax: $3.20" and "Total: $43.18"'
tags:
  - regression
  - checkout
  - web
target: web
priority: p0
---

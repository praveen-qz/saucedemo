---
id: checkout-overview-three-items-totals
title: The checkout overview totals three products correctly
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
  - action: 'Click "Add to cart" on "Sauce Labs Fleece Jacket"'
    expected: 'The cart badge shows "2"'
  - action: 'Click "Add to cart" on "Sauce Labs Onesie"'
    expected: 'The cart badge shows "3"'
  - action: Click the cart icon
    expected: 'The "Your Cart" page lists "Sauce Labs Backpack", "Sauce Labs Fleece Jacket" and "Sauce Labs Onesie"'
  - action: 'Click "Checkout"'
    expected: 'The "Checkout: Your Information" page is displayed'
  - action: 'Enter First Name "Test", Last Name "User", Zip/Postal Code "12345" and click "Continue"'
    expected: 'The "Checkout: Overview" page lists the three products'
  - action: Check the price summary
    expected: 'It shows "Item total: $87.97", "Tax: $7.04" and "Total: $95.01"'
tags:
  - regression
  - checkout
  - web
target: web
priority: p0
---

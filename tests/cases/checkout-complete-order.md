---
id: checkout-complete-order
title: A user can complete an order from cart to confirmation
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
  - action: 'Click "Checkout"'
    expected: 'The "Checkout: Your Information" page is displayed'
  - action: 'Enter First Name "Test", Last Name "User", Zip/Postal Code "12345" and click "Continue"'
    expected: 'The "Checkout: Overview" page lists "Sauce Labs Backpack"'
  - action: 'Click "Finish"'
    expected: 'The "Checkout: Complete!" page shows "Thank you for your order!" and the cart badge is no longer shown'
  - action: 'Click "Back Home"'
    expected: 'The "Products" page is displayed'
tags:
  - smoke
  - checkout
  - e2e
  - web
target: web
priority: p0
---

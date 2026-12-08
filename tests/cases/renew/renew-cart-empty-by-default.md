---
id: renew-cart-empty-by-default
title: The cart is empty for a fresh session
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
  - action: Click the cart icon
    expected: 'The "Your Cart" page is displayed with no items listed'
tags:
  - regression
  - cart
  - web
target: web
priority: p3
---

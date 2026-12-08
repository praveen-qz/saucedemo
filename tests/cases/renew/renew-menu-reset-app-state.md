---
id: renew-menu-reset-app-state
title: '"Reset App State" empties the cart'
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click "Add to cart" on "Sauce Labs Backpack" and "Sauce Labs Onesie"'
    expected: 'The cart badge shows "2"'
  - action: 'Open the menu and click "Reset App State"'
    expected: The cart badge is no longer shown
tags:
  - regression
  - menu
  - cart
  - web
target: web
priority: p2
---

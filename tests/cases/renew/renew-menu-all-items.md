---
id: renew-menu-all-items
title: '"All Items" in the menu returns to the products page'
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: Click the cart icon
    expected: 'The "Your Cart" page is displayed'
  - action: 'Open the menu and click "All Items"'
    expected: 'The "Products" page is displayed at /inventory.html'
tags:
  - regression
  - menu
  - web
target: web
priority: p3
---

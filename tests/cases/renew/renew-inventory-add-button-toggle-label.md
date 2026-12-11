---
id: renew-inventory-add-button-toggle-label
title: The Add to cart button toggles to Remove and back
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
    expected: 'The button now reads "Remove"'
  - action: 'Click "Remove" on "Sauce Labs Fleece Jacket"'
    expected: 'The button reads "Add to cart" again'
tags:
  - regression
  - inventory
  - cart
  - web
target: web
priority: p2
---

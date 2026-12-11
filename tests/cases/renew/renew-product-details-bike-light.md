---
id: renew-product-details-bike-light
title: The Bike Light details page shows its name and price
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click the name "Sauce Labs Bike Light"'
    expected: 'The details page shows "Sauce Labs Bike Light" and the price $9.99'
tags:
  - regression
  - product
  - web
target: web
priority: p2
---

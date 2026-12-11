---
id: product-details-description-shown
title: The product details page shows the product description
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click the name "Sauce Labs Onesie"'
    expected: 'The details page shows the name "Sauce Labs Onesie", a non-empty description and the price $7.99'
tags:
  - regression
  - product
  - web
target: web
priority: p2
---

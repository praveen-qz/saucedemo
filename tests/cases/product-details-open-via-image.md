---
id: product-details-open-via-image
title: Clicking a product image opens its details page
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click the image of "Sauce Labs Bolt T-Shirt"'
    expected: 'The details page for "Sauce Labs Bolt T-Shirt" opens at /inventory-item.html showing the price $15.99'
tags:
  - regression
  - product
  - web
target: web
priority: p2
---

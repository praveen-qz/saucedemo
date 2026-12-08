---
id: renew-product-details-back-to-products
title: '"Back to products" returns from the details page'
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click the "Sauce Labs Bolt T-Shirt" product name'
    expected: 'The product details page shows "Sauce Labs Bolt T-Shirt"'
  - action: 'Click "Back to products"'
    expected: 'The "Products" page is displayed at /inventory.html'
tags:
  - regression
  - product
  - web
target: web
priority: p3
---

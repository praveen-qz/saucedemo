---
id: inventory-product-images
title: Every product on the Products page has an image
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: Look at each product card
    expected: All 6 product cards show a product image
tags:
  - regression
  - inventory
  - web
target: web
priority: p2
---

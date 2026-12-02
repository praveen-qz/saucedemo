---
id: sort-products-price-ascending
title: Sorting by Price (low to high) orders products from cheapest
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Select "Price (low to high)" in the sort dropdown'
    expected: The prices from top to bottom are $7.99, $9.99, $15.99, $15.99, $29.99, $49.99
tags:
  - regression
  - inventory
  - sorting
  - web
target: web
priority: p2
---

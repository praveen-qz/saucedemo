---
id: renew-sort-products-name-ascending
title: Sorting by Name (A to Z) orders products alphabetically
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Select "Name (Z to A)" in the sort dropdown, then select "Name (A to Z)"'
    expected: 'The first product is "Sauce Labs Backpack" and the last is "Test.allTheThings() T-Shirt (Red)"'
tags:
  - regression
  - inventory
  - sorting
  - web
target: web
priority: p2
---

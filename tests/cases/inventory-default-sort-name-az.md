---
id: inventory-default-sort-name-az
title: Products are sorted by Name (A to Z) by default
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: Check the sort dropdown and the product order
    expected: 'The dropdown shows "Name (A to Z)" and products are listed alphabetically, starting with "Sauce Labs Backpack"'
tags:
  - regression
  - inventory
  - sort
  - web
target: web
priority: p2
---

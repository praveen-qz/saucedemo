---
id: sort-products-name-descending
title: Sorting by Name (Z to A) reverses the product order
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: Check the sort dropdown
    expected: 'The selected option is "Name (A to Z)"'
  - action: 'Select "Name (Z to A)" in the sort dropdown'
    expected: 'The names are "Test.allTheThings() T-Shirt (Red)", "Sauce Labs Onesie", "Sauce Labs Fleece Jacket", "Sauce Labs Bolt T-Shirt", "Sauce Labs Bike Light", "Sauce Labs Backpack"'
tags:
  - regression
  - inventory
  - sorting
  - web
target: web
priority: p2
---

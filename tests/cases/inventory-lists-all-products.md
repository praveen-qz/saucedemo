---
id: inventory-lists-all-products
title: The Products page lists all six products with prices
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: Read the product names from top to bottom
    expected: 'The names are "Sauce Labs Backpack", "Sauce Labs Bike Light", "Sauce Labs Bolt T-Shirt", "Sauce Labs Fleece Jacket", "Sauce Labs Onesie", "Test.allTheThings() T-Shirt (Red)"'
  - action: Read the product prices in the same order
    expected: The prices are $29.99, $9.99, $15.99, $49.99, $7.99, $15.99
  - action: 'Count the "Add to cart" buttons'
    expected: 'There are 6 "Add to cart" buttons, one per product'
tags:
  - smoke
  - inventory
  - web
target: web
priority: p1
---

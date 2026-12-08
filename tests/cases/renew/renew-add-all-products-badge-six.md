---
id: renew-add-all-products-badge-six
title: Adding all six products shows 6 on the cart badge
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click "Add to cart" on every product on the page'
    expected: 'The cart badge shows "6"'
  - action: Click the cart icon
    expected: 'The "Your Cart" page lists all six products'
tags:
  - regression
  - cart
  - web
target: web
priority: p2
---

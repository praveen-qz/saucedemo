---
id: renew-reset-app-state-resets-buttons
title: Reset App State clears the cart and the product buttons
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Add some products, then use Reset App State from the menu
    expected: 'Cart badge disappears and every product button reads "Add to cart" again without reloading'
tags:
  - menu
  - cart
  - web
target: web
priority: p2
---

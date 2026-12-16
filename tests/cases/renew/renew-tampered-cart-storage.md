---
id: renew-tampered-cart-storage
title: Tampered cart data in browser storage is handled
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Edit the cart data in browser storage to include a product that does not exist, then open the cart
    expected: The bad entry is ignored and the cart page still works
tags:
  - security
  - cart
  - web
target: web
priority: p3
---

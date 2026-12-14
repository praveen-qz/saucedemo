---
id: renew-checkout-with-empty-cart
title: Checkout is blocked when the cart is empty
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in with an empty cart
steps:
  - action: Open the cart and try to check out anyway
    expected: User is stopped or warned before an order can be placed
tags:
  - checkout
  - negative
  - web
target: web
priority: p1
---

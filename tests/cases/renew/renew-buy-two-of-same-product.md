---
id: renew-buy-two-of-same-product
title: A shopper can buy more than one of the same product
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Try to put two of the same product in the cart
    expected: The cart shows quantity 2 for that product and the total reflects both
tags:
  - cart
  - quantity
  - web
target: web
priority: p1
---

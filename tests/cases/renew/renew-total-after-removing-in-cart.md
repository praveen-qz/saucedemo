---
id: renew-total-after-removing-in-cart
title: Totals reflect products removed in the cart
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has three products in the cart
steps:
  - action: Remove one product in the cart, then go through to the overview
    expected: The removed product is not listed and the totals leave it out
tags:
  - checkout
  - pricing
  - web
target: web
priority: p1
---

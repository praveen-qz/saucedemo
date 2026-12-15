---
id: renew-cart-empty-state
title: An emptied cart tells the user it is empty
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has a couple of products in the cart
steps:
  - action: Remove everything from the cart
    expected: The cart shows an empty-cart message and does not offer checkout
tags:
  - cart
  - ux
  - web
target: web
priority: p2
---

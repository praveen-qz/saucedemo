---
id: renew-cart-count-announced
title: Screen readers announce the cart count
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: With a screen reader on, add a couple of products and move to the cart icon
    expected: The number of items in the cart is read out
tags:
  - accessibility
  - cart
  - web
target: web
priority: p3
---

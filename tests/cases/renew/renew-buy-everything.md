---
id: renew-buy-everything
title: A shopper can buy every product in one order
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Add every product to the cart and complete the order
    expected: Totals are correct and the confirmation page is shown
tags:
  - checkout
  - cart
  - web
target: web
priority: p2
---

---
id: renew-double-click-finish
title: Clicking Finish twice places only one order
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is on the checkout overview with a product in the cart
steps:
  - action: Click Finish twice quickly
    expected: One confirmation page is shown and nothing breaks
tags:
  - checkout
  - negative
  - web
target: web
priority: p3
---

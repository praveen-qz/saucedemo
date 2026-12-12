---
id: renew-error-user-can-place-order
title: error_user can place a simple order
persona: error_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Log in as error_user and try to buy any one product
    expected: Checkout fields accept input and the order reaches the confirmation page without errors
tags:
  - checkout
  - user-variant
  - web
target: web
priority: p1
---

---
id: renew-refresh-during-checkout
title: Refreshing in the middle of checkout does not lose the order
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has products in the cart
steps:
  - action: Start checkout and refresh the page on each step
    expected: User stays signed in, the cart is intact and the order can still be completed
tags:
  - checkout
  - session
  - web
target: web
priority: p2
---

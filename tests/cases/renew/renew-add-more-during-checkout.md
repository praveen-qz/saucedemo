---
id: renew-add-more-during-checkout
title: Products added mid-checkout show up in the order
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: Start checkout, go back to shopping, add another product and check out again
    expected: The overview lists both products and the totals include both
tags:
  - checkout
  - cart
  - web
target: web
priority: p2
---

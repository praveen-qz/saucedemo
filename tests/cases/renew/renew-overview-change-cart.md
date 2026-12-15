---
id: renew-overview-change-cart
title: A shopper can change the cart from the checkout overview
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is on the checkout overview with products in the cart
steps:
  - action: Try to remove or swap a product before finishing
    expected: There is a clear way back to the cart, and the overview reflects the change afterwards
tags:
  - checkout
  - navigation
  - web
target: web
priority: p2
---

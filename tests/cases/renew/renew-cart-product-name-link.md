---
id: renew-cart-product-name-link
title: A product name in the cart opens its details
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: Click the product name in the cart
    expected: 'That product''s details page opens'
tags:
  - cart
  - navigation
  - web
target: web
priority: p3
---

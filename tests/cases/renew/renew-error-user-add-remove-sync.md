---
id: renew-error-user-add-remove-sync
title: error_user cart buttons and badge stay in sync
persona: error_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Add several products, then remove them again from the Products page
    expected: Each button and the cart badge update correctly every time
tags:
  - cart
  - user-variant
  - web
target: web
priority: p2
---

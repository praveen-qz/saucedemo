---
id: renew-cart-count-across-tabs
title: Cart count matches across two browser tabs
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Open the shop in a second tab, add a product there, then refresh the first tab
    expected: Both tabs show the same cart count
tags:
  - cart
  - session
  - web
target: web
priority: p3
---

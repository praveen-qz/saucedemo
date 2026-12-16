---
id: renew-performance-user-checkout-speed
title: performance_glitch_user can check out without long waits
persona: performance_glitch_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Buy one product from start to finish
    expected: Each step responds within a few seconds
tags:
  - performance
  - checkout
  - user-variant
  - web
target: web
priority: p2
---

---
id: renew-performance-user-load-time
title: performance_glitch_user reaches the Products page in reasonable time
persona: performance_glitch_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Log in as performance_glitch_user
    expected: Products page shows up within about 5 seconds
tags:
  - login
  - performance
  - web
target: web
priority: p2
---

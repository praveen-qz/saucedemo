---
id: renew-no-console-errors
title: Normal shopping produces no JavaScript errors
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: With the browser console open, buy one product from login to confirmation
    expected: No errors appear in the console
tags:
  - quality
  - console
  - web
target: web
priority: p2
---

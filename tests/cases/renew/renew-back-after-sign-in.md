---
id: renew-back-after-sign-in
title: Pressing back right after signing in
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Sign in, then press the browser back button
    expected: User is not left on a working login form while still signed in, and forward returns to Products
tags:
  - login
  - navigation
  - web
target: web
priority: p3
---

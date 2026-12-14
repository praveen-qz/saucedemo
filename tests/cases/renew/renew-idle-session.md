---
id: renew-idle-session
title: Coming back after being idle for a while
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in with products in the cart
steps:
  - action: Leave the site untouched for 15 minutes or so, then carry on shopping
    expected: User is either still signed in or asked to sign in again; no broken or blank pages
tags:
  - session
  - web
target: web
priority: p3
---

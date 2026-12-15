---
id: renew-cookies-cleared
title: Clearing site cookies while signed in
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in with products in the cart
steps:
  - action: Clear the site cookies, then click around the store
    expected: User is sent to sign in, and after signing in the store works normally
tags:
  - session
  - web
target: web
priority: p3
---

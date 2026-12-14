---
id: renew-cart-after-browser-restart
title: Cart after closing and reopening the browser
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in with products in the cart
steps:
  - action: Close the browser completely, reopen it and go to the store
    expected: Either the cart is still there after signing in, or the user is signed out cleanly with no leftover state
tags:
  - cart
  - session
  - web
target: web
priority: p3
---

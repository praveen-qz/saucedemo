---
id: renew-about-and-back
title: Returning to the store after visiting About
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in with products in the cart
steps:
  - action: Open About from the menu, then use the browser back button
    expected: User is back in the store, still signed in, with the cart unchanged
tags:
  - menu
  - navigation
  - web
target: web
priority: p3
---

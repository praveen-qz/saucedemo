---
id: renew-focus-visible
title: Keyboard focus is always visible
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Tab through the Products page and the cart
    expected: It is always clear which element has focus
tags:
  - accessibility
  - web
target: web
priority: p3
---

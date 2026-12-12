---
id: renew-back-button-after-order
title: Browser back after finishing an order does not reopen it
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has just completed an order
steps:
  - action: Press the browser back button a few times
    expected: The user cannot finish the same order again and the cart stays empty
tags:
  - checkout
  - navigation
  - web
target: web
priority: p2
---

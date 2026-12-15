---
id: renew-sort-keeps-cart-buttons
title: Re-sorting keeps the Remove buttons on added products
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Add a few products, then change the sort order a couple of times
    expected: 'The added products still show "Remove" and the badge count does not change'
tags:
  - sort
  - cart
  - web
target: web
priority: p2
---

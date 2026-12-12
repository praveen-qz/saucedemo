---
id: renew-price-consistent-everywhere
title: 'A product''s price is the same on every page'
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Pick any product and follow its price from the list to its details, the cart and the checkout overview
    expected: The price never changes
tags:
  - pricing
  - web
target: web
priority: p1
---

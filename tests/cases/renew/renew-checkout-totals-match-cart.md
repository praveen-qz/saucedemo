---
id: renew-checkout-totals-match-cart
title: Checkout totals add up for a mixed cart
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Add a few products with different prices to the cart
    expected: Cart badge matches the number of products added
  - action: Go through checkout up to the overview
    expected: Item total equals the sum of the cart prices, tax is about 8% of it, and Total = Item total + Tax
tags:
  - checkout
  - pricing
  - web
target: web
priority: p0
---

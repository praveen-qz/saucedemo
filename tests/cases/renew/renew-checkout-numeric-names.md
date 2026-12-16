---
id: renew-checkout-numeric-names
title: Names made only of digits are rejected
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: Use numbers only for first and last name and continue
    expected: A validation message asks for a real name
tags:
  - checkout
  - validation
  - negative
  - web
target: web
priority: p2
---

---
id: renew-checkout-blank-looking-names
title: Checkout rejects names that are only spaces
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: On the information step, fill the name fields with spaces only and continue
    expected: A validation error is shown instead of moving to the overview
tags:
  - checkout
  - validation
  - negative
  - web
target: web
priority: p2
---

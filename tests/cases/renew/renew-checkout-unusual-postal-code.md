---
id: renew-checkout-unusual-postal-code
title: An unusually long or odd postal code is handled
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: Enter a very long postal code full of symbols and continue
    expected: Either it is accepted or a clear validation message is shown; the page does not break
tags:
  - checkout
  - validation
  - web
target: web
priority: p3
---

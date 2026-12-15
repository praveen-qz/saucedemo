---
id: renew-checkout-info-after-cancel
title: Checkout information after cancelling and starting again
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: Fill in the information step, cancel, then start checkout again
    expected: 'The form behaves predictably: either the details are kept or the fields are cleanly empty'
tags:
  - checkout
  - ux
  - web
target: web
priority: p3
---

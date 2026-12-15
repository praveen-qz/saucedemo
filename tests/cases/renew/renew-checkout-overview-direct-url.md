---
id: renew-checkout-overview-direct-url
title: The checkout overview cannot be reached by skipping the information step
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: Go straight to the checkout overview URL without filling in your details
    expected: User is sent back to the information step
tags:
  - checkout
  - security
  - web
target: web
priority: p1
---

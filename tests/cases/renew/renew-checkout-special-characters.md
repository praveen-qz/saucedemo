---
id: renew-checkout-special-characters
title: Checkout accepts names with accents and apostrophes
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: 'Check out using names like O''Brien or José and a postcode with letters'
    expected: The overview opens and the order can be finished
tags:
  - checkout
  - i18n
  - web
target: web
priority: p3
---

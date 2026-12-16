---
id: renew-checkout-emoji-input
title: Emoji in checkout fields are handled
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: Put emoji in the name fields and continue
    expected: 'Nothing breaks: the order either proceeds or a clear message explains what is allowed'
tags:
  - checkout
  - i18n
  - web
target: web
priority: p3
---

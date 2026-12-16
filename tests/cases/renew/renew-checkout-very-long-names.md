---
id: renew-checkout-very-long-names
title: Very long names on the checkout form
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: Enter a first and last name a few hundred characters long and continue
    expected: Either a length limit message is shown, or the order continues without breaking the layout
tags:
  - checkout
  - validation
  - web
target: web
priority: p3
---

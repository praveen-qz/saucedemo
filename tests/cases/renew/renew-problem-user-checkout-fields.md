---
id: renew-problem-user-checkout-fields
title: problem_user checkout fields keep what was typed
persona: problem_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has one product in the cart
steps:
  - action: Fill in first name, last name and postcode on the information step
    expected: Each field shows exactly what was typed into it and the user can continue
tags:
  - checkout
  - user-variant
  - web
target: web
priority: p1
---

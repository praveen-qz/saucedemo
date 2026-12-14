---
id: renew-confirmation-without-order
title: The order confirmation page cannot be reached without an order
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in with an empty cart
steps:
  - action: Go straight to the order confirmation page by URL
    expected: 'User is not shown a "Thank you for your order" message for an order that was never placed'
tags:
  - checkout
  - security
  - web
target: web
priority: p1
---

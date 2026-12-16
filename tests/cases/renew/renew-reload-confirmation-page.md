---
id: renew-reload-confirmation-page
title: Reloading the order confirmation page
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User has just completed an order
steps:
  - action: Refresh the confirmation page a few times
    expected: No duplicate order is created and the page still makes sense
tags:
  - checkout
  - session
  - web
target: web
priority: p3
---

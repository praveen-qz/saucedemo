---
id: renew-error-message-wording
title: Error messages are clear and consistent
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Trigger each login and checkout error
    expected: Messages use the same tone and tell the user how to fix the problem
tags:
  - content
  - ux
  - web
target: web
priority: p3
---

---
id: renew-login-odd-input
title: Login copes with odd input
persona: anonymous
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Try signing in with quotes, angle brackets or script-like text in the fields
    expected: A normal error is shown and nothing unexpected happens on the page
tags:
  - login
  - security
  - negative
  - web
target: web
priority: p2
---

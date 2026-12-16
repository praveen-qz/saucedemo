---
id: renew-login-pasted-credentials
title: Pasted credentials work
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Copy the username and password from somewhere else and paste them into the form
    expected: User signs in the same as when typing
tags:
  - login
  - web
target: web
priority: p3
---

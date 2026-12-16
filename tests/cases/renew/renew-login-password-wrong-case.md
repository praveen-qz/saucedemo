---
id: renew-login-password-wrong-case
title: The password is case-sensitive
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Sign in with the right username and the password in capitals
    expected: Sign-in is refused with a clear error
tags:
  - login
  - security
  - negative
  - web
target: web
priority: p2
---

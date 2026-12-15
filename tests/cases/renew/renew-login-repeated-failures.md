---
id: renew-login-repeated-failures
title: Many failed logins followed by a correct one
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Fail to sign in several times in a row, then use the right password
    expected: User is either signed in or told clearly that the account is temporarily blocked
tags:
  - login
  - security
  - web
target: web
priority: p2
---

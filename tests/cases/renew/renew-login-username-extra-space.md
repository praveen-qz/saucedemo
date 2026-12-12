---
id: renew-login-username-extra-space
title: Login handles a stray space in the username sensibly
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Sign in with a valid username that has an extra space at the end
    expected: Either the space is ignored and the user is signed in, or a clear error explains why not
tags:
  - login
  - validation
  - web
target: web
priority: p3
---

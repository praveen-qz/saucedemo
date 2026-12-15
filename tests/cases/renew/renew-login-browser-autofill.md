---
id: renew-login-browser-autofill
title: Signing in with browser-saved credentials
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Browser has the standard_user credentials saved
steps:
  - action: Let the browser autofill the login form and submit
    expected: User is signed in exactly as when typing the credentials
tags:
  - login
  - web
target: web
priority: p3
---

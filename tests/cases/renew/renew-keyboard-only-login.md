---
id: renew-keyboard-only-login
title: A user can sign in with the keyboard alone
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Sign in without using the mouse
    expected: Tab reaches each field in order, Enter submits, and the Products page opens
tags:
  - login
  - accessibility
  - web
target: web
priority: p2
---

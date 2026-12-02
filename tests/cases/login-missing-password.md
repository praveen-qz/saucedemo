---
id: login-missing-password
title: Signing in without a password shows a required error
persona: guest
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Enter username "standard_user", leave Password empty, then click Login'
    expected: 'The error "Epic sadface: Password is required" is visible and the user stays on the login page'
tags:
  - regression
  - login
  - negative
  - web
target: web
priority: p2
---

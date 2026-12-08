---
id: renew-login-error-dismiss
title: The login error message can be dismissed
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: Click Login with both fields empty
    expected: 'The error "Epic sadface: Username is required" is visible'
  - action: Click the X button on the error message
    expected: The error message is no longer visible and the user stays on the login page
tags:
  - regression
  - login
  - negative
  - web
target: web
priority: p3
---

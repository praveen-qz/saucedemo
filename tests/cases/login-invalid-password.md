---
id: login-invalid-password
title: Signing in with a wrong password shows an error
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Enter username "standard_user" and password "wrong_password", then click Login'
    expected: 'The error "Epic sadface: Username and password do not match any user in this service" is visible and the user stays on the login page'
tags:
  - regression
  - login
  - negative
  - web
target: web
priority: p1
---

---
id: login-missing-username
title: Signing in without a username shows a required error
persona: guest
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Leave Username empty, enter password "secret_sauce", then click Login'
    expected: 'The error "Epic sadface: Username is required" is visible and the user stays on the login page'
tags:
  - regression
  - login
  - negative
  - web
target: web
priority: p2
---

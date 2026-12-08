---
id: renew-login-invalid-username
title: An unknown username cannot sign in
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Enter username "unknown_user" and password "secret_sauce", then click Login'
    expected: 'The error "Epic sadface: Username and password do not match any user in this service" is visible and the user stays on the login page'
tags:
  - regression
  - login
  - negative
  - web
target: web
priority: p1
---

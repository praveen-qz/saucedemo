---
id: login-locked-out-user
title: A locked out user cannot sign in
persona: locked_out_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Enter username "locked_out_user" and password "secret_sauce", then click Login'
    expected: 'The error "Epic sadface: Sorry, this user has been locked out." is visible and the user stays on the login page'
tags:
  - regression
  - login
  - negative
  - web
target: web
priority: p1
---

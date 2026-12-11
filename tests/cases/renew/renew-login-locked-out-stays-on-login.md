---
id: renew-login-locked-out-stays-on-login
title: A locked-out user stays on the login page
persona: locked_out_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Enter username "locked_out_user" and password "secret_sauce", then click Login'
    expected: The URL is still the login page and the Products page is not shown
tags:
  - regression
  - login
  - negative
  - web
target: web
priority: p2
---

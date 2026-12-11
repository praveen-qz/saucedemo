---
id: login-password-masked
title: The password field hides what is typed
persona: anonymous
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Type "secret_sauce" into the Password field'
    expected: The characters are masked (the field is of type password)
tags:
  - regression
  - login
  - security
  - web
target: web
priority: p2
---

---
id: login-both-fields-empty
title: Submitting the login form with both fields empty asks for a username
persona: anonymous
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: Leave Username and Password empty and click Login
    expected: 'The error "Epic sadface: Username is required" is shown'
tags:
  - regression
  - login
  - negative
  - web
target: web
priority: p1
---

---
id: login-error-user
title: The error_user can sign in and sees the product list
persona: error_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Enter username "error_user" and password "secret_sauce", then click Login'
    expected: 'The "Products" page is displayed at /inventory.html with 6 products'
tags:
  - regression
  - login
  - web
target: web
priority: p2
---

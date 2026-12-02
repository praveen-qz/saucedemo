---
id: login-valid-credentials
title: Signing in with valid credentials opens the Products page
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Enter username "standard_user" and password "secret_sauce", then click Login'
    expected: 'The "Products" page is displayed at /inventory.html with the product list visible'
tags:
  - smoke
  - login
  - web
target: web
priority: p0
---

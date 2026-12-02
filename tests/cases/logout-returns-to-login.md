---
id: logout-returns-to-login
title: Logging out returns the user to the login page
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: Open the burger menu at the top left
    expected: 'The "Logout" link is visible'
  - action: 'Click "Logout"'
    expected: The login page is displayed with the Login button visible
tags:
  - smoke
  - login
  - web
target: web
priority: p1
---

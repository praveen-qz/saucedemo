---
id: renew-footer-copyright
title: The footer shows the Sauce Labs copyright notice
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: Scroll to the footer
    expected: 'It contains "Sauce Labs. All Rights Reserved."'
tags:
  - regression
  - footer
  - web
target: web
priority: p3
---

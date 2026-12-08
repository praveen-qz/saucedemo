---
id: renew-menu-open-close
title: The side menu opens and closes
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: Click the menu (hamburger) button
    expected: 'The menu shows "All Items", "About", "Logout" and "Reset App State"'
  - action: Click the X button in the menu
    expected: The menu is closed
tags:
  - regression
  - menu
  - web
target: web
priority: p3
---

---
id: renew-menu-logout-from-details
title: Logging out from a product details page returns to the login page
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Open "Sauce Labs Backpack"'
    expected: Its details page is displayed
  - action: 'Open the menu and click "Logout"'
    expected: The login page is displayed with empty Username and Password fields
tags:
  - regression
  - menu
  - login
  - web
target: web
priority: p2
---

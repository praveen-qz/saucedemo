---
id: logout-blocks-inventory-access
title: After logging out, the Products page cannot be opened directly
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Open the menu and click "Logout"'
    expected: The login page is displayed
  - action: Navigate directly to /inventory.html
    expected: 'The login page shows "Epic sadface: You can only access ''/inventory.html'' when you are logged in."'
tags:
  - regression
  - login
  - security
  - web
target: web
priority: p1
---

---
id: inventory-requires-login
title: A signed out user cannot open the Products page directly
persona: guest
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open /inventory.html directly in the browser
    expected: 'The login page is displayed with the error "Epic sadface: You can only access ''/inventory.html'' when you are logged in."'
tags:
  - regression
  - login
  - negative
  - web
target: web
priority: p1
---

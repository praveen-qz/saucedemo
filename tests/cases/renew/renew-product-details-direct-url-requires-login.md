---
id: renew-product-details-direct-url-requires-login
title: A product details URL cannot be opened without signing in
persona: anonymous
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Navigate directly to /inventory-item.html?id=4
    expected: 'The login page shows "Epic sadface: You can only access ''/inventory-item.html'' when you are logged in."'
tags:
  - regression
  - product
  - security
  - web
target: web
priority: p1
---

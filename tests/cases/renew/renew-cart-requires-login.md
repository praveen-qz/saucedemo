---
id: renew-cart-requires-login
title: The cart page cannot be opened without signing in
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out (fresh browser session)
steps:
  - action: Open BASE_URL/cart.html directly
    expected: 'The login page is shown with the error "Epic sadface: You can only access ''/cart.html'' when you are logged in."'
tags:
  - regression
  - cart
  - negative
  - security
  - web
target: web
priority: p1
---

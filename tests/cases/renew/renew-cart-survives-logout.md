---
id: renew-cart-survives-logout
title: Cart is kept when the user logs out and back in
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in with an empty cart
steps:
  - action: Add a couple of products, then log out
    expected: Login page is shown
  - action: Log back in as the same user
    expected: The products added earlier are still in the cart
tags:
  - cart
  - session
  - web
target: web
priority: p1
---

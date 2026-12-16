---
id: renew-rapid-add-to-cart
title: Clicking Add to cart rapidly leaves a consistent state
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: 'Click a product''s Add to cart button many times very quickly'
    expected: The button label and the cart badge agree with each other at the end
tags:
  - cart
  - negative
  - web
target: web
priority: p2
---

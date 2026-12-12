---
id: renew-problem-user-product-images
title: problem_user sees the right image for each product
persona: problem_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Log in as problem_user and look over the product list
    expected: Every product shows its own image, not the same placeholder for all
tags:
  - inventory
  - user-variant
  - web
target: web
priority: p2
---

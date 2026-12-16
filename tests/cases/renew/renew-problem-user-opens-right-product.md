---
id: renew-problem-user-opens-right-product
title: problem_user opens the product they clicked
persona: problem_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Log in as problem_user and open a few different products from the list
    expected: Each details page shows the product that was clicked
tags:
  - product
  - user-variant
  - web
target: web
priority: p1
---

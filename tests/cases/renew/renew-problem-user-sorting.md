---
id: renew-problem-user-sorting
title: Sorting works for problem_user
persona: problem_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Log in as problem_user and try a couple of different sort options
    expected: The product list reorders to match each choice
tags:
  - sort
  - user-variant
  - web
target: web
priority: p2
---

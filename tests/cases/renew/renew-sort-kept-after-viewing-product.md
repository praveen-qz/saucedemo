---
id: renew-sort-kept-after-viewing-product
title: Chosen sort order is kept after looking at a product
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Sort products by price, open one of them, then go back
    expected: The list is still sorted the way the user chose
tags:
  - sort
  - navigation
  - web
target: web
priority: p3
---

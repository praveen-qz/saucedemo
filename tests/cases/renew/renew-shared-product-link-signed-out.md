---
id: renew-shared-product-link-signed-out
title: Opening a shared product link while signed out
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed out
steps:
  - action: Open a product link someone sent, then sign in
    expected: User is asked to sign in and then ends up somewhere sensible, ideally on that product
tags:
  - navigation
  - session
  - web
target: web
priority: p3
---

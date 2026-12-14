---
id: renew-product-page-unknown-id
title: A product page for an unknown product is handled gracefully
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Open a product page using an id that does not exist
    expected: A clear not-found message is shown and the user can get back to Products
tags:
  - product
  - negative
  - web
target: web
priority: p3
---

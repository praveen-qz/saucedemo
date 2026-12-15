---
id: renew-images-alt-text
title: Product images have descriptive alt text
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Inspect the product images on the list and details pages
    expected: Each image has alt text that names the product
tags:
  - accessibility
  - web
target: web
priority: p3
---

---
id: renew-product-text-quality
title: Product names and descriptions read like real copy
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Read through every product name and description
    expected: No placeholder text, typos or code-like strings appear
tags:
  - content
  - web
target: web
priority: p3
---

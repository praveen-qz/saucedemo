---
id: renew-page-titles
title: Each page has a meaningful browser tab title
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Go through login, products, a product page, cart and checkout, watching the tab title
    expected: The title changes to describe each page
tags:
  - accessibility
  - seo
  - web
target: web
priority: p3
---

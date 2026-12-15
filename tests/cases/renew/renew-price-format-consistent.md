---
id: renew-price-format-consistent
title: Prices are formatted the same way everywhere
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Look at prices on the list, details, cart and overview pages
    expected: Every price shows a $ sign and exactly two decimals
tags:
  - pricing
  - content
  - web
target: web
priority: p3
---

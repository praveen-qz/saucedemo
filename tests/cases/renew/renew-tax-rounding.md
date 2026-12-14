---
id: renew-tax-rounding
title: Tax is rounded correctly to the cent
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Try a few different cart combinations and check the overview each time
    expected: Tax is 8% of the item total rounded to the nearest cent, and Total adds up exactly
tags:
  - checkout
  - pricing
  - web
target: web
priority: p2
---

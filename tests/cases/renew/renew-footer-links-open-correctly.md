---
id: renew-footer-links-open-correctly
title: Footer social links open the right pages
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Click each social link in the footer
    expected: Each opens the matching Sauce Labs page in a new tab and the store stays open
tags:
  - footer
  - web
target: web
priority: p3
---

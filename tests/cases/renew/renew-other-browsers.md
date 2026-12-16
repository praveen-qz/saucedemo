---
id: renew-other-browsers
title: Shopping works the same in other browsers
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Buy one product in Firefox and in Safari or Edge
    expected: Everything looks and works as it does in Chrome
tags:
  - compatibility
  - web
target: web
priority: p2
---

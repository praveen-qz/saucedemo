---
id: renew-zoom-200-percent
title: The store is usable at 200% zoom
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Zoom the browser to 200% and go through login, cart and checkout
    expected: All content and buttons stay reachable without sideways scrolling
tags:
  - accessibility
  - responsive
  - web
target: web
priority: p3
---

---
id: renew-javascript-disabled
title: Visiting with JavaScript turned off
persona: anonymous
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - JavaScript is disabled in the browser
steps:
  - action: Open the site
    expected: A message explains that JavaScript is needed, instead of a blank page
tags:
  - compatibility
  - web
target: web
priority: p3
---

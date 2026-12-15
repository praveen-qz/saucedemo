---
id: renew-links-no-error-pages
title: No link or button on the Products page leads to an error
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Click every link and button on the Products page and its menu
    expected: Nothing leads to a 404, a blank page or a crash
tags:
  - navigation
  - smoke
  - web
target: web
priority: p2
---

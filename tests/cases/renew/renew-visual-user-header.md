---
id: renew-visual-user-header
title: visual_user header looks normal
persona: visual_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Log in as visual_user and look at the page header
    expected: Menu button, logo and cart icon are where they are for standard_user
tags:
  - visual
  - user-variant
  - web
target: web
priority: p3
---

---
id: renew-visual-user-matches-standard
title: visual_user sees the same Products page as standard_user
persona: visual_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Compare the Products page for visual_user with standard_user
    expected: Layout, images, names, prices and buttons look the same
tags:
  - inventory
  - visual
  - user-variant
  - web
target: web
priority: p2
---

---
id: renew-back-keeps-scroll-position
title: Returning from a product keeps the list scroll position
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Scroll down, open a product near the bottom, then go back
    expected: The list is roughly where the user left it, not back at the top
tags:
  - navigation
  - ux
  - web
target: web
priority: p3
---

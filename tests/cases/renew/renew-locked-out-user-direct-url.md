---
id: renew-locked-out-user-direct-url
title: A locked-out user cannot reach the store by URL
persona: locked_out_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: After the locked-out login attempt fails, go straight to the Products page URL
    expected: User is still kept out and sent back to the login page
tags:
  - login
  - security
  - web
target: web
priority: p2
---

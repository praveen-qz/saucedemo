---
id: renew-session-cookie-flags
title: The sign-in cookie is protected
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in
steps:
  - action: Look at the cookies the site sets after signing in
    expected: The session cookie is marked Secure and cannot be read or changed by page scripts
tags:
  - security
  - session
  - web
target: web
priority: p2
---

---
id: renew-logout-other-tab
title: Logging out in one tab affects other open tabs
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - User is signed in with the store open in two tabs
steps:
  - action: Log out in one tab, then try to add a product or check out in the other
    expected: The other tab sends the user to sign in instead of carrying on
tags:
  - session
  - security
  - web
target: web
priority: p2
---

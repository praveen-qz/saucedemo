---
id: renew-http-redirects-to-https
title: Plain http is redirected to https
persona: anonymous
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: 'Open the site using http:// instead of https://'
    expected: The browser ends up on the https version of the page
tags:
  - security
  - web
target: web
priority: p2
---

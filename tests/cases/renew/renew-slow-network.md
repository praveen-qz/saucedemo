---
id: renew-slow-network
title: Shopping works on a slow connection
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
steps:
  - action: Throttle the network to a slow mobile speed and buy one product
    expected: Pages load eventually, nothing is added twice, and the order completes
tags:
  - performance
  - network
  - web
target: web
priority: p3
---

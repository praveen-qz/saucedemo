---
id: vague-missing-postcode
title: The postcode is needed at checkout
target: web
priority: p2
tags: [vague]
preconditions:
  - The user has a backpack in the cart and is on the checkout information page
steps:
  - action: Continue without a postcode
    expected: The error for the missing postcode is shown
---

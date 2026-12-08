---
id: renew-menu-about-link
title: '"About" in the menu links to the Sauce Labs site'
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: Open the menu
    expected: 'The "About" link is visible'
  - action: 'Check the "About" link target'
    expected: 'It points to https://saucelabs.com/'
tags:
  - regression
  - menu
  - web
target: web
priority: p3
---

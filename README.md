# Cartoticus projects

The hub page that links to all my public sites and apps: https://cartoticus.github.io/

Plain HTML with no build step.

## Add a project

1. Save a screenshot, 880 x 550, as `shots/<repo>.jpg`.
2. Add a line to a group in the `groups` list in `index.html`.

## Install as an app

The page can be installed on a phone or computer (`manifest.webmanifest`, `sw.js`, `icons/`).

The app and its service worker cover only `/index.html`, not `/`. Every project shares this address, so a wider scope would take over the other sites and stop them being installed as their own apps.

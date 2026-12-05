# VIA with Womier SK75 definitions

**Open the app: <https://via-sk75.github.io/>**

This is a fork of [the-via/app](https://github.com/the-via/app) (GPL-3.0) that
ships definitions for the **Womier SK75**, wired and on the 2.4G dongle, so the
keyboard works without loading a JSON in the Design tab. Everything else is
upstream VIA, and every build pulls in the current upstream keyboard list.

| Mode | USB ID | Definition |
|---|---|---|
| Wired (USB) | `320F:5055` | [`sk75/definitions/womier_sk75_usb.json`](sk75/definitions/womier_sk75_usb.json) |
| 2.4G dongle | `320F:5088` | [`sk75/definitions/womier_sk75_2.4g.json`](sk75/definitions/womier_sk75_2.4g.json) |

Bluetooth is not covered: browsers cannot open a BLE keyboard over WebHID.

**Conflicts with upstream.** Upstream VIA assigns `320F:5088` to the GMMK
Numpad, so this mirror shows any `320F:5088` device as the SK75 2.4G. The
Wobkey Rainy75 also uses `320F:5055`, so it appears as an SK75 here.
[`scripts/add-sk75-definitions.mjs`](scripts/add-sk75-definitions.mjs) logs every
upstream definition it replaces during the build.

### Changes from upstream

* `sk75/definitions/`: the two VIA v3 definitions.
* `scripts/add-sk75-definitions.mjs`, run by `build:kbs` and `dev`: copies them
  into `via-keyboards` and removes upstream definitions with the same IDs.
* `.github/workflows/pages.yml` deploys to GitHub Pages, and
  `.github/workflows/cloudflare.yml` deploys to Cloudflare Pages (run by hand).
  These replace upstream's Cloudflare workflow.
* The page title reads "VIA (SK75 mirror)".
* Cloudflare Web Analytics in `index.html` counts page views.

### Privacy

The site uses [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/)
to count visits. It sets no cookies and does not track visitors across sites. It
sees only the page address, referrer, browser, country and page load timing. Nothing
about your keyboard, keymap or macros is sent. Everything else runs in your
browser, and the app talks to the keyboard directly over WebHID.

### Build locally

    bun install
    bun run build
    bun run preview

WebHID needs Chrome, Edge or Opera, and a page served over HTTPS or from
`localhost`.

### Deploy

**GitHub Pages:** the site is built from `main` of
[via-sk75/via-sk75.github.io](https://github.com/via-sk75/via-sk75.github.io),
with *Settings → Pages → Source* set to **GitHub Actions**. The workflow runs on
every push to `main`, once a week (to pick up new upstream keyboards), and when
run by hand. It also copies `index.html` to `404.html`, so links such as
`https://via-sk75.github.io/settings` open the app.

**Cloudflare Pages:** either run the *Deploy to Cloudflare Pages* workflow,
which needs the secrets listed in it, or connect the repository in the
Cloudflare dashboard with build command
`bun install && bun run refresh-kbs && bun run build`, output directory `dist`,
and environment variable `NODE_VERSION=22`.

### Keeping up with upstream

`upstream` is [the-via/app](https://github.com/the-via/app):

    git remote add upstream https://github.com/the-via/app.git   # once
    git fetch upstream
    git merge upstream/main
    git push

The SK75 changes touch only `index.html`, `package.json` and the workflows, so
conflicts are rare. New upstream keyboards need no merge: every build fetches
the current keyboard list.

---

# [VIA Web Application](https://usevia.app) - Your keyboards best friend

![android-chrome-192x192](https://user-images.githubusercontent.com/1714072/222621960-ddfb8ee6-a486-4c66-8852-b204ba7c807b.png)

[![Azure Static Web Apps CI/CD](https://github.com/the-via/app/actions/workflows/azure.yml/badge.svg)](https://github.com/the-via/app/actions/workflows/azure.yml)

VIA is a powerful, open-source web-based interface for configuring your [QMK](https://qmk.fm)-powered mechanical keyboard. It allows you to customize your keymaps, create macros, and adjust RGB settings (if it has RGB) on the fly, without needing to recompile your keyboard's firmware. This makes keyboard customization easier and more accessible for everyone.

## Getting VIA to support your keyboard

Are you a keyboard maker or a developer interested in adding support for your keyboard? We welcome contributions to the VIA project!

1. The source code of the keyboard **has to be merged** in [QMK Firmware Repositories](https://github.com/qmk/qmk_firmware) Master branch.
2. Your `keymaps/via` keymap **has to be merged** in [VIA's QMK Userspace Repository](https://github.com/the-via/qmk_userspace_via) Main branch.
3. Create a definition in JSON format for your keyboard and submit it as a pull request to [VIA's Keyboards Repository](https://github.com/the-via/keyboards) Master branch.

Please follow our [Specification documentation](https://www.caniusevia.com/docs/specification) carefully to ensure your pull request is smoothly reviewed and merged.

## Local development setup

Start by cloning [`the-via/keyboards`](github.com/the-via/keyboards) then install dependencies with `npm install` and finally `npm run build`. You should see
the output folder `dist`. This should be copied or symlinked to our repo's `public/definitions` folder.

```bash
# Inside the-via/app
public/definitions -> ../../keyboards/dist
```

### Useful commands

#### `npm run dev`

Runs the app in the development mode.
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

The page will reload if you make edits.
You will also see any lint errors in the console.

#### `npm run build`

Builds a static copy of your site to the `build/` folder.
Your app is ready to be deployed!

#### `npm run test`

Launches the application test runner.
Run with the `--watch` flag (`npm test -- --watch`) to run in interactive watch mode.

---

This project is tested with [BrowserStack](https://www.browserstack.com/).

## Looking for an offline app?

@cebby2420 has kindly made a desktop app that does so.

You can find it at [https://github.com/cebby2420/via-desktop](https://github.com/cebby2420/via-desktop).

**NOTE: This project has no official affiliation with VIA, and we cannot provide support for it.**

## Facing Issues?

If you encounter any issues or bugs while using the [VIA web application](https://usevia.app), please report them by opening an issue in the [Issues section](https://github.com/the-via/app/issues). This will help us to track down and resolve problems, and improve the VIA experience for everyone.

Before reporting, please make sure to check if an issue has already been reported. Thank you!

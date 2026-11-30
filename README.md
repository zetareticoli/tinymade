# tinymade — landing page

Static landing page for **tinymade**, a small software design studio. Plain HTML, CSS and a few lines of JavaScript: no build step, no dependencies, no third-party requests.

```
index.html
assets/
  css/styles.css
  js/main.js
  fonts/Satoshi-Variable.woff2
  fonts/Unbounded-Regular.woff2
  fonts/Manrope-Variable.woff2
  img/logo.svg
  img/favicon.svg
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Publish with GitHub Pages

1. Push this folder to a repository.
2. In **Settings → Pages**, set *Source* to **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. To use `tinymade.tech`, add the domain under **Custom domain** and point the DNS to GitHub Pages.

## Before going live

- **Email signups:** set `data-endpoint` on the form in `index.html` to your list provider's form URL (Kit, Formspree, Buttondown…). Without it the form only simulates a successful signup.
- **Links:** update the email address, LinkedIn and X URLs in the header.
- **Privacy policy:** the signup links to `privacy.html`, which still needs to be written.
- **Social preview:** export a 1200×630 image to `assets/img/og-image.png` and uncomment the `og:image` tag.

## The light switch

The switch after "switched on" is a real `button` with `role="switch"`. The page loads with it on (knob at the top). Clicking it (or pressing Space/Enter) toggles `aria-checked`. CSS handles the three states: off, hover (pointer devices only) and on (black track, orange knob). Turning it off removes `is-on` from `<html>` and the whole layout fades to dark mode (variables under *Dark mode* in `styles.css`); turning it back on restores the light layout.

## Fonts and licences

- **Satoshi** (body text): Indian Type Foundry, self-hosted from `assets/fonts`. Free for personal and commercial use under the Fontshare licence: <https://www.fontshare.com/terms>.
- **Unbounded** (tagline) and **Manrope** (navigation, footer): SIL Open Font License, self-hosted as Latin subsets (licences in `assets/fonts/OFL-*.txt`). No requests go to Google Fonts, which keeps the page GDPR-friendly.
- The **logo** is outlined artwork based on Unbounded Bold, with a custom switch "i" and "y".

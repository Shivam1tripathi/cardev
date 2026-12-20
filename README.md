# Shivam Tripathi · Profile card

A responsive page for AveFold’s Software Engineer assignment. It introduces Shivam, lists React.js, Node.js and TypeScript, and lets visitors switch themes, view his profiles, email him, copy his address or download his résumé.

## Open it

Double-click [index.html](index.html) in a current browser. Keep `index.html`, `styles.css` and `script.js` together in the same folder. No package installation, build step or internet connection is needed to view it.

For a local server, open PowerShell in this folder and run `python -m http.server 8000 --bind 127.0.0.1`. Visit [the local page](http://127.0.0.1:8000/) and press Ctrl+C in PowerShell to stop the server. This option requires Python.

## What to try

- Switch between day and night using the moon or sun. The sky, mountains and lake change with the card.
- Choose **Copy email**. When copying succeeds, the button and a short message confirm it. If the browser blocks access, select the address manually. Escape or Close returns focus to the button.
- **Contact me** asks the device to compose an email to Shivam. No message is sent by the page.
- **Résumé** downloads Shivam’s PDF. The three icons open his GitHub profile, LinkedIn profile and personal portfolio in new tabs.

## Files and design

- `index.html` contains the profile markup, inline SVG illustrations and Shivam’s embedded résumé.
- `styles.css` defines both themes, responsive layouts, focus indicators and motion preferences.
- `script.js` restores the theme before first paint and connects the profile settings, links, download and clipboard actions after the markup loads.
- `TESTING.md` records the test matrix, issues, fixes, retests and remaining checks.
- `README.md` explains how to use and adapt the card.

The landscape doubles as an indicator of the active theme. The round portrait has a fixed frame, so replacing the artwork cannot stretch the layout. CSS Grid and Flexbox handle the layout. Container queries adjust the skills and actions using the available space inside the card.

CSS uses the system color scheme by default. A short script reads a valid saved preference before the first paint. A manual selection overrides system changes. If storage throws, the theme still works for the current page. The only value saved by the app is `st-profile-theme`.

The page uses native links and buttons, visible keyboard focus, a labeled theme button with `aria-pressed`, live copy feedback, a selectable fallback and reduced-motion styles. The identity and skills remain readable without JavaScript. There are no trackers or remote fonts.

## Updating the profile

1. Edit the title, description, heading, role, initials, bio and skill list directly in the HTML. Static content remains readable when scripting is disabled.
2. Search for `const profile` in `script.js`. Change the email and three HTTPS URLs. Empty strings hide those actions. The simple email check handles common addresses and does not check mailbox ownership.
3. Use `photo: "illustration"` for the supplied artwork, `photo: ""` for initials, or a photo path such as `"assets/profile.webp"`. A missing or unreadable photo leaves the initials visible. Use an image data URL if you prefer to avoid an extra asset file.
4. To update the résumé, replace the contents of `<template id="pdf">` in `index.html` with the new PDF’s Base64 text. Update the download filename on the résumé link if needed. Removing the entire template removes the file and hides the download. The embedded copy lets browsers download the PDF even when opening the page directly.

## Verification and limits

The [test log](TESTING.md) covers both themes, browser layouts, keyboard controls, touch emulation, storage, clipboard, offline use, and the PDF download. The local Lighthouse run scored 100 in all four categories. Results depend on browser, hardware and hosting.

The page targets modern browsers with container queries and CSS `light-dark()`. Local-file storage and clipboard access depend on browser policies. The email link needs a configured mail client. Public hosting would expose any contact information and résumé included in the project.

Next checks would be physical-device testing, VoiceOver or NVDA review, and verifying the final personal destinations.

## Submission notes

**Suggested form response**

I used Codex to build a responsive profile card with a day/night illustration, saved theme, copyable email and downloadable résumé. I tested both themes across 11 viewport sizes and fixed wrapping, portrait cropping and enlarged-text issues.

**Interview explanation**

I kept the profile in HTML so it stays readable without scripts. CSS adapts to the card’s width, while JavaScript manages preferences and only confirms a copy after the browser reports success. I tested with a tall photo and enlarged text, then isolated the image in a square frame and let the button layout respond to the space available.

**Screenshot**

Show the original prompt, the Codex completion message and the device’s date and time together. Collapse unrelated chats and hide private details. If the prompt is too long to show alongside the response, use a short follow-up asking Codex to summarize the verified work and keep that prompt visible with the answer. No form has been submitted.

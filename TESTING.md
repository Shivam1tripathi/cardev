# Profile card test log

Run on Windows on 20 December 2026 (IST). The checks used disposable Playwright sessions outside the deliverable. The project requires no test packages at runtime.

## Personal contact details and résumé

Chrome verified the GitHub, LinkedIn and portfolio URLs against the supplied values, checked the mailto destination, and exercised both simulated clipboard success and the manual fallback. No email was sent. These checks ran with the local HTML file and a loopback server.

A relative PDF link opened the browser viewer in local file mode. Embedding the original PDF restored the download in both modes. Both downloads used the filename `Shivam_Tripathi_Resume.pdf` and matched the original 43,619 bytes exactly. The earlier test matrix below describes the initial sample content.

## Separate CSS and JavaScript

After extracting `styles.css` and `script.js`, Chrome and Edge loaded the page directly and over loopback HTTP without console or request errors. The regression check covered both themes at 320 × 568, 390 × 844 and 1366 × 768. It verified saved preferences after reload, the contact destination, simulated clipboard success and fallback, and the downloaded PDF bytes. Screenshot review found no layout change.

Lighthouse 13.9.1 scored the three-file version 100 for performance, accessibility, best practices and SEO on loopback. Largest contentful paint was 1.2 s, cumulative layout shift was 0 and total blocking time was 0 ms. The script loads before rendering so it can restore the theme before the first paint.

## Original test setup

- The browser matrix used Chrome 159.0.8154.108, Edge 159.0.4402.55, Firefox 159.0 and Playwright WebKit 27.2. WebKit ran on Windows. Safari on Apple hardware remains unverified.
- Open `index.html` directly for the file check. For the served checks, use the loopback setup in [README.md](README.md). Use a fresh profile to test first visits.
- Each browser loaded the file, toggled the theme and reloaded. Each also opened the served page at 11 sizes in both themes. The checks compared element bounds, looked for overflow, measured target sizes and captured console errors. Screenshots were reviewed at selected sizes in both themes.
- The interaction tests used Chrome at 390 × 844 unless the row says otherwise. Cases with substitute data were run on temporary in-memory copies. Clipboard tests used controlled success, denial and missing-API conditions for reproducibility.
- A pass applies to the scenario described. **Blocked** means the required environment was unavailable. **Not tested** means there was no direct verification. **N/A** means the page does not use that dependency.

## Results

42 passed, 1 blocked, 1 not tested, 1 not applicable and 0 failed after retesting.

| ID | Category | Steps | Expected result | Observed result | Status |
|---|---|---|---|---|---|
| 01 | Content | Open the file in all four browsers | Name, role and three skills match the brief | Shivam Tripathi, Full Stack Developer, React.js, Node.js and TypeScript matched | Passed |
| 02 | File | Toggle and refresh the local file | Theme persists where storage is allowed | All four reopened in dark mode | Passed |
| 03 | Server | Open on loopback and inspect console | Page loads without errors | No runtime, request or console errors on the shipped page in the matrix | Passed |
| 04 | Small mobile | Set 320 × 568 and scroll | No horizontal overflow and end accessible | One skill row, vertical scrolling, bottom actions visible in full-page capture | Passed |
| 05 | Mobile | Set 375 × 667 and 390 × 844 | No overlaps and legible chips | All chips in one row, primary action spans both columns | Passed |
| 06 | Large mobile | Set 430 × 932 | Actions fit the card | No overlap or clipped targets | Passed |
| 07 | Breakpoint | Set 480 × 700 | No isolated résumé button | Second row contains Copy email and Résumé | Passed |
| 08 | Tablet | Compare 768 × 1024 with 1024 × 768 | Layout fits both orientations | No overlap or page overflow | Passed |
| 09 | Desktop | Test 1366 × 768 and 1920 × 1080 | Card stays centered and bounded | All three buttons fit in one row with no overflow | Passed |
| 10 | Wide | Test 2560 × 1440 | Width stays bounded | The card retained its width limit and did not clip | Passed |
| 11 | Short | Set 640 × 320 | Top stays reachable with vertical scroll | Card top remained in view and page scrolled normally | Passed |
| 12 | Reflow | Simulate a 1280 × 720 screen at 200% using 640 × 360 CSS pixels, then double root font size | Content reflows and labels remain legible | No horizontal overflow or split action words after fix | Passed |
| 13 | Theme | Start with empty storage and change system light to dark | Scheme and pressed state follow the system | Both changed together | Passed |
| 14 | Theme | Select light, change system twice and reload | Saved choice wins | Light remained selected | Passed |
| 15 | Theme | Set `st-profile-theme` to `purple`, reload with system dark | Ignore invalid setting | Dark was selected | Passed |
| 16 | Theme | Throw on localStorage access before loading, then toggle | In-memory toggle still works | Switched from dark to light with storage denied | Passed |
| 17 | Theme | Trigger 41 consecutive toggles starting in dark mode | Finish light with matching storage | Button and saved value agreed | Passed |
| 18 | Keyboard | Tab across all actions, then Shift+Tab from Résumé | Visible focus follows reading order | Theme → social links → contact → copy → résumé, then back to copy | Passed |
| 19 | Keyboard | Focus theme and press Space, then Enter | Activate twice | Pressed state changed twice | Passed |
| 20 | Touch | Emulate a 375 × 667 touchscreen and tap the theme button | Operates without hover | Hover unavailable and theme changed | Passed |
| 21 | Targets | Measure all visible controls across matrix | At least 44 × 44 CSS pixels | All measured targets met the threshold | Passed |
| 22 | Motion | Request reduced motion and reload | Entrance animation disabled | Computed card animation was none | Passed |
| 23 | Accessibility | Run axe in both themes at 390 × 844 | Identify detectable WCAG issues | 25 applicable rules passed per theme, zero violations. Contrast needed separate review | Passed |
| 24 | Contrast | Calculate ratios from computed foreground and background colors | At least 4.5 to 1 for sampled text | Minimum 6.40 in light and 8.23 in dark across name, role, bio, badges, social icon, actions and toast | Passed |
| 25 | Links | Inspect three destinations, accessible names, target and rel | HTTPS samples, named and isolated | Correct sample sites, new tabs, noopener and noreferrer | Passed |
| 26 | Email | Inspect contact destination | Correct mailto address | Matched `mailto:shivam@example.com` without launching a mail client | Passed |
| 27 | Clipboard | Click Copy email in isolated Chromium 156 with write permission on file and HTTP | Confirm only a successful write | Native write resolved in both contexts and the success message showed the sample address | Passed |
| 28 | Clipboard | Repeat without browser permission, then force a rejected write in Chrome | Manual fallback and no success state | Selected address appeared, with no copied state | Passed |
| 29 | Clipboard | Remove clipboard API, click copy and press Escape | Selectable text then return to button | All four displayed the correct address and closed. Chrome confirmed focus return | Passed |
| 30 | Clipboard | Click Close after a rejected write | Dismiss the manual field | Panel disappeared | Passed |
| 31 | Clipboard | Simulate 15 clicks during a pending write | One pending operation | One write captured, containing the exact sample address | Passed |
| 32 | Feedback | Repeat a successful copy, then wait 2.7 seconds | No duplicate messages. Restore label | One status element, cleared toast and restored Copy email | Passed |
| 33 | PDF | Click Résumé through file and HTTP in Chromium, compare bytes | Correct name and complete PDF | Both downloads matched all 2,658 bytes of the embedded document | Passed |
| 34 | PDF | Parse and render the sample with pypdf and Poppler | One legible page with a clear demo label | Name extracted. Sample label, skill lines and project description fit the page | Passed |
| 35 | Assets | Set résumé value to empty or a missing path | No broken download | Résumé hidden in both fixtures | Passed |
| 36 | Assets | Clear photo, then supply an invalid image | Initials visible | ST visible in both fixtures | Passed |
| 37 | Assets | Set a 90 × 180 test image | Square crop and accurate alt text | Matched width and height, correct name after fix | Passed |
| 38 | Optional data | Clear contact and social fields, then try malformed and non-HTTPS links | Invalid actions hidden, remaining actions still usable | Invalid links and empty groups hidden. Résumé remained when only email was blank | Passed |
| 39 | Text | At 320px, inject a 90-character name, 85-character title and 72-character address | Wrap long strings without page overflow | Page stayed in bounds and manual field retained full email | Passed |
| 40 | Offline | Switch network offline, open the local file, toggle | No remote resource needed | Theme changed, no HTTP resources requested | Passed |
| 41 | Progressive enhancement | Disable JavaScript and reload | Core identity and skills still present | Name, role and three skills visible. Inactive controls hidden | Passed |
| 42 | Performance | Audit loopback in Chrome with Lighthouse 13.9.1 mobile defaults | At least 95 in each category | Performance 100, Accessibility 100, Best Practices 100, SEO 100 | Passed |
| 43 | Platform | Repeat on actual Safari and iPhone | Verify touch, download and theme behavior | No Safari or Apple device on the Windows host | Blocked |
| 44 | Manual review | Use a screen reader and native browser zoom controls at 200% | Check announcements and native reflow | Keyboard, accessibility rules and resized viewports were checked separately | Not tested |
| 45 | Fonts | Block external fonts | Text remains readable | Page uses system fonts with no font network requests | N/A |

## Troubleshooting and regression

| Finding | Cause | Change | Retest |
|---|---|---|---|
| Résumé sat alone on a row at 480px | The three-column layout started before there was enough room | Use the card’s inner width to choose two or three columns | Passed case 07 and the additional width sweep |
| TypeScript wrapped at 390px | Fixed chip padding used too much space | Reduce gaps and icon sizes in narrow containers | Passed cases 04–06 |
| Tall portrait changed the circle’s proportions | The image’s intrinsic height affected the grid track | Size the frame independently and crop the image inside it with object-fit | Passed cases 36–37 |
| Doubled text split button words | The layout used screen width even when text needed more space | Use rem-based container breakpoints and stack actions when narrow | Passed case 12, visually checked with enlarged text |
| Manual fallback repeated its instructions | Both the panel and a toast explained the same failure | Keep a single inline alert and select the field | Passed cases 28–30 |

After the fixes, both themes passed the four-browser matrix at 11 sizes each (88 combinations). A separate headless Chromium sweep checked 23 widths from 320 to 800 CSS pixels around breakpoints. No horizontal page overflow, stranded résumé button or extra skill row appeared in that sweep.

The final Lighthouse lab run recorded a largest contentful paint of 0.8 s, cumulative layout shift of 0 and total blocking time of 70 ms. The local server used no compression and the stylesheet is left readable. The results apply to this machine and setup. Automated checks alone cannot establish full WCAG compliance. Mail delivery and ownership of external profiles were outside this sample's scope.

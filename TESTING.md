# RECOMP 84 V2 verification

## Passed in the build environment
- JavaScript syntax checks: plan.js, app.js, library.js, upgrade.js, boot.js, sw.js.
- In-memory Chromium page at 390 × 844 with touch/mobile settings. Rendered real source HTML/CSS/JS; mocked localStorage and clipboard. No JS runtime errors in the exercised flows; no horizontal overflow on Today at 390px.
- All 84 plan days, four meals/day, 48 strength days; original workout and meal data retained. Navigation, checklist and light/dark switching.
- Working-set recording and timer start/stop; volume and Epley 1RM calculation; strength, recovery and reports panels.
- Food search and logging, custom foods, recipe builder and persistence through simulated reload.
- Profile and maintenance calculation; reminder preference editing.
- Health snapshot import, date validation logic and identical-snapshot guard; nutrition export pending/confirmation guard (clipboard stub; no actual Health write).
- Photo compression/import and side-by-side rendering with sample image, and retention through simulated reload.
- V1-compatible migration from representative saved records (sets, food, health values, checklist), V2 validation and backup restore handler. Simulated reload used a saved localStorage string and new page.

## Not verified end-to-end
The environment rejected navigation to localhost, file URLs and routed HTTPS, so this was not a hosted browser test. Service worker syntax and asset references checked; actual cache registration, iOS standalone storage, offline restart, actual download/clipboard behaviour, real Apple Health Shortcut reads/writes and notifications require device testing. The supplied shortcuts are instructions, not signed .shortcut files. Reminders are preferences plus manual iOS automation setup. No HealthKit entitlement or native Watch app. No actual user records were accessed or changed. Do not treat representative migration tests as proof of migration of every possible corrupt or unusual backup.

## Device checklist
Export V1 backup. Publish V2 at the same HTTPS origin and reopen online, confirm version and records; restore backup if needed. Confirm service worker active; record a test entry and reopen. Test airplane mode. Create Health Shortcut and import one known reading twice. Check no duplicate increase. Test reminders. Verify nutrition entries in Health manually before marking export confirmed. Keep private backups, especially photos. See INSTALL.html for details.

## V2.1 layout patch tests
- Chromium in-memory rendering (actual app scripts, simulated localStorage) at 320, 375, 390 and 430 CSS-pixel widths: session log and reminder input bounding rectangles verified; fields aligned side-by-side at 375–430, stacked at 320, no overlapping input rectangles. Workout duration entry and reminder saving tested; original storage key retained and Settings version checked. Screenshots captured at 390px.
- All JavaScript syntax checked using Node. Manifest and service worker assets checked for existence. Native iOS WebKit time/date widget rendering, Home Screen icon refresh and hosted offline update remain device tests; localhost navigation was blocked by the environment.

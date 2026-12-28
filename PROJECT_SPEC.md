# Product specification

## Scope and outcomes

Serve all four clinics listed in README.md. Support 500 daily users and plan for 5,000. Patients require no account. No bookings, medical advice, patient forms, identifiers, records, advertising, analytics or paid integrations. No recurring infrastructure cost, billing upgrades or OpenAI API. Development stays local.

## Patient experience

- Select a clinic, see today first and browse upcoming dates in order. Separate permanent services, dated announcements and contact information including tap-to-call numbers and address. Provide an obvious clinic switcher and refresh button.
- Show physician display name, specialty, shift start and end, clinic and status. Distinguish cancellation, confirmed empty day, missing information and network error. Show overnight end dates clearly. Never imply guaranteed attendance.
- Use Persian throughout including errors, installation instructions and accessibility labels. Set lang=fa and dir=rtl. Display Persian digits and Solar Hijri dates using Asia/Tehran. Isolate telephone text and use dialable values internally.
- Use restrained colors, readable local or system fonts, clear hierarchy, visible focus, keyboard navigation, screen reader announcements and text alongside status colors. Target WCAG 2.2 AA and 44 CSS pixel touch targets. Test at 320 CSS pixels and 200% zoom.
- Install over HTTPS using a manifest, icons and service worker. Test Chrome on Android and Safari including Add to Home Screen on iOS. Keep the website usable without installation.

## Approved refresh and offline behavior

Check the static schedule.json on open, when connectivity returns, on return to the foreground, every 15 minutes while visible and when the patient presses refresh. Pause the interval while hidden. Do not promise polling while closed. Share one in-flight request across simultaneous triggers. Disable refresh during a check and briefly limit repeated taps afterward. Use increasing retry delays with a cap and jitter after failures. Avoid parallel retry timers.

Revalidate over HTTP on every check, including manual refresh. Use a conditional request with the saved validator when available. Count a matching 304 response only with the corresponding validated local copy. Otherwise request a full copy. Reading an offline cache alone never counts as verification.

Save the complete validated snapshot, associated validator and last successful verification time together in IndexedDB. Cache the interface separately. Reject malformed, incomplete, older or conflicting same-revision content. On error preserve the last valid schedule and verification time. An unchanged verified response advances only verification time. Browser storage can be cleared or evicted. With no saved copy show «برنامه‌ای ذخیره نشده است.»

## Approved warnings and timestamps

Display the last successful verification, publication time and each clinic’s own review time in Tehran time. Show missing times as unavailable. Evaluate warnings on display, when relevant deadlines pass and after checks or connectivity changes.

- Warn immediately when offline or a refresh fails, even with recent saved data.
- Warn at 30 minutes since successful verification and at 24 hours since the selected clinic’s last review. Treat missing verification or review as unverified.
- Clearly identify expired schedule coverage for the affected clinic. Never present an uncovered day as a confirmed empty day.
- Evaluate each condition independently. A successful request, republication, rollback or review of another clinic cannot renew a clinic review. Only a genuine new review for that clinic can do so. Keep any still-applicable warnings visible.

Use this exact warning alongside the specific reason, retry option and phone contact when available.

«اطلاعات ممکن است قدیمی باشد. پیش از مراجعه با درمانگاه تماس بگیرید.»

## Approved manual publishing

Use free infrastructure only. Maintain four independent clinic schedules with revocable named access. Never enter patient information even in drafts. Reception staff receive no publishing credentials. Designate an authorized primary publisher and backup publisher with separate access.

1. Reception edits only its own private Google Sheet. Saving never publishes.
2. The primary publisher or acting backup exports the schedule privately.
3. Validate all data locally, including the complete combined release. Block errors and identify affected rows.
4. Preview the proposed public schedule and changes. Obtain designated reviewer approval.
5. The publisher explicitly confirms the exact preview. Any change requires validation, preview and confirmation again.
6. Assemble a clean release containing only approved public data and approved app assets. Exclude private spreadsheet content and patient information.
7. Manually release the static schedule.json on Cloudflare Pages Free for all patients. Verify the served revision.
8. Retain the previous valid release privately for rollback. Follow [emergency and recovery procedures](ARCHITECTURE.md) for corrections.

Preserve unrelated schedules, coverage and review timestamps when updating one clinic.

Use one UTF-8 JSON file with schema version, increasing revision, publication timestamp and four stable clinic IDs. Include per-clinic review time, coverage dates, explicit empty days, shifts with stable IDs and offset timestamps, services, announcement validity windows and contact fields. Validate required fields, unique IDs, clinic assignment, dates, status and phone formats. Flag overlapping physician shifts for review. Reject unexpected fields. Render text safely. Exclude formulas, editor details, notes and source links.

Treat every public file and its history as permanently readable. No patient-specific storage or request parameters. Review vendor handling of network metadata before launch. Require real Iranian connectivity tests and approval as described in ROADMAP.md.

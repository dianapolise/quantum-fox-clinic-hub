# Standing instructions

- Read PROJECT_SPEC.md, ARCHITECTURE.md and ROADMAP.md before work. Require separate explicit approvals for commits, pushes and Phase 2. Foundation only until the owner explicitly approves development.
- Work locally on Windows in this repository. Explain user actions one step at a time in plain language. Use Command Prompt syntax for user instructions. Never assume coding knowledge.
- Inspect Git status first. Preserve existing work. No commits, pushes, external resources, deployments or changes outside the project without specific permission. Never purchase services or enable billing, trials with paid conversion or automatic upgrades.
- Prefer small dependency-free solutions. Justify any dependency. No OpenAI API. Verify plan terms and quotas with dated official links before adoption and launch. Record assumptions separately.
- Never access credentials or put secrets in files, browser bundles, logs or Git. Use fictional public data in tests. No patient information, tracking or public write access. Keep drafts private and publish only validated, approved fields.
- Preserve all four clinic names, accessible Persian RTL, Persian numerals, Tehran time, Android and iOS, manual and automatic refresh and offline fallback. Never discard good cached data on failure.
- For each change, run relevant available checks, review changed files and report results, untested items and beginner next steps. Update documentation with decisions. Require actual Iranian network evidence before public launch.

## Approved operating rules

- Free infrastructure only. Use private Google Sheets and manual publishing to Cloudflare Pages Free. Serve four independent clinic schedules in one static schedule.json. Exclude Workers, Functions, KV, Apps Script automation, paid APIs and extra infrastructure. Document any technical need and obtain approval before reconsidering the design. Recheck official provider documentation before deployment.
- Saving a sheet never publishes. Reception gets no publishing credentials. The primary publisher or authorized backup publisher exports, validates all data, previews the public result and explicitly confirms each release. Exclude patient and private data. Retain the previous valid release for rollback. Follow ARCHITECTURE.md for emergency corrections.
- Check on open, reconnect, foreground return, every 15 minutes while visible and on manual refresh. Combine simultaneous requests, limit repeated taps, revalidate over HTTP and back off after errors. No closed-app polling promise.
- Keep the last valid schedule offline. Reject malformed, incomplete or older data. Warn immediately offline or on failure, after 30 minutes without verification, after 24 hours without clinic review and on expired coverage. Display all three timestamps in Tehran time. Only an actual review of that clinic can renew its review time. Follow PROJECT_SPEC.md for the exact Persian message.

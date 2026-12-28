# Infrastructure decision record

Approved initial architecture. No services provisioned or tested. Costs assume eligible free accounts, no payment method or paid features, an included provider hostname and existing devices and connectivity. Reject any setup requiring billing or automatic paid conversion. Recheck official provider documentation, quotas and billing terms before adoption and deployment. No perpetual pricing or uptime guarantee.

## Approved manual publishing

Private Google Sheets → authorized manual publisher → validation and preview → explicit confirmation → Cloudflare Pages Free → public static schedule.json.

Use free infrastructure only. Exclude Workers, Functions, KV, Apps Script automation, paid APIs and extra infrastructure. Document a technical need and obtain approval before reconsideration. The comparisons below are historical planning references.

Reception edits only its own private sheet. Saving never publishes. Reception gets no publishing credentials. Give the primary publisher and backup publisher individually revocable access. Only one publishes at a time. If Google editing is unavailable, an offline template can hold drafts for reconciliation with the private sheet before export.

Follow the eight steps in [PROJECT_SPEC.md](PROJECT_SPEC.md). Keep exports and retained releases in separate folders under private/. Before replacing a release, secure the current verified package and revision for recovery. Validate all four independent clinic schedules. Preview changed fields and the final public schedule. If the live revision changes during review, rebuild from the latest verified copy and repeat review.

After explicit confirmation, manually upload only the clean approved app package and public schedule.json. Never upload the workspace, raw exports, credentials, patient information or private fields. Check the public revision, content and app availability before marking it valid. Keep the previous valid release accessible to both publishers privately. Manual publishing depends on operator availability and risks replacing unrelated site files.

## Patient delivery

Serve the file from the app origin. Test HTTP revalidation and propagation. Check on open, reconnect, foreground return, every 15 minutes while visible and on manual refresh. Combine simultaneous requests, limit repeat taps and back off after failures. No closed-app polling guarantee.

Keep the last valid offline copy on error or stale responses. Warn immediately offline or on failure, at 30 minutes without verification, at 24 hours without clinic review and on expired coverage. Display verification, publication and independent clinic review times in Tehran time. A successful fetch cannot renew a review.

## Emergency corrections and rollback

1. Confirm the affected clinic, shift and correction with its designated reviewer. Contact the backup publisher if the primary is unavailable. Confirm handover and pause competing releases.
2. For a schedule error, correct the private sheet and repeat the complete manual workflow. For a broken release, recover approved content from the retained valid package. Restore only affected records when other clinics have newer valid changes. Restore compatible approved app assets if needed.
3. Issue a revision higher than every previously published revision, including the faulty one. Set a new publication time. Preserve genuine review times and coverage unless the clinic actually reviewed or changed them. Uploading an old revision directly would leave newer clients unable to recover.
4. Repeat validation, public preview, reviewer approval and explicit publisher confirmation. Verify the served file and a refresh from a device holding the faulty revision. Check the other clinics and warnings. Record the incident, revision and outcome privately.
5. If verification fails, keep the known-good backup, stop competing uploads and notify clinic staff to confirm schedules by phone. Retry recovery after resolving the cause. Never mark a failed release as valid.

## Official documentation checked 2026-12-28

| Option | Documented limits | Practical consequence |
|---|---|---|
| [Google Sheets API](https://developers.google.com/workspace/sheets/api/limits) | No additional charge. Reads and writes each have 300/min/project and 60/min/user/project. Excess can return 429. | Good for controlled synchronization. Manual editing and exports need no app API calls. These limits do not establish capacity for [published sheets](https://support.google.com/docs/answer/183965?hl=en). Avoid direct public reads because of disclosure, burst and availability risks. |
| [Apps Script consumer account](https://developers.google.com/apps-script/guides/services/quotas) | 6 min/execution, 30 simultaneous executions/user, 1,000/script, 90 min/day trigger runtime, 20,000 outbound URL Fetch calls/day. | Excluded from the approved design. Outbound calls are not incoming web requests. Quota exceptions can interrupt publication. Keep privileged scripts separate from staff-editable sheets. |
| [Pages Free](https://developers.cloudflare.com/pages/platform/limits/) and [pricing](https://developers.cloudflare.com/pages/functions/pricing/) | Static requests free and unlimited when no Function runs. 500 builds/month, 20 min/build, 25 MiB/asset. | Best read capacity here. [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) supports dashboard uploads but switching that project to Git integration requires a new project. |
| [Workers Free](https://developers.cloudflare.com/workers/platform/limits/) and [pricing](https://developers.cloudflare.com/workers/platform/pricing/) | 100,000 dynamic requests/day, 10 ms CPU/invocation. Pages Functions share the allowance. Static assets can bypass execution. | Excluded from the approved design. A dynamic read per patient request can exhaust the allowance even if responses are cached inside the Worker. |
| [KV Free](https://developers.cloudflare.com/kv/platform/limits/) | 100,000 reads/day, 1,000 writes/day to different keys, one write/second to the same key, 1 GB/account, 25 MiB/value. | Requires a delivery layer. [Eventual consistency](https://developers.cloudflare.com/kv/concepts/how-kv-works/) can delay changes 60 seconds or longer. Avoid for the first release. |

## Traffic model and capacity

Assume one combined file per check, all checks reach the server, no retries, other account traffic or bots. Each row models one day. Monthly figures use 30 days. Transfer assumes 50 decimal KB per full response excluding headers, app files and icons. Revalidation may reduce bytes. A hypothetical dynamic path runs one Worker and one KV read per check with no caching. Percent applies separately to each daily limit.

| Daily users | Checks/user | Requests/day | Requests/month | Mean/min | GB/day | Dynamic quota used |
|---:|---:|---:|---:|---:|---:|---:|
| 500 | 10 | 5,000 | 150,000 | 3.47 | 0.25 | 5% |
| 500 | 20 | 10,000 | 300,000 | 6.94 | 0.50 | 10% |
| 1,000 | 10 | 10,000 | 300,000 | 6.94 | 0.50 | 10% |
| 1,000 | 20 | 20,000 | 600,000 | 13.89 | 1.00 | 20% |
| 5,000 | 10 | 50,000 | 1,500,000 | 34.72 | 2.50 | 50% |
| 5,000 | 20 | 100,000 | 3,000,000 | 69.44 | 5.00 | 100% |

Requests/day = users × checks. Divide by 1,440 for mean/minute. Multiply by 0.00005 for GB/day. The recommended static path uses zero dynamic invocations, KV operations and Google API calls per patient check in every row. At maximum load, 10% extra traffic would require 110,000 dynamic calls. Even 500 simultaneous opens in one minute could exceed one Sheets API project's limit. Foreground polling can exceed 20 checks for long sessions. Measure realistic bursts locally.

## Publishing assumptions

Two releases per clinic per day would mean eight manual releases daily or 248 in 31 days. Four per clinic per day would mean 496. Actual frequency and staffing capacity are unverified. For comparison, one Git build per release would leave 252 or four of 500 monthly builds respectively before retries and previews. These build figures do not establish Direct Upload allowances. The earlier 300-release monthly planning estimate is unverified. Confirm deployment capacity and room for emergency corrections before launch.

## Open verification gates

Unverified items include Iranian account eligibility and network reachability, actual account billing settings, public Sheet CSV throughput and browser access, Apps Script inbound daily capacity, Direct Upload daily/monthly caps, real publication latency, provider abuse controls, effective peak throughput, device storage retention and availability guarantees. No measured load or regional reliability results exist. If a provider fails eligibility, cost or connectivity checks, pause rollout and reassess free hosting. Offline storage helps returning users only.

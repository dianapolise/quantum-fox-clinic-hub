# Quantum Fox Clinic Hub

This project will help patients check physician hours, services, announcements and contact details on a phone. It will be a Persian website that people can add to their home screen. After a successful visit, saved schedules should remain readable offline with a freshness warning.

## Participating clinics

- درمانگاه شبانه‌روزی وحدت
- درمانگاه باهنر
- درمانگاه شبانه‌روزی آزادگان
- درمانگاه شبانه‌روزی آریان ثامن

## Where we are

The architecture is approved. Phase 2 has not started. There is no app to run or install yet.

## How updates will work

Each clinic manages its own private Google Sheet. Saving never publishes. Reception staff have no publishing credentials. For manual publishing, the primary publisher or authorized backup publisher exports the schedule, validates all data, previews the public result and explicitly confirms publication.

Only approved public information goes into one static schedule.json on Cloudflare Pages Free. The four independent clinic schedules share this file. The previous valid release is kept privately for rollback and emergency corrections. Only free infrastructure is allowed.

The app will check on opening, reconnecting, returning to the foreground and every 15 minutes while visible. Patients can also refresh manually. Closed apps have no scheduled checks.

Patients can read the last valid saved schedule offline. The app warns immediately when offline or a check fails, after 30 minutes without successful verification, after 24 hours without clinic review and when coverage expires. It shows verification, publication and individual clinic review times in Tehran time. Refreshing alone cannot renew a clinic review.

## Review on Windows

1. In Visual Studio Code, choose File > Open Folder and select D:\CODEX_APP\quantum-fox-clinic-hub.
2. Click a file in Explorer. Press Ctrl+Shift+V to preview it. Press Ctrl+Shift+E to return to Explorer.
3. Read [patient and staff requirements](PROJECT_SPEC.md), then [hosting options and costs](ARCHITECTURE.md) and [development stages](ROADMAP.md). [AGENTS.md](AGENTS.md) contains permanent working rules.
4. Review the emergency procedure and consider who will serve as primary and backup publishers. Estimate how often each clinic needs updates.
5. Give separate approvals in chat for a local commit, a GitHub push and starting Phase 2 when ready. No terminal commands, accounts or payments are needed for review.

Never enter patient records, passwords or access keys in this project.

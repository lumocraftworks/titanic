# Community feedback

Press **K** or **Enter** or tap **Comment**. Type a note and press Enter to save and copy it. Shift + Enter adds a line. Paste into chat or a reviewed issue. If clipboard access is blocked, copy the selected text manually. The normal flow sends nothing and captures no image.

Open **Notebook** inside Comment to revisit, copy, resolve or reopen an observation. Copy open notes skips resolved entries. Export all as JSON before clearing browser data or moving devices. Import merges by creation timestamp and preserves local resolutions. Notes are private to this browser profile and origin, subject to storage quotas. Review exports for personal information.

A note contains the build revision, camera and walking or orbit state. Room labels estimate the smallest containing plan envelope. The centre ray records the nearest visible ship mesh when available, which may be a combined batch. Coordinates use Three.js metres (starboard, elevation, station aft). Revisit restores the pose in the current model, subject to collision checks. Open doors first. Door state, lighting and viewport are not restored. Shift + K now opens the aft entrance and Ctrl/Command + K still opens search.

**Include a ship image** offers a separate JSON download or, on an inbox-enabled host, an explicit send. Only these actions capture the ship canvas. A server receipt appears only after the server saves both JPEG and JSON. These actions do not add notebook entries.

## Running the inbox

The existing LAN server accepts same-origin HTTP posts at /comments. It stores files under the ignored observations directory. Set TITANIC_INBOX to a private persistent directory to change this. The file server serves only listed viewer assets. There is no public list of reports.

For a public deployment, run viewer/serve.mjs behind an HTTPS reverse proxy on a Node host with persistent storage. Forward /comments with the browser Origin header intact. The viewer can be hosted on the same origin or on a different static host. Example configuration for two hosts follows. Replace both example names before use.

```sh
# On the build machine, after exporting the ship GLBs
TITANIC_COMMENT_URL=https://notes.example.org/comments npm run build

# On the server, from the project root with its built assets
TITANIC_VIEWER_ORIGIN=https://walk.example.org \
TITANIC_INBOX=/srv/titanic/private-notes \
node viewer/serve.mjs 127.0.0.1 4176
```

Publish dist/form/index.html, Plan.html and the GLBs together. For a single HTTPS host leave TITANIC_COMMENT_URL unset and set TITANIC_VIEWER_ORIGIN to the viewer origin on the server. A page path such as /titanic/ is excluded from that origin. The Pages workflow builds the explorer with `--static`, which offers local notes and downloads and sends nothing. Use the regular build above for a hosted inbox. The endpoint cannot be changed by a viewer URL parameter.

## Before accepting public traffic

Use a dedicated private volume with quotas, backup and an agreed deletion schedule. Publish a privacy and moderation notice. Limit request frequency and size at the trusted proxy. The process allows ten submissions per minute per socket peer, which can be shared by an entire proxy. It checks the configured browser origin, request size, text, camera arrays and JPEG markers. Origin checks cannot authenticate anonymous senders. Keep uploads untrusted, restrict reviewer access and do not serve incoming files as site content. Consider a challenge on abuse. A serverless deployment needs durable storage outside its temporary filesystem.

## Review and triage

Run `node viewer/inbox-review.mjs` to refresh the private review.html in the inbox. Open it locally to filter by location, text or receipt. It is a snapshot, so regenerate it after new submissions or deletions. Keep it out of published files.

Locate the JSON by receipt ID in the private inbox. Inspect its matching JPEG and text. Recreate a trusted report with `node viewer/review-17.mjs --note observations/FILE.json` on the review machine. Group duplicates by deck, view and affected feature. Verify against sources and compare a fresh capture after a fix. Keep any public issue separate from the private record and remove personal data first. A public deployment, automated issue creation and notifications are not enabled.

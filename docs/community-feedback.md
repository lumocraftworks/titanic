# Community feedback

**Comment** captures the ship canvas, viewpoint, camera transform, projection, viewport size and viewer settings. It excludes the rest of the screen. A receipt appears only after the server saves a JPEG and a JSON record. The sender can download the note when offline or after a failed request. A screenshot and position are included in that file too.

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

Publish dist/form/index.html, Plan.html and the GLBs together. For a single HTTPS host leave TITANIC_COMMENT_URL unset and set TITANIC_VIEWER_ORIGIN to the viewer origin on the server. A page path such as /titanic/ is excluded from that origin. The Pages workflow builds the explorer with `--static`, which always prepares a download and sends nothing. Use the regular build above for a hosted inbox. The endpoint cannot be changed by a viewer URL parameter.

## Before accepting public traffic

Use a dedicated private volume with quotas, backup and an agreed deletion schedule. Publish a privacy and moderation notice. Limit request frequency and size at the trusted proxy. The process allows ten submissions per minute per socket peer, which can be shared by an entire proxy. It checks the configured browser origin, request size, text, camera arrays and JPEG markers. Origin checks cannot authenticate anonymous senders. Keep uploads untrusted, restrict reviewer access and do not serve incoming files as site content. Consider a challenge on abuse. A serverless deployment needs durable storage outside its temporary filesystem.

## Review and triage

Run `node viewer/inbox-review.mjs` to refresh the private review.html in the inbox. Open it locally to filter by location, text or receipt. It is a snapshot, so regenerate it after new submissions or deletions. Keep it out of published files.

Locate the JSON by receipt ID in the private inbox. Inspect its matching JPEG and text. Recreate a trusted report with `node viewer/review-17.mjs --note observations/FILE.json` on the review machine. Group duplicates by deck, view and affected feature. Verify against sources and compare a fresh capture after a fix. Keep any public issue separate from the private record and remove personal data first. A public deployment, automated issue creation and notifications are not enabled.

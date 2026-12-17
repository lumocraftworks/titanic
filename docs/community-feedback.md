# Community feedback

The public explorer on GitHub Pages uses [GitHub issues](https://github.com/lumocraftworks/titanic/issues) for feedback. The notebook is available in local builds.

For missing scenery or a pause in loading, open **Viewpoints → Copy loading report** on the public site or in the local viewer. This records the loading state at the moment Viewpoints opened. If copying is unavailable the browser offers a JSON download. Paste the report alongside a description of what was missing and which way you were walking. Nothing is submitted automatically. See [study 228](sprint228.md) for the fields and limitations.

Local comments include the same loading data at the time you begin the note. Press **K** or **Enter** or tap **Comment**. Type a note and choose **Save & Copy** or press Enter to save and copy it. Shift + Enter adds a line. Paste into chat or a reviewed issue. If clipboard access is blocked, copy the selected text manually. The normal flow sends nothing and captures no image.

Open **Notebook** inside Comment to revisit, copy, resolve or reopen an observation. **Copy all notes** copies one JSON array including resolved notes. **Delete all saved notes** asks for confirmation before clearing this browser’s notebook. Export all as JSON before clearing browser data or moving devices. Import merges by creation timestamp and preserves local resolutions. Notes are private to this browser profile and origin, subject to storage quotas. Review exports for personal information.

A note contains the build revision, camera and walking or orbit state. Room labels estimate the smallest containing plan envelope. The centre ray records the nearest visible ship mesh when available, which may be a combined batch. Coordinates use Three.js metres (starboard, elevation, station aft). Revisit restores the pose in the current model, subject to collision checks. Open doors first. Door state, lighting and viewport are not restored. Shift + K now opens the aft entrance and Ctrl/Command + K still opens search.

**Add attachment** accepts one PDF, JPEG, PNG, GIF or WebP up to 2 MB. Each copy and export includes the original file as a base64 data URL with its name, type and byte count. File metadata may identify you. Share only evidence you have permission to distribute. Treat received files as untrusted. Large attachments can exceed chat limits. Use JSON export to transfer the notebook as a file.

The viewer does not take screenshots or submit notes to a server. The local notebook limit is 4.8 MB of encoded JSON or the browser quota, whichever is smaller. If storage fails, copy the individual note before leaving. Back up older notes before deleting anything. Imports merge by creation time.

For older reports with a separate JPEG, keep the original private inbox outside the published site. The legacy reviewer can still read those records. The new viewer never writes to that inbox.

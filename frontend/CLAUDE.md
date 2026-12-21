# CLAUDE.md: frontend (SolidJS)

The root `CLAUDE.md` rules still apply (learning project: no code unless I ask; review my code instead).

## Designs

Mockups are in `frontend/designs/` (exported at 2x of a 1440px wide page). **Open the matching image before helping with or reviewing a page.**

| File | Shows |
|---|---|
| `designs/1. Login.png` | Centred card, with the "Wrong username or password." error |
| `designs/2. Logs, live.png` | Main screen: filter bar, "Live" badge, message table, Newer (disabled) / Older |
| `designs/3. Logs, history.png` | Same page paused: "Paused" badge, "12 new messages - Back to live" bar |
| `designs/4. Servers, admin.png` | Server table with Test connection / Edit / Delete and "Add server" |
| `designs/5. Servers, user.png` | Same table, read-only |
| `designs/6. Add server dialog.png` | Dialog: name, IP address, SSH user, port (default 22) |
| `designs/7. Log files, admin.png` | Log file table with monitoring switch, Delete and "Add log file" |
| `designs/8. Log files, user.png` | Same table, read-only: "On" / "Off" as text |
| `designs/9. Keywords, admin.png` | Keyword table with severity badges, Delete and "Add keyword" |
| `designs/10. States sheet.png` | Empty (admin / user) and loading tables, delete confirmation, connection lost bar, field error |
| `designs/11. Style sheet.png` | Colours, text sizes, spacing, every component state, badges, dialog |

No mockup for: add log file, add keyword and edit server dialogs (reuse the add server dialog), the test connection result, keywords for regular users (drop the Actions column and the button).

Export glitches, do not copy: the last table row and the table's bottom border are cut off, and the switch sits slightly too high in its row.

## Style values (from the style sheet)

| Token | Value | Token | Value |
|---|---|---|---|
| Accent | `#2f5da7` | Accent hover | `#264d8c` |
| Selected tint | `#eaf0f9` | Hover tint | `#f3f6fb` |
| Page | `#f6f7f9` | Surface | `#ffffff` |
| Border | `#dde1e7` | Row line | `#e8ebef` |
| Control border | `#c9ced7` | Text | `#1f2733` |
| Secondary text | `#5a6372` | Disabled text | `#8c94a1` |
| Healthy text | `#2a6440` | Healthy fill | `#e8f3ec` |
| Medium text | `#7d5200` | Medium fill | `#fbf1dc` |
| Error / high text | `#a12e29` | Error / high fill | `#fbeae9` |
| Low text | `#4a5260` | Low fill | `#eef0f3` |

- **Fonts:** IBM Plex Sans for the UI; IBM Plex Mono for log text, paths, IPs and timestamps.
- **Text (size / line height, weight):** page title 20/28 600; dialog title 16/24 600; body 14/20 400; table and controls 13/20 400; label, header and badge 12/16 500-600; log text (mono) 12/20 400.
- **Spacing:** 4, 8, 12, 16, 24, 32px. Radius 6px. Controls 32px high, table rows 36px.
- **Dialog:** 440px wide, 24px padding, 1px border, 40% dark scrim.
- Status is never shown by colour alone: badges have an icon and a label.

## Behaviour the pictures don't show

- **API:** always call `/api/...`. The Vite proxy (production: reverse proxy) removes `/api` and forwards to Nest.
- **Session:** call `GET /auth/whoAmI` on load. 401 means show Login; `admin` gives the role.
- **Login errors:** a password under 10 characters gets a 400 from validation, not a 401. Show the same "wrong username or password" message for both. 429 means too many attempts.
- **Roles:** regular users can read everything but change nothing. Remove admin controls for them, don't disable them. The backend enforces it anyway.
- **Names:** messages only carry `logFileId`. Load `GET /server` and `GET /log-file` and join them by id.
- **Live mode:** open the `EventSource` first, fetch the newest page on `open`, merge by message id. On reconnect, do the same again.
- **History mode:** rows are frozen; incoming messages only raise the counter. "Back to live" fetches the newest page again.
- **Older:** `before` = id of the bottom row on screen. **Newer:** remember the `before` value of each page visited.
- **Filters:** changing one resets paging. The stream is not filtered by the server, so live messages must be filtered in the client.
- **Dates:** the API range is `[from, to)` in UTC, so to include the whole "To date", send the start of the next local day.
- **Status:** `lastError` not null = Error (show the text). Otherwise a server with no `lastSuccessAt` = Never connected. A log file with `isEnabled` false = Not monitored.
- **Keywords:** stored and returned in lower case ("link down"). Match them case-insensitively and highlight the message's original text.
- **Deleting:** a server with stored messages is refused with a 409: show that message. Deleting a log file also deletes all its messages: the confirmation must say so.

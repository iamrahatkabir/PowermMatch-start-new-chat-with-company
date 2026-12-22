# New inbox

Copy of **Notes in inbox** (`notes-inbox/`, 21.12.2026) in the PowerMatch Platform category (created date shown in the gallery), to redesign the inbox input field (composer). Changes here don't touch Notes in inbox.

- **All channels in one conversation:** James Adam has chat, notes, voicemail, SMS and email together (`allChannelsThread` in `src/mock/new-inbox.ts`). Other conversations only have their sample emails, if any. Notes are stored under their own key, so they don't show in Notes in inbox or the profile designs.
- **Send button:** disabled (white) without text, primary yellow with text; same in the email Thread panel (`EmailThreadSide` prop `primarySend`). A new email also needs a subject.
- **Keyboard:** Cmd+Enter / Ctrl+Enter adds a new line in every input box (`src/lib/newLineShortcut.ts`; email Thread panel via `modEnterNewLine`), like Shift+Enter. Enter alone sends a chat / SMS and saves a note; in emails it is a new line.
- **No visible scrollbars** in the list, conversation, right panel and input (class `no-scrollbars` in `globals.css`, set in `inbox/InboxLayout.tsx`); scrolling works as normal.
- **3-dot menu** in the conversation header (`inbox/MoreMenu.tsx`, props `followUp`, `onFollowUpChange`, `onBlock?`), from the owner's Figma (nodes 13176:89075, menu 13050:53639). Mark as follow up = yellow star in the chat list; when marked the item says "Remove follow up". "Block contract" only closes the menu: what happens next isn't in the Figma.
- **Menus:** `useMenuFocus()` (`src/lib/useMenuFocus.ts`) on every `DropdownMenuContent`, so no focus ring stays on the button after a mouse click. Use it for new menus too.
- **Default channel:** the input opens on Chat in every conversation (`defaultTab="chat"` in `parts/NotesInbox.tsx`; owner: for now).
- **Chat list:** each row shows the newest message of its conversation (`inbox/latestMessage.ts`): email = email icon + subject, chat / SMS / note = icon + text. Passed to the shared `ConversationList` with its optional prop `rowPreview`.
- **Channel badge:** the line under every chat, SMS, email and note starts with the channel, icon + name (`inbox/ChannelBadge.tsx`, props `icon`, `label`). **Version A** shows it as a small gray badge, **version B** as only icon and text. Set with `channelStyle` ('badge' or 'plain') on `NotesInbox`; everything else is the same.
- **Chat and SMS:** `inbox/MessageBubble.tsx` (props `text`, `dir`, `icon`, `channelLabel`, `time`, `author?`, `authorPhoto?`, `bySystem?`), from the owner's Figma (file V0ypAQ7pA73d9ykYC5bvEa, nodes 12663:45361 Chat, 12699:48303 SMS). 320px wide, 498px for long texts; links underlined; incoming shows only the time. Differs from Figma on purpose: the line under the bubble is 12px (as emails and notes, Figma 10px) and the channel is a badge with icon and name, not only an icon (dropdown's Lucide icons).

- **Notes (A and B):** work like Notes in inbox version A: AI sets the note type after posting, the author can change it. The old B, C, D (other note types) were removed 22.12.2026.
- Own copy of the notes UI (`notes/`) and prototype (`parts/NotesInbox.tsx`).
- Channel dropdown (Chat / Email / SMS / Note) at the top left of the input, instead of tabs: `inbox/ChannelPicker.tsx` (`channels`, `value`, `onChange`, `disabled`).
- Emails work like **Emails version A** (replies in a Thread panel): `EmailThreadRoot` in the conversation, `EmailThreadSide` on the right. Sample emails: Dianne Russell.
- Own copy of the composer: `inbox/ConversationThread.tsx` (channel dropdown + input) and `inbox/InboxLayout.tsx` that uses it. Everything else (list, panels, store `useInbox`) still comes from `inbox/parts`.

For the notes components' props and behaviour, see `../notes-inbox/README.md` (version A parts; this copy has no `NoteTypePicker` / `NoteTypeChips`).

MasterMail - Updated for user requests

Changes in this package:
- Sidebar: account details merged with account selector; Add account button below.
- Click MasterMail title to go home (clears filter and active tag).
- Tabs (tags) on top with Add tab option to choose a tag from dropdown.
- Clicking an email opens a modal (MailModal). Reply/Forward open ComposerModal.
- Snippet removed; initial emails generate no snippet (body used instead).
- Sidebar collapsible on desktop via Hide/Show button.
- Default view is Dark mode.
- Dexie persistence remains in place.

Run locally:
npm install
npm run dev

Build:
npm run build

Deploy to Vercel: push repo, create project, build command npm run build, output dist.

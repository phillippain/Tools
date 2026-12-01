# SEP Evidence Upload Tracker 2026 - Google Site version

Staff upload evidence for each item from a page inside the SEP & EV Google Site. Each file is saved to the team's Drive folder and recorded in a Google Sheet, so the record of what has been provided updates itself. Staff are identified by their school Google account.

## Files
- `Code.gs` - Apps Script back end
- `Items.gs` - the 121 evidence items from EV and SEP evidence collection tracker v10, across 16 faculties and teams. Only used the first time `setup` runs
- `Index.html` - the page

## Setup
Use the same Sheet and Apps Script project as before, or a new one.
1. In the Sheet choose **Extensions > Apps Script**.
2. Replace `Code.gs` and `Index.html` with the new versions (`Items.gs` is unchanged if you already have the 121 items).
3. If you already ran an earlier version in this Sheet, delete its **Items**, **Ticks**, **Files** and **Folders** tabs first (right-click the tab > Delete), so the new items load. A new Sheet needs nothing.
4. Save, pick `setup` and click **Run**. Approve the new permissions, which now include Google Drive.
   - This creates **Items**, **Ticks**, **Files**, **Folders**, **Log** and **Summary**.
   - The Folders tab is pre-filled with the Evidence Collection team folders for all 16 teams. Check each link.
5. **Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.** For a new project use **Deploy > New deployment > Web app** with:
   - Execute as: **Me**
   - Who has access: **Anyone within [your organisation]**
6. Copy the web app URL (ends in `/exec`).

## Put it in the Google Site
1. Open the site editor and go to the page for the tracker, or add one.
2. **Insert > Embed > By URL**, paste the web app URL and Insert.
3. Drag the embed to full width and tall (about 1000 px). The page scrolls inside the embed.
4. Use **Preview** to test, then **Publish** when the site is ready.

## File names
Uploads are renamed to the launch deck format: `Faculty_Item number_What it is_Course_Year`, for example `HSIE_03_Assessment-schedule_Y12-Modern-History_2026.pdf`.
- Staff pick the file and fill in **What it is**, **Course** (optional) and **Year**. A preview shows the final name before they upload. For the six common pieces, **What it is** is pre-filled.
- Item numbers follow the deck: 01 Scope and sequence, 02 Teaching program, 03 Assessment, 04 HSC RAP 2025 and goals, 05 HSC results 2026, 06 ERICA presentation, 07 Faculty-specific and team items. The six common numbers apply to the eight classroom faculties; everything else is 07.
- The number for each item is in the **Item no.** column of the **Items** tab (filled in by `setup`). Type a number there to override it.
- If the team folder has a subfolder that starts with the item number, such as `03 Assessment`, the file goes in it. Otherwise it goes in the team folder. The script never creates folders.
- If a file with the same name is already in the folder, `-2`, `-3` and so on is added.
- Upload one file at a time. Staff confirm that parents' and carers' details are removed. Student names can stay, as in the deck.

## How it works
- Staff pick their team, open an item and choose **Upload evidence**. The file is saved in the team folder with the name described above.
- Items with at least one file or link show a green tick. The Sheet's **Ticks** tab shows file count, last uploader and the latest file; **Files** lists every upload; **Log** records uploads, links and removals; **Summary** counts by team.
- Staff can remove their own uploads. The Drive file goes to the bin.
- Files up to 15 MB can be uploaded. For larger files staff add a link instead.

## If setup says the script is not attached to a Sheet
The script must either be opened from the Sheet (**Extensions > Apps Script**), or you paste the Sheet's ID into `SHEET_ID` at the top of `Code.gs`. The ID is the long text between `/d/` and `/edit` in the Sheet's address. Save and run `setup` again.

## Things to check
- The account that owns the script must be a member of the shared drive with at least **Contributor** access, because the script saves the files as that account.
- Staff must be in the same Google organisation (education.nsw.gov.au) as the owner, otherwise Google cannot supply their email and uploads switch off.
- Uploaded files are visible to anyone with access to the team folder, so check folder sharing.
- To change where a team's files go, edit the link on the **Folders** tab.
- To add items, add rows to the **Items** tab and run **SEP tracker > Set up / sync sheets** again. Edits to existing items show on the page straight away.
- Items are grouped by the Example 3 evidence set (1 Engaged learners, 2 School leadership and management, 3 Inclusive education). The Type column (Core or Supporting) and the SEP, reporting and SEF details come from tracker v10.
- After any code change, use **Manage deployments > Edit > New version**, otherwise staff keep seeing the old one.
- If your Google admin blocks Apps Script web apps or sharing within the organisation, ask them to allow it.

## Guided upload (Dec 2026)

The upload panel is now a step-by-step guide with a progress stepper, coaching prompts and icons:

1. **Choose file** – tap or drag a file in (PDF best, up to 15 MB). The prompt repeats what the item needs.
2. **Name it** – "What is it?", course and year, with quick-pick suggestions and a colour-coded preview of the saved name (Team_Item_What_Course_Year).
3. **Check and upload** – summary of file and destination folder, plus the parents'/carers' details confirmation.
4. **Done** – success screen, with "Add another for this item".

"Add a link instead" switches to a 3-step link flow. A "How it works" flowchart sits at the top of the page and remembers if it was closed. Only Index.html changed, so paste it over the old Index.html and deploy a **New version** (Code.gs is unchanged).

## PDF only, with automatic conversion

Everything saved to the team folder is a PDF (checked on the server, not just the page).

- PDFs are accepted as they are (the file is checked to be a real PDF).
- Word (.doc/.docx/.rtf/.odt/.txt), PowerPoint (.ppt/.pptx/.odp), Excel (.xls/.xlsx/.ods/.csv) and images (.jpg/.png/.gif) are converted to PDF on upload. The Log tab records "converted from .docx".
- Anything else is refused with a message to save it as a PDF first.

**One-time setup for conversion (owner only):**
1. In Apps Script, click **Services +** (left sidebar), choose **Drive API** (v3) and **Add**. This is needed for Word, PowerPoint and Excel. Images and PDFs work without it.
2. Select the function `testConversion` and click **Run**. Approve the new permissions (Documents). The log should say "OK" twice.
3. **Deploy > Manage deployments > Edit > New version > Deploy.**

Until step 1 is done, Word/PowerPoint/Excel uploads show a friendly "save it as a PDF" message instead.

## Live progress on the team pages

The web app can also show live progress (it refreshes itself every 30 seconds):

| Where | Embed URL (Insert > Embed > By URL) |
|---|---|
| One faculty or team page | `<exec link>?view=progress&team=HSIE` |
| Home page (all teams) | `<exec link>?view=progress` |

Use the team name with `+` or `%20` for spaces, for example `team=Teaching+and+Learning`, `team=Senior+Executive` or `team=LaST+Team` (upper or lower case, `and` or `&` both work). It shows a progress ring, "X of Y items collected", what is still to collect with due dates (the item's "Upload:" description), and what is collected. No names or emails are shown.

The upload tracker also accepts `?team=HSIE` so a team page's "Upload evidence" button can open it with that team already selected.

Needs: Progress.html added to the Apps Script project (**+** > HTML > name it `Progress`), the new Code.gs and Index.html, then **Deploy > Manage deployments > Edit > New version**.

**Compact mode:** add `&compact=1` (for example `?view=progress&team=HSIE&compact=1`) to show only the progress ring, counts, live marker and upload button, without the item lists. Use this on team pages, which already list every item.

## Live team checklist (1 Dec 2026)

Each team page now has one embed instead of a live box plus a static list: `exec?view=list&team=<Team+Name>`.

- It shows the team header (folder, Evidence HQ and printable list buttons), a live progress bar, then the checklist in due-date groups with the colour-coded set, SEP link and example links. Collected items get a tick, drop the examples and move to a "Collected" group.
- Every item has an **Upload evidence** button (`?team=...&item=E-058`) that opens the upload wizard on that item.
- `Lists.gs` holds the example links, SEP wording, due-date group and team folder/PDF ids (generated from the 16 team pages). Items that are not in `LISTX` fall back to their Items-tab values.
- Add the file `Lists.gs` to Apps Script alongside Code.gs and Items.gs, replace Code.gs, Index.html and Progress.html, then Deploy > Manage deployments > Edit > New version.

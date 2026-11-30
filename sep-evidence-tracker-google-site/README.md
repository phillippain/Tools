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

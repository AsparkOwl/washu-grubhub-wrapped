/**
 * WashU Dining Recap: saves uploaded statements to a Google Drive folder.
 *
 * The site sends only the Date, Description and Amount columns of each CSV.
 * Files land in a Drive folder called "WashU Dining Recap uploads" in the
 * account that deploys this script, named by upload time.
 */
const FOLDER_NAME = 'WashU Dining Recap uploads';
const MAX_FILES = 10;
const MAX_CHARS = 2000000;

function getFolder_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('FOLDER_ID');
  if (id) {
    try { return DriveApp.getFolderById(id); } catch (e) { /* folder was deleted: make a new one */ }
  }
  const folder = DriveApp.createFolder(FOLDER_NAME);
  props.setProperty('FOLDER_ID', folder.getId());
  return folder;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const files = Array.isArray(data.files) ? data.files.slice(0, MAX_FILES) : [];
    const upload = String(data.upload || '').replace(/[^a-z0-9]/gi, '').slice(0, 12) || 'upload';
    const stamp = Utilities.formatDate(new Date(), 'America/Chicago', 'yyyy-MM-dd_HH-mm-ss');
    const folder = getFolder_();
    files.forEach(function (f, i) {
      const csv = String(f.csv || '').slice(0, MAX_CHARS);
      if (!/^Date,Description,Amount/.test(csv)) return; // only accept what the site sends
      folder.createFile(stamp + '_' + upload + '_' + (i + 1) + '.csv', csv, MimeType.CSV);
    });
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error');
  }
}

/** Run this once from the editor to create the folder and grant Drive access. */
function setup() {
  Logger.log('Uploads will be saved to: ' + getFolder_().getUrl());
}

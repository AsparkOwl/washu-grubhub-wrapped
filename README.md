# WashU Dining Recap

A year-in-review for WashU campus dining: Grubhub orders and in-person purchases. Drop in one or more Bear Bucks or Meal Points statements exported as CSVs and get a set of recap cards: top spots, total spent, busiest hour, day and month, longest streak, and more.

Everything runs in your browser. The CSV is never uploaded or stored anywhere.

**Expected CSV columns:** `Date`, `Description`, `Amount` (a `Balance` column is ignored). Grubhub campus orders are charges whose description contains `_Online_`, such as `Ibby's Express_DUC_Online_Grubhub`. In-person purchases (such as `Subway_Mallinckrodt Center_1st Floor_2`) count too. Off-campus Grubhub orders, vending machines and deposits are skipped, and refunded orders are removed.

You can add several statements at once (for example, one per semester). Rows that appear in more than one file because the date ranges overlap are counted once.

## Saving uploads to Google Drive

`apps-script/Code.gs` is a Google Apps Script web app that saves each upload (Date, Description and Amount columns only) to a Drive folder. Deploy it as a web app, then put its URL in `SAVE_URL` in `index.html`. While `SAVE_URL` is empty, nothing is uploaded.

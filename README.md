# WashU Grubhub Wrapped

A year-in-review for WashU Grubhub campus dining orders. Drop in one or more Bear Bucks statements exported as CSVs and get a set of recap cards: top spots, total spent, busiest hour, day and month, longest streak, and more.

Everything runs in your browser. The CSV is never uploaded or stored anywhere.

**Expected CSV columns:** `Date`, `Description`, `Amount` (a `Balance` column is ignored). Campus orders are charges whose description contains `_Online_`, such as `Ibby's Express_DUC_Online_Grubhub`. Off-campus Grubhub orders, in-person purchases and deposits are skipped, and refunded orders are removed.

You can add several statements at once (for example, one per semester). Rows that appear in more than one file because the date ranges overlap are counted once.

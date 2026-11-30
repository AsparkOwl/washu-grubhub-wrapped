# WashU Grubhub Wrapped

A year-in-review for WashU Grubhub campus dining orders. Drop in a Bear Bucks statement exported as a CSV and get a set of recap cards: top spots, total spent, busiest hour, day and month, longest streak, and more.

Everything runs in your browser. The CSV is never uploaded or stored anywhere.

**Expected CSV columns:** `Date`, `Description`, `Amount` (a `Balance` column is ignored). Campus orders are charges whose description contains `_Online_`, such as `Ibby's Express_DUC_Online_Grubhub`. Off-campus Grubhub orders, in-person purchases and deposits are skipped, and refunded orders are removed.

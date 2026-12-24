# 4 · Two design decisions

## Computed · Q2
Before, read the title and count available copy records on each check. After, read one book. Selected fields before and after follow.

```json
{"_id":"B001","title":"Dune"}
```
```json
{"_id":"B001","title":"Dune","totalCopies":2,"availableCopies":1}
```

At 400 checks and 200 circulation writes per day the benefit is modest. Every checkout decrements and every return increments the count in the same transaction as the status change. Adding an available copy increments both counters. Compare counters with copy records periodically. With only three copies per title, benchmark direct counting before keeping this optimization.

## Extended Reference · Q6
Before, history needs copies and books to display titles. After, the loan includes selected book details.

```json
{"_id":"L001","memberId":"M001","copyId":"C001"}
```
```json
{"_id":"L001","memberId":"M001","copyId":"C001","bookId":"B001","bookTitle":"Dune"}
```

One history query now returns title text. Each loan uses extra storage. Derive both added fields from the scanned copy and its book, never from user input. Historical titles stay as issued, so catalogue corrections will not appear in old history unless explicitly backfilled.

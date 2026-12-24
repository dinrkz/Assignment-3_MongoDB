# 3 · Collection contracts

[One Extended JSON example per collection](../../data/samples). Dates use MongoDB Extended JSON $date in UTC. All fields below are required unless marked optional. IDs and references are nonempty strings with a collection prefix. All _id indexes are built in. Other indexes are proposals for Endterm.

## books · [sample](../../data/samples/books.json)
- String fields include _id, title and its trimmed lowercase titleKey (1–250 characters), isbn (13 digits) and category (1–60). Optional description up to 500 characters.
- authors is an array of 1–8 objects with name (string, 1–100) and role (string, author or editor).
- Int32 publicationYear between 1400 and the current year. Int32 counts satisfy 0 ≤ availableCopies ≤ totalCopies. Both count only circulating inventory.
- Q1 uses {titleKey:1}. Q2 and Q3–4 use _id. No growing histories. Counters occupy fixed space.

## copies · [sample](../../data/samples/copies.json)
- Strings _id, bookId, barcode (unique, 1–32), shelfLocation (1–20), status (available or on_loan).
- Unique {barcode:1} for Q3–4. {bookId:1,status:1} supports Q2 inventory reconciliation. Each new copy adds a document.

## members · [sample](../../data/samples/members.json)
- Strings _id, fullName (1–120), studentId (1–32), email (valid address up to 254 characters). Date registrationDate cannot be in the future.
- Unique {studentId:1} for Q8 and desk lookup. Q3, Q5 and Q6 use the member ID. No history arrays.

## loans · [sample](../../data/samples/loans.json)
- Strings _id, memberId, copyId, bookId, bookTitle (1–250), status (active or returned). Date loanDate precedes Date dueDate by 14 days. returnDate is null until returned, then a Date at or after checkout. Overdue means active with dueDate before now.
- Q3–4 use unique {copyId:1} filtered to active loans. Q6 uses {memberId:1,loanDate:-1}. Q7 uses {status:1,dueDate:1}. Each checkout adds one record. Paginate histories.

## reservations · [sample](../../data/samples/reservations.json)
- Strings _id, memberId, bookId and status (waiting, fulfilled, cancelled or expired). Date expirationDate is seven days after Date reservationDate.
- Q5 uses unique {memberId:1,bookId:1} filtered to waiting requests. Transition expired requests before accepting replacements. Q4 notification order uses {bookId:1,status:1,reservationDate:1}. One document per request keeps queues out of books.

# 5 · Test the design

Read [queries.js](queries.js) with the [samples](../../data/samples). The code is for mongosh on a replica set. Expected outcomes below are design checks.

1. Prefix du returns Dune with its author credit from a single book. A substring in the middle of a title will not match.
2. B001 returns one available copy out of two. This number is informational. Checkout must check the physical copy again.
3. After loading the five samples as Extended JSON, checkout("LIB-0001","M001","L002") must fail because C001 is out. No count changes. For a successful test, add the missing second copy and run the following in a disposable database after loading queries.js.

```js
db.copies.createIndex({barcode:1}, {unique:true})
db.loans.createIndex({copyId:1}, {unique:true, partialFilterExpression:{status:"active"}})
db.copies.insertOne({_id:"C002",bookId:"B001",barcode:"LIB-0002",status:"available",shelfLocation:"F-12"})
checkout("LIB-0002","M001","L002")
```

Expected result with this draft's policy allowing multiple copies per student: B001 shows zero available, C002 is on loan and L002 exists. A second checkout of C002 must fail. For returns, match an active loan once and update the loan, copy and counter together. Before production, add retry handling for transient errors and uncertain commits.

## Why a mixed design?
A normalized SQL design could join author credits to books and loans to copies and books, with foreign keys enforcing links. Here credits fit inside one book because catalogue pages need them together. Members and copies have independent updates. Loans and reservations grow each year so they remain separate collections. Both approaches can use transactions.

A single book read covers search display and availability. The cost is duplicated title text and coordinated counter updates. MongoDB does not enforce these cross-collection links automatically. At this modest scale the mixed model keeps most records independent. If availability checks fall sharply, remove the counters and count copies by book and status. If one title receives 100,000 requests, page through the indexed reservation collection without enlarging the book.

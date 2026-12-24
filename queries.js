// mongosh · Run in a disposable library database. Q1 and Q2 only read.
printjson(db.books.find({titleKey: /^du/},
  {title: 1, authors: 1, availableCopies: 1}).sort({titleKey: 1}).limit(20).toArray())
printjson(db.books.findOne({_id: "B001"}, {availableCopies: 1, totalCopies: 1}))

// Q3 · Call explicitly on a replica set with the active-copy unique index.
function checkout(barcode, memberId, loanId) {
  const session = db.getMongo().startSession()
  const lib = session.getDatabase(db.getName())
  try {
    session.startTransaction({readConcern: {level: "snapshot"}, writeConcern: {w: "majority"}})
    if (!lib.members.findOne({_id: memberId})) throw Error("Unknown member")
    const copy = lib.copies.findOneAndUpdate(
      {barcode, status: "available"}, {$set: {status: "on_loan"}},
      {returnDocument: "after"})
    if (!copy) throw Error("Copy unavailable")
    const book = lib.books.findOneAndUpdate(
      {_id: copy.bookId, availableCopies: {$gt: 0}},
      {$inc: {availableCopies: -1}}, {returnDocument: "after"})
    if (!book) throw Error("Check inventory")
    const now = new Date()
    lib.loans.insertOne({_id: loanId, memberId, copyId: copy._id,
      bookId: book._id, bookTitle: book.title, loanDate: now,
      dueDate: new Date(now.getTime() + 14 * 86400000), returnDate: null, status: "active"})
    session.commitTransaction()
  } catch (error) {
    try { session.abortTransaction() } catch (_) { /* transaction already closed */ }
    throw error
  } finally {
    session.endSession()
  }
}

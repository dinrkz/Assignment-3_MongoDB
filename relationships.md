# 2 · From relationships to collections

![Conceptual relationships](ERD.svg)

Counts are planning estimates except for the eight-credit scope. Each child has one parent per incoming edge. Members borrow many titles and a title reaches many members through copies and loans. Reservations independently connect members and titles many-to-many.

**Book and author credit.** Search results show credits with each title. We search by title, never by a global author profile. A credit describes this edition and changes only with catalogue corrections. Embed one to eight credits. Review the cap before accepting large anthologies.

**Book and copy.** Availability checks need a count. Staff look up individual copies by barcode and change their status independently. Keep copies separate with bookId, even though most titles have only three copies.

**Copy and loan.** Staff need current status at checkout. They can retrieve loans by copy, and returns change loan records separately. Years of history accumulate, so reference copyId and allow only one active loan per copy.

**Member and loan.** Students open history separately from registration details. History is filtered by member and sorted by date. Returns change frequently even when the profile is unchanged. Reference memberId.

**Book and reservation.** Catalogue searches do not display the queue. Staff retrieve it by title in time order. Requests expire independently and can accumulate for years. Reference bookId.

**Member and reservation.** A profile is read without expired requests. Cancellation searches by member and title, and request state changes independently. Reference memberId.

![MongoDB collection relationships](CRD.svg)

Arrows point from stored IDs to their targets. The dashed link is derived from the scanned copy at checkout. The title snapshot keeps historical wording. A waitlist is notification-only and does not guarantee priority at the desk.

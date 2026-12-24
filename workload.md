# 1 · Workload

Students use the university library catalogue to find a title and check whether a copy is available. At the desk, staff scan a specific copy for checkout or return. Students can join a waiting list when every copy is out. The library wants fast search and a reliable record of who holds each copy.

## One-year forecast
Synthetic planning scenario with 240 service days. Counts include historical records. Assume no withdrawals or deletions this year.

| Entity | Now | Year 1 | Approx. BSON | Basis |
|---|---:|---:|---:|---|
| Books | 5,000 | 6,000 | 1 KB | 10 subject areas × 500 titles, then 100 more per area |
| Copies | 15,000 | 18,000 | 0.3 KB | 3 copies per title on average |
| Members | 3,000 | 4,000 | 0.5 KB | Three cohorts of 1,000 plus an incoming cohort |
| Loans | 20,000 | 44,000 | 0.4 KB | 200 past days × 100, then 240 × 100 |
| Reservations | 5,000 | 11,000 | 0.3 KB | 200 past days × 25, then 240 × 25 |

Sizes are rounded capacity allowances including field names and room for longer values. Books allow several author names and a description. Members include contact strings. Transactions mostly carry IDs and dates, with a title on loans. Copies have short codes. At these allowances the forecast is 34.3 MB before indexes and replication (decimal units).

## Ranked operations
| Rank | Operation | Type | Per service day | Target |
|---|---|---|---:|---|
| 1 | Search by title prefix | Read | 500 | Under 100 ms |
| 2 | Check availability by book ID | Read | 400 | Latest committed count on primary |
| 3 | Issue a scanned copy | Write | 100 | Durable, no double checkout |
| 4 | Return a copy | Write | 100 | Durable, increment once |
| 5 | Join a title waitlist | Write | 25 | One active request per member and title |
| 6 | List personal loan history | Read | 50 | Under 200 ms |
| 7 | List overdue loans | Read | 5 | Under 1 second |
| 8 | Register a member | Write | 4.17 avg | Unique student ID, durable |

Assume 250 visitors make two searches each. Four in five searches lead to a check, one in four checks to checkout and one in sixteen to a reservation. At steady state returns balance new loans. One in five visitors checks history. Staff run five overdue checks daily and register 1,000 students over 240 days.

Search and availability affect most visits. Checkout can assign one copy twice if mishandled, so it leads the writes. Returns free stock. A lost queue position is more disruptive than a delayed history view. Overdue checks support daily work, while registration is concentrated near term start.

# Campus library · MongoDB
Assignment 3 | Advanced Databases | Working draft

A student searches for a title, checks availability and borrows a physical copy at the desk. A reservation records interest in a title without locking a particular copy. All volumes and records are synthetic.

| Review owner | Design notes | First decision to check |
|---|---|---|
| Zhasulan | [1 · Workload](docs/a3/workload.md) | Are 240 service days and 100 loans per day reasonable? |
| Adil | [2 · Relationships](docs/a3/relationships.md) · [4 · Patterns](docs/a3/patterns.md) | Should reservations block checkout? |
| Dimash | [3 · Schemas](docs/a3/schemas.md) · [5 · Evaluation](docs/a3/evaluation.md) | Can two desks issue the same copy? |

![Collection design](docs/a3/CRD.svg)

## Walk through the draft
1. Open the [five sample documents](data/samples). One copy is on loan. Another is available.
2. Inspect [the queries](docs/a3/queries.js). The samples illustrate links and do not seed an entire database. The checkout scenario needs the extra copy described in step 5.
3. Edit the Markdown and DOT sources. Regenerate diagrams from docs/a3 with `dot -Tsvg ERD.dot -o ERD.svg` and the equivalent for CRD.
4. Before submission, put all five sections, diagrams, examples and queries inside a readable PDF (10 pages maximum plus cover). Include everyone on the cover. Upload A3_LastName_FirstName_Group.pdf and the repository link to LMS by the end of week 4. Verify instructor access and prepare individually.

## AI usage draft
ChatGPT drafted the assumptions, model, diagrams, documents and query examples. Record the team's actual checks, revisions and reasons here before submitting.


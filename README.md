# Database Design

[Open the course](https://snowwulf96.github.io/database-design/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Tables, relationships, keys, constraints, normalisation, and safe schema evolution.

30 lessons across 10 modules. Each lesson includes a core explanation, a worked example, an exercise, hints, a solution, and a quiz. The course also has a searchable reference, downloads, and browser-local progress.

## Learning path

Useful first: [SQL Foundations](https://snowwulf96.github.io/sql-basics/).

| Module | Topic | Lessons | Coverage |
| --- | --- | --- | --- |
| 1 | Start with the business meaning | 3 | Entities, attributes, and events; Declare what one row represents; A table is a data contract |
| 2 | Choose value domains | 3 | Types and SQLite’s flexible storage; NULL, required fields, and empty strings; Defaults are not validation rules |
| 3 | Identity and key choices | 3 | Candidate keys and optional uniqueness; Natural and surrogate keys across sources; Composite keys and SQLite row identity |
| 4 | Enforce the important rules | 3 | CHECK and NOT NULL belong together; Declare and verify foreign-key enforcement; Restrict, cascade, or retain a missing reference |
| 5 | Represent cardinality explicitly | 3 | One-to-one is an enforced maximum; One parent, many children, optional or mandatory; Many-to-many relationships need a junction grain |
| 6 | Dependencies and normal forms | 3 | A functional dependency is a business rule; First normal form and independent repeated values; Second normal form: avoid partial dependencies |
| 7 | Refine the dependency model | 3 | Third normal form and transitive descriptions; BCNF: every nontrivial determinant is a superkey; Lossless joins and preserving the right facts |
| 8 | Choose models for the workload | 3 | OLTP and analytical schemas answer different needs; Current state and historical versions; Denormalise deliberately, with a maintenance contract |
| 9 | Evolve a live schema | 3 | Add a field and backfill an agreed value; Expand-contract changes and compatible writers; Migration order and constraint-aware loading |
| 10 | Review, test, and document the result | 3 | Test positive and negative cases; Document meanings that DDL cannot fully express; Project: a small order schema with real integrity |

## Practice environment

Browser exercises run locally in a pinned Pyodide 0.27.7 Python runtime, with SQLite when needed. They do not connect to a production database or cloud account. SQL practice uses SQLite; database-specific syntax and behaviour are labelled. Each run starts with fresh sample data and temporary files.

Progress and drafts are saved in this browser only, without an account or cross-device sync. Clearing browser storage clears progress. Download code you want to retain. Do not paste secrets.

## Develop and verify

Use Node.js 22+ and Python 3 with SQLite. There are no npm dependencies.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The server prints a localhost URL. Serve over HTTP rather than opening index.html directly. GitHub Actions checks the course and deploys main-branch pushes to GitHub Pages.

Content is in curriculum.js. Branding is in course.js. Static output is built into dist/.

## Verification and limits

The recorded run passed 128 execution checks and 8 engine/metadata tests. See [REVIEW.md](REVIEW.md) and [verification.json](verification.json). These checks catch specified mistakes, not every possible incorrect program.

## Primary references

- [Berkeley: relational design and dependencies](https://cs186berkeley.net/notes/note13/)
- [SQLite table definitions](https://www.sqlite.org/lang_createtable.html)
- [SQLite STRICT tables](https://www.sqlite.org/stricttables.html)
- [PostgreSQL constraint concepts](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [SQLite rowid and composite-key tables](https://www.sqlite.org/withoutrowid.html)
- [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html)
- [Normalisation fundamentals](https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/access/database-normalization-description)
- [SQLite schema changes](https://www.sqlite.org/lang_altertable.html)

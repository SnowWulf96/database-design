# Database Design

[Open the course](https://snowwulf96.github.io/database-design/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Tables, relationships, keys, constraints, normalisation, and safe schema evolution.

30 focused lessons in 10 modules, with 18 linked concept guides. Each guide uses a course example and links to primary documentation. Lessons keep definitions optional rather than inserting a glossary wall into the exercise. Related commands and methods are grouped around useful tasks.

Practice includes runnable examples, challenges, hints, solutions, and a quick concept question. Progress stays in this browser only; there is no account or cross-device sync.

## Learning path

Useful first: [SQL Foundations](https://snowwulf96.github.io/sql-basics/).

| Module | Topic | Lessons |
| --- | --- | --- |
| 1 | Start with the business meaning | Entities, attributes, and events; Declare what one row represents; A table is a data contract |
| 2 | Choose value domains | Types and SQLite’s flexible storage; NULL, required fields, and empty strings; Defaults are not validation rules |
| 3 | Identity and key choices | Candidate keys and optional uniqueness; Natural and surrogate keys across sources; Composite keys and SQLite row identity |
| 4 | Enforce the important rules | CHECK and NOT NULL belong together; Declare and verify foreign-key enforcement; Restrict, cascade, or retain a missing reference |
| 5 | Represent cardinality explicitly | One-to-one is an enforced maximum; One parent, many children, optional or mandatory; Many-to-many relationships need a junction grain |
| 6 | Dependencies and normal forms | A functional dependency is a business rule; First normal form and independent repeated values; Second normal form: avoid partial dependencies |
| 7 | Refine the dependency model | Third normal form and transitive descriptions; BCNF: every nontrivial determinant is a superkey; Lossless joins and preserving the right facts |
| 8 | Choose models for the workload | OLTP and analytical schemas answer different needs; Current state and historical versions; Denormalise deliberately, with a maintenance contract |
| 9 | Evolve a live schema | Add a field and backfill an agreed value; Expand-contract changes and compatible writers; Migration order and constraint-aware loading |
| 10 | Review, test, and document the result | Test positive and negative cases; Document meanings that DDL cannot fully express; Project: a small order schema with real integrity |

## Practice environment

Python and SQLite exercises run in pinned Pyodide 0.27.7 with fresh sample data. Vendor-specific syntax and platform labs are labelled. Browser models do not run DAX/M, Spark, Terraform, Kubernetes, Argo, or cloud administration.

0 lessons have optional external labs with their required tools and permissions stated. AD, Microsoft 365, Power BI, cloud, and other vendor services were not provisioned or changed by this course. Some portable Bash/CMD/Git examples were separately run in isolated practice folders; the central release report records that exact scope.

## Develop and check

Use Node.js 22+ and Python 3 with SQLite. No npm dependencies are required.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The build writes dist/. GitHub Actions checks and publishes main-branch updates to Pages. Use HTTP localhost, rather than opening index.html as a file. Lessons are in curriculum.js and any imported lesson files; linked guide content is in concepts.js.

## Recorded verification

11 engine/metadata tests and 128 execution checks passed. These establish the specified contracts, not correctness of arbitrary submissions or production configuration. See [REVIEW.md](REVIEW.md), [verification.json](verification.json), and the [central coverage review](https://github.com/SnowWulf96/data-learning-hub/blob/main/COVERAGE.md).

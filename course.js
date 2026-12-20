export const course = {
  "title": "Database Design",
  "subject": "Database Design",
  "mark": "db.",
  "storageKey": "database-design:v1",
  "headline": "Design the data.<br>Make it dependable.",
  "description": "Start with what a row means. Build tables, relationships, constraints, and schemas that can evolve safely.",
  "introduction": "Detailed explanations, worked examples, practice tasks, and failure cases. Follow the course in order or use the reference when you need a reminder.",
  "requirementsNotice": "Browser SQL uses SQLite; production engine differences are named where they matter.",
  "finish": "You have practised the foundations and seen where simplified examples stop. Keep experimenting, explain the evidence behind your choices, and use the references for platform details.",
  "repository": "https://github.com/SnowWulf96/database-design",
  "companion": [
    "Learning library",
    "https://snowwulf96.github.io/data-learning-hub/"
  ],
  "playgroundLanguage": "sql",
  "runtime": "browser",
  "starterCode": "SELECT 1 AS first_small_win;",
  "previewCode": "question → query → result → check",
  "previewOutput": "A result you can explain",
  "resources": [
    [
      "Berkeley: relational design and dependencies",
      "https://cs186berkeley.net/notes/note13/"
    ],
    [
      "SQLite table definitions",
      "https://www.sqlite.org/lang_createtable.html"
    ],
    [
      "SQLite STRICT tables",
      "https://www.sqlite.org/stricttables.html"
    ],
    [
      "PostgreSQL constraint concepts",
      "https://www.postgresql.org/docs/current/ddl-constraints.html"
    ],
    [
      "SQLite rowid and composite-key tables",
      "https://www.sqlite.org/withoutrowid.html"
    ],
    [
      "SQLite foreign keys",
      "https://www.sqlite.org/foreignkeys.html"
    ],
    [
      "Normalisation fundamentals",
      "https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/access/database-normalization-description"
    ],
    [
      "SQLite schema changes",
      "https://www.sqlite.org/lang_altertable.html"
    ]
  ]
};

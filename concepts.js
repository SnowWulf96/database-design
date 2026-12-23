// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "entities-attributes-and-events",
    "title": "Entities, attributes, and events",
    "pattern": "entit|attribute|event",
    "explanation": "An entity is a thing you need to describe, such as a customer. An attribute is one fact about it, such as its name. An event records something that happened, such as an order being placed; its identity and time may differ from the thing it concerns.",
    "example": "Customer 42 is an entity; its email is an attribute; order 700 is an event involving that customer.",
    "reading": "https://www.postgresql.org/docs/current/tutorial-table.html"
  },
  {
    "id": "grain-and-data-contracts",
    "title": "Grain and data contracts",
    "pattern": "grain|contract|one row",
    "explanation": "Grain is the precise meaning of one row. A data contract states agreed meanings and rules, not just column names. Declaring grain prevents a table from mixing incompatible things such as one row per order and one row per order line.",
    "example": "At order-line grain, (order_id, line_number) identifies one purchased line; order-level postage should not be blindly summed on every line.",
    "reading": "https://www.postgresql.org/docs/current/ddl-basics.html"
  },
  {
    "id": "types-domains-and-validation",
    "title": "Types, domains, and validation",
    "pattern": "type|domain|validat|STRICT",
    "explanation": "A type says what kind of value a column stores. A domain is the set of values the business permits, such as a positive quantity or an approved status. Validation checks those rules; a compatible storage type alone does not prove the value is sensible.",
    "example": "An integer can store -3, but a rule for purchased quantity may require an integer greater than zero. SQLite’s flexible typing needs its own explicit choices.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html"
  },
  {
    "id": "null-required-fields-and-defaults",
    "title": "NULL, required fields, and defaults",
    "pattern": "NULL|nullable|required|default",
    "explanation": "NULL represents an absent or unknown value. NOT NULL makes a field required. A default supplies a value when an INSERT omits the column; it does not reject every unsuitable value someone explicitly supplies. Empty text and zero have their own meanings.",
    "example": "DEFAULT 'pending' fills an omitted status, but CHECK is needed to reject a supplied status such as 'nonsense'.",
    "reading": "https://www.postgresql.org/docs/current/ddl-default.html"
  },
  {
    "id": "keys-uniqueness-and-identity",
    "title": "Keys, uniqueness, and identity",
    "pattern": "key|identity|unique|ROWID",
    "explanation": "A key identifies a row. A candidate key is a minimal set of columns that can uniquely identify it; a primary key is the chosen candidate. A unique constraint prevents duplicate allowed key combinations, but nullable uniqueness rules vary by engine.",
    "example": "An email may be unique today without being a suitable permanent identity if addresses can change or be reused.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-PRIMARY-KEYS"
  },
  {
    "id": "natural-surrogate-and-composite-keys",
    "title": "Natural, surrogate, and composite keys",
    "pattern": "natural|surrogate|composite",
    "explanation": "A natural key comes from the business data, such as an approved product code. A surrogate key is an assigned identifier with no necessary business meaning. A composite key uses several columns together, so each part alone need not be unique.",
    "example": "(order_id, line_number) identifies a line. A generated line_id is an alternative surrogate, but may still need a unique rule on that business combination.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-UNIQUE-CONSTRAINTS"
  },
  {
    "id": "constraints-check-and-foreign-keys",
    "title": "Constraints, CHECK, and foreign keys",
    "pattern": "constraint|CHECK|foreign.key|referential|FK",
    "explanation": "A constraint is a rule enforced by the database. CHECK tests values in a row, NOT NULL rejects missing fields, and a foreign key requires an allowed reference to another key. Engine settings can affect enforcement, so declaration and enforcement both need checking.",
    "example": "An order customer_id should reference an existing customer. CHECK(quantity > 0) alone does not replace NOT NULL when quantity is required.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html"
  },
  {
    "id": "cardinality-optionality-and-relationships",
    "title": "Cardinality, optionality, and relationships",
    "pattern": "cardinalit|one.to.one|one.to.many|many.to.many|optional|relationship",
    "explanation": "Cardinality describes how many related rows are allowed. Optionality asks whether a relationship may be absent. A foreign key alone usually permits many child rows per parent; uniqueness and NOT NULL add different restrictions.",
    "example": "A customer may have many orders. A one-to-one profile needs a unique customer reference; a required reference also needs NOT NULL.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK"
  },
  {
    "id": "junction-tables-and-relationship-grain",
    "title": "Junction tables and relationship grain",
    "pattern": "junction|many.to.many",
    "explanation": "A junction table records the link between two things when each can relate to many of the other. Its grain is one permitted relationship or relationship event. Decide whether repeating a pair is forbidden or represents a distinct event.",
    "example": "student_course can store one row per student-course enrolment, with a unique student_id/course_id pair if repeat enrolments are not allowed.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK"
  },
  {
    "id": "cascade-and-restrict",
    "title": "Cascade and restrict",
    "pattern": "cascade|restrict|referential action",
    "explanation": "A referential action defines what happens to related rows when a referenced key is changed or deleted. CASCADE propagates that action. RESTRICT or an appropriate NO ACTION rule can refuse a change that would leave an invalid reference, with engine-specific timing differences.",
    "example": "Deleting an order may intentionally delete its lines. Deleting a customer may instead need to be refused while retained orders refer to it.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK"
  },
  {
    "id": "functional-dependencies-and-determinants",
    "title": "Functional dependencies and determinants",
    "pattern": "dependenc|determinant|superkey|BCNF",
    "explanation": "A functional dependency means that, under a business rule, one set of values determines another. That first set is a determinant. A superkey is a set of columns that uniquely identifies rows, possibly with unnecessary columns included. These are rules about all allowed data, not just a coincidence in a sample.",
    "example": "If each product_code determines exactly one current product_name, storing the name repeatedly can create inconsistent copies when it changes.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html"
  },
  {
    "id": "normalisation-and-update-anomalies",
    "title": "Normalisation and update anomalies",
    "pattern": "normal|anomal|decompos",
    "explanation": "Normalisation organises tables around dependencies to reduce contradictory copies of facts. An update anomaly occurs when one real-world change requires several stored copies to change consistently. Splitting tables should preserve facts and allow the intended joins to reconstruct the result.",
    "example": "Store a department’s current name once, then reference it from employees, instead of updating that name in every employee row.",
    "reading": "https://www.postgresql.org/docs/current/tutorial-fk.html"
  },
  {
    "id": "first-second-and-third-normal-forms",
    "title": "First, second, and third normal forms",
    "pattern": "first.normal|second.normal|third.normal|1NF|2NF|3NF",
    "explanation": "First normal form treats each row-column position as one value of its declared domain, without independent repeating groups. Second normal form also removes non-key facts that depend on only part of a candidate key. Third normal form also controls dependencies through other non-key facts; the lessons state the formal conditions.",
    "example": "A line keyed by (order_id, product_id) should not repeatedly store a product name that depends only on product_id.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html"
  },
  {
    "id": "bcnf-and-lossless-decomposition",
    "title": "BCNF and lossless decomposition",
    "pattern": "BCNF|lossless|decomposition|nontrivial",
    "explanation": "BCNF means Boyce–Codd normal form: for every nontrivial functional dependency, its determinant is a superkey. Nontrivial means the determined field is not already included in the determinant. Lossless decomposition splits a relation so the intended join reconstructs it without inventing extra rows.",
    "example": "Splitting repeated descriptions is useful only when the relationships preserve which facts originally belonged together.",
    "reading": "https://www.postgresql.org/docs/current/tutorial-join.html"
  },
  {
    "id": "oltp-analytics-and-denormalisation",
    "title": "OLTP, analytics, and denormalisation",
    "pattern": "OLTP|analyt|denormal|read.model",
    "explanation": "OLTP means online transaction processing: workloads such as recording individual orders. Analytics summarises data to answer broader questions. Denormalisation deliberately stores some repeated or derived data to serve a workload, with an explicit plan to keep it correct.",
    "example": "A reporting table may store a precomputed daily total, but must define who updates it, how late corrections arrive, and how it can be rebuilt.",
    "reading": "https://www.postgresql.org/docs/current/rules-materializedviews.html"
  },
  {
    "id": "history-effective-dates-and-versions",
    "title": "History, effective dates, and versions",
    "pattern": "histor|version|effective|current.state",
    "explanation": "Current-state data describes the latest known value. History retains earlier versions or events. Effective dates say when a value applies to the business; recording time says when your system learned or stored it. Those times can differ.",
    "example": "An address correction learned today may be effective from last month, so a single updated_at column cannot express every historical question.",
    "reading": "https://www.postgresql.org/docs/current/datatype-datetime.html"
  },
  {
    "id": "ddl-migrations-and-backfills",
    "title": "DDL, migrations, and backfills",
    "pattern": "DDL|migration|backfill|ALTER|expand.contract",
    "explanation": "DDL means data definition language: statements that define database objects, such as CREATE TABLE. A migration is a versioned change to a schema or data. A backfill supplies agreed values to existing rows; expand-contract introduces a compatible change before removing the old shape.",
    "example": "Add a nullable column, teach writers to populate it, backfill old rows, verify the result, then require it where appropriate.",
    "reading": "https://www.postgresql.org/docs/current/ddl-alter.html"
  },
  {
    "id": "data-dictionaries-and-positive-negative-tests",
    "title": "Data dictionaries and positive/negative tests",
    "pattern": "dictionary|positive|negative|capstone|document",
    "explanation": "A data dictionary records field meanings, units, allowed values, ownership, and relationships. Positive tests show valid data is accepted; negative tests show invalid data is rejected. A schema passing one valid INSERT is not proof that it enforces the intended rules.",
    "example": "Test that a valid order line succeeds and that a missing required customer, duplicate business key, or negative quantity is rejected.",
    "reading": "https://www.postgresql.org/docs/current/ddl-constraints.html"
  }
];

window.REVISION_BANK = {
 "lec": 7,
 "title": "Apache Hive I — Architecture, Updates & Alternatives",
 "questions": [
  {
   "id": "BD7-01",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Apache Hive ships out of the box with a built-in official Apache ODBC driver.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD7-02",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In Lecture 7's fine-grained update example (UPDATE sales SET amount = 350 WHERE id = 3), what does Hive actually write to disk?",
   "options": [
    "A full rewrite of the entire sales table replacing every unchanged row on disk",
    "Only the single integer cell 350 patched directly inside the middle of base_0000001/",
    "A delete marker for the old row and an insert of the new row (350) in small ORC delta files",
    "A JSON configuration entry stored permanently inside mapred-site.xml"
   ],
   "answer": 2
  },
  {
   "id": "BD7-03",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which statement accurately describes Hive's locking support during transactions?",
   "options": [
    "Hive disables locking completely and exposes uncommitted or aborted delta files to every reader",
    "Hive enforces strict cell-level and row-level locks while blocking all concurrent SELECT queries",
    "Hive requires manual CLI unlocking after every single INSERT INTO or SELECT query",
    "Hive uses table-level and partition-level locks (no row locks) with snapshot reads"
   ],
   "answer": 3
  },
  {
   "id": "BD7-04",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which SQL-on-Hadoop alternative turns SQL queries via JDBC into HBase scans using server-side coprocessors?",
   "options": [
    "Apache Phoenix",
    "Apache Presto",
    "Apache Tez",
    "Apache Drill"
   ],
   "answer": 0
  },
  {
   "id": "BD7-05",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Apache Hive's Beeline CLI can connect to HiveServer2 remotely over JDBC.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD7-06",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What is the exact difference between Minor Compaction and Major Compaction in Hive?",
   "options": [
    "Minor merges delta files together; Major rewrites the base files and applies deletes",
    "Minor deletes the entire base table; Major backs up the Hive Metastore to MySQL",
    "Minor locks individual cells; Major converts ORC files back into plain-text CSV",
    "Minor runs only during table creation; Major runs only on non-transactional tables"
   ],
   "answer": 0
  },
  {
   "id": "BD7-07",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Both Apache Tez and Apache Spark are directed acyclic graph (DAG) execution engines.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD7-08",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "In a Hive Metastore architecture, how does a Local Metastore differ from a Remote Metastore?",
   "options": [
    "Local runs the Metastore inside the Hive JVM; Remote runs it in separate process(es)",
    "Local allows only one single user session; Remote embeds Apache Derby inside every DataNode JVM",
    "Local requires Thrift and ODBC clients; Remote forbids any authentication or network encryption",
    "Local stores all metadata inside HDFS blocks; Remote writes metadata into client local text files"
   ],
   "answer": 0
  },
  {
   "id": "BD7-09",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In Hive's hidden ROW__ID tuple (1, 0, 2), what do the three integers represent in order?",
   "options": [
    "Table ID, Partition key, and Primary key id column value",
    "Write ID, Bucket number, and 0-based Row position",
    "Session ID, Query compiler stage, and Total delta file count",
    "Cluster ID, DataNode rack number, and HDFS block size in MB"
   ],
   "answer": 1
  },
  {
   "id": "BD7-10",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What critical distinction does Lecture 7 make between 'Hive on Spark' and 'Spark SQL'?",
   "options": [
    "Hive on Spark removes HiveQL completely; Spark SQL requires running MapReduce 1 daemons underneath",
    "Spark SQL only supports Derby metadata; Hive on Spark cannot read Parquet or JSON files",
    "Both are identical names for the exact same Apache Phoenix HBase JDBC coprocessor driver",
    "Hive on Spark stays inside Hive with all features; Spark SQL offers partial compatibility"
   ],
   "answer": 3
  },
  {
   "id": "BD7-11",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In Hive's fine-grained update example, the original base_0000001/ files are never modified in place.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD7-12",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What is the SQL-like query language used by Apache Hive?",
   "options": [
    "PigLatin",
    "HiveQL",
    "SparkSQL",
    "Cypher"
   ],
   "answer": 1
  },
  {
   "id": "BD7-13",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why is initial data loading into Hive much faster than loading into a traditional RDBMS?",
   "options": [
    "Hive strips out all string columns on load and stores only numeric primary key identifiers",
    "Schema-on-read copies/moves files without parsing or validating",
    "Hive converts every CSV file into an in-memory Derby database before closing the CLI",
    "Hive compresses every table row inside the NameNode's 150-byte RAM cache during loading"
   ],
   "answer": 1
  },
  {
   "id": "BD7-14",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does Cloudera Impala execute queries faster than Hive running on MapReduce?",
   "options": [
    "Dedicated daemons run on DataNodes to coordinate SQL and bypass MapReduce overhead",
    "Impala copies all HDFS files onto the client browser and executes SQL in local JavaScript",
    "Impala converts every query into overnight batch MapReduce jobs with 10x replication",
    "Impala uses embedded Derby on a single laptop instead of talking to the Hive Metastore"
   ],
   "answer": 0
  },
  {
   "id": "BD7-15",
   "type": "tf",
   "difficulty": "hard",
   "stem": "In Hive's fine-grained query reading process, readers must include rows from open or aborted transactions so nothing is missed.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD7-16",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which Hive CLI command selects Apache Spark as the execution engine?",
   "options": [
    "ALTER HIVE ENGINE TO spark;",
    "SET hive.execution.engine=spark;",
    "USE ENGINE spark.execution.mode;",
    "CONFIG hive.exec.dynamic=spark;"
   ],
   "answer": 1
  },
  {
   "id": "BD7-17",
   "type": "tf",
   "difficulty": "hard",
   "stem": "Even in Hive's modern ACID transactional tables stored as ORC, updates are fundamentally implemented by rewriting/replacing rows via delta files rather than mutating individual cells in place.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD7-18",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What two key improvements did HiveServer2 introduce over the original HiveServer?",
   "options": [
    "Authentication and multiuser concurrency",
    "Row-level locking and native browser WebGL rendering",
    "Embedded Derby storage and single-user locking",
    "Built-in HDFS replication and automatic block resizing"
   ],
   "answer": 0
  },
  {
   "id": "BD7-19",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What trade-off makes schema-on-write faster at QUERY time than schema-on-read?",
   "options": [
    "Schema-on-write forbids writing more than one schema per table, removing all disk storage",
    "Schema-on-write skips verifying data types completely and ignores corrupt rows during queries",
    "Schema-on-write lets the database index columns and compress data using a known internal format",
    "Schema-on-write pushes every query directly into HiveServer2 without reading any disk blocks"
   ],
   "answer": 2
  },
  {
   "id": "BD7-20",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Compare Spark's coarse-grained operations (map/reduce/join) with fine-grained updates regarding fault recovery (Slide 9).",
   "options": [
    "Fine-grained updates let Spark recompute billions of rows from one tiny function; coarse-grained forces full disk backups",
    "Coarse-grained operations let Spark store a small DAG to recompute lost data; fine-grained updates cost too much to log per record",
    "Both coarse-grained and fine-grained require saving full copies of every updated cell inside Hive's embedded Derby store",
    "Coarse-grained operations permanently prevent recomputing RDDs after failures; fine-grained automatically ignores lost records"
   ],
   "answer": 1
  },
  {
   "id": "BD7-21",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What is the default execution engine originally used by Apache Hive?",
   "options": [
    "Presto",
    "Phoenix",
    "Flink",
    "MapReduce"
   ],
   "answer": 3
  },
  {
   "id": "BD7-22",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In ROW__ID = (1, 0, 2), the third number (2) is always equal to the table's id column value.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD7-23",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What major limitation occurs when using Hive's default Embedded Metastore (Derby on local disk)?",
   "options": [
    "The Metastore automatically copies every raw data file into Derby's local storage",
    "Queries cannot read any HDFS files larger than the default 128 MB block size",
    "Only one Hive session can access the Derby DB files at once; a second fails",
    "HiveServer2 disables all authentication and deletes table schemas after each query"
   ],
   "answer": 2
  },
  {
   "id": "BD7-24",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Apache Hive stores its table metadata in HDFS right alongside the raw data files.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD7-25",
   "type": "tf",
   "difficulty": "easy",
   "stem": "In a traditional RDBMS, a table's schema is enforced when data is loaded (schema-on-write).",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD7-26",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In Hive's coarse-grained update strategy (INSERT OVERWRITE), what determines the cost of updating 2 rows out of 5?",
   "options": [
    "Cost equals only the number of updated bytes written into two tiny delta marker files",
    "Cost is zero because INSERT OVERWRITE modifies only table metadata in the Metastore",
    "Cost is strictly constant regardless of whether the table holds 5 rows or 5 billion rows",
    "Cost is proportional to the entire table or partition size, not just the rows changed"
   ],
   "answer": 3
  },
  {
   "id": "BD7-27",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which centralized Hive component stores table metadata such as schemas and locations?",
   "options": [
    "Thrift Client",
    "NodeManager",
    "Hive Metastore",
    "Hive Driver"
   ],
   "answer": 2
  },
  {
   "id": "BD7-28",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does Hive implement UPDATE and DELETE on top of HDFS even though HDFS does not support in-place file modifications?",
   "options": [
    "Hive overwrites individual bytes directly inside existing immutable HDFS blocks using RPCs",
    "Hive copies the entire cluster into MySQL before running any SQL statement and deletes HDFS",
    "Hive halts all readers permanently until administrators manually edit every raw text line",
    "Changes are written as small delta files and periodically merged into base files via compaction"
   ],
   "answer": 3
  },
  {
   "id": "BD7-29",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Impala reuses the Hive Metastore and supports Hive file formats and most HiveQL constructs.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD7-30",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which embedded database is used by default in Hive's embedded Metastore configuration?",
   "options": [
    "Oracle DB",
    "PostgreSQL",
    "Apache Derby",
    "Cassandra"
   ],
   "answer": 2
  },
  {
   "id": "BD7-31",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which company originally built Apache Hive for data warehousing on top of Hadoop?",
   "options": [
    "Amazon",
    "LinkedIn",
    "Netflix",
    "Facebook"
   ],
   "answer": 3
  },
  {
   "id": "BD7-32",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What must be true about a Hive table to support fine-grained UPDATE and DELETE transactions?",
   "options": [
    "It must be stored as uncompressed CSV text files using ROW FORMAT DELIMITED",
    "It must be a transactional table stored as ORC with transactional set to true",
    "It must disable compaction and lock individual table rows using JDBC drivers",
    "It must run exclusively with the embedded single-session Derby Metastore"
   ],
   "answer": 1
  },
  {
   "id": "BD7-33",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "In the Hive query pipeline, which component performs parsing, semantic analysis, and converts HiveQL into jobs, versus applying predicate pushdown and join optimization?",
   "options": [
    "Query Optimizer parses raw SQL strings; Query Compiler runs background compaction on ORC files",
    "Hive Driver schedules containers on YARN; Metastore executes predicate pushdown on DataNodes",
    "Compiler parses and analyzes SQL; Optimizer builds the DAG and optimizes table joins",
    "Beeline validates JDBC connections; Thrift Client writes logical execution plans straight to HDFS"
   ],
   "answer": 2
  },
  {
   "id": "BD7-34",
   "type": "tf",
   "difficulty": "medium",
   "stem": "A plain (non-transactional) Hive table swapped via INSERT OVERWRITE guarantees a concurrent reader always sees consistent data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD7-35",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which three background components handle Hive compaction at query/maintenance time?",
   "options": [
    "Initiator, Worker, and Cleaner",
    "Thrift, JDBC, and ODBC",
    "Parser, Planner, and Coordinator",
    "Scheduler, Tracker, and Logger"
   ],
   "answer": 0
  }
 ]
};

window.REVISION_BANK = {
 "lec": 8,
 "title": "Apache Hive II — Tables, Storage Formats, Partitioning & Bucketing",
 "questions": [
  {
   "id": "BD8-01",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "When should you prefer a column-oriented binary format over a row-oriented format?",
   "options": [
    "When queries access only a small subset of columns from the table",
    "When queries always read every single column of one row simultaneously",
    "When human readability of raw files on disk is the top requirement",
    "When the table is tiny and needs frequent manual Notepad editing"
   ],
   "answer": 0
  },
  {
   "id": "BD8-02",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which Hive property must be set to true to populate a bucketed table correctly?",
   "options": [
    "hive.exec.static.buckets",
    "hive.enforce.bucketing",
    "hive.metastore.hash.mode",
    "hive.table.auto.cluster"
   ],
   "answer": 1
  },
  {
   "id": "BD8-03",
   "type": "tf",
   "difficulty": "easy",
   "stem": "When defining a Hive table with STORED AS ORC, you must also explicitly specify ROW FORMAT DELIMITED.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD8-04",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "When loading data into a managed table with LOAD DATA INPATH '/user/tom/data.txt' INTO TABLE managed_table;, where does Hive move the file?",
   "options": [
    "Into the local client desktop folder outside of HDFS",
    "Into the relational Metastore database as binary blobs",
    "Into a temporary delete_delta file waiting for compaction",
    "Into Hive's managed warehouse directory on HDFS"
   ],
   "answer": 3
  },
  {
   "id": "BD8-05",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "According to the rule of thumb in Lecture 8, when should you choose an External table over a Managed table?",
   "options": [
    "When the dataset is strictly smaller than 100 KB and needs no external access",
    "When Hive alone owns the data and dropping the table should wipe all HDFS files",
    "When Hive and other tools share the same dataset, or you want multiple schemas over it",
    "When you want Hive to automatically enforce strict schema validation during data load"
   ],
   "answer": 2
  },
  {
   "id": "BD8-06",
   "type": "tf",
   "difficulty": "easy",
   "stem": "SequenceFile, Avro, Parquet, RCFile, and ORC are all examples of binary storage formats in Hive.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD8-07",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What are the two types of tables in Apache Hive?",
   "options": [
    "Static tables and dynamic tables",
    "Primary tables and secondary tables",
    "Indexed tables and hashed tables",
    "Managed tables and external tables"
   ],
   "answer": 3
  },
  {
   "id": "BD8-08",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does Hive decide which bucket receives a given record when bucketing on column EMPLOYEE_ID?",
   "options": [
    "By hashing the bucketed column into a fixed bucket number",
    "By placing records sequentially in random round-robin order on every insert",
    "By checking the timestamp of the client machine submitting the INSERT statement",
    "By sorting the whole dataset alphabetically and creating one folder per unique ID"
   ],
   "answer": 0
  },
  {
   "id": "BD8-09",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Row-oriented binary formats are best when analytical queries touch only 2 columns out of a 100-column table.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD8-10",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which Hive clause determines the underlying binary file format when creating a table without ROW FORMAT?",
   "options": [
    "DELIMITED BY",
    "LOCATION",
    "STORED AS",
    "CLUSTERED BY"
   ],
   "answer": 2
  },
  {
   "id": "BD8-11",
   "type": "tf",
   "difficulty": "medium",
   "stem": "With Hive partitioning, you explicitly specify the exact fixed number of partitions to create regardless of distinct values.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD8-12",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does Hive's dynamic partitioning avoid writing out every partition name manually during INSERT OVERWRITE?",
   "options": [
    "By dropping the temporary loadtemp table first",
    "hive.exec.dynamic.partition.mode=nonstrict",
    "By omitting PARTITIONED BY from CREATE TABLE",
    "By setting hive.enforce.bucketing=false;"
   ],
   "answer": 1
  },
  {
   "id": "BD8-13",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "When you drop a MANAGED table using DROP TABLE managed_table, what gets deleted?",
   "options": [
    "Only the embedded Derby session log file",
    "Both metadata and underlying HDFS data",
    "Only the oldest HDFS partition directory",
    "Only the table's metadata in the Metastore"
   ],
   "answer": 1
  },
  {
   "id": "BD8-14",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Bucketing can only be used on unpartitioned Hive tables and cannot be combined with partitioning.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD8-15",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What is the default storage/file format in Apache Hive?",
   "options": [
    "Avro format",
    "ORC format",
    "Text format",
    "Parquet format"
   ],
   "answer": 2
  },
  {
   "id": "BD8-16",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why is LOAD DATA into a managed table in Hive so fast, and what important check does Hive SKIP?",
   "options": [
    "It indexes every single column in RAM; Hive does NOT compress strings larger than 150 bytes",
    "It skips HDFS replication completely; Hive does NOT allow running SELECT after loading",
    "It parses rows in parallel across 100 GPUs; Hive does NOT write any metadata to the Metastore",
    "It just moves/renames files without validating rows against schema"
   ],
   "answer": 3
  },
  {
   "id": "BD8-17",
   "type": "tf",
   "difficulty": "easy",
   "stem": "A Hive table's logical definition consists of both the stored data and its associated metadata.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD8-18",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In a bucketed table, identical values in the bucketed column are distributed round-robin across different buckets.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD8-19",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Look at the CREATE TABLE EMPDATA statement in Slide 14: notice where DEPARTMENT_ID is placed compared to loadtemp (Slide 13). Why is DEPARTMENT_ID omitted from the regular column list and placed in PARTITIONED BY(DEPARTMENT_ID INT)?",
   "options": [
    "Hive forbids storing integer columns inside regular table files on top of HDFS",
    "Partition keys are automatically dropped from the data and cannot be queried in WHERE",
    "Only string columns are permitted in the main column list when using comma delimiters",
    "It defines subdirectories and cannot be duplicated as a column"
   ],
   "answer": 3
  },
  {
   "id": "BD8-20",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the partitioned EMPDATA table, what happens when you run SELECT * FROM EMPDATA WHERE DEPARTMENT_ID=50 compared to a non-partitioned table?",
   "options": [
    "Hive hashes 50 into a bucket and still reads every department directory on HDFS",
    "Hive forces a full table scan first and then copies matching rows into Derby RAM",
    "Hive scans only the DEPARTMENT_ID=50 partition instead of doing a full table scan",
    "Hive skips reading HDFS completely and returns cached rows from mapred-site.xml"
   ],
   "answer": 2
  },
  {
   "id": "BD8-21",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Comparing Text vs Binary storage formats in Lecture 8's criteria table, which statement is TRUE?",
   "options": [
    "Text formats are faster, smaller via compression, not human readable, and skip parsing conversion",
    "Binary formats are human readable, larger on disk, harder for schema evolution, and need conversion",
    "Text formats are ideal for large production databases while binary formats only work on small tables",
    "Binary formats are faster, smaller via compression, easier to evolve, and skip parsing"
   ],
   "answer": 3
  },
  {
   "id": "BD8-22",
   "type": "tf",
   "difficulty": "hard",
   "stem": "On a large table, Hive bucketing can deliver roughly 2–3x better query performance than a non-bucketed table.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD8-23",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "When you drop an EXTERNAL table in Hive, what happens to the data in HDFS?",
   "options": [
    "The data is left untouched and only the metadata is deleted",
    "The data is converted automatically into an ORC backup file",
    "The data is moved into Hive's default warehouse directory",
    "The data is permanently deleted along with the metadata"
   ],
   "answer": 0
  },
  {
   "id": "BD8-24",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why is Hive's behavior of NOT checking whether an external table's LOCATION exists at CREATE EXTERNAL TABLE time useful?",
   "options": [
    "It lets you define the table schema first and load the data lazily afterward",
    "It automatically creates dummy CSV records to prevent NULL values during joins",
    "It bypasses the Metastore completely so no metadata is ever needed to query",
    "It enables Hive to perform real-time in-place cell updates on external files"
   ],
   "answer": 0
  },
  {
   "id": "BD8-25",
   "type": "tf",
   "difficulty": "hard",
   "stem": "Dropping an external table leaves its HDFS files intact, whereas dropping a managed table deletes both metadata and data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD8-26",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How is Hive Bucketing physically organized on HDFS compared to Hive Partitioning?",
   "options": [
    "Both partitions and buckets store all rows inside one single non-splittable CSV file",
    "Partitions create subdirectories; buckets are files inside them",
    "Partitions hash integer keys evenly; buckets create one subdirectory per distinct value",
    "Each partition is a single compressed file; each bucket creates a separate HDFS cluster"
   ],
   "answer": 1
  },
  {
   "id": "BD8-27",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "What are the two core benefits listed for Hive Bucketing (e.g., CLUSTERED BY (EMPLOYEE_ID) INTO 5 BUCKETS)?",
   "options": [
    "Automatic human-readable text formatting and removal of all Hive Metastore storage",
    "More efficient filtering/joins on the bucketed column and efficient data sampling",
    "Automatic row-level ACID locking and real-time streaming ingestion from Kafka",
    "Unlimited dynamic directory creation and elimination of NameNode RAM usage"
   ],
   "answer": 1
  },
  {
   "id": "BD8-28",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What happens at query time if a loaded file inside a Hive managed table is missing a field defined in the schema?",
   "options": [
    "Hive automatically drops the entire managed table and formats its warehouse directory",
    "Hive inserts random placeholder strings fetched from the adjacent HDFS block header",
    "Hive returns NULL for missing fields instead of rejecting load",
    "Hive rejects the initial LOAD DATA command immediately with a compile-time error"
   ],
   "answer": 2
  },
  {
   "id": "BD8-29",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "What major operational problem arises if you partition a Hive table on a column with too many distinct values (high cardinality)?",
   "options": [
    "It creates too many HDFS subdirectories, overloading NameNode metadata tracking memory",
    "It automatically reduces the cluster's replication factor to 1 and loses fault tolerance",
    "It merges every distinct value into a single giant file that cannot be split by MapReduce",
    "It forces all queries to stop using the Metastore and fall back to JDBC Derby files"
   ],
   "answer": 0
  }
 ]
};

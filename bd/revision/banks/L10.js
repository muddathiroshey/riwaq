window.REVISION_BANK = {
 "lec": 10,
 "title": "Apache Spark II — Broadcast, Persistence, DataFrames/Datasets, Architecture & SaveModes",
 "questions": [
  {
   "id": "BD10-01",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How do you create a broadcast variable v and later read its value in Spark code?",
   "options": [
    "spark.share(v) to create and broadcastVar.getKey() to read",
    "sc.broadcast(v) to create and broadcastVar.value() to read",
    "sc.persist(v) to create and broadcastVar.open() to read",
    "sc.cache(v) to create and broadcastVar.fetch() to read"
   ],
   "answer": 1
  },
  {
   "id": "BD10-02",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does Spark's BitTorrent-like broadcast protocol avoid overloading the driver machine?",
   "options": [
    "Only one executor in the entire cluster receives the variable and computes all tasks alone",
    "Once a leecher finishes a block, it also serves that block to other leechers",
    "Spark drops broadcast variables larger than 1 KB so the driver sends zero network traffic",
    "The driver writes every block to HDFS first and shuts itself down before tasks read it"
   ],
   "answer": 1
  },
  {
   "id": "BD10-03",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Starting from Spark 2.0, which unified entry point replaces SQLContext and HiveContext?",
   "options": [
    "SparkWorker",
    "SparkSession",
    "SparkNode",
    "SparkMaster"
   ],
   "answer": 1
  },
  {
   "id": "BD10-04",
   "type": "tf",
   "difficulty": "easy",
   "stem": "A Spark DataFrame organizes distributed data into named columns with a schema, similar to an SQL table.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD10-05",
   "type": "tf",
   "difficulty": "medium",
   "stem": "DataFrame APIs are available only in Scala and Java, just like Spark's Dataset API.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD10-06",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How do Spark Datasets serialize objects faster than standard Java serialization or Kryo?",
   "options": [
    "They convert every Scala case class into plain-text CSV lines cached directly on the driver laptop",
    "They disable memory management and store raw uncompressed object graphs inside HDFS metadata",
    "Dynamic Encoders allow sorting/filtering without full deserialization",
    "They bypass network transfers completely by running every Dataset job strictly on one CPU core"
   ],
   "answer": 2
  },
  {
   "id": "BD10-07",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What is the default SaveMode in Spark SQL when writing a DataFrame to a path that already exists?",
   "options": [
    "SaveMode.Ignore",
    "SaveMode.Append",
    "SaveMode.ErrorIfExists",
    "SaveMode.Overwrite"
   ],
   "answer": 2
  },
  {
   "id": "BD10-08",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In Spark's BitTorrent-like broadcast protocol, only the driver machine ever serves blocks to receivers—even after receivers finish downloading them.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD10-09",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What is Spark's default storage level for RDD persistence?",
   "options": [
    "MEMORY_AND_DISK",
    "DISK_ONLY",
    "MEMORY_ONLY_2",
    "MEMORY_ONLY"
   ],
   "answer": 3
  },
  {
   "id": "BD10-10",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In Spark SQL, SaveMode.Overwrite is atomic and uses locking so concurrent readers never observe missing data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD10-11",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which programming languages support Spark's Dataset API according to Lecture 10?",
   "options": [
    "Scala and Java only",
    "Python and R only",
    "Java, Scala, Python, and R",
    "SQL and Python only"
   ],
   "answer": 0
  },
  {
   "id": "BD10-12",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which statement accurately contrasts RDD, DataFrame, and Dataset on schema enforcement and type safety?",
   "options": [
    "All three require explicit Java case classes at compile time and reject unstructured text files on load",
    "DataFrame provides compile-time safety in Python; Dataset drops all schema metadata to behave like raw RDDs",
    "RDD checks schema at compile time; DataFrame has no schema at all; Dataset detects column errors only at runtime",
    "RDD has no schema (not type-safe); DataFrame checks schema at runtime; Dataset is strongly typed at compile time"
   ],
   "answer": 3
  },
  {
   "id": "BD10-13",
   "type": "tf",
   "difficulty": "hard",
   "stem": "SparkSession requires constructing a separate SparkConf object before any configuration options can be supplied.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD10-14",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Which critical caveat does Lecture 10 highlight about Spark SQL SaveMode operations?",
   "options": [
    "Save modes use no locking, are not atomic, and Overwrite deletes existing data first",
    "Save modes automatically acquire strict row-level ACID locks inside Hive's Metastore before writing",
    "Overwrite keeps both old and new files permanently in parallel and hides old ones using ROW__ID",
    "Append raises a fatal runtime exception whenever the destination directory already contains files"
   ],
   "answer": 0
  },
  {
   "id": "BD10-15",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which query optimizer is used by both Spark DataFrames and Datasets to optimize query plans (and is NOT built into raw RDDs)?",
   "options": [
    "Catalyst optimizer",
    "Tez planner",
    "Derby engine",
    "Thrift optimizer"
   ],
   "answer": 0
  },
  {
   "id": "BD10-16",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which SaveMode behaves similarly to SQL's CREATE TABLE IF NOT EXISTS (doing nothing if data already exists)?",
   "options": [
    "SaveMode.Ignore",
    "SaveMode.Append",
    "SaveMode.Overwrite",
    "SaveMode.ErrorIfExists"
   ],
   "answer": 0
  },
  {
   "id": "BD10-17",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which two methods can be called on a Spark RDD to persist/cache it across operations?",
   "options": [
    "save() and lock()",
    "clone() and flush()",
    "store() and freeze()",
    "persist() and cache()"
   ],
   "answer": 3
  },
  {
   "id": "BD10-18",
   "type": "tf",
   "difficulty": "easy",
   "stem": "A Spark Broadcast variable is a type of shared variable sent efficiently across the cluster.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD10-19",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "When building a SparkSession with SparkSession.builder(), which two methods are highlighted for naming the app (monitoring/debugging) and setting options like memory/cores?",
   "options": [
    "setLabel() and allocate()",
    "clusterId() and cores()",
    "appName() and config()",
    "jobTitle() and tune()"
   ],
   "answer": 2
  },
  {
   "id": "BD10-20",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Multiple Spark Applications can run concurrently on the same cluster managed by YARN, Mesos, or Standalone.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD10-21",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Which key difference between SparkSession and SparkContext is given in Lecture 10's comparison table?",
   "options": [
    "SparkSession is used only for low-level RDDs and accumulators; SparkContext replaces DataFrames/Datasets",
    "SparkContext ignores the underlying Spark environment; SparkSession forbids reading Parquet or JSON files",
    "SparkContext can be created multiple times per app; SparkSession is strictly a singleton tied to SparkConf",
    "SparkSession can be created multiple times per app; SparkContext is a singleton created once using SparkConf"
   ],
   "answer": 3
  },
  {
   "id": "BD10-22",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Spark's SparkContext object sc is available by default in spark-shell.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD10-23",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What are the three deployment modes listed for Spark in Lecture 10?",
   "options": [
    "FIFO, Capacity, and Fair queue schedulers on YARN",
    "Local, Standalone, and Mesos/YARN cluster manager",
    "Map-side, Reduce-side, and Hybrid distributed cache",
    "Embedded, Local Derby, and Remote Thrift server"
   ],
   "answer": 1
  },
  {
   "id": "BD10-24",
   "type": "tf",
   "difficulty": "easy",
   "stem": "The DISK_ONLY storage level stores RDD partitions in memory as deserialized Java objects.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD10-25",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What does the _2 suffix indicate in storage levels like MEMORY_ONLY_2 and MEMORY_AND_DISK_2?",
   "options": [
    "Each partition expires after two seconds in RAM",
    "Each partition is compressed twice before caching",
    "Each partition keeps only two columns per record",
    "Each partition is replicated on two cluster nodes"
   ],
   "answer": 3
  },
  {
   "id": "BD10-26",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which Hadoop MapReduce feature is Spark's Broadcast variable directly analogous to?",
   "options": [
    "InputSplitter",
    "Combiner",
    "Speculative Task",
    "Distributed Cache"
   ],
   "answer": 3
  },
  {
   "id": "BD10-27",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which methods convert between RDD, DataFrame, and Dataset?",
   "options": [
    "castDF() (to DataFrame), wrap[] (to Dataset), and raw() (back to RDD)",
    "toDF() (to DataFrame), as[] (to Dataset), and rdd() (back to RDD)",
    "mkTable() (to DataFrame), typed() (to Dataset), and unbox() (back to RDD)",
    "sqlize() (to DataFrame), encode() (to Dataset), and split() (back to RDD)"
   ],
   "answer": 1
  },
  {
   "id": "BD10-28",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "With MEMORY_ONLY persistence, what happens if an RDD is too large to fit completely in cluster memory?",
   "options": [
    "Spark automatically spills the remaining partitions to HDFS with 3x replication",
    "Spark silently discards those partitions and drops their rows from future results",
    "Unfitted partitions are recomputed on the fly when needed",
    "Spark throws an unrecoverable out-of-disk crash and terminates the entire cluster"
   ],
   "answer": 2
  },
  {
   "id": "BD10-29",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Caching/persisting an RDD can make repeated future actions dramatically faster (often by more than 10x).",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD10-30",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "What are the three responsibilities of the Driver process running main() in a Spark Application?",
   "options": [
    "Maintaining app info, scheduling work across executors, and keeping overall state",
    "Running all user transformations locally, ignoring executors, and bypassing cluster managers",
    "Storing HDFS block replicas, writing container logs, and formatting DataNode disks",
    "Exposing JDBC tables, executing Hive compaction, and managing Derby database locks"
   ],
   "answer": 0
  },
  {
   "id": "BD10-31",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does Spark ensure that cached/persisted RDDs remain fault-tolerant if a partition in memory is lost?",
   "options": [
    "It requires users to manually export cached RDDs to MySQL before every single action",
    "It stores every MEMORY_ONLY partition on three separate racks permanently on disk",
    "It automatically recomputes the lost partition via its original transformations",
    "It freezes the entire cluster until a standby NameNode restores the lost RAM chip"
   ],
   "answer": 2
  },
  {
   "id": "BD10-32",
   "type": "tf",
   "difficulty": "hard",
   "stem": "If a Spark RDD is persisted with MEMORY_AND_DISK, partitions that do not fit in memory are recomputed on the fly instead of spilled to disk.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD10-33",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Why can Datasets be even faster than DataFrames in Spark (according to Slide 10)?",
   "options": [
    "Datasets automatically downgrade every query into single-threaded MapReduce 1 TaskTracker jobs",
    "Datasets skip reading from disk/memory entirely and store static results in SparkSession.builder()",
    "Datasets leverage JVM bytecode generation and JVM optimizations like JIT compilation",
    "Datasets remove the Catalyst optimizer completely and execute all loops inside Python interpreters"
   ],
   "answer": 2
  },
  {
   "id": "BD10-34",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In a Spark Application, what are the ONLY two responsibilities of an Executor process?",
   "options": [
    "Run driver-assigned code and report computation state back",
    "Replacing the NameNode metadata table and serving HiveQL queries over ODBC",
    "Running the user's main() function and negotiating resources with Apache Mesos",
    "Tracking global cluster health and killing competing YARN applications in queues"
   ],
   "answer": 0
  },
  {
   "id": "BD10-35",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What is the core trade-off of MEMORY_ONLY_SER compared to MEMORY_ONLY?",
   "options": [
    "Faster zero-CPU reads in RAM, but triples disk usage via automatic replication",
    "More space-efficient in RAM, but requires more CPU to deserialize partitions on read",
    "Eliminates recomputation by spilling to disk, but works exclusively in Python and R",
    "Replicates each partition onto two nodes, but forbids storing Java or Scala objects"
   ],
   "answer": 1
  }
 ]
};

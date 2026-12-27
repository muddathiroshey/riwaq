window.REVISION_BANK = {
 "lec": 2,
 "title": "Introduction to Big Data & Processing Patterns",
 "questions": [
  {
   "id": "BD2-01",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Apache YARN was introduced in Hadoop 1 specifically to restrict the cluster to running only MapReduce jobs.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD2-02",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "According to the lecture, why is rerunning a failed reducer task more delicate than rerunning a failed map task in MapReduce?",
   "options": [
    "Failed reducers permanently erase the original HDFS input files stored on every DataNode",
    "Reducers cannot be rescheduled on healthy machines without rebooting the entire cluster",
    "Map tasks always depend directly on the outputs produced by previously completed reducers",
    "The engine must retrieve needed map outputs or regenerate them by rerunning relevant maps"
   ],
   "answer": 3
  },
  {
   "id": "BD2-03",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why does the lecture still emphasize studying MapReduce even though newer engines like Spark and Flink exist?",
   "options": [
    "It is the only distributed engine capable of reading files stored on an HDFS cluster",
    "It is strictly faster than Spark and Flink for interactive SQL and streaming analytics",
    "It automatically removes the need to understand data partitioning or parallel execution",
    "It remains useful for batch jobs and teaches core ideas like splits and input formats"
   ],
   "answer": 3
  },
  {
   "id": "BD2-04",
   "type": "tf",
   "difficulty": "hard",
   "stem": "Modeling network topology in Hadoop helps conserve network bandwidth without preventing CPU-intensive analyses.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD2-05",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "How does Hadoop differ from traditional MPI/grid computing regarding failure handling and checkpointing?",
   "options": [
    "Hadoop detects failed tasks and reschedules them automatically, while MPI requires manual recovery",
    "Hadoop stores zero intermediate state anywhere, while MPI strictly forbids any inter-node messaging",
    "Hadoop halts the entire job whenever one node fails, while MPI ignores missing partial outputs forever",
    "Hadoop forces programmers to write explicit checkpoint code, while MPI recovers every node automatically"
   ],
   "answer": 0
  },
  {
   "id": "BD2-06",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How do engines like Apache Impala and Hive on Tez achieve low-latency SQL responses compared to MapReduce?",
   "options": [
    "Both disable distributed execution and rely purely on one relational engine",
    "Both copy the entire HDFS dataset onto the client laptop before filtering",
    "Both convert every SQL statement into separate manual shell script backups",
    "Impala uses always-on daemons while Hive on Tez leverages container reuse"
   ],
   "answer": 3
  },
  {
   "id": "BD2-07",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In stream processing, input data is considered unbounded—a continuous series of arriving events.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD2-08",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "What feature is described as being 'at the heart of data processing in Hadoop' because it conserves scarce data-center network bandwidth?",
   "options": [
    "Data locality",
    "Schema locking",
    "Manual polling",
    "Disk striping"
   ],
   "answer": 0
  },
  {
   "id": "BD2-09",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Why does HPC/grid computing with a shared SAN file system become a bottleneck when jobs need to process hundreds of gigabytes of data?",
   "options": [
    "SAN drives automatically compress every gigabyte into slow read-only archives",
    "Network bandwidth saturates copying data to compute nodes, leaving CPUs idle",
    "Shared storage refuses concurrent reads whenever more than two servers connect",
    "Compute nodes run out of programming APIs because MPI cannot send byte messages"
   ],
   "answer": 1
  },
  {
   "id": "BD2-10",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What are the two core reasons stream processing is essential for unbounded event streams like IoT readings or card transactions?",
   "options": [
    "Higher disk fragmentation and slower recovery times during offline quarterly backup jobs",
    "Lower latency using in-memory state and incremental updates instead of repeated batch runs",
    "Complete elimination of cluster RAM and automatic conversion to strict SQL table schemas",
    "Forcing all external sensors to stop emitting data until nightly batch jobs finish running"
   ],
   "answer": 1
  },
  {
   "id": "BD2-11",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which execution model best characterizes traditional Hadoop MapReduce?",
   "options": [
    "Single-node transactional row updates",
    "Continuous low-latency event streams",
    "Sub-second interactive SQL queries",
    "Batch processing for offline jobs"
   ],
   "answer": 3
  },
  {
   "id": "BD2-12",
   "type": "tf",
   "difficulty": "hard",
   "stem": "Because MapReduce uses a shared-nothing architecture, mappers and reducers have zero data dependency of any kind—even handled by the framework.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD2-13",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What does the acronym YARN stand for in Hadoop 2?",
   "options": [
    "Yet Another Resource Negotiator",
    "Yottabyte Analytics Runtime Node",
    "Yielding Adaptive Record Network",
    "Yearly Automated Replication Node"
   ],
   "answer": 0
  },
  {
   "id": "BD2-14",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which example best illustrates semi-structured data according to the lecture?",
   "options": [
    "A strictly typed relational table enforced by foreign keys and fixed column domains",
    "An encrypted plain-text diary with no delimiters, rows, columns, or schema metadata",
    "A spreadsheet whose grid provides loose structure while cells can hold any data form",
    "A raw unformatted audio recording containing zero headers, tags, or cell boundaries"
   ],
   "answer": 2
  },
  {
   "id": "BD2-15",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Hadoop can process unstructured and semi-structured data effectively partly because it uses schema-on-read.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD2-16",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which statement accurately contrasts MapReduce, Apache Spark, and Apache Flink on execution models?",
   "options": [
    "MapReduce is real-time, Spark is offline-only, and Flink is pure batch",
    "MapReduce is interactive, Spark is archive-only, and Flink is pure batch",
    "MapReduce is batch, Spark is near real-time, and Flink is true real-time",
    "MapReduce is streaming, Spark is pure batch, and Flink is offline-only"
   ],
   "answer": 2
  },
  {
   "id": "BD2-17",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Why does database normalization create a serious performance problem for Hadoop MapReduce processing?",
   "options": [
    "Hadoop forbids any key-value program from referencing more than a single integer column per job",
    "Normalized tables cannot be compressed or split into multiple text lines inside any file system",
    "Reading a full record becomes nonlocal, breaking Hadoop's assumption of high-speed streaming reads",
    "Normalization forces HDFS to automatically downgrade every replica factor down to a single copy"
   ],
   "answer": 2
  },
  {
   "id": "BD2-18",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Hadoop MapReduce is completely incapable of performing join operations.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD2-19",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which key term describes interpreting unstructured or semi-structured data at processing time rather than during loading?",
   "options": [
    "Checkpointing",
    "Schema-on-read",
    "Schema-on-write",
    "Index-on-load"
   ],
   "answer": 1
  },
  {
   "id": "BD2-20",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which data access pattern best distinguishes Hadoop MapReduce from a traditional RDBMS?",
   "options": [
    "MapReduce requires strict normalized schemas while RDBMS only stores raw binary video files",
    "MapReduce executes single-row lookups in milliseconds while RDBMS only runs overnight scans",
    "MapReduce favors frequent indexed point updates while RDBMS handles only append-only logs",
    "MapReduce favors write-once read-many batch scans while RDBMS handles continuous updates"
   ],
   "answer": 3
  },
  {
   "id": "BD2-21",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why are unnormalized web server logs particularly well suited for analysis with Hadoop?",
   "options": [
    "Web logs strictly forbid parallel processing and must run sequentially on a single server",
    "Each line contains complete self-contained fields like hostnames, avoiding frequent joins",
    "Web logs are continuously updated in place millisecond by millisecond via random writes",
    "Web logs contain only fixed-length binary images that relational engines cannot store"
   ],
   "answer": 1
  },
  {
   "id": "BD2-22",
   "type": "tf",
   "difficulty": "easy",
   "stem": "MapReduce is well suited for interactive queries where a human waits for results in under a few seconds.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD2-23",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why is Apache Spark far more suitable than MapReduce for iterative machine learning algorithms?",
   "options": [
    "Spark holds intermediate working sets in memory instead of reloading from disk each pass",
    "Spark translates every numerical matrix into plain-text emails before starting training",
    "Spark forbids any algorithm from accessing datasets larger than a single megabyte file",
    "Spark removes all parallelism and runs every loop sequentially on one dedicated CPU core"
   ],
   "answer": 0
  },
  {
   "id": "BD2-24",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In Hadoop, loading unstructured data is typically just a file copy, avoiding the costly parsing/loading phase of an RDBMS.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD2-25",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which search platform is specifically mentioned alongside Apache Solr for running information retrieval on Hadoop clusters?",
   "options": [
    "CassandraDB",
    "Elasticsearch",
    "MapReduce2",
    "ZooKeeper"
   ],
   "answer": 1
  },
  {
   "id": "BD2-26",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "If doubling the size of the input dataset doubles a MapReduce job's runtime, what happens when you also double the cluster size (under ideal linear scaling)?",
   "options": [
    "The job slows down by a factor of four due to duplicate mappers",
    "The job immediately halts because HDFS cannot split larger files",
    "The job completes in roughly the same time as the original run",
    "The job executes in half the time by eliminating all map outputs"
   ],
   "answer": 2
  }
 ]
};

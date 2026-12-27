window.REVISION_BANK = {
 "lec": 9,
 "title": "Apache Spark I — Unified Stack, RDDs, Transformations & Actions",
 "questions": [
  {
   "id": "BD9-01",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does flatMap(func) differ from map(func) in Spark?",
   "options": [
    "flatMap saves results directly to HDFS; map sends all records back to the Python console",
    "map returns one output item per input; flatMap can map each input to zero or more output items",
    "map triggers a full cluster shuffle; flatMap runs exclusively on the driver machine",
    "flatMap returns only boolean-filtered elements; map drops empty string elements automatically"
   ],
   "answer": 1
  },
  {
   "id": "BD9-02",
   "type": "tf",
   "difficulty": "medium",
   "stem": "countByKey() can be called on any RDD, including single-value RDDs of type Int.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD9-03",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which Spark library provides graph-parallel algorithms like PageRank and triangle counting?",
   "options": [
    "MLlib",
    "Spark SQL",
    "Spark Streaming",
    "GraphX"
   ],
   "answer": 3
  },
  {
   "id": "BD9-04",
   "type": "tf",
   "difficulty": "medium",
   "stem": "A narrow transformation requires shuffling data across partitions over the network.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD9-05",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What is 'lazy evaluation' in Apache Spark?",
   "options": [
    "Spark caches every single RDD on disk automatically before checking user code",
    "Spark delays launching executors until a human confirms each stage in the browser",
    "Transformations are not executed when called; Spark waits until an action is invoked",
    "Actions run immediately on random subsets and ignore earlier filter transformations"
   ],
   "answer": 2
  },
  {
   "id": "BD9-06",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which four API languages does Apache Spark highlight for accessibility?",
   "options": [
    "Python, Java, Scala, and SQL",
    "Bash, HTML, CSS, and SQL",
    "C++, Ruby, Perl, and PHP",
    "Java, Kotlin, Swift, and Go"
   ],
   "answer": 0
  },
  {
   "id": "BD9-07",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which three benefits come directly from Spark's tightly integrated unified stack?",
   "options": [
    "Replacing Java completely, encrypting every HDFS block automatically, and banning third-party libraries",
    "Forcing batch, SQL, and streaming teams to deploy separate isolated clusters for every single query",
    "Automatic removal of cluster networking, permanent elimination of disk storage, and zero RAM requirements",
    "Lower-layer speedups lift all components, lower cost running one system, and combining models in one app"
   ],
   "answer": 3
  },
  {
   "id": "BD9-08",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Compare first(), take(n), and takeOrdered(n, [ordering]) actions in Spark.",
   "options": [
    "first() gets element 1; take(n) returns first n as array; takeOrdered returns first n sorted",
    "first() shuffles all partitions; take(n) saves to HDFS; takeOrdered counts unique keys in a hashmap",
    "All three are lazy transformations that return new distributed RDDs instead of sending arrays to the driver",
    "first() returns a random sample; take(n) sorts globally; takeOrdered deletes duplicates without returning values"
   ],
   "answer": 0
  },
  {
   "id": "BD9-09",
   "type": "tf",
   "difficulty": "hard",
   "stem": "mapPartitionsWithIndex(func) invokes func once globally over the entire RDD collected onto the driver node.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD9-10",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why does the Spark Transformations table warn against using groupByKey() when you plan to aggregate (like sum or average) values per key?",
   "options": [
    "groupByKey() cannot accept (K, V) pair RDDs and crashes immediately on integer keys",
    "groupByKey() permanently deletes duplicate keys instead of collecting them into an Iterable",
    "reduceByKey() or aggregateByKey() yield much better performance than groupByKey()",
    "reduceByKey() disables Spark's lazy evaluation and skips reading parent RDD partitions"
   ],
   "answer": 2
  },
  {
   "id": "BD9-11",
   "type": "tf",
   "difficulty": "easy",
   "stem": "RDDs can contain Python, Java, or Scala objects—including user-defined classes.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD9-12",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What mathematical properties should the function func passed to the reduce(func) action satisfy so parallel execution is correct?",
   "options": [
    "Idempotent and monotonic",
    "Commutative and associative",
    "Recursive and deterministic",
    "Linear and invertible"
   ],
   "answer": 1
  },
  {
   "id": "BD9-13",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does coalesce(numPartitions) compare to repartition(numPartitions)?",
   "options": [
    "coalesce sorts keys alphabetically within partitions; repartition deletes empty partitions silently",
    "coalesce shrinks partitions without full shuffle; repartition shuffles all data to resize",
    "coalesce only increases partitions for wide joins; repartition is an action that returns an array",
    "coalesce always shuffles 100% of data over the network; repartition avoids network traffic completely"
   ],
   "answer": 1
  },
  {
   "id": "BD9-14",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What is Spark's main programming abstraction inside Spark Core?",
   "options": [
    "Resilient Distributed Dataset (RDD)",
    "Hadoop Distributed File System (HDFS)",
    "Dynamic Partitioned Bucket (DPB)",
    "Yet Another Resource Table (YART)"
   ],
   "answer": 0
  },
  {
   "id": "BD9-15",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which pair of Spark operations are BOTH Actions (not Transformations)?",
   "options": [
    "filter() and union()",
    "join() and cogroup()",
    "map() and distinct()",
    "collect() and count()"
   ],
   "answer": 3
  },
  {
   "id": "BD9-16",
   "type": "tf",
   "difficulty": "medium",
   "stem": "The cartesian(otherDataset) transformation pairs every element of type T with every element of type U.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD9-17",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which Spark library provides distributed machine learning algorithms such as classification, regression, clustering, and collaborative filtering?",
   "options": [
    "Spark Core",
    "GraphX",
    "MLlib",
    "DataFrames"
   ],
   "answer": 2
  },
  {
   "id": "BD9-18",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Which Spark Core statement regarding Hadoop dependency is TRUE?",
   "options": [
    "No; Spark runs standalone and supports any Hadoop-API storage (HDFS, S3, or local)",
    "Spark can only read data stored on Amazon S3 unless running exclusively inside Apache Mesos",
    "Spark cannot start on a single machine unless HDFS, YARN, and Hive Metastore are all installed first",
    "Spark replaces all Hadoop InputFormats and refuses to read SequenceFile, Avro, or Parquet datasets"
   ],
   "answer": 0
  },
  {
   "id": "BD9-19",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Spark Streaming offers an API closely matching Spark Core's RDD API for processing live streams of data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD9-20",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What does it mean that an RDD is 'immutable'?",
   "options": [
    "It can hold only numeric integers and refuses to store Python objects or user-defined classes",
    "It is locked permanently on disk and cannot be deleted even after the Spark application stops",
    "It can live on only a single node and forbids splitting its elements into multiple partitions",
    "Once created, it cannot be modified in place; any edit creates a brand-new RDD via transformation"
   ],
   "answer": 3
  },
  {
   "id": "BD9-21",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "What important caution does Lecture 9 state about modifying ordinary variables outside a foreach(func) action?",
   "options": [
    "Ordinary variables modified inside foreach() are automatically synchronized across all nodes",
    "Modifying variables other than Accumulators outside foreach() may result in undefined behavior",
    "Using Accumulators inside foreach() is forbidden and throws a compile-time exception",
    "foreach() is a lazy narrow transformation that never executes side effects on clusters"
   ],
   "answer": 1
  },
  {
   "id": "BD9-22",
   "type": "tf",
   "difficulty": "hard",
   "stem": "When saving with saveAsTextFile(path), Spark calls toString on each element to convert it into a line of text.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD9-23",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What does the cogroup(otherDataset) transformation return when given (K, V) and (K, W) RDDs?",
   "options": [
    "(K, Int) count totals for each key",
    "(K, (Iterable<V>, Iterable<W>)) tuples",
    "(T, U) flattened unordered arrays",
    "(K, (V, W)) Cartesian products only"
   ],
   "answer": 1
  },
  {
   "id": "BD9-24",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "When is it safe/recommended to call collect() on a Spark RDD?",
   "options": [
    "Inside a foreach() loop on every executor node to broadcast copies across the cluster",
    "At the very beginning of every job on multi-terabyte raw logs before any transformation",
    "After filtering or reducing so the final result fits comfortably inside driver RAM",
    "Whenever you want to write partitions directly to HDFS without touching driver memory"
   ],
   "answer": 2
  },
  {
   "id": "BD9-25",
   "type": "tf",
   "difficulty": "easy",
   "stem": "In Spark, union(otherDataset) and intersection(otherDataset) are both transformations.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD9-26",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "What does saveAsSequenceFile(path) require about the elements of the RDD?",
   "options": [
    "They must be pure Python dictionaries formatted as human-readable JSON strings",
    "They must be single scalar booleans sorted globally by the driver program",
    "They must already live inside a Hive ACID ORC table with transactional=true",
    "Key-value pairs implementing Writable (or convertible in Scala)"
   ],
   "answer": 3
  },
  {
   "id": "BD9-27",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Calling map() or filter() on an RDD immediately triggers distributed computation across the cluster.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD9-28",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which Spark transformation aggregates (K, V) pairs into (K, U) using a neutral zeroValue, seqOp, and combOp—allowing the output value type to differ from the input?",
   "options": [
    "groupByKey",
    "reduceByKey",
    "sortByKey",
    "aggregateByKey"
   ],
   "answer": 3
  },
  {
   "id": "BD9-29",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does Spark keep track of multi-stage operations on RDDs so it can recover lost partitions without replicating raw data everywhere?",
   "options": [
    "By blocking all worker tasks until the driver backs up RAM to disk",
    "By recording the sequence of transformations in a lineage graph",
    "By saving three full copies of every intermediate array to HDFS",
    "By writing every single updated cell inside an embedded Derby log"
   ],
   "answer": 1
  },
  {
   "id": "BD9-30",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Narrow transformations are called shuffle transformations because they always redistribute data across cluster nodes.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD9-31",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why is repartitionAndSortWithinPartitions() more efficient than calling repartition() followed by sorting inside each partition?",
   "options": [
    "It pushes the sorting step directly down into the shuffle machinery",
    "It converts the RDD into an uncompressed text file on local disk",
    "It skips shuffling data entirely and sorts only inside the driver JVM",
    "It drops duplicate keys automatically before partitioning records"
   ],
   "answer": 0
  },
  {
   "id": "BD9-32",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Apache Spark can run computations in memory, and is also more efficient than MapReduce for complex disk-based applications.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD9-33",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which list accurately distinguishes Spark Narrow transformations from Wide transformations?",
   "options": [
    "Narrow: groupByKey(), join() (full shuffle); Wide: map(), filter() (single partition only)",
    "Narrow: repartition(), sortByKey() (no network); Wide: flatMap(), sample() (moves all racks)",
    "Narrow: map(), filter() (no shuffle); Wide: groupByKey(), reduceByKey() (shuffle)",
    "Narrow: collect(), count() (returns to driver); Wide: take(), first() (writes to HDFS)"
   ],
   "answer": 2
  },
  {
   "id": "BD9-34",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Why does Spark SQL differ fundamentally from the basic RDD API when executing queries (connecting to Spark's stack design)?",
   "options": [
    "Spark SQL exposes HQL/SQL queries and integrates cleanly with RDD code in one application",
    "Spark SQL disables Scala and Java access completely and forces queries to compile into MR1 jobs",
    "Spark SQL can read only plain-text CSV files and cannot touch Hive tables, Parquet, or JSON",
    "Spark SQL replaces Spark Core's scheduler with a separate embedded Derby database on every node"
   ],
   "answer": 0
  },
  {
   "id": "BD9-35",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What built-in cluster manager ships inside Spark itself for easily starting on an empty set of machines?",
   "options": [
    "Hadoop YARN",
    "Apache Mesos",
    "Standalone",
    "ZooKeeper"
   ],
   "answer": 2
  }
 ]
};

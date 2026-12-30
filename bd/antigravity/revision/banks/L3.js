window.REVISION_BANK = {
 "lec": 3,
 "title": "Hadoop Features & MapReduce Mechanics",
 "questions": [
  {
   "id": "BD3-01",
   "type": "tf",
   "difficulty": "hard",
   "stem": "Hadoop's block size can be customized for newly created files at the cluster level or per individual file at creation time.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD3-02",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which programming language is Apache Hadoop primarily developed in?",
   "options": [
    "Perl",
    "Java",
    "Ruby",
    "Rust"
   ],
   "answer": 1
  },
  {
   "id": "BD3-03",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which Hadoop feature allows adding new nodes on the fly without downtime to increase cluster capacity?",
   "options": [
    "Vertical compression",
    "Static partitioning",
    "Horizontal scalability",
    "Manual checkpointing"
   ],
   "answer": 2
  },
  {
   "id": "BD3-04",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What is the primary purpose of a Combiner function in MapReduce?",
   "options": [
    "To replace the job scheduler whenever YARN runs out of free cluster memory",
    "To locally aggregate map outputs and reduce data shuffled across the network",
    "To split huge text files into fixed-size 128 MB blocks prior to HDFS loading",
    "To permanently back up raw input files onto a second standby NameNode server"
   ],
   "answer": 1
  },
  {
   "id": "BD3-05",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Why do reduce tasks generally NOT enjoy the advantage of data locality?",
   "options": [
    "A single reduce task normally pulls intermediate outputs from all mappers across the cluster",
    "Reducers never receive key-value pairs from the map phase during normal execution",
    "Reduce outputs are always computed entirely inside the client's local configuration file",
    "YARN strictly pins every reducer container onto the NameNode instead of DataNodes"
   ],
   "answer": 0
  },
  {
   "id": "BD3-06",
   "type": "tf",
   "difficulty": "medium",
   "stem": "If a split spans two HDFS blocks, a single node is unlikely to store both blocks, hurting locality.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD3-07",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Why is the optimal MapReduce input split size usually equal to the HDFS block size?",
   "options": [
    "It forces every reducer to receive input from only one mapper inside the same machine",
    "It is the smallest chunk that Java's garbage collector can deserialize in under a second",
    "It disables replication so that every block exists in only one rack across the cluster",
    "It is the largest input chunk guaranteed to reside completely on a single DataNode"
   ],
   "answer": 3
  },
  {
   "id": "BD3-08",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "In Hadoop, what does 'Data Locality' mean when a client submits a MapReduce program?",
   "options": [
    "Restricting every user to process only files created on their own local laptop",
    "Moving computation to nodes storing the data, not moving data to code",
    "Copying every HDFS block to a central supercomputer before running the program",
    "Deleting remote replicas so that each file exists only on the master node disk"
   ],
   "answer": 1
  },
  {
   "id": "BD3-09",
   "type": "tf",
   "difficulty": "medium",
   "stem": "An off-rack map task avoids any inter-rack network transfer.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD3-10",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which three core components make up the Hadoop 2 framework?",
   "options": [
    "Sqoop, Flume, and Solr",
    "Spark, Hive, and Kafka",
    "Avro, Parquet, and HBase",
    "MapReduce, YARN, and HDFS"
   ],
   "answer": 3
  },
  {
   "id": "BD3-11",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which statement correctly distinguishes Hadoop's 'Fault Tolerance' from 'High Availability' as presented in Lecture 3?",
   "options": [
    "Fault tolerance recovers failed nodes; high availability keeps data accessible via copies",
    "Fault tolerance slows down network links; high availability restricts clients to a single master server",
    "Fault tolerance encrypts user passwords; high availability compresses cold backup archives onto tape drives",
    "Fault tolerance deletes duplicate blocks; high availability forces every job to run sequentially offline"
   ],
   "answer": 0
  },
  {
   "id": "BD3-12",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Hadoop is an open-source framework designed to run on expensive, specialized proprietary supercomputers.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD3-13",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "When all nodes hosting a map split's HDFS block replicas are busy, what is Hadoop's second preference before falling back to an off-rack node?",
   "options": [
    "Moving the entire HDFS block to the NameNode's main system RAM",
    "Canceling the entire job immediately and throwing an I/O exception",
    "A free map slot on another node in the same rack (rack-local)",
    "Running the map task directly on the client's personal desktop PC"
   ],
   "answer": 2
  },
  {
   "id": "BD3-14",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Combiner functions are usually structured completely differently from reduce functions and never share the same logic.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD3-15",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What does a Mapper do to its assigned portion of input data before passing results onward?",
   "options": [
    "Schedules YARN containers and restarts crashed DataNodes across the cluster",
    "Maintains active/standby file metadata inside the NameNode's RAM table",
    "Merges all global keys across racks and writes final output straight to HDFS",
    "Reads, filters or transforms it, and emits a stream of key-value pairs"
   ],
   "answer": 3
  },
  {
   "id": "BD3-16",
   "type": "tf",
   "difficulty": "hard",
   "stem": "In a map-side failure scenario, storing intermediate map outputs in HDFS with 3x replication is preferred by MapReduce to speed up jobs.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD3-17",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What three elements together define a single MapReduce job submitted by a client?",
   "options": [
    "The input data, the MapReduce program, and configuration information",
    "The output directory, a standby rack, and three SQL database tables",
    "The NameNode log, the combiner JAR, and network switch firmware",
    "The local disk cache, a Hive table schema, and a browser dashboard"
   ],
   "answer": 0
  },
  {
   "id": "BD3-18",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Both the map phase and the reduce phase take key-value pairs as input and produce key-value pairs as output.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD3-19",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the Word Count example comparing execution WITH vs WITHOUT a combiner, what key difference occurs during the shuffle?",
   "options": [
    "With a combiner, repeated words on the same mapper are pre-summed before crossing the network",
    "With a combiner, every input word is replicated three times across different cluster racks",
    "With a combiner, reducers are skipped completely and HDFS files are overwritten in place",
    "With a combiner, the map function stops emitting key-value pairs and outputs raw sentences"
   ],
   "answer": 0
  },
  {
   "id": "BD3-20",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why does Hadoop create one map task per input split?",
   "options": [
    "Each split represents one complete SQL table that must run on a single reducer",
    "Each split stores an entire cluster backup replica to protect against disk loss",
    "Each split is a fixed-size chunk processed in parallel via map()",
    "Each split holds only configuration metadata needed by YARN before tasks begin"
   ],
   "answer": 2
  },
  {
   "id": "BD3-21",
   "type": "tf",
   "difficulty": "easy",
   "stem": "If a MapReduce task fails on one node, Hadoop automatically reschedules it to run on another node.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD3-22",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the MapReduce phase pipeline, what determines the maximum level of reducer parallelism?",
   "options": [
    "The default block replication factor on HDFS",
    "The total number of comments inside the Java code",
    "The number of unique keys emitted to reducers",
    "The physical length of the longest input line"
   ],
   "answer": 2
  },
  {
   "id": "BD3-23",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why is better load balancing achieved when input splits are reasonably small rather than huge?",
   "options": [
    "Small splits allow Hadoop to bypass HDFS completely and read only from client RAM",
    "Faster nodes finish more small splits while slower nodes handle fewer",
    "Small splits eliminate the need for any task scheduling or JVM startup overhead",
    "Small splits guarantee that every reducer executes on the exact same node as mappers"
   ],
   "answer": 1
  },
  {
   "id": "BD3-24",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "What happens to total MapReduce job execution time if input splits are configured to be TOO small?",
   "options": [
    "The shuffle phase completely disappears because every mapper writes straight to final output",
    "Each DataNode automatically merges tiny splits into 1 GB binary archives before launching maps",
    "The reducer phase takes zero time because keys are automatically deduplicated during HDFS writes",
    "The overhead of managing splits and launching map tasks begins to dominate total execution time"
   ],
   "answer": 3
  },
  {
   "id": "BD3-25",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Why do map tasks write their intermediate output to local disk instead of HDFS?",
   "options": [
    "Local disks offer stronger cross-datacenter durability than replicated HDFS blocks",
    "Reducers can only read data over HTTP directly from a client's browser cache",
    "HDFS strictly forbids storing any key-value pairs generated by Java programs",
    "It is temporary for reducers, so HDFS replication wastes overhead"
   ],
   "answer": 3
  },
  {
   "id": "BD3-26",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In Hadoop, horizontal scalability allows adding nodes without shutting down the cluster.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD3-27",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How many formal generic type parameters does Hadoop's Mapper class declare?",
   "options": [
    "Three: partition number, map key, and combiner value",
    "Six: host address, block ID, and four numeric counters",
    "Four: input key, input value, output key, output value",
    "Two: input record type and final output file format"
   ],
   "answer": 2
  },
  {
   "id": "BD3-28",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Besides Java, which group of languages is mentioned as usable with Hadoop?",
   "options": [
    "R, Python, or Ruby",
    "COBOL, Ada, or Fortran",
    "Prolog, Lisp, or Julia",
    "Swift, Kotlin, or Dart"
   ],
   "answer": 0
  },
  {
   "id": "BD3-29",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "By default, what is the size of an HDFS block in Hadoop 2?",
   "options": [
    "4 GB",
    "128 MB",
    "16 MB",
    "512 KB"
   ],
   "answer": 1
  }
 ]
};

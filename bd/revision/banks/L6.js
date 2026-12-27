window.REVISION_BANK = {
 "lec": 6,
 "title": "HDFS & YARN Architecture",
 "questions": [
  {
   "id": "BD6-01",
   "type": "tf",
   "difficulty": "medium",
   "stem": "A YARN container represents a constrained bundle of resources (such as RAM and CPU cores) on a single node.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD6-02",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "In HDFS, what is the recommended placement strategy for the three default replicas of each block?",
   "options": [
    "All three replicas placed together inside the exact same machine",
    "Two nodes in the same rack and the third node in a different rack",
    "All three replicas kept inside the active NameNode's main memory",
    "One replica in each of three completely separate client workstations"
   ],
   "answer": 1
  },
  {
   "id": "BD6-03",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How much NameNode memory is roughly needed to hold metadata for 1 million files that each occupy 1 block (using ~150 bytes per object)?",
   "options": [
    "At least 300 MB",
    "At least 150 GB",
    "At least 300 KB",
    "At least 30 GB"
   ],
   "answer": 0
  },
  {
   "id": "BD6-04",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Every Hadoop cluster runs one ResourceManager per cluster and one NodeManager per DataNode.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD6-05",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does the ApplicationMaster negotiate additional containers from the ResourceManager at runtime?",
   "options": [
    "Statically by editing mapred-site.xml and restarting YARN",
    "Locally by reading hardcoded slot counts inside HDFS blocks",
    "Dynamically using Remote Procedure Calls (RPC) over the network",
    "Manually by emailing the NameNode administrator via Thrift"
   ],
   "answer": 2
  },
  {
   "id": "BD6-06",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In Lecture 6's mapping table between MapReduce 1 and YARN, what three YARN entities replace the single MR1 JobTracker?",
   "options": [
    "NameNode, DataNode, and SecondaryNameNode workers",
    "ResourceManager, ApplicationMaster, Timeline Server",
    "NodeManager, Container, and HDFS Block replicas",
    "Scheduler, SparkContext, and cluster Log Handler"
   ],
   "answer": 1
  },
  {
   "id": "BD6-07",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What are the two major components inside YARN's ResourceManager?",
   "options": [
    "ApplicationManager and Scheduler",
    "NameNode and SecondaryNameNode",
    "NodeManager and MapTaskRunner",
    "ContainerZero and TimelineLog"
   ],
   "answer": 0
  },
  {
   "id": "BD6-08",
   "type": "tf",
   "difficulty": "medium",
   "stem": "The ApplicationMaster periodically sends heartbeats to the ResourceManager to report health and update resource demands.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD6-09",
   "type": "tf",
   "difficulty": "easy",
   "stem": "In HDFS, files support arbitrary random in-place writes directly inside existing data blocks.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD6-10",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which Hadoop core component provides reliable, distributed storage optimized for very large files and streaming reads?",
   "options": [
    "Hive",
    "HDFS",
    "YARN",
    "Flume"
   ],
   "answer": 1
  },
  {
   "id": "BD6-11",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Why does the lecture point out that end-user code normally does NOT call YARN's low-level resource APIs directly?",
   "options": [
    "YARN's APIs are encrypted and accessible only to the underlying Linux kernel scheduler",
    "Calling YARN APIs directly permanently disables HDFS replication across all cluster racks",
    "Users write to higher-level framework APIs (like MapReduce or Spark) that hide YARN details",
    "YARN provides APIs exclusively for querying relational tables stored inside MySQL servers"
   ],
   "answer": 2
  },
  {
   "id": "BD6-12",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does YARN's Capacity Scheduler differ from its Fair Scheduler?",
   "options": [
    "Capacity executes jobs strictly in arrival order; Fair restricts the entire cluster to a single user queue",
    "Capacity runs exclusively on a single node; Fair requires dedicated hardware racks for every single user",
    "Capacity reserves fixed shares across queues; Fair balances resources evenly without reservations",
    "Capacity disables dynamic sharing of idle CPUs; Fair forbids running more than one job concurrently"
   ],
   "answer": 2
  },
  {
   "id": "BD6-13",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "What advantage do YARN's dynamic containers give over MapReduce 1's fixed map and reduce slots?",
   "options": [
    "Dynamic containers bypass the NodeManager completely and run directly inside the client laptop",
    "Any container can hold arbitrary CPU/RAM resources for any task type, improving cluster utilization",
    "Containers eliminate the need for heartbeats because tasks can never fail on commodity hardware",
    "Fixed containers force every job to use exactly 512 MB RAM even for huge Spark aggregations"
   ],
   "answer": 1
  },
  {
   "id": "BD6-14",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Each application submitted to YARN shares a single global ApplicationMaster with every other running application.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD6-15",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why is HDFS poorly suited for applications requiring low-latency data access in the tens-of-milliseconds range?",
   "options": [
    "It optimizes high-throughput batch scans, not fast random reads",
    "HDFS requires an administrator to manually approve each single-row read request via CLI",
    "HDFS automatically converts every requested record into a slow compressed zip file first",
    "HDFS refuses to return records until all standby racks complete nightly snapshot backups"
   ],
   "answer": 0
  },
  {
   "id": "BD6-16",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "In YARN, what container is commonly referred to as 'container 0'?",
   "options": [
    "The HDFS NameNode",
    "The ResourceManager",
    "The Timeline Server",
    "The ApplicationMaster"
   ],
   "answer": 3
  },
  {
   "id": "BD6-17",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In an HDFS High Availability setup as noted in Lecture 6, which pair of NameNodes is present?",
   "options": [
    "Static and Dynamic Trackers",
    "Primary and Worker DataNodes",
    "Master and Shadow Containers",
    "Active and Standby NameNodes"
   ],
   "answer": 3
  },
  {
   "id": "BD6-18",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "In Step 5 of running an application on YARN, why does the ApplicationMaster communicate with the NameNode using the HDFS protocol?",
   "options": [
    "To upgrade the default replication factor from 3 to 6 while tasks execute",
    "To compress finished executor logs before deleting them from container disks",
    "To fetch HDFS block locations for data-local scheduling",
    "To encrypt user SQL passwords before forwarding queries to Apache HiveServer2"
   ],
   "answer": 2
  },
  {
   "id": "BD6-19",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In YARN, the Log Handler responsibility belongs to the ResourceManager rather than the NodeManager.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD6-20",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "What happens when the ApplicationManager receives an application whose ApplicationMaster requests more resources than any single node in the cluster can provide?",
   "options": [
    "It automatically splits the single ApplicationMaster across five separate racks",
    "It deletes older running jobs from the FIFO queue to manufacture extra hardware",
    "It silently reduces the requested RAM to 150 bytes and queues the job anyway",
    "It rejects the app because AM resources are unsatisfiable"
   ],
   "answer": 3
  },
  {
   "id": "BD6-21",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the same MR1 vs YARN mapping, what replaces MR1's TaskTracker and fixed map/reduce 'slot'?",
   "options": [
    "NodeManager and dynamic container",
    "SparkSession and Hive metastore",
    "JobTracker and fixed queue ID",
    "NameNode and static block size"
   ],
   "answer": 0
  },
  {
   "id": "BD6-22",
   "type": "tf",
   "difficulty": "hard",
   "stem": "A YARN Timeline Server plays the equivalent role to MR1's Job History Server by storing completed application history.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD6-23",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What is HDFS's default block replication factor?",
   "options": [
    "2 replicas",
    "5 replicas",
    "1 replica",
    "3 replicas"
   ],
   "answer": 3
  },
  {
   "id": "BD6-24",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In the Fair Scheduler, every queue must declare a rigid, unchangeable amount of reserved cluster capacity.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD6-25",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "How does separating YARN's ResourceManager from per-application ApplicationMasters improve scalability over MR1's JobTracker?",
   "options": [
    "The Timeline Server replaces all NodeManagers so worker nodes no longer send heartbeats",
    "Each job creates its own separate HDFS NameNode so metadata never needs replication",
    "One RM executes every single map and reduce loop so DataNodes remain completely idle",
    "One RM allocates resources globally while each job's AM monitors its own tasks"
   ],
   "answer": 3
  },
  {
   "id": "BD6-26",
   "type": "tf",
   "difficulty": "easy",
   "stem": "HDFS is designed assuming commodity hardware where node failure is rare and never expected.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD6-27",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which YARN scheduler is simplest, uses a first-come first-served approach, and fits smaller clusters with simple workloads?",
   "options": [
    "Capacity Scheduler",
    "FIFO Scheduler",
    "Fair Scheduler",
    "DAG Scheduler"
   ],
   "answer": 1
  },
  {
   "id": "BD6-28",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which YARN daemon runs per node as the 'worker' agent, registering with the ResourceManager and sending periodic heartbeats?",
   "options": [
    "JobTracker",
    "HiveServer2",
    "NodeManager",
    "SparkDriver"
   ],
   "answer": 2
  },
  {
   "id": "BD6-29",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which of the following is NOT one of the ApplicationManager's tasks listed in Lecture 6?",
   "options": [
    "Executing map() and reduce() user functions directly inside its JVM",
    "Ensuring no duplicate application with the same ID was submitted",
    "Keeping a cache of completed applications and logging summaries",
    "Rejecting applications requesting unsatisfiable AM resources"
   ],
   "answer": 0
  },
  {
   "id": "BD6-30",
   "type": "tf",
   "difficulty": "hard",
   "stem": "In MapReduce 1, the JobTracker handled both job scheduling and task progress monitoring/bookkeeping.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD6-31",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the 7-step lifecycle of running a Spark job on YARN, which step comes RIGHT AFTER the ApplicationMaster launches the Driver Program?",
   "options": [
    "The executors immediately delete HDFS replicas and return final aggregated totals to the client",
    "The client compiles Java source code into a JAR and uploads raw CSV datasets to local disk",
    "The ResourceManager terminates the job queue and assigns fixed map/reduce slots to TaskTrackers",
    "The AM calculates resources, requests containers from RM, and queries NameNode for blocks"
   ],
   "answer": 3
  },
  {
   "id": "BD6-32",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which system does Lecture 6 explicitly recommend instead of HDFS when low-latency data access is required?",
   "options": [
    "Apache Sqoop",
    "Apache Flume",
    "Apache HBase",
    "MapReduce 1"
   ],
   "answer": 2
  }
 ]
};

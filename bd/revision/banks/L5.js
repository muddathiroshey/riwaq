window.REVISION_BANK = {
 "lec": 5,
 "title": "Side Data, Distributed Cache & Joins in MapReduce",
 "questions": [
  {
   "id": "BD5-01",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "In the Driver of the Reduce-Side Join example, what does FileSystem.get(c).delete(new Path(...), true); achieve right before FileOutputFormat.setOutputPath(...)?",
   "options": [
    "It clears the original input datasets on HDFS before mappers begin reading them",
    "It deletes any existing output folder so the job does not fail",
    "It deletes the Distributed Cache files before the NodeManager increments reference counts",
    "It purges the Hive Metastore catalog tables associated with the current user ID"
   ],
   "answer": 1
  },
  {
   "id": "BD5-02",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which class allows a single MapReduce job to read two different datasets with separate Mapper classes (like mapper1 and mapper2 in a reduce-side join)?",
   "options": [
    "SequenceFile",
    "DistributedCache",
    "MultipleInputs",
    "DefaultStringifier"
   ],
   "answer": 2
  },
  {
   "id": "BD5-03",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why is a Reduce-Side Join considered more general yet less efficient than a Map-Side Join?",
   "options": [
    "Input datasets must be strictly normalized in MySQL, forcing Hadoop to run JDBC queries",
    "Input datasets must fit in one RAM slot, so it avoids sorting or network traffic completely",
    "Input datasets need no special prior structure, but both must go through the MapReduce shuffle",
    "It forces every mapper to copy the entire second dataset directly to local disk before mapping"
   ],
   "answer": 2
  },
  {
   "id": "BD5-04",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which two mechanisms does Hadoop MapReduce provide for passing side data to tasks?",
   "options": [
    "InputSplitters and RecordReaders",
    "Job Configuration and Distributed Cache",
    "NameNode logs and Timeline servers",
    "Combiner functions and Partitioners"
   ],
   "answer": 1
  },
  {
   "id": "BD5-05",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Hadoop's DefaultStringifier uses Hadoop's serialization framework to serialize arbitrary Java objects into Configuration strings.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD5-06",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What is 'side data' in Hadoop MapReduce?",
   "options": [
    "Extra read-only data needed by a job to process the main dataset",
    "Encrypted user credentials used to restart crashed NameNode daemons",
    "Live streaming click events ingested from external Kafka broker topics",
    "Temporary shuffle output written by reducers back into HDFS disks"
   ],
   "answer": 0
  },
  {
   "id": "BD5-07",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Why does the lecture advise considering Pig, Hive, or Spark instead of writing raw MapReduce join code from scratch?",
   "options": [
    "Manual MapReduce joins are complex; joins are built into those tools",
    "MapReduce cannot technically join datasets larger than 10 MB without crashing the JVM",
    "Pig, Hive, and Spark store all join tables permanently inside the NameNode's 150-byte RAM cache",
    "Hadoop forbids calling MultipleInputs.addInputPath() more than once inside a single Driver"
   ],
   "answer": 0
  },
  {
   "id": "BD5-08",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How do tasks retrieve metadata that was stored in the Job Configuration by the Driver?",
   "options": [
    "By reading the client's local desktop CSV file over SSH",
    "By calling DistributedCache.getCacheFiles() on the NameNode",
    "By calling context.getConfiguration() inside the task",
    "By invoking FileSystem.delete() from the main Driver method"
   ],
   "answer": 2
  },
  {
   "id": "BD5-09",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Lookup files are typically passed to MapReduce jobs using the Distributed Cache technique.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD5-10",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What does it mean when a Distributed Cache file is said to be 'localized'?",
   "options": [
    "The file has been split into 1 KB fragments inside the client's local IDE",
    "The file has been converted into a strictly normalized relational SQL table",
    "The file has been permanently deleted from HDFS to conserve cluster RAM",
    "Hadoop has copied the file onto the task node before tasks start running there"
   ],
   "answer": 3
  },
  {
   "id": "BD5-11",
   "type": "tf",
   "difficulty": "easy",
   "stem": "The Job Configuration is the recommended mechanism for passing multi-gigabyte lookup files to mappers.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD5-12",
   "type": "tf",
   "difficulty": "medium",
   "stem": "A Reduce-Side Join requires both input datasets to be pre-sorted and identically partitioned on the join key before mappers run.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD5-13",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does the NodeManager know when it is safe to delete a file from the Distributed Cache?",
   "options": [
    "It deletes every cached file immediately after the very first mapper finishes calling map()",
    "It checks the NameNode's clock and purges all cache files every sixty seconds unconditionally",
    "It keeps every cached file forever until a cluster administrator manually formats HDFS disks",
    "It tracks a reference count of active tasks and deletes the file only when zero remain"
   ],
   "answer": 3
  },
  {
   "id": "BD5-14",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Side data in MapReduce is read-only extra data used while processing the main dataset.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD5-15",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the Distributed Cache join example (cust_details + transaction_details), where is the customer lookup HashMap<String, String> populated?",
   "options": [
    "Inside the Driver's main() method by looping through every transaction record first",
    "Inside the Reducer's setup() method by reading the cached customer file into index",
    "Inside the Mapper's map() method by re-opening HDFS on every single input line",
    "Inside the Combiner's cleanup() method after all final outputs are saved to HDFS"
   ],
   "answer": 1
  },
  {
   "id": "BD5-16",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the Distributed Cache example, which file is configured to control the default 10 GB cache size limit?",
   "options": [
    "mapred-site.xml",
    "hdfs-site.xml",
    "yarn-env.sh",
    "core-log.conf"
   ],
   "answer": 0
  },
  {
   "id": "BD5-17",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Look at the Reduce-Side Join output after shuffle/sort: {4000001 - [(cname kristina), (camount 40.33), (camount 47.05), ...]}. What key is emitted by mapper1 vs mapper2 so these records meet at the same Reducer?",
   "options": [
    "The customer name in mapper1 and the file path string in mapper2",
    "The byte offset in mapper1 and the transaction amount in mapper2",
    "A random UUID in mapper1 and the line number integer in mapper2",
    "The join key: customer[0] in mapper1 and customer[2] in mapper2"
   ],
   "answer": 3
  },
  {
   "id": "BD5-18",
   "type": "tf",
   "difficulty": "hard",
   "stem": "In the Distributed Cache join example, mapcustomer outputs (customer_id, amount) while reducecustomer looks up the customer name from the cached HashMap.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD5-19",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "In MapReduce, what is the join called when performed during the map phase versus the reduce phase?",
   "options": [
    "Inner vs outer barrier join",
    "Local vs remote driver join",
    "Narrow vs wide shuffle join",
    "Map-side vs reduce-side join"
   ],
   "answer": 3
  },
  {
   "id": "BD5-20",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Using Distributed Cache, Hadoop copies the requested file to each node once per task attempt running on that node.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD5-21",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "What is the default maximum size of the Hadoop Distributed Cache (configurable in mapred-site.xml)?",
   "options": [
    "100 GB",
    "128 MB",
    "10 GB",
    "512 MB"
   ],
   "answer": 2
  },
  {
   "id": "BD5-22",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What mandatory precondition must be satisfied to perform a Map-Side Join?",
   "options": [
    "Each map's input must be pre-partitioned and sorted by join key",
    "The job must disable all shuffling and declare at least ten separate reducers",
    "Both datasets must be smaller than a few kilobytes to fit in Job Configuration",
    "All records must be stored exclusively in plain-text uncompressed CSV files"
   ],
   "answer": 0
  },
  {
   "id": "BD5-23",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "In which lifecycle method do Mappers or Reducers typically read and initialize side data or cache lookup tables once before processing records?",
   "options": [
    "setup()",
    "cleanup()",
    "main()",
    "map()"
   ],
   "answer": 0
  },
  {
   "id": "BD5-24",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "In the Reduce-Side Join example (mapper1 outputs \"cname \" + customer[1], mapper2 outputs \"camount \" + customer[3]), why is tagging each value essential?",
   "options": [
    "Without string tags, YARN refuses to schedule containers for more than one Mapper class",
    "Tags force HDFS to store both datasets inside the exact same physical 128 MB data block",
    "Tags ensure that transaction amounts are automatically sorted before customer names arrive",
    "So the Reducer knows which source dataset each grouped value came from"
   ],
   "answer": 3
  },
  {
   "id": "BD5-25",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Before a task using a cached file runs, the NodeManager increments the file's reference count by 1; afterward it deletes the file immediately regardless of other tasks.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD5-26",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why can't you store a raw Java object (like a List of allowed cities) directly inside Hadoop Configuration?",
   "options": [
    "Configuration automatically clears all entries immediately before any Mapper task starts up",
    "Configuration is stored only on DataNode disks where Java objects cannot exist in memory",
    "Configuration only stores String pairs; objects need serialization",
    "Configuration only accepts single numeric integers and strictly forbids text characters"
   ],
   "answer": 2
  },
  {
   "id": "BD5-27",
   "type": "tf",
   "difficulty": "hard",
   "stem": "If a MapReduce job runs a Map-Side Join, the input datasets do not need to be partitioned or sorted on the join key.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD5-28",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why shouldn't you pass more than a few kilobytes of side data through the Job Configuration?",
   "options": [
    "Configuration objects can only be read once during the entire job by a single reducer task",
    "Client, AM, and every task JVM read it into memory—even if unused",
    "Hadoop automatically truncates every configuration string at exactly 150 bytes total",
    "Configuration files are replicated across 10 racks simultaneously, filling all cluster disks"
   ],
   "answer": 1
  },
  {
   "id": "BD5-29",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "How does the Distributed Cache save network bandwidth when distributing a lookup file to tasks?",
   "options": [
    "Files are duplicated to every single task attempt on the same machine",
    "Files are normally copied to any given cluster node only once per job",
    "Files are compressed into 1-byte hashes and recomputed on every mapper",
    "Files are stored solely on the NameNode and streamed per record call"
   ],
   "answer": 1
  }
 ]
};

window.REVISION_BANK = {
 "lec": 4,
 "title": "InputFormats, SequenceFile & WordCount Implementation",
 "questions": [
  {
   "id": "BD4-01",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the lecture's 10,000 small files (100 KB each = 1 GB total) example, roughly how many NameNode RAM objects exist BEFORE vs AFTER packing them into one 1 GB SequenceFile?",
   "options": [
    "~80,000 objects (~12 MB) before vs 100 objects (~15 KB) after",
    "~20,000 objects (~3 MB) before vs 9 objects (~1.4 KB) after",
    "~10,000 objects (~1.5 MB) before vs 1,000 objects (~150 KB) after",
    "~1,000 objects (~150 KB) before vs 8 objects (~1.2 KB) after"
   ],
   "answer": 1
  },
  {
   "id": "BD4-02",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In Hadoop's WordCount driver, setOutputKeyClass() and setOutputValueClass() control the input types of the Mapper.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD4-03",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "In the lecture's concrete Website Traffic Analysis scenario, why does the lecture describe reading the rest of Line 4 from Block 2 as 'the hidden cost'?",
   "options": [
    "Mapper 1 must download the entire 128 MB Block 2 onto its local disk before emitting a single key",
    "Mapper 1 must transfer just the extra bytes needed to finish the line over the network from Block 2",
    "The Reducer must run a second full MapReduce job to merge broken URL strings back together",
    "The NameNode must pause every other running job until Block 2 is re-replicated onto the same rack"
   ],
   "answer": 1
  },
  {
   "id": "BD4-04",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Hadoop is well suited for processing millions of tiny 100 KB files directly using the default FileInputFormat.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD4-05",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the WordCount Mapper class (Mapper<Object, Text, Text, IntWritable>), what type does context.write(...) emit?",
   "options": [
    "(LongWritable, IntWritable) — each offset paired with 1",
    "(Text, IntWritable) — each word paired with 1",
    "(IntWritable, Text) — each count paired with a word",
    "(Object, Text) — each byte offset paired with a line"
   ],
   "answer": 1
  },
  {
   "id": "BD4-06",
   "type": "tf",
   "difficulty": "easy",
   "stem": "In TextInputFormat, the line terminators (newline or carriage return) are included inside the value Text object.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD4-07",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "When must a Driver explicitly call setMapOutputKeyClass() and setMapOutputValueClass()?",
   "options": [
    "Whenever the input file is smaller than a single HDFS block",
    "Whenever the combiner class is commented out inside main()",
    "Whenever the job uses TextInputFormat as its default reader",
    "When the map output types differ from the reduce output types"
   ],
   "answer": 3
  },
  {
   "id": "BD4-08",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "In the lecture's Website Traffic Analysis scenario, Line 4 starts at the end of Block 1 and finishes at the start of Block 2. How does Hadoop prevent losing part of Line 4 or reading it twice?",
   "options": [
    "Split 1 crosses into Block 2 to finish Line 4; Split 2 skips its fragment",
    "Both mappers process the complete line independently and HDFS deduplicates identical text outputs",
    "InputFormat deletes Line 4 from both blocks before scheduling any mapper tasks on the cluster",
    "Split 1 drops Line 4 entirely and relies on the Reducer to reconstruct missing characters from logs"
   ],
   "answer": 0
  },
  {
   "id": "BD4-09",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which InputFormat is used by default in Hadoop MapReduce?",
   "options": [
    "TextInputFormat",
    "SequenceFileInputFormat",
    "KeyValueTextInputFormat",
    "NLineInputFormat"
   ],
   "answer": 0
  },
  {
   "id": "BD4-10",
   "type": "tf",
   "difficulty": "medium",
   "stem": "Deserialization is the process of turning a byte stream back into structured objects.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD4-11",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "By default, what delimiter separates the key and value in KeyValueTextInputFormat?",
   "options": [
    "A single whitespace character",
    "A forward slash path separator",
    "A horizontal tab character",
    "A trailing semicolon symbol"
   ],
   "answer": 2
  },
  {
   "id": "BD4-12",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In NLineInputFormat, if you do not set mapreduce.input.lineinputformat.linespermap, how many lines does each mapper receive by default?",
   "options": [
    "Exactly 128 lines per mapper",
    "All lines inside a 128 MB block",
    "Exactly 1 line per mapper",
    "Exactly 10 lines per mapper"
   ],
   "answer": 2
  },
  {
   "id": "BD4-13",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "According to the 'Why & where Hadoop is NOT used' slide, which workload is a POOR fit for Hadoop?",
   "options": [
    "Intensive calculations on very small datasets or low-latency random transactions",
    "Write-once analytical scans across terabytes of unnormalized server log files",
    "Parallel analysis over a mix of structured, semi-structured, and raw text data",
    "Batch-processing massive logs across inexpensive commodity server clusters"
   ],
   "answer": 0
  },
  {
   "id": "BD4-14",
   "type": "tf",
   "difficulty": "hard",
   "stem": "In a 1 GB SequenceFile made of 8 HDFS blocks (128 MB each), the NameNode tracks 9 metadata objects (1 file + 8 blocks) instead of ~20,000.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD4-15",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "In TextInputFormat, what are the key and value passed to each map() call?",
   "options": [
    "Key is the word before the first tab (Text); value is the rest of the line (Text)",
    "Key is the line number starting at one (IntWritable); value is the file path (Text)",
    "Key is the byte offset of the line (LongWritable); value is the line text (Text)",
    "Key is the HDFS block identifier (LongWritable); value is raw compressed bytes"
   ],
   "answer": 2
  },
  {
   "id": "BD4-16",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "If a 4-line text file is processed with NLineInputFormat where N = 2, how are its keys and values different from TextInputFormat?",
   "options": [
    "Keys become sequential line numbers while values drop trailing words",
    "Keys become HDFS block IDs while values combine two lines into one string",
    "Keys become the first word of each line while values hold byte offsets",
    "Keys and values are identical; only the way splits are constructed changes"
   ],
   "answer": 3
  },
  {
   "id": "BD4-17",
   "type": "tf",
   "difficulty": "easy",
   "stem": "The input key/value types of a Reducer must match the output key/value types of the Mapper.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD4-18",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What are the two distinct problems caused by having lots of small files (much smaller than 128 MB) in Hadoop?",
   "options": [
    "DataNode CPU overheating from compression and reducers failing to sort duplicate integer keys",
    "NameNode RAM overload from metadata objects and slow MapReduce jobs spawning too many mappers",
    "Automatic loss of replication factor and inability to copy files using the standard HDFS CLI",
    "Network cables disconnecting randomly and Hive refusing to store any table containing string fields"
   ],
   "answer": 1
  },
  {
   "id": "BD4-19",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Roughly how much memory (RAM) does each file, directory, or block metadata object occupy on the NameNode?",
   "options": [
    "About 15 MB",
    "About 15 bytes",
    "About 150 bytes",
    "About 15 KB"
   ],
   "answer": 2
  },
  {
   "id": "BD4-20",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Which mapping best captures the roles of InputFormat, InputSplit, and RecordReader in MapReduce?",
   "options": [
    "InputFormat reads bytes directly; InputSplit runs reducers; RecordReader schedules containers",
    "InputFormat plans splitting; InputSplit defines a chunk; RecordReader actually reads records",
    "InputFormat compresses files; InputSplit sorts map keys; RecordReader writes final HDFS output",
    "InputFormat parses Java code; InputSplit caches metadata; RecordReader deletes old rack copies"
   ],
   "answer": 1
  },
  {
   "id": "BD4-21",
   "type": "tf",
   "difficulty": "medium",
   "stem": "KeyValueTextInputFormat lets you change its separator via the property mapreduce.input.keyvaluelinerecordreader.key.value.separator.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD4-22",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which Hadoop InputFormat is designed to give every mapper a fixed number of lines of input?",
   "options": [
    "TextInputFormat",
    "SequenceFileInputFormat",
    "NLineInputFormat",
    "FileInputFormat"
   ],
   "answer": 2
  },
  {
   "id": "BD4-23",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In Hadoop, HDFS block boundaries always align cleanly with logical line boundaries in text files.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD4-24",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why is Hadoop's SequenceFile format well suited for MapReduce even though it stores binary data?",
   "options": [
    "It stores plain human-readable CSV lines that avoid any serialization or deserialization overhead",
    "It forces all records into a single non-splittable chunk so only one mapper executes per file",
    "It eliminates the need for RecordReader classes by bypassing the entire InputFormat framework",
    "It includes sync points for splittability, supports compression, and stores typed KV pairs"
   ],
   "answer": 3
  },
  {
   "id": "BD4-25",
   "type": "tf",
   "difficulty": "hard",
   "stem": "In the Website Traffic scenario, your Mapper code must manually write socket logic to handle lines crossing HDFS block boundaries.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD4-26",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Why does Hadoop use IntWritable and Text instead of Java's built-in Integer/int and String with Java Serializable?",
   "options": [
    "Java Serializable is too heavy/bulky, whereas Writable serializes objects in a lightweight way",
    "Java Serializable cannot transmit integers or strings across any TCP/IP network connection",
    "Hadoop runs on a custom browser engine that cannot execute standard Java primitive classes",
    "Writable automatically encrypts every byte stream using 256-bit keys before leaving memory"
   ],
   "answer": 0
  },
  {
   "id": "BD4-27",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "For TextInputFormat on a file whose first line is 'On the top of the Crumpetty Tree' (32 characters + newline), what is the key of the second line?",
   "options": [
    "33",
    "32",
    "1",
    "57"
   ],
   "answer": 0
  },
  {
   "id": "BD4-28",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the WordCount Reducer class, what is the type of the values parameter received by reduce(...)?",
   "options": [
    "List<IntWritable>",
    "Array<LongWritable>",
    "HashMap<Text, Integer>",
    "Iterable<IntWritable>"
   ],
   "answer": 3
  },
  {
   "id": "BD4-29",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Look at the WordCount Driver line //j.setCombinerClass(wordcountreducer.class);. If uncommented, why is using wordcountreducer as a combiner valid here?",
   "options": [
    "Its input and output KV types match, and summing counts is associative and commutative",
    "Summing counts depends strictly on reading input lines in exact sequential file order",
    "Combiners automatically convert every Java Text value into a compressed SequenceFile",
    "Hadoop ignores combiner input types completely and only checks the job name string"
   ],
   "answer": 0
  },
  {
   "id": "BD4-30",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "What are the two main areas of distributed processing where Hadoop uses Serialization/Deserialization?",
   "options": [
    "Syntax highlighting inside IDEs and terminal color formatting",
    "CPU branch prediction and local operating system scheduling",
    "Firewall packet routing and browser JavaScript rendering",
    "Interprocess communication (via RPC) and persistent storage"
   ],
   "answer": 3
  },
  {
   "id": "BD4-31",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In a SequenceFile storing many small files, the filename can serve as the key and the file content as the value.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD4-32",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "What happens to Hadoop's NameNode RAM if a cluster tries to store 10 million small files (1 file + 1 block each)?",
   "options": [
    "It consumes roughly 15 KB of NameNode RAM using built-in gzip compression",
    "It consumes zero NameNode RAM because small files bypass metadata tracking",
    "It consumes roughly 3 GB of NameNode RAM just for metadata objects",
    "It automatically spills metadata into DataNode disks without memory cost"
   ],
   "answer": 2
  }
 ]
};

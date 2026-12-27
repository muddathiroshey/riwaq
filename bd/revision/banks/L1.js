window.REVISION_BANK = {
 "lec": 1,
 "title": "Introduction to Big Data",
 "questions": [
  {
   "id": "BD1-01",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "A company generates continuous clickstream events alongside video files and tabular invoices, needing fresh dashboards every second. Which Big Data requirement is NOT directly addressed by only adding larger hard drives to one server?",
   "options": [
    "Processing high-velocity streams and diverse unstructured formats concurrently",
    "Keeping cold backups of older yearly spreadsheets inside local server cabinets",
    "Increasing raw byte capacity available for archiving historical plain-text logs",
    "Storing larger single-file database dumps for offline monthly manual reviews"
   ],
   "answer": 0
  },
  {
   "id": "BD1-02",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "On the evolution diagram of the 3 Vs, which shift correctly represents the change in data variety over time?",
   "options": [
    "Moving from cloud object repositories back to isolated tape backup drives",
    "Moving from real-time streaming feeds to nightly scheduled batch exports",
    "Moving from only structured data to both structured and unstructured data",
    "Moving from distributed clusters down to single-machine desktop databases"
   ],
   "answer": 2
  },
  {
   "id": "BD1-03",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which term describes the shift in processing style under Velocity from collecting data overnight to processing incoming records continuously?",
   "options": [
    "From structured tables to relational views",
    "From open software to proprietary hardware",
    "From batch processing to streaming data",
    "From local caching to manual paper logging"
   ],
   "answer": 2
  },
  {
   "id": "BD1-04",
   "type": "tf",
   "difficulty": "easy",
   "stem": "In the 3 Vs definition of Big Data, Volume refers to the diversity of data formats and sources.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD1-05",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "In the Hadoop ecosystem roadmap from Tom White, which layer includes Apache Flume and Apache Sqoop?",
   "options": [
    "Coordination",
    "Data Ingestion",
    "Data Storage",
    "Data Formats"
   ],
   "answer": 1
  },
  {
   "id": "BD1-06",
   "type": "tf",
   "difficulty": "easy",
   "stem": "Traditional databases and methods can easily store and manage Big Data without adopting new tools or architectures.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD1-07",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Which pairing from the Hadoop ecosystem roadmap correctly matches a component with its primary architectural responsibility?",
   "options": [
    "Sqoop handles graph processing while Avro provides cluster resource scheduling",
    "ZooKeeper handles batch ingestion while Flume provides distributed file storage",
    "Parquet handles stream processing while Crunch provides key-value coordination",
    "ZooKeeper handles cluster coordination while HBase provides distributed storage"
   ],
   "answer": 3
  },
  {
   "id": "BD1-08",
   "type": "tf",
   "difficulty": "medium",
   "stem": "McKinsey (2011) defines Big Data using factors such as scale, distribution, diversity, and timeliness.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  },
  {
   "id": "BD1-09",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "In the widely accepted three-V definition of Big Data, which characteristic specifically describes streamed data collected in real time?",
   "options": [
    "Veracity",
    "Variety",
    "Volume",
    "Velocity"
   ],
   "answer": 3
  },
  {
   "id": "BD1-10",
   "type": "mcq",
   "difficulty": "hard",
   "stem": "Why do traditional relational database systems struggle specifically when a problem simultaneously hits the overlap of Volume, Variety, and Velocity?",
   "options": [
    "They are legally prohibited from storing any records collected outside internal office networks",
    "They automatically delete incoming streaming records whenever a batch query runs simultaneously",
    "They cannot represent numerical attributes or perform basic arithmetic aggregations on table rows",
    "They assume fixed schemas, single-node scaling, and lower ingestion rates than modern data demands"
   ],
   "answer": 3
  },
  {
   "id": "BD1-11",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "Which characteristic of Big Data refers to collecting information from many different sources such as text, images, video, and logs?",
   "options": [
    "Variety",
    "Value",
    "Velocity",
    "Volume"
   ],
   "answer": 0
  },
  {
   "id": "BD1-12",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Within the Related Projects layer of the Hadoop ecosystem roadmap, which pair belongs to Data Formats rather than Data Processing?",
   "options": [
    "Avro and Parquet",
    "Flume and Sqoop",
    "Pig and Crunch",
    "Hive and Spark"
   ],
   "answer": 0
  },
  {
   "id": "BD1-13",
   "type": "tf",
   "difficulty": "hard",
   "stem": "In the 3 Vs evolution model, moving from terabytes to zettabytes primarily illustrates the shift in Velocity.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1
  },
  {
   "id": "BD1-14",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "According to McKinsey Global Institute (2011), why do scale, distribution, diversity, and timeliness force organizations to adopt new architectures?",
   "options": [
    "To guarantee that every dataset fits inside a single relational table schema",
    "To enable analytics and insights that unlock new sources of business value",
    "To replace all existing networking cables with expensive fiber connections",
    "To restrict every employee from accessing raw unstructured company records"
   ],
   "answer": 1
  },
  {
   "id": "BD1-15",
   "type": "mcq",
   "difficulty": "easy",
   "stem": "According to the evolution diagram of the 3 Vs, Big Data volume scales upward from terabytes into which order of magnitude?",
   "options": [
    "Gigabytes",
    "Zettabytes",
    "Megabytes",
    "Kilobytes"
   ],
   "answer": 1
  },
  {
   "id": "BD1-16",
   "type": "mcq",
   "difficulty": "medium",
   "stem": "Alongside new data architectures and analytic sandboxes, what else does McKinsey (2011) say organizations need to handle Big Data?",
   "options": [
    "Fixed schemas and manual data backups",
    "Fewer sensors and smaller user logs",
    "New tools and new analytical methods",
    "Single servers and legacy spreadsheets"
   ],
   "answer": 2
  },
  {
   "id": "BD1-17",
   "type": "tf",
   "difficulty": "medium",
   "stem": "In Tom White's Hadoop ecosystem roadmap, Apache Pig and Apache Hive sit inside the Data Processing category.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0
  }
 ]
};

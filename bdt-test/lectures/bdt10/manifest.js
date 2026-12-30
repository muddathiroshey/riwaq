window.CH1_MANIFEST ={
 "version": 4,
 "title": "Big Data Technologies (IS 365) - Lecture 10",
 "slideW": 1920,
 "slideH": 1440,
 "sections": [
  {
   "page": 1,
   "title": "Cover"
  },
  {
   "page": 2,
   "title": "المقدمة"
  },
  {
   "page": 3,
   "title": "Broadcast Variables"
  },
  {
   "page": 5,
   "title": "RDD Persistence"
  },
  {
   "page": 7,
   "title": "RDD, DataFrame and Dataset"
  },
  {
   "page": 14,
   "title": "Spark Architecture"
  },
  {
   "page": 21,
   "title": "Spark Session and Spark Context"
  },
  {
   "page": 25,
   "title": "Spark SQL and Save Modes"
  },
  {
   "page": 29,
   "title": "الخلاصة"
  }
 ],
 "slides": [
  {
   "page": 1,
   "srcPage": 1,
   "title": "Big Data Technologies",
   "label": "Big Data Technologies",
   "note": "",
   "rail": "1",
   "image": "slides/slide-001.webp",
   "plate": "slides/plate-001.webp",
   "segments": [
    {
     "id": "S01.00",
     "kind": "title",
     "label": "Big Data Technologies",
     "text": "أهلا بيكم في تكنولوجيا البيانات الضخمة، آي إس تلتمية خمسة وستين.",
     "audio": "audio/S01-00.mp3",
     "dur": 4.88,
     "off": 0.0,
     "rect": [
      28.75,
      32.3,
      42.79,
      13.9
     ]
    },
    {
     "id": "S01.01",
     "kind": "point",
     "label": "Lecture 10",
     "text": "دي المحاضرة العاشرة.",
     "audio": "audio/S01-01.mp3",
     "dur": 1.8,
     "off": 4.88,
     "rect": [
      44.52,
      50.4,
      14.86,
      4.0
     ]
    },
    {
     "id": "S01.02",
     "kind": "point",
     "label": "Big Data Processing Engine (Spark) II",
     "text": "هنكمّل الجزء التاني عن Spark كمحرّك لمعالجة البيانات الضخمة.",
     "audio": "audio/S01-02.mp3",
     "dur": 4.84,
     "off": 6.68,
     "rect": [
      24.32,
      56.8,
      55.18,
      5.0
     ]
    },
    {
     "id": "S01.03",
     "kind": "note",
     "label": "Dr. Wael Abbas and academic year",
     "text": "المحاضرة للعام الدراسي ألفين ستة وعشرين، ألفين سبعة وعشرين.",
     "audio": "audio/S01-03.mp3",
     "dur": 5.0,
     "off": 11.52,
     "rect": [
      42.34,
      62.3,
      12.24,
      5.8
     ]
    },
    {
     "id": "S01.04",
     "kind": "note",
     "label": "Lecture sources",
     "text": "مصادر المحاضرة تلاتة.",
     "audio": "audio/S01-04.mp3",
     "dur": 2.16,
     "off": 16.52,
     "rect": [
      0.3,
      71.5,
      25.68,
      2.8
     ]
    },
    {
     "id": "S01.05",
     "kind": "note",
     "label": "Learning Spark",
     "text": "أولها كتاب Learning Spark لـHolden Karau وزملائها، من O'Reilly سنة ألفين وخمستاشر.",
     "audio": "audio/S01-05.mp3",
     "dur": 6.96,
     "off": 18.68,
     "rect": [
      0.38,
      74.5,
      79.43,
      2.8
     ]
    },
    {
     "id": "S01.06",
     "kind": "note",
     "label": "Apache Spark website",
     "text": "وتانيها الموقع الرسمي لـApache Spark.",
     "audio": "audio/S01-06.mp3",
     "dur": 3.32,
     "off": 25.64,
     "rect": [
      0.3,
      77.5,
      43.39,
      2.8
     ]
    },
    {
     "id": "S01.07",
     "kind": "note",
     "label": "Spark: The Definitive Guide",
     "text": "وتالتها كتاب Spark: The Definitive Guide لـBill Chambers وMatei Zaharia، من O'Reilly سنة ألفين وتمنتاشر.",
     "audio": "audio/S01-07.mp3",
     "dur": 8.04,
     "off": 28.96,
     "rect": [
      0.38,
      80.5,
      98.57,
      3.2
     ]
    }
   ]
  },
  {
   "page": 2,
   "srcPage": 2,
   "title": "المقدمة",
   "label": "المقدمة",
   "note": "",
   "rail": "مقدمة",
   "image": "slides/slide-002.webp",
   "plate": "slides/plate-002.webp",
   "segments": [
    {
     "id": "I01",
     "kind": "narration",
     "label": "المقدمة",
     "text": "المحاضرة دي الجزء التاني عن Spark. هنمشي على ست محطات. الأولى: الـbroadcast variables، يعني إيه، وإزاي بتتوزّع على الأجهزة بطريقة شبيهة بـBitTorrent، وإزاي ننشئها ونقراها. التانية: الـRDD persistence، إزاي نخلّي البيانات في الذاكرة أو على القرص، والـstorage levels وكل واحد معناها. التالتة: المقارنة بين الـRDD والـDataFrame والـDataset، من ناحية الـschema وفحص الأنواع والأداء والـserialization واللغات المدعومة. الرابعة: معمارية Spark، الـdriver والـexecutors والـcluster manager، وأوضاع التشغيل، وإيه اللي بيحصل من أول ما نعمل submit للتطبيق لحد ما الـtasks تتنفّذ. الخامسة: الـSparkSession والـSparkContext، الفرق بينهم وإمتى نستخدم كل واحد. والسادسة: Spark SQL والـsave modes، يعني إيه بيحصل للبيانات الموجودة وقت الحفظ. الفكرة اللي بتجمع المحاضرة إن Spark بتديك مستويات مختلفة من التحكّم، وكل مستوى بيوازن بين السهولة والأداء.",
     "audio": "audio/I01.mp3",
     "dur": 61.28,
     "off": 37.0,
     "rect": null
    }
   ],
   "auth": "intro"
  },
  {
   "page": 3,
   "srcPage": 2,
   "title": "Broadcast Variables",
   "label": "Broadcast Variables",
   "note": "",
   "rail": "2",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "Broadcast Variables",
     "text": "إزاي Spark بتوصل نفس البيانات لأجهزة كتير؟",
     "audio": "audio/S02-00.mp3",
     "dur": 3.8,
     "off": 98.28,
     "rect": [
      31.09,
      18.9,
      37.97,
      6.6
     ]
    },
    {
     "id": "S02.01",
     "kind": "point",
     "label": "Shared data",
     "text": "الـbroadcast variable نوع من الـshared variables، بنستخدمه عشان ننشر البيانات على كل أجهزة المجموعة.",
     "audio": "audio/S02-01.mp3",
     "dur": 8.6,
     "off": 102.08,
     "rect": [
      4.2,
      27.86,
      90.09,
      4.34
     ]
    },
    {
     "id": "S02.02",
     "kind": "note",
     "label": "Distributed cache analogy",
     "text": "لو اشتغلت على MapReduce قبل كده، الفكرة قريبة من الـdistributed cache.",
     "audio": "audio/S02-02.mp3",
     "dur": 5.04,
     "off": 110.68,
     "rect": [
      4.2,
      34.09,
      59.94,
      4.3
     ]
    },
    {
     "id": "S02.03",
     "kind": "point",
     "label": "BitTorrent-like distribution",
     "text": "Spark بتستخدم طريقة شبيهة بـBitTorrent عشان توزّع كل broadcast variable.",
     "audio": "audio/S02-03.mp3",
     "dur": 5.96,
     "off": 115.72,
     "rect": [
      4.2,
      40.51,
      91.37,
      10.47
     ]
    },
    {
     "id": "S02.04",
     "kind": "point",
     "label": "Driver and blocks",
     "text": "في الأول الـdriver هو المصدر الوحيد. بيقسّم البيانات لـblocks، وكل مستقبِل يبدأ ينزّل الـblocks في فولدر محلي عنده.",
     "audio": "audio/S02-04.mp3",
     "dur": 9.08,
     "off": 121.68,
     "rect": [
      4.2,
      53.31,
      94.82,
      10.7
     ]
    },
    {
     "id": "S02.05",
     "kind": "point",
     "label": "Receivers become sources",
     "text": "أول ما جهاز يخلّص استقبال block، يقدر يبقى مصدر للـblock ده لباقي الأجهزة، فالحمل على الـdriver بيقل.",
     "audio": "audio/S02-05.mp3",
     "dur": 8.44,
     "off": 130.76,
     "rect": [
      4.2,
      66.1,
      89.97,
      10.7
     ]
    }
   ]
  },
  {
   "page": 4,
   "srcPage": 3,
   "title": "Creating a Broadcast Variable",
   "label": "Creating a Broadcast Variable",
   "note": "",
   "rail": "3",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "Creating a Broadcast Variable",
     "text": "بننشئ broadcast variable ونقراه إزاي؟",
     "audio": "audio/S03-00.mp3",
     "dur": 2.92,
     "off": 139.2,
     "rect": [
      31.09,
      18.9,
      37.97,
      6.6
     ]
    },
    {
     "id": "S03.01",
     "kind": "point",
     "label": "SparkContext.broadcast",
     "text": "بنمرّر القيمة لدالة broadcast من الـSparkContext.",
     "audio": "audio/S03-01.mp3",
     "dur": 4.28,
     "off": 142.12,
     "rect": [
      4.13,
      26.67,
      93.17,
      8.49
     ]
    },
    {
     "id": "S03.02",
     "kind": "example",
     "label": "Broadcasting an array",
     "text": "الكود بيبعت array من أعداد صحيحة فيها واحد، اتنين، تلاتة، وبيحفظ الـreference في broadcast variable.",
     "audio": "audio/S03-02.mp3",
     "dur": 8.24,
     "off": 146.4,
     "rect": [
      7.81,
      35.3,
      58.48,
      3.9
     ]
    },
    {
     "id": "S03.03",
     "kind": "point",
     "label": "Retrieving data",
     "text": "طيب إزاي نوصل للمحتوى بعد ما يتوزّع؟",
     "audio": "audio/S03-03.mp3",
     "dur": 3.6,
     "off": 154.64,
     "rect": [
      4.13,
      39.47,
      71.69,
      4.53
     ]
    },
    {
     "id": "S03.04",
     "kind": "example",
     "label": "Reading the value",
     "text": "بننادي value على الـbroadcast variable، فترجّع لنا الـarray.",
     "audio": "audio/S03-04.mp3",
     "dur": 4.28,
     "off": 158.24,
     "rect": [
      7.81,
      44.1,
      20.87,
      3.9
     ]
    }
   ]
  },
  {
   "page": 5,
   "srcPage": 4,
   "title": "Persistence and Caching",
   "label": "Persistence and Caching",
   "note": "",
   "rail": "4",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "Persistence and Caching",
     "text": "إيه فايدة إننا نعمل persist للـRDD بين العمليات؟",
     "audio": "audio/S04-00.mp3",
     "dur": 4.28,
     "off": 162.52,
     "rect": [
      33.59,
      18.9,
      33.01,
      6.9
     ]
    },
    {
     "id": "S04.01",
     "kind": "point",
     "label": "Memory across operations",
     "text": "من إمكانيات Spark إننا نخلّي البيانات في الذاكرة عشان نستخدمها في أكتر من عملية.",
     "audio": "audio/S04-01.mp3",
     "dur": 5.88,
     "off": 166.8,
     "rect": [
      0.45,
      27.86,
      95.57,
      9.84
     ]
    },
    {
     "id": "S04.02",
     "kind": "point",
     "label": "Reusing partitions",
     "text": "كل عُقدة بتحتفظ بالـpartitions اللي حسبتها، وبتستخدمها تاني في actions على نفس الـRDD أو على RDDs مشتقّة منه.",
     "audio": "audio/S04-02.mp3",
     "dur": 8.8,
     "off": 172.68,
     "rect": [
      0.45,
      39.59,
      97.3,
      9.65
     ]
    },
    {
     "id": "S04.03",
     "kind": "point",
     "label": "Iterative and interactive work",
     "text": "ده ممكن يسرّع الـactions اللي بعدها بأكتر من عشر مرات، وبيفيد الخوارزميات التكرارية والاستخدام التفاعلي.",
     "audio": "audio/S04-03.mp3",
     "dur": 7.92,
     "off": 181.48,
     "rect": [
      0.45,
      51.51,
      97.45,
      10.7
     ]
    },
    {
     "id": "S04.04",
     "kind": "point",
     "label": "persist and cache",
     "text": "بنستخدم persist أو cache عشان نفعّل الـpersistence.",
     "audio": "audio/S04-04.mp3",
     "dur": 4.2,
     "off": 189.4,
     "rect": [
      0.45,
      64.3,
      63.44,
      4.7
     ]
    },
    {
     "id": "S04.05",
     "kind": "point",
     "label": "Recomputing lost partitions",
     "text": "ولو partition من الـcache ضاع، Spark بتعيد حسابه أوتوماتيك بنفس الـtransformations اللي أنشأته.",
     "audio": "audio/S04-05.mp3",
     "dur": 6.6,
     "off": 193.6,
     "rect": [
      0.45,
      71.11,
      93.02,
      10.69
     ]
    }
   ]
  },
  {
   "page": 6,
   "srcPage": 5,
   "title": "RDD Storage Levels",
   "label": "RDD Storage Levels",
   "note": "",
   "rail": "5",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "RDD Storage Levels",
     "text": "نختار storage level مناسب للـRDD إزاي؟",
     "audio": "audio/S05-00.mp3",
     "dur": 3.28,
     "off": 200.2,
     "rect": [
      33.59,
      18.9,
      33.01,
      6.9
     ]
    },
    {
     "id": "S05.01",
     "kind": "point",
     "label": "Storage level and meaning",
     "text": "الجدول بيشرح كل storage level ومعناها.",
     "audio": "audio/S05-01.mp3",
     "dur": 3.28,
     "off": 203.48,
     "rect": [
      1.13,
      27.8,
      96.4,
      4.2
     ]
    },
    {
     "id": "S05.02",
     "kind": "point",
     "label": "MEMORY_ONLY",
     "text": "MEMORY_ONLY هو الـdefault هنا. بنخزّن Java objects في الذاكرة بشكلها العادي، والـpartitions اللي ما بتكفيش بنعيد حسابها كل ما نحتاجها.",
     "audio": "audio/S05-02.mp3",
     "dur": 9.4,
     "off": 206.76,
     "rect": [
      1.13,
      32.0,
      96.4,
      10.2
     ]
    },
    {
     "id": "S05.03",
     "kind": "point",
     "label": "MEMORY_AND_DISK",
     "text": "MEMORY_AND_DISK بيحتفظ بالـobjects في الذاكرة برضه، واللي ما يكفيش بيتخزّن على القرص ونقراه وقت الحاجة.",
     "audio": "audio/S05-03.mp3",
     "dur": 7.6,
     "off": 216.16,
     "rect": [
      1.13,
      42.2,
      96.4,
      10.2
     ]
    },
    {
     "id": "S05.04",
     "kind": "point",
     "label": "MEMORY_ONLY_SER",
     "text": "في Java وScala، الـMEMORY_ONLY_SER بيخزّن كل partition كـarray من bytes. ده بيوفّر مساحة خصوصًا مع serializer سريع، بس القراءة بتحتاج شغل أكتر من الـCPU.",
     "audio": "audio/S05-04.mp3",
     "dur": 12.4,
     "off": 223.76,
     "rect": [
      1.13,
      52.4,
      96.4,
      10.2
     ]
    },
    {
     "id": "S05.05",
     "kind": "point",
     "label": "MEMORY_AND_DISK_SER",
     "text": "MEMORY_AND_DISK_SER بيستخدم نفس الـserialization في Java وScala، وبينقل الـpartitions اللي ما كفتش للقرص عشان ما نعيدش حسابها.",
     "audio": "audio/S05-05.mp3",
     "dur": 9.32,
     "off": 236.16,
     "rect": [
      1.13,
      62.6,
      96.4,
      7.2
     ]
    },
    {
     "id": "S05.06",
     "kind": "point",
     "label": "DISK_ONLY",
     "text": "DISK_ONLY بيخزّن الـpartitions على القرص بس.",
     "audio": "audio/S05-06.mp3",
     "dur": 3.36,
     "off": 245.48,
     "rect": [
      1.13,
      69.8,
      96.4,
      4.2
     ]
    },
    {
     "id": "S05.07",
     "kind": "point",
     "label": "Two-node replication",
     "text": "الـstorage levels اللي آخرها اتنين بتشتغل بنفس الفكرة، وبتحفظ نسخة من كل partition على عُقدتين مختلفتين.",
     "audio": "audio/S05-07.mp3",
     "dur": 7.8,
     "off": 248.84,
     "rect": [
      1.13,
      74.0,
      96.4,
      7.5
     ]
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 6,
   "title": "RDD",
   "label": "RDD",
   "note": "",
   "rail": "6",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "RDD",
     "text": "هنقارن بين الـRDD والـDataFrame والـDataset.",
     "audio": "audio/S06-00.mp3",
     "dur": 4.04,
     "off": 256.64,
     "rect": [
      21.93,
      18.9,
      56.37,
      6.6
     ]
    },
    {
     "id": "S06.01",
     "kind": "point",
     "label": "RDD",
     "text": "نبدأ بالـRDD.",
     "audio": "audio/S06-01.mp3",
     "dur": 1.64,
     "off": 260.68,
     "rect": [
      5.41,
      30.0,
      9.54,
      3.8
     ]
    },
    {
     "id": "S06.02",
     "kind": "point",
     "label": "Distributed elements",
     "text": "دي بنية أساسية في Spark بتمثّل مجموعة عناصر متقسّمة على عُقد المجموعة.",
     "audio": "audio/S06-02.mp3",
     "dur": 5.96,
     "off": 262.32,
     "rect": [
      5.45,
      35.76,
      86.89,
      9.84
     ]
    },
    {
     "id": "S06.03",
     "kind": "point",
     "label": "Input sources",
     "text": "نقدر ننشئها من مصادر زي HDFS، أو نظام الملفات المحلي، أو بيانات في relational database.",
     "audio": "audio/S06-03.mp3",
     "dur": 7.16,
     "off": 268.28,
     "rect": [
      5.45,
      47.49,
      87.12,
      9.81
     ]
    }
   ]
  },
  {
   "page": 8,
   "srcPage": 7,
   "title": "DataFrame",
   "label": "DataFrame",
   "note": "",
   "rail": "7",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "DataFrame",
     "text": "تاني طريقة لتمثيل البيانات في المقارنة هي الـDataFrame.",
     "audio": "audio/S07-00.mp3",
     "dur": 4.56,
     "off": 275.44,
     "rect": [
      21.93,
      18.9,
      56.37,
      6.6
     ]
    },
    {
     "id": "S07.01",
     "kind": "point",
     "label": "DataFrame",
     "text": "خلّينا نشوف تنظيمها.",
     "audio": "audio/S07-01.mp3",
     "dur": 1.72,
     "off": 280.0,
     "rect": [
      5.25,
      29.9,
      12.69,
      3.5
     ]
    },
    {
     "id": "S07.02",
     "kind": "point",
     "label": "Named columns",
     "text": "هي مجموعة بيانات موزّعة، مترتّبة في columns ليها أسماء زي جدول SQL.",
     "audio": "audio/S07-02.mp3",
     "dur": 6.28,
     "off": 281.72,
     "rect": [
      5.45,
      35.05,
      90.12,
      3.95
     ]
    },
    {
     "id": "S07.03",
     "kind": "point",
     "label": "Schema and records",
     "text": "شبه جدول قاعدة بيانات أو جدول حسابي، ليها schema بيحدّد أسماء الـcolumns وأنواعها، وكل row بيمثّل record واحد.",
     "audio": "audio/S07-03.mp3",
     "dur": 9.88,
     "off": 288.0,
     "rect": [
      5.45,
      40.71,
      89.3,
      8.98
     ]
    },
    {
     "id": "S07.04",
     "kind": "point",
     "label": "Input sources",
     "text": "نقدر نعملها من الـRDD، أو من ملفات زي CSV، JSON، Parquet، أو من جداول Hive، أو من قواعد بيانات خارجية.",
     "audio": "audio/S07-04.mp3",
     "dur": 9.52,
     "off": 297.88,
     "rect": [
      5.45,
      51.39,
      89.82,
      9.02
     ]
    },
    {
     "id": "S07.05",
     "kind": "point",
     "label": "Transformations",
     "text": "وبعد الإنشاء نقدر نفلتر البيانات ونحسب إجماليات ونعمل join ونجمّع الـrecords.",
     "audio": "audio/S07-05.mp3",
     "dur": 7.12,
     "off": 307.4,
     "rect": [
      5.45,
      62.05,
      86.82,
      8.95
     ]
    },
    {
     "id": "S07.06",
     "kind": "point",
     "label": "Distributed processing",
     "text": "وأهم ميزة إننا بنستفيد من الحوسبة الموزّعة في Spark لمعالجة كميات كبيرة بسرعة وكفاءة.",
     "audio": "audio/S07-06.mp3",
     "dur": 7.88,
     "off": 314.52,
     "rect": [
      5.45,
      72.72,
      86.29,
      8.98
     ]
    }
   ]
  },
  {
   "page": 9,
   "srcPage": 8,
   "title": "Dataset",
   "label": "Dataset",
   "note": "",
   "rail": "8",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "Dataset",
     "text": "إزاي النوع التالت بيختلف عن الـDataFrame؟",
     "audio": "audio/S08-00.mp3",
     "dur": 3.08,
     "off": 322.4,
     "rect": [
      21.93,
      18.9,
      56.37,
      6.6
     ]
    },
    {
     "id": "S08.01",
     "kind": "point",
     "label": "Dataset",
     "text": "هنا بنتكلم عن الـDataset.",
     "audio": "audio/S08-01.mp3",
     "dur": 2.84,
     "off": 325.48,
     "rect": [
      2.78,
      29.9,
      9.76,
      3.5
     ]
    },
    {
     "id": "S08.02",
     "kind": "point",
     "label": "Strong typing",
     "text": "هي مجموعة موزّعة بأنواع محدّدة بنقدر نراجعها وقت الـcompile، وبتدعم البرمجة بالـobjects. كل row كائن من نوع معيّن بنعرّفه بـcase class أو Java class.",
     "audio": "audio/S08-02.mp3",
     "dur": 12.8,
     "off": 328.32,
     "rect": [
      2.95,
      35.05,
      91.19,
      13.95
     ]
    },
    {
     "id": "S08.03",
     "kind": "point",
     "label": "Specialized Encoder",
     "text": "فيها شبه من الـRDD، بس بتستخدم encoder متخصّص مكان Java serialization أو Kryo لتجهيز الـobjects للمعالجة أو النقل.",
     "audio": "audio/S08-03.mp3",
     "dur": 9.32,
     "off": 341.12,
     "rect": [
      2.95,
      50.93,
      88.79,
      9.77
     ]
    },
    {
     "id": "S08.04",
     "kind": "point",
     "label": "Operations on encoded data",
     "text": "الاتنين بيحوّلوا الـobject لـbytes. ميزة الـencoder إن كوده بيتولّد ديناميكي، والـformat بتسمح لـSpark تنفّذ الـfiltering والـsorting والـhashing من غير ما ترجع الـbytes لـobject الأول.",
     "audio": "audio/S08-04.mp3",
     "dur": 13.08,
     "off": 350.44,
     "rect": [
      2.95,
      62.66,
      91.19,
      15.34
     ]
    }
   ]
  },
  {
   "page": 10,
   "srcPage": 9,
   "title": "Conversion and Type Safety",
   "label": "Conversion and Type Safety",
   "note": "",
   "rail": "9",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "Conversion and Type Safety",
     "text": "نقارن الـconversions بين التلات بُنى وtype safety.",
     "audio": "audio/S09-00.mp3",
     "dur": 4.16,
     "off": 363.52,
     "rect": [
      21.93,
      18.9,
      56.37,
      6.6
     ]
    },
    {
     "id": "S09.01",
     "kind": "point",
     "label": "Comparison columns",
     "text": "أول column لمعيار المقارنة، وبعده الـRDD والـDataFrame والـDataset.",
     "audio": "audio/S09-01.mp3",
     "dur": 6.52,
     "off": 367.68,
     "rect": [
      0,
      27.8,
      98.2,
      4.2
     ]
    },
    {
     "id": "S09.02",
     "kind": "point",
     "label": "Conversions",
     "text": "للتحويل لـDataFrame بنستخدم toDF، وللرجوع للـRDD بنستخدم rdd، ومن الـDataFrame للـDataset بنستخدم as مع النوع المطلوب.",
     "audio": "audio/S09-02.mp3",
     "dur": 12.08,
     "off": 374.2,
     "rect": [
      0,
      32.0,
      98.2,
      15.9
     ]
    },
    {
     "id": "S09.03",
     "kind": "point",
     "label": "Type checking",
     "text": "في المقارنة هنا، الـDataset بتفحص الأنواع وقت الـcompile، فالغلط بيبان بدري. الـDataFrame ممكن ما تكتشفش إن column مش موجود غير وقت التشغيل، والجدول بيصنّف الـRDD ضمن الحالات اللي ما بتضمنش الفحص ده.",
     "audio": "audio/S09-03.mp3",
     "dur": 15.36,
     "off": 386.28,
     "rect": [
      0,
      47.9,
      98.2,
      25.2
     ]
    }
   ]
  },
  {
   "page": 11,
   "srcPage": 10,
   "title": "Performance, Memory and Use Cases",
   "label": "Performance, Memory and Use Cases",
   "note": "",
   "rail": "10",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "Performance, Memory and Use Cases",
     "text": "إيه فرق الأداء واستخدام الذاكرة بين التلاتة؟",
     "audio": "audio/S10-00.mp3",
     "dur": 3.52,
     "off": 401.64,
     "rect": [
      21.93,
      18.9,
      56.37,
      6.6
     ]
    },
    {
     "id": "S10.01",
     "kind": "point",
     "label": "Comparison columns",
     "text": "بنقارن الـRDD والـDataFrame والـDataset على تلات محاور.",
     "audio": "audio/S10-01.mp3",
     "dur": 5.6,
     "off": 405.16,
     "rect": [
      2.48,
      26.6,
      95.05,
      4.2
     ]
    },
    {
     "id": "S10.02",
     "kind": "point",
     "label": "Performance",
     "text": "الـRDD بتدي تحكّم أدق بس بتحسينات أقل. الـDataFrame بتستفيد من Catalyst وتوليد الكود. والجدول بيربط سرعة الـDataset بتوليد تعليمات Java والاستفادة من الترجمة وقت التشغيل.",
     "audio": "audio/S10-02.mp3",
     "dur": 14.84,
     "off": 410.76,
     "rect": [
      2.48,
      30.8,
      95.05,
      27.9
     ]
    },
    {
     "id": "S10.03",
     "kind": "point",
     "label": "Memory management",
     "text": "في الـRDD بنختار التخزين في الذاكرة أو القرص، والـoptimizer بتاع Spark SQL بيساعد الـDataFrame تقلّل استهلاك الذاكرة. والخانة الأخيرة بتشير لدعم أغلب أنواع البيانات.",
     "audio": "audio/S10-03.mp3",
     "dur": 12.08,
     "off": 425.6,
     "rect": [
      2.48,
      58.7,
      95.05,
      16.5
     ]
    },
    {
     "id": "S10.04",
     "kind": "point",
     "label": "Use cases",
     "text": "الـRDD للتحكّم التفصيلي وشغل الدفعات، والـDataFrame للبيانات المنظّمة وشبه المنظّمة، والـDataset للدفعات والتدفّق مع أنواع محدّدة وبرمجة وظيفية.",
     "audio": "audio/S10-04.mp3",
     "dur": 12.76,
     "off": 437.68,
     "rect": [
      2.48,
      75.2,
      95.05,
      12.3
     ]
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 11,
   "title": "Serialization and APIs",
   "label": "Serialization and APIs",
   "note": "",
   "rail": "11",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "Serialization and APIs",
     "text": "نقارن الـserialization وواجهات البرمجة.",
     "audio": "audio/S11-00.mp3",
     "dur": 3.72,
     "off": 450.44,
     "rect": [
      21.93,
      18.9,
      56.37,
      6.6
     ]
    },
    {
     "id": "S11.01",
     "kind": "point",
     "label": "Comparison columns",
     "text": "الترتيب هو الـRDD، بعدها الـDataFrame، بعدها الـDataset.",
     "audio": "audio/S11-01.mp3",
     "dur": 5.68,
     "off": 454.16,
     "rect": [
      1.35,
      26.6,
      96.17,
      4.2
     ]
    },
    {
     "id": "S11.02",
     "kind": "point",
     "label": "Serialization",
     "text": "في الـRDD، تحويل Java وScala objects واحد واحد للنقل أو الكتابة ممكن يبقى مكلف، لأننا بنبعت البيانات وبنيتها. الـDataFrame بتستخدم encoder عام، والـDataset بتستخدم encoder متخصّص لتحسين الأداء.",
     "audio": "audio/S11-02.mp3",
     "dur": 15.68,
     "off": 459.84,
     "rect": [
      1.35,
      30.8,
      96.17,
      33.9
     ]
    },
    {
     "id": "S11.03",
     "kind": "point",
     "label": "APIs and programming styles",
     "text": "واجهة الـRDD منخفضة المستوى فبتحتاج كود أكتر. الـDataFrame بتسهّل الـtransformations والـactions، والـDataset بتقدّم واجهات بتدعم البرمجة الوظيفية والبرمجة بالـobjects.",
     "audio": "audio/S11-03.mp3",
     "dur": 13.08,
     "off": 475.52,
     "rect": [
      1.35,
      64.7,
      96.17,
      19.2
     ]
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 12,
   "title": "Schema, Languages and Optimization",
   "label": "Schema, Languages and Optimization",
   "note": "",
   "rail": "12",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "Schema, Languages and Optimization",
     "text": "نقارن الـschema واللغات وتحسين الـqueries.",
     "audio": "audio/S12-00.mp3",
     "dur": 4.16,
     "off": 488.6,
     "rect": [
      21.93,
      18.9,
      56.37,
      6.6
     ]
    },
    {
     "id": "S12.01",
     "kind": "point",
     "label": "Comparison columns",
     "text": "هنقرا كل خاصية بالترتيب من الـRDD للـDataFrame للـDataset.",
     "audio": "audio/S12-01.mp3",
     "dur": 5.6,
     "off": 492.76,
     "rect": [
      1.35,
      25.1,
      97.52,
      3.9
     ]
    },
    {
     "id": "S12.02",
     "kind": "point",
     "label": "Schema enforcement",
     "text": "الـRDD مفيش لها schema صريح، وبتستخدم كتير مع البيانات غير المنظّمة. الـDataFrame بتطبّق الـschema وقت التشغيل، والـDataset بتفحص الأنواع وقت الـcompile فبتكتشف المشاكل بدري.",
     "audio": "audio/S12-02.mp3",
     "dur": 13.92,
     "off": 498.36,
     "rect": [
      1.35,
      29.0,
      97.52,
      21.95
     ]
    },
    {
     "id": "S12.03",
     "kind": "point",
     "label": "Language support",
     "text": "الجدول بيذكر Java، Scala، Python، R لأول اتنين، وبيحدّد Scala وJava للـDataset.",
     "audio": "audio/S12-03.mp3",
     "dur": 9.6,
     "off": 512.28,
     "rect": [
      1.35,
      50.9,
      97.52,
      16.2
     ]
    },
    {
     "id": "S12.04",
     "kind": "point",
     "label": "Optimization",
     "text": "الـRDD مفيهاش optimizer مدمج، والـDataFrame والـDataset بيستفيدوا من Catalyst لتحسين خطط الـquery.",
     "audio": "audio/S12-04.mp3",
     "dur": 8.12,
     "off": 521.88,
     "rect": [
      1.35,
      67.1,
      97.52,
      9.9
     ]
    },
    {
     "id": "S12.05",
     "kind": "point",
     "label": "Data types",
     "text": "آخر صف بيتكلم عن التعامل مع البيانات المنظّمة وشبه المنظّمة، ودعم الـDataFrame لمعظم الأنواع، وإضافة الـDataset لدعم الأنواع اللي المستخدم بيعرّفها.",
     "audio": "audio/S12-05.mp3",
     "dur": 12.0,
     "off": 530.0,
     "rect": [
      1.35,
      77.0,
      97.52,
      10.5
     ]
    }
   ]
  },
  {
   "page": 14,
   "srcPage": 13,
   "title": "Why a Cluster?",
   "label": "Why a Cluster?",
   "note": "",
   "rail": "13",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "Why a Cluster",
     "text": "ليه معمارية Spark معتمدة على مجموعة أجهزة؟",
     "audio": "audio/S13-00.mp3",
     "dur": 3.76,
     "off": 542.0,
     "rect": [
      32.41,
      18.8,
      35.33,
      7.0
     ]
    },
    {
     "id": "S13.01",
     "kind": "point",
     "label": "Single-machine limits",
     "text": "جهاز واحد ممكن ما يبقاش عنده القدرة والموارد لمعالجة كمية ضخمة من البيانات، أو المستخدم ما يقدرش يستنى كل الوقت ده.",
     "audio": "audio/S13-01.mp3",
     "dur": 9.6,
     "off": 545.76,
     "rect": [
      4.2,
      27.86,
      87.69,
      15.35
     ]
    },
    {
     "id": "S13.02",
     "kind": "point",
     "label": "Pooled resources",
     "text": "مجموعة الأجهزة بتجمع موارد أجهزة كتير، وبتخلّينا نستخدم إجمالي قدرتها كأنها جهاز واحد.",
     "audio": "audio/S13-02.mp3",
     "dur": 7.92,
     "off": 555.36,
     "rect": [
      4.2,
      45.09,
      89.19,
      9.81
     ]
    },
    {
     "id": "S13.03",
     "kind": "point",
     "label": "Coordinating execution",
     "text": "بس الأجهزة لوحدها مش كفاية، محتاجين framework ينسّق الشغل. Spark بتدير تنفيذ الـtasks على البيانات الموزّعة بين الأجهزة.",
     "audio": "audio/S13-03.mp3",
     "dur": 9.6,
     "off": 563.28,
     "rect": [
      6.91,
      56.6,
      87.39,
      14.8
     ]
    }
   ]
  },
  {
   "page": 15,
   "srcPage": 14,
   "title": "Applications and Driver Process",
   "label": "Applications and Driver Process",
   "note": "",
   "rail": "14",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "Applications and Driver Process",
     "text": "مين المسؤول عن تشغيل التطبيق في معمارية Spark؟",
     "audio": "audio/S14-00.mp3",
     "dur": 3.8,
     "off": 572.88,
     "rect": [
      32.41,
      18.8,
      35.33,
      6.9
     ]
    },
    {
     "id": "S14.01",
     "kind": "point",
     "label": "Cluster managers",
     "text": "الـcluster manager هو اللي بيدير الأجهزة، زي Spark standalone، أو YARN، أو Mesos.",
     "audio": "audio/S14-01.mp3",
     "dur": 6.8,
     "off": 576.68,
     "rect": [
      4.2,
      27.46,
      84.54,
      8.64
     ]
    },
    {
     "id": "S14.02",
     "kind": "point",
     "label": "Submitting applications",
     "text": "بنقدّم التطبيق للـcluster manager عشان يخصّص لنا الموارد اللي هنشتغل بيها.",
     "audio": "audio/S14-02.mp3",
     "dur": 5.44,
     "off": 583.48,
     "rect": [
      4.2,
      37.47,
      82.96,
      8.63
     ]
    },
    {
     "id": "S14.03",
     "kind": "point",
     "label": "Driver and executors",
     "text": "التطبيق مكوّن من driver process ومجموعة executor processes. الـdriver بيشغّل الـmain على عُقدة في المجموعة، وليه تلات مسؤوليات.",
     "audio": "audio/S14-03.mp3",
     "dur": 9.52,
     "off": 588.92,
     "rect": [
      4.2,
      47.64,
      86.49,
      14.56
     ]
    },
    {
     "id": "S14.04",
     "kind": "point",
     "label": "Application information",
     "text": "أول حاجة بيحتفظ بمعلومات التطبيق، وبيستجيب لبرنامج المستخدم أو مدخلاته.",
     "audio": "audio/S14-04.mp3",
     "dur": 6.96,
     "off": 598.44,
     "rect": [
      7.95,
      64.1,
      83.19,
      3.5
     ]
    },
    {
     "id": "S14.05",
     "kind": "point",
     "label": "Scheduling",
     "text": "وتاني حاجة بيحلّل الشغل، ويوزّعه، ويجدوله على الـexecutors.",
     "audio": "audio/S14-05.mp3",
     "dur": 5.36,
     "off": 605.4,
     "rect": [
      7.88,
      69.4,
      59.91,
      3.5
     ]
    },
    {
     "id": "S14.06",
     "kind": "point",
     "label": "Driver lifetime",
     "text": "وتالت حاجة بيفضل مسؤول عن حفظ كل المعلومات المهمة طول عمر التطبيق، عشان كده دوره أساسي.",
     "audio": "audio/S14-06.mp3",
     "dur": 8.36,
     "off": 610.76,
     "rect": [
      7.88,
      74.8,
      84.98,
      8.1
     ]
    }
   ]
  },
  {
   "page": 16,
   "srcPage": 15,
   "title": "Executor Responsibilities",
   "label": "Executor Responsibilities",
   "note": "",
   "rail": "15",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "Executor Responsibilities",
     "text": "إيه دور الـexecutors في معمارية Spark؟",
     "audio": "audio/S15-00.mp3",
     "dur": 3.16,
     "off": 619.12,
     "rect": [
      32.41,
      18.8,
      35.33,
      7.0
     ]
    },
    {
     "id": "S15.01",
     "kind": "point",
     "label": "Executing code and reporting status",
     "text": "الـexecutors هي اللي بتعمل الشغل فعليًا. كل واحدة بتنفّذ الكود اللي الـdriver خصّصه لها، وبتبلّغه بحالة الحسابات اللي شغّالة عندها.",
     "audio": "audio/S15-01.mp3",
     "dur": 9.72,
     "off": 622.28,
     "rect": [
      4.2,
      27.86,
      90.09,
      20.66
     ]
    },
    {
     "id": "S15.02",
     "kind": "point",
     "label": "Manager choices",
     "text": "الـcluster manager بيتحكّم في الأجهزة الفعلية، وبيوزّع مواردها على التطبيقات، وممكن يكون Spark standalone، أو YARN، أو Mesos.",
     "audio": "audio/S15-02.mp3",
     "dur": 10.0,
     "off": 632.0,
     "rect": [
      4.2,
      50.6,
      86.42,
      15.3
     ]
    },
    {
     "id": "S15.03",
     "kind": "point",
     "label": "Concurrent applications",
     "text": "بالتالي ممكن أكتر من تطبيق Spark يشتغلوا على نفس المجموعة في نفس الوقت.",
     "audio": "audio/S15-03.mp3",
     "dur": 5.84,
     "off": 642.0,
     "rect": [
      4.2,
      67.84,
      85.66,
      9.65
     ]
    }
   ]
  },
  {
   "page": 17,
   "srcPage": 16,
   "title": "Driver and Executor Diagram",
   "label": "Driver and Executor Diagram",
   "note": "",
   "rail": "16",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "Driver and Executor Diagram",
     "text": "نقرا العلاقات بين أجزاء Spark في الرسم.",
     "audio": "audio/S16-00.mp3",
     "dur": 2.96,
     "off": 647.84,
     "rect": [
      32.41,
      18.8,
      35.33,
      7.0
     ]
    },
    {
     "id": "S16.01",
     "kind": "point",
     "label": "Driver process",
     "text": "على الشمال driver process، وجوّاها الـuser code اللي بيتعامل مع الـSparkSession في الاتجاهين.",
     "audio": "audio/S16-01.mp3",
     "dur": 5.76,
     "off": 650.8,
     "rect": [
      7.66,
      27.5,
      34.23,
      39.9
     ]
    },
    {
     "id": "S16.02",
     "kind": "point",
     "label": "Executor connections",
     "text": "على اليمين الـexecutors، والخطوط البرتقالي بتوضّح الاتصال بينهم وبين الـsession.",
     "audio": "audio/S16-02.mp3",
     "dur": 5.52,
     "off": 656.56,
     "rect": [
      41.89,
      27.5,
      47.75,
      39.9
     ]
    },
    {
     "id": "S16.03",
     "kind": "point",
     "label": "Resource management",
     "text": "وتحت الـcluster manager، والأسهم بتربطه بالـdriver وبالـexecutors على الأجهزة.",
     "audio": "audio/S16-03.mp3",
     "dur": 6.8,
     "off": 662.08,
     "rect": [
      7.66,
      67.4,
      81.98,
      13.2
     ]
    }
   ]
  },
  {
   "page": 18,
   "srcPage": 17,
   "title": "Deployment Modes",
   "label": "Deployment Modes",
   "note": "",
   "rail": "17",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "Deployment Modes",
     "text": "نشغّل تطبيق Spark فين؟",
     "audio": "audio/S17-00.mp3",
     "dur": 2.08,
     "off": 668.88,
     "rect": [
      32.41,
      18.8,
      35.33,
      7.0
     ]
    },
    {
     "id": "S17.01",
     "kind": "point",
     "label": "Deployment choices",
     "text": "عندنا أكتر من وضع للتشغيل.",
     "audio": "audio/S17-01.mp3",
     "dur": 2.8,
     "off": 670.96,
     "rect": [
      4.2,
      27.86,
      38.67,
      4.34
     ]
    },
    {
     "id": "S17.02",
     "kind": "point",
     "label": "Local mode",
     "text": "في الـlocal mode نقدر نحدّد عدد الـthreads، أو نستخدم النجمة عشان نتيح كل الـcores المتوفّرة.",
     "audio": "audio/S17-02.mp3",
     "dur": 7.6,
     "off": 673.76,
     "rect": [
      7.95,
      34.09,
      30.35,
      4.16
     ]
    },
    {
     "id": "S17.03",
     "kind": "point",
     "label": "Standalone cluster",
     "text": "والـstandalone cluster mode بيشغّل مجموعة فيها كذا عُقدة.",
     "audio": "audio/S17-03.mp3",
     "dur": 4.32,
     "off": 681.36,
     "rect": [
      7.95,
      40.33,
      31.84,
      4.16
     ]
    },
    {
     "id": "S17.04",
     "kind": "point",
     "label": "Mesos and YARN",
     "text": "وممكن ندير مجموعة متعدّدة العُقد باستخدام Apache Mesos أو Hadoop YARN.",
     "audio": "audio/S17-04.mp3",
     "dur": 5.28,
     "off": 685.68,
     "rect": [
      7.95,
      46.56,
      54.66,
      4.34
     ]
    },
    {
     "id": "S17.05",
     "kind": "point",
     "label": "Application roles",
     "text": "وفيه نقطتين مهمين لفهم تشغيل التطبيق.",
     "audio": "audio/S17-05.mp3",
     "dur": 3.6,
     "off": 690.96,
     "rect": [
      4.9,
      52.8,
      73.42,
      4.3
     ]
    },
    {
     "id": "S17.06",
     "kind": "point",
     "label": "Resource tracking",
     "text": "الـcluster manager بيتابع الموارد المتاحة.",
     "audio": "audio/S17-06.mp3",
     "dur": 3.32,
     "off": 694.56,
     "rect": [
      7.95,
      59.03,
      72.77,
      4.27
     ]
    },
    {
     "id": "S17.07",
     "kind": "point",
     "label": "Driver commands",
     "text": "والـdriver مسؤول عن تنفيذ أوامر البرنامج من خلال توزيعها على الـexecutors عشان الـtask تكتمل.",
     "audio": "audio/S17-07.mp3",
     "dur": 6.72,
     "off": 697.88,
     "rect": [
      7.95,
      65.26,
      85.44,
      9.84
     ]
    }
   ]
  },
  {
   "page": 19,
   "srcPage": 18,
   "title": "Worker Nodes, Tasks and Cache",
   "label": "Worker Nodes, Tasks and Cache",
   "note": "",
   "rail": "18",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "Worker Nodes, Tasks and Cache",
     "text": "نوصل دلوقتي بين الـdriver والعُقد اللي بتنفّذ الـtasks.",
     "audio": "audio/S18-00.mp3",
     "dur": 4.4,
     "off": 704.6,
     "rect": [
      32.41,
      18.8,
      35.33,
      7.0
     ]
    },
    {
     "id": "S18.01",
     "kind": "point",
     "label": "SparkContext",
     "text": "على الشمال driver program، وفيه الـSparkContext اللي بيبدأ منه الاتصال بالمجموعة.",
     "audio": "audio/S18-01.mp3",
     "dur": 6.44,
     "off": 709.0,
     "rect": [
      11.04,
      42.8,
      27.93,
      22.2
     ]
    },
    {
     "id": "S18.02",
     "kind": "point",
     "label": "Cluster manager",
     "text": "الـcluster manager في النص بينسّق الموارد مع الـworker nodes، والخطوط المنحنية بتوضّح اتصال الـdriver بيها.",
     "audio": "audio/S18-02.mp3",
     "dur": 8.0,
     "off": 715.44,
     "rect": [
      38.96,
      39.2,
      28.6,
      33.9
     ]
    },
    {
     "id": "S18.03",
     "kind": "point",
     "label": "First worker",
     "text": "الـworker node اللي فوق عليها executor، ومعاه cache واتنين task.",
     "audio": "audio/S18-03.mp3",
     "dur": 5.6,
     "off": 723.44,
     "rect": [
      67.57,
      33.5,
      22.52,
      21.6
     ]
    },
    {
     "id": "S18.04",
     "kind": "point",
     "label": "Second worker",
     "text": "والتانية بتشغّل الـtasks بتاعتها في executor تاني، ومعاها cache برضه، فالشغل موزّع بين الجهازين.",
     "audio": "audio/S18-04.mp3",
     "dur": 7.0,
     "off": 729.04,
     "rect": [
      67.57,
      55.1,
      22.52,
      23.1
     ]
    }
   ]
  },
  {
   "page": 20,
   "srcPage": 19,
   "title": "Spark Driver",
   "label": "Spark Driver",
   "note": "",
   "rail": "19",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "Spark Driver",
     "text": "الـdriver بيعمل إيه بالترتيب؟",
     "audio": "audio/S19-00.mp3",
     "dur": 2.48,
     "off": 736.04,
     "rect": [
      37.92,
      18.8,
      24.46,
      7.0
     ]
    },
    {
     "id": "S19.01",
     "kind": "point",
     "label": "Declaring operations",
     "text": "البرنامج بيحدّد الـtransformations والـactions المطلوبة على الـRDD، وبيبعتها للـmaster.",
     "audio": "audio/S19-01.mp3",
     "dur": 6.92,
     "off": 738.52,
     "rect": [
      4.2,
      27.71,
      89.94,
      8.86
     ]
    },
    {
     "id": "S19.02",
     "kind": "point",
     "label": "Creating SparkContext",
     "text": "هو اللي بينشئ الـSparkContext عشان يتّصل بـmaster معيّن، وتبدأ جلسة الشغل.",
     "audio": "audio/S19-02.mp3",
     "dur": 5.88,
     "off": 745.44,
     "rect": [
      4.2,
      38.38,
      88.37,
      8.86
     ]
    },
    {
     "id": "S19.03",
     "kind": "point",
     "label": "Preparing RDD operations",
     "text": "بيجهّز الـcontext، وبيعرّف عمليات البيانات على المجموعة.",
     "audio": "audio/S19-03.mp3",
     "dur": 4.52,
     "off": 751.32,
     "rect": [
      4.2,
      49.05,
      88.22,
      3.95
     ]
    },
    {
     "id": "S19.04",
     "kind": "point",
     "label": "Submitting the graph",
     "text": "بعد كده بيبعت الـgraph للـmaster بعد تحويله لشكل قابل للنقل.",
     "audio": "audio/S19-04.mp3",
     "dur": 4.72,
     "off": 755.84,
     "rect": [
      4.2,
      54.72,
      45.05,
      3.98
     ]
    },
    {
     "id": "S19.05",
     "kind": "point",
     "label": "Task creation",
     "text": "في التسلسل المعروض، الـmaster بيكوّن الـtasks، ويبعتها للـworker nodes، وينسّق مراحل الـjob.",
     "audio": "audio/S19-05.mp3",
     "dur": 7.36,
     "off": 760.56,
     "rect": [
      4.2,
      60.39,
      85.51,
      9.02
     ]
    },
    {
     "id": "S19.06",
     "kind": "point",
     "label": "Worker requirements",
     "text": "والتنفيذ الفعلي عند الـworker nodes، فلازم يبقى عندها الموارد واتصال الشبكة اللازم للعمليات المطلوبة.",
     "audio": "audio/S19-06.mp3",
     "dur": 7.48,
     "off": 767.92,
     "rect": [
      4.2,
      71.05,
      85.51,
      8.95
     ]
    }
   ]
  },
  {
   "page": 21,
   "srcPage": 20,
   "title": "Spark Session",
   "label": "Spark Session",
   "note": "",
   "rail": "20",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "Spark Session",
     "text": "إيه هي الـSparkSession؟",
     "audio": "audio/S20-00.mp3",
     "dur": 2.4,
     "off": 775.4,
     "rect": [
      35.96,
      18.8,
      28.24,
      7.0
     ]
    },
    {
     "id": "S20.01",
     "kind": "point",
     "label": "Spark 2.0 entry point",
     "text": "من Spark 2.0، بقى فيه session object بيستخدمه المبرمج كنقطة دخول لتشغيل الكود.",
     "audio": "audio/S20-01.mp3",
     "dur": 6.76,
     "off": 777.8,
     "rect": [
      4.2,
      27.86,
      86.34,
      9.84
     ]
    },
    {
     "id": "S20.02",
     "kind": "point",
     "label": "Creating a DataFrame",
     "text": "بنبدأ منه التفاعل مع البيانات وإنشاء الـDataFrame.",
     "audio": "audio/S20-02.mp3",
     "dur": 4.16,
     "off": 784.56,
     "rect": [
      4.2,
      39.77,
      82.21,
      10.47
     ]
    },
    {
     "id": "S20.03",
     "kind": "point",
     "label": "Unified context",
     "text": "الـsession وحّدت التعامل مع البيانات المنظّمة وشبه المنظّمة، وحلّت محل الـSQLContext والـHiveContext القديمين.",
     "audio": "audio/S20-03.mp3",
     "dur": 8.8,
     "off": 788.72,
     "rect": [
      4.2,
      52.57,
      89.72,
      16.63
     ]
    },
    {
     "id": "S20.04",
     "kind": "point",
     "label": "Supported sources",
     "text": "وبتدعم القراءة والكتابة مع مصادر مختلفة زي Avro، Parquet، JSON، JDBC.",
     "audio": "audio/S20-04.mp3",
     "dur": 7.64,
     "off": 797.52,
     "rect": [
      6.98,
      71.2,
      49.81,
      4.1
     ]
    }
   ]
  },
  {
   "page": 22,
   "srcPage": 21,
   "title": "Building a Spark Session",
   "label": "Building a Spark Session",
   "note": "",
   "rail": "21",
   "image": "slides/slide-022.webp",
   "plate": "slides/plate-022.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "Building a Spark Session",
     "text": "بننشئ SparkSession ونضبطها إزاي؟",
     "audio": "audio/S21-00.mp3",
     "dur": 3.12,
     "off": 805.16,
     "rect": [
      35.96,
      18.8,
      28.24,
      7.0
     ]
    },
    {
     "id": "S21.01",
     "kind": "point",
     "label": "Session builder",
     "text": "بننادي builder من الـSparkSession، فبيرجّع object نقدر نستخدمه لتحديد الإعدادات، وبعدها ننشئ الـsession.",
     "audio": "audio/S21-01.mp3",
     "dur": 7.4,
     "off": 808.28,
     "rect": [
      4.2,
      27.71,
      87.02,
      13.86
     ]
    },
    {
     "id": "S21.02",
     "kind": "point",
     "label": "Application name",
     "text": "appName بتسمّي التطبيق، وده بيساعدنا في المتابعة وتصحيح الأخطاء.",
     "audio": "audio/S21-02.mp3",
     "dur": 4.92,
     "off": 815.68,
     "rect": [
      4.2,
      43.59,
      89.87,
      9.81
     ]
    },
    {
     "id": "S21.03",
     "kind": "point",
     "label": "Configuration",
     "text": "وconfig بتضبط اختيارات زي حجم الذاكرة المخصّصة للتطبيق أو عدد الـcores.",
     "audio": "audio/S21-03.mp3",
     "dur": 6.32,
     "off": 820.6,
     "rect": [
      4.2,
      55.33,
      86.87,
      9.77
     ]
    },
    {
     "id": "S21.04",
     "kind": "point",
     "label": "Reading and processing",
     "text": "بعد إنشاء الـsession نقدر نقرا ملفات CSV، JSON، Parquet، وننشئ DataFrame، ومن واجهتها نفلتر ونجمع ونعمل join.",
     "audio": "audio/S21-04.mp3",
     "dur": 10.92,
     "off": 826.92,
     "rect": [
      4.2,
      67.06,
      89.94,
      15.34
     ]
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 22,
   "title": "Spark Context",
   "label": "Spark Context",
   "note": "",
   "rail": "22",
   "image": "slides/slide-023.webp",
   "plate": "slides/plate-023.webp",
   "segments": [
    {
     "id": "S22.00",
     "kind": "title",
     "label": "Spark Context",
     "text": "طيب إيه دور الـSparkContext؟",
     "audio": "audio/S22-00.mp3",
     "dur": 2.96,
     "off": 837.84,
     "rect": [
      36.72,
      18.8,
      26.79,
      7.0
     ]
    },
    {
     "id": "S22.01",
     "kind": "point",
     "label": "Original entry point",
     "text": "ده entry point لـSpark موجود من سلسلة الإصدارات واحد، جوه Apache Spark، وبنستخدمه برمجيًا لإنشاء RDDs وaccumulators وbroadcast variables على المجموعة.",
     "audio": "audio/S22-01.mp3",
     "dur": 12.12,
     "off": 840.8,
     "rect": [
      4.2,
      27.86,
      89.87,
      15.16
     ]
    },
    {
     "id": "S22.02",
     "kind": "point",
     "label": "Session and shell access",
     "text": "ومن الإصدار اتنين، أغلب الوظائف دي متاحة كمان عن طريق الـSparkSession. في الـspark-shell بنلاقي الـobject sc جاهز، ونقدر ننشئه في الكود من الـclass SparkContext.",
     "audio": "audio/S22-02.mp3",
     "dur": 12.8,
     "off": 852.92,
     "rect": [
      4.2,
      45.09,
      84.99,
      15.71
     ]
    }
   ]
  },
  {
   "page": 24,
   "srcPage": 23,
   "title": "Session vs Context",
   "label": "Session vs Context",
   "note": "",
   "rail": "23",
   "image": "slides/slide-024.webp",
   "plate": "slides/plate-024.webp",
   "segments": [
    {
     "id": "S23.00",
     "kind": "title",
     "label": "Session vs Context",
     "text": "إيه الفرق بين الـsession والـcontext؟",
     "audio": "audio/S23-00.mp3",
     "dur": 2.96,
     "off": 865.72,
     "rect": [
      20.51,
      15.8,
      59.15,
      6.7
     ]
    },
    {
     "id": "S23.01",
     "kind": "point",
     "label": "Two entry points",
     "text": "على الشمال SparkSession، وعلى اليمين SparkContext.",
     "audio": "audio/S23-01.mp3",
     "dur": 4.76,
     "off": 868.68,
     "rect": [
      1.13,
      21.5,
      98.65,
      4.8
     ]
    },
    {
     "id": "S23.02",
     "kind": "point",
     "label": "Typical operations",
     "text": "الـsession واجهتها أبسط للتعامل مع الـDataFrame والـDataset، والـcontext للعمليات الأقل تجريدًا زي إنشاء الـRDD والـaccumulators والـbroadcast.",
     "audio": "audio/S23-02.mp3",
     "dur": 10.16,
     "off": 873.44,
     "rect": [
      1.13,
      26.3,
      98.65,
      16.2
     ]
    },
    {
     "id": "S23.03",
     "kind": "point",
     "label": "Number of instances",
     "text": "ممكن نعمل أكتر من session جوه التطبيق، لكن الـcontext الأساسي واحد للتطبيق.",
     "audio": "audio/S23-03.mp3",
     "dur": 5.92,
     "off": 883.6,
     "rect": [
      1.13,
      42.5,
      98.65,
      7.8
     ]
    },
    {
     "id": "S23.04",
     "kind": "point",
     "label": "Settings",
     "text": "بنضبط الـsession بدالة config، وبننشئ الـcontext باستخدام SparkConf اللي فيه الإعدادات.",
     "audio": "audio/S23-04.mp3",
     "dur": 7.24,
     "off": 889.52,
     "rect": [
      1.13,
      50.3,
      98.65,
      12.0
     ]
    },
    {
     "id": "S23.05",
     "kind": "point",
     "label": "Creation and execution methods",
     "text": "الـsession فيها دوال لإنشاء DataFrame وDataset والقراءة والكتابة. والـcontext فيه دوال إنشاء الـRDDs والـshared variables وتشغيل الـtasks على الـexecutors.",
     "audio": "audio/S23-05.mp3",
     "dur": 10.96,
     "off": 896.76,
     "rect": [
      1.13,
      62.3,
      98.65,
      15.9
     ]
    },
    {
     "id": "S23.06",
     "kind": "point",
     "label": "Data vs environment",
     "text": "باختصار، الـsession بتدّينا مدخل للبيانات والعمليات عليها، والـcontext بيوصّلنا لبيئة تشغيل Spark نفسها.",
     "audio": "audio/S23-06.mp3",
     "dur": 8.44,
     "off": 907.72,
     "rect": [
      1.13,
      78.2,
      98.65,
      8.4
     ]
    }
   ]
  },
  {
   "page": 25,
   "srcPage": 24,
   "title": "Spark SQL",
   "label": "Spark SQL",
   "note": "",
   "rail": "24",
   "image": "slides/slide-025.webp",
   "plate": "slides/plate-025.webp",
   "segments": [
    {
     "id": "S24.00",
     "kind": "title",
     "label": "Spark SQL",
     "text": "الـSpark SQL بتضيف إيه لمعالجة البيانات؟",
     "audio": "audio/S24-00.mp3",
     "dur": 3.64,
     "off": 916.16,
     "rect": [
      39.21,
      18.8,
      21.83,
      7.0
     ]
    },
    {
     "id": "S24.01",
     "kind": "point",
     "label": "Structured data",
     "text": "دي module في Spark لمعالجة البيانات المنظّمة.",
     "audio": "audio/S24-01.mp3",
     "dur": 4.04,
     "off": 919.8,
     "rect": [
      4.2,
      27.86,
      58.94,
      4.34
     ]
    },
    {
     "id": "S24.02",
     "kind": "point",
     "label": "Information for the engine",
     "text": "واجهاتها بتدي Spark معلومات عن تركيب البيانات ونوع الحساب المطلوب، أكتر من واجهة الـRDD الأساسية.",
     "audio": "audio/S24-02.mp3",
     "dur": 7.84,
     "off": 923.84,
     "rect": [
      4.2,
      34.09,
      87.77,
      9.81
     ]
    },
    {
     "id": "S24.03",
     "kind": "point",
     "label": "Optimization and APIs",
     "text": "وSpark بتستخدم المعلومات دي عشان تحسّن التنفيذ، وممكن نتعامل معاها بـSQL أو بواجهة الـDataset.",
     "audio": "audio/S24-03.mp3",
     "dur": 8.64,
     "off": 931.68,
     "rect": [
      4.2,
      45.82,
      90.24,
      9.77
     ]
    },
    {
     "id": "S24.04",
     "kind": "point",
     "label": "One execution engine",
     "text": "مهما اختلفت اللغة أو الواجهة، الـexecution engine واحد، فالمطوّر يقدر يختار لكل transformation الطريقة اللي بتعبّر عنه بسهولة، ويتنقّل بين الواجهات.",
     "audio": "audio/S24-04.mp3",
     "dur": 11.36,
     "off": 940.32,
     "rect": [
      6.91,
      57.3,
      87.01,
      20.19
     ]
    }
   ]
  },
  {
   "page": 26,
   "srcPage": 25,
   "title": "CSV to Rows",
   "label": "CSV to Rows",
   "note": "",
   "rail": "25",
   "image": "slides/slide-026.webp",
   "plate": "slides/plate-026.webp",
   "segments": [
    {
     "id": "S25.00",
     "kind": "title",
     "label": "CSV to Rows",
     "text": "نشوف pipeline بسيط باستخدام Spark SQL.",
     "audio": "audio/S25-00.mp3",
     "dur": 3.52,
     "off": 951.68,
     "rect": [
      39.21,
      18.8,
      21.83,
      7.0
     ]
    },
    {
     "id": "S25.01",
     "kind": "example",
     "label": "CSV input",
     "text": "البداية ملف CSV.",
     "audio": "audio/S25-01.mp3",
     "dur": 2.48,
     "off": 955.2,
     "rect": [
      8.56,
      37.7,
      10.13,
      21.9
     ]
    },
    {
     "id": "S25.02",
     "kind": "example",
     "label": "Reading a DataFrame",
     "text": "بنقرا الملف عشان نكوّن DataFrame.",
     "audio": "audio/S25-02.mp3",
     "dur": 2.92,
     "off": 957.68,
     "rect": [
      18.69,
      38.0,
      29.05,
      21.6
     ]
    },
    {
     "id": "S25.03",
     "kind": "example",
     "label": "Taking rows",
     "text": "بعدها take بتاخد عدد معيّن من الـrows، وترجعهم في array، كل عنصر فيها بيمثّل row.",
     "audio": "audio/S25-03.mp3",
     "dur": 6.76,
     "off": 960.6,
     "rect": [
      47.75,
      38.6,
      41.44,
      20.4
     ]
    },
    {
     "id": "S25.04",
     "kind": "note",
     "label": "Pipeline summary",
     "text": "ده مسار مختصر من ملف لبيانات منظّمة، وبعدين لاختيار rows منها.",
     "audio": "audio/S25-04.mp3",
     "dur": 5.96,
     "off": 967.36,
     "rect": [
      42.94,
      68.4,
      15.99,
      3.8
     ]
    }
   ]
  },
  {
   "page": 27,
   "srcPage": 26,
   "title": "Save Modes",
   "label": "Save Modes",
   "note": "",
   "rail": "26",
   "image": "slides/slide-027.webp",
   "plate": "slides/plate-027.webp",
   "segments": [
    {
     "id": "S26.00",
     "kind": "title",
     "label": "Save Modes",
     "text": "إزاي Spark SQL بتتعامل مع البيانات الموجودة وقت الحفظ؟",
     "audio": "audio/S26-00.mp3",
     "dur": 4.16,
     "off": 973.32,
     "rect": [
      39.21,
      18.8,
      21.83,
      7.0
     ]
    },
    {
     "id": "S26.01",
     "kind": "point",
     "label": "SaveMode options",
     "text": "ممكن نحدّد save mode بشكل اختياري عشان نقول المفروض يحصل إيه لو فيه بيانات في المكان ده. الـsave modes دي ما بتستخدمش locks، والعملية مش atomic.",
     "audio": "audio/S26-01.mp3",
     "dur": 10.6,
     "off": 977.48,
     "rect": [
      4.2,
      27.86,
      89.12,
      9.84
     ]
    },
    {
     "id": "S26.02",
     "kind": "note",
     "label": "Overwrite warning",
     "text": "خلي بالك إن overwrite بيمسح البيانات القديمة قبل كتابة الجديدة.",
     "audio": "audio/S26-02.mp3",
     "dur": 4.88,
     "off": 988.08,
     "rect": [
      6.91,
      39.4,
      85.14,
      9.11
     ]
    },
    {
     "id": "S26.03",
     "kind": "point",
     "label": "Four modes",
     "text": "وفيه أربع اختيارات للحفظ.",
     "audio": "audio/S26-03.mp3",
     "dur": 2.44,
     "off": 992.96,
     "rect": [
      4.2,
      50.6,
      32.66,
      4.3
     ]
    },
    {
     "id": "S26.04",
     "kind": "point",
     "label": "ErrorIfExists",
     "text": "الأول ErrorIfExists، يعني نطلع error لو فيه بيانات.",
     "audio": "audio/S26-04.mp3",
     "dur": 4.88,
     "off": 995.4,
     "rect": [
      7.95,
      56.9,
      21.78,
      3.08
     ]
    },
    {
     "id": "S26.05",
     "kind": "point",
     "label": "Append",
     "text": "والتاني Append، نضيف على الموجود.",
     "audio": "audio/S26-05.mp3",
     "dur": 3.4,
     "off": 1000.28,
     "rect": [
      7.88,
      62.0,
      18.02,
      3.3
     ]
    },
    {
     "id": "S26.06",
     "kind": "point",
     "label": "Overwrite",
     "text": "والتالت Overwrite، نستبدل الموجود.",
     "audio": "audio/S26-06.mp3",
     "dur": 3.32,
     "off": 1003.68,
     "rect": [
      7.88,
      67.1,
      19.67,
      3.08
     ]
    },
    {
     "id": "S26.07",
     "kind": "point",
     "label": "Ignore",
     "text": "والرابع Ignore، نتجاهل الحفظ لو فيه بيانات.",
     "audio": "audio/S26-07.mp3",
     "dur": 4.08,
     "off": 1007.0,
     "rect": [
      7.81,
      72.12,
      17.04,
      3.29
     ]
    }
   ]
  },
  {
   "page": 28,
   "srcPage": 27,
   "title": "Save Mode Behavior",
   "label": "Save Mode Behavior",
   "note": "",
   "rail": "27",
   "image": "slides/slide-028.webp",
   "plate": "slides/plate-028.webp",
   "segments": [
    {
     "id": "S27.00",
     "kind": "title",
     "label": "Save Mode Behavior",
     "text": "نقارن النتيجة الفعلية لكل save mode في Spark SQL.",
     "audio": "audio/S27-00.mp3",
     "dur": 5.04,
     "off": 1011.08,
     "rect": [
      39.21,
      18.8,
      21.83,
      7.0
     ]
    },
    {
     "id": "S27.01",
     "kind": "point",
     "label": "Mode and behavior",
     "text": "على الشمال اسم الـsave mode، وعلى اليمين تأثيره.",
     "audio": "audio/S27-01.mp3",
     "dur": 4.08,
     "off": 1016.12,
     "rect": [
      1.13,
      29.0,
      98.2,
      4.8
     ]
    },
    {
     "id": "S27.02",
     "kind": "point",
     "label": "ErrorIfExists",
     "text": "الـdefault هو ErrorIfExists. لو حاولنا نحفظ DataFrame في مصدر فيه بيانات بالفعل، هيحصل exception.",
     "audio": "audio/S27-02.mp3",
     "dur": 7.8,
     "off": 1020.2,
     "rect": [
      1.13,
      33.8,
      98.2,
      9.0
     ]
    },
    {
     "id": "S27.03",
     "kind": "point",
     "label": "Append",
     "text": "Append بيضيف محتوى الـDataFrame للبيانات الموجودة في الجدول أو المصدر.",
     "audio": "audio/S27-03.mp3",
     "dur": 5.72,
     "off": 1028.0,
     "rect": [
      1.13,
      42.8,
      98.2,
      8.21
     ]
    },
    {
     "id": "S27.04",
     "kind": "point",
     "label": "Overwrite",
     "text": "Overwrite بيستبدل البيانات الموجودة بمحتوى الـDataFrame اللي بنحفظها.",
     "audio": "audio/S27-04.mp3",
     "dur": 5.08,
     "off": 1033.72,
     "rect": [
      1.13,
      50.9,
      98.2,
      13.2
     ]
    },
    {
     "id": "S27.05",
     "kind": "point",
     "label": "Ignore",
     "text": "Ignore بيسيب البيانات القديمة زي ما هي، وما بيحفظش المحتوى الجديد لو المصدر موجود، زي فكرة إنشاء جدول في SQL بشرط إنه ما يكونش موجود.",
     "audio": "audio/S27-05.mp3",
     "dur": 10.96,
     "off": 1038.8,
     "rect": [
      1.13,
      64.1,
      98.2,
      15.6
     ]
    }
   ]
  },
  {
   "page": 29,
   "srcPage": 29,
   "title": "الأساسيات: الـbroadcast والـpersistence",
   "label": "الأساسيات: الـbroadcast والـpersistence",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-029.webp",
   "plate": "slides/slide-029.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "الأساسيات: الـbroadcast والـpersistence",
     "text": "خلاصة الجزء ده في حاجتين. الأولى إن الـbroadcast variable طريقة نوزّع بيها بيانات مشتركة على كل أجهزة المجموعة من غير ما نبعت نسخة مع كل task. الـdriver هو المصدر الأول، بيقسّم البيانات لـblocks، وكل جهاز بينزّل اللي محتاجه، وأول ما يخلّص block يقدر يبقى مصدر لباقي الأجهزة، فالحمل على الـdriver بيقل. والـbroadcast للقراءة بس، وبنقراه بـvalue. والتانية إن الـRDD ممكن نعمل له persist أو cache، فالـpartitions تفضل في الذاكرة أو على القرص ونعيد استخدامها في actions تانية، وده بيسرّع الشغل التكراري والتفاعلي بأكتر من عشر مرات. والـstorage level هو اللي بيحدّد فين تتحفظ: MEMORY_ONLY، MEMORY_AND_DISK، MEMORY_ONLY_SER، MEMORY_AND_DISK_SER، DISK_ONLY، والنسخ على عُقدتين اختياري. والـcache بيفضل fault-tolerant: أي partition ضاع بيتحسب تاني من نفس الـtransformations.",
     "audio": "audio/R1.mp3",
     "dur": 52.8,
     "off": 1049.76,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 30,
   "srcPage": 30,
   "title": "التلات بُنى: RDD، DataFrame، Dataset",
   "label": "التلات بُنى: RDD، DataFrame، Dataset",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-030.webp",
   "plate": "slides/slide-030.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "التلات بُنى: RDD، DataFrame، Dataset",
     "text": "والمقارنة اللي بتتكرر في كل حاجة: RDD وDataFrame وDataset. الـRDD بنية منخفضة المستوى، مفيش schema صريح، وبتديك تحكّم كامل في التوزيع بس بتحسينات أقل. الـDataFrame بتنظّم البيانات في columns ليها أسماء مع schema، وبتستفيد من Catalyst optimizer وتوليد الكود، بس الغلط في اسم column بيبان وقت التشغيل. والـDataset بتضيف النوع: بتفحص الأنواع وقت الـcompile، وبتستخدم encoder متخصّص بدل Java serialization أو Kryo، فبتوفّر في الذاكرة والتنفيذ. والتحويل بينهم سهل: toDF، rdd، as. والقاعدة: لو محتاج تحكّم يدوي في الـpartitions استخدم الـRDD، ولو البيانات منظّمة أو شبه منظّمة استخدم الـDataFrame، ولو محتاج أمان الأنواع مع أداء عالي استخدم الـDataset.",
     "audio": "audio/R2.mp3",
     "dur": 52.4,
     "off": 1102.56,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 31,
   "srcPage": 31,
   "title": "المعمارية: مين بينفّذ الشغل؟",
   "label": "المعمارية: مين بينفّذ الشغل؟",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-031.webp",
   "plate": "slides/slide-031.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "المعمارية: مين بينفّذ الشغل؟",
     "text": "والمعمارية بتجاوب على سؤال واحد: مين بينفّذ الشغل؟ الـdriver هو البرنامج اللي بيشغّل الـmain، وليه تلات مسؤوليات: يحتفظ بمعلومات التطبيق، ويحوّل الشغل لـtasks ويجدولها، ويحفظ حالة التطبيق طول عمره. والـexecutors هي اللي بتنفّذ الـtasks فعليًا وبتبلّغ الـdriver بالنتايج. والـcluster manager هو اللي بيدير الموارد: Spark standalone، YARN، Mesos. وSpark بتشتغل في local mode، أو standalone cluster، أو على YARN وMesos. والـworker nodes هي اللي شايلة الـexecutors والـcache، وكل task بتشتغل جوه executor.",
     "audio": "audio/R3.mp3",
     "dur": 36.04,
     "off": 1154.96,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 32,
   "srcPage": 32,
   "title": "الـsession والـcontext",
   "label": "الـsession والـcontext",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-032.webp",
   "plate": "slides/slide-032.webp",
   "segments": [
    {
     "id": "R4",
     "kind": "narration",
     "label": "الـsession والـcontext",
     "text": "وفيه نقطتين لازم يتفرّقوا: الـSparkSession والـSparkContext. الـSparkContext هو الـentry point القديم، موجود من الإصدار واحد، وبنستخدمه لإنشاء RDDs والـaccumulators والـbroadcast variables، وهو واحد للتطبيق. والـSparkSession من Spark 2.0 بقت الـentry point المفضّل للبيانات المنظّمة، وبتلف الـSparkContext جواها، وبننشئها بـbuilder ونضبطها بـappName وconfig. وممكن نعمل أكتر من session، لكن الـcontext واحد. والقاعدة: للـDataFrame والـDataset والقراءة والكتابة استخدم الـsession، وللـRDD والتحكّم المنخفض استخدم الـcontext.",
     "audio": "audio/R4.mp3",
     "dur": 39.48,
     "off": 1191.0,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 33,
   "srcPage": 33,
   "title": "Spark SQL والـsave modes",
   "label": "Spark SQL والـsave modes",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-033.webp",
   "plate": "slides/slide-033.webp",
   "segments": [
    {
     "id": "R5",
     "kind": "narration",
     "label": "Spark SQL والـsave modes",
     "text": "وآخر محطة: Spark SQL والـsave modes. Spark SQL بتدي المحرّك معلومات عن تركيب البيانات، فالـoptimizer يقدر يحسّن الخطة، وبنكتبها بـSQL أو بواجهة Dataset، والـexecution engine واحد مهما اختلفت اللغة. ووقت الحفظ فيه أربع save modes: ErrorIfExists وده الـdefault وبيطلع exception لو المكان فيه بيانات، وAppend بيضيف، وOverwrite بيمسح القديم ويكتب الجديد، وIgnore بيسيب القديم وما بيحفظش. وكلهم من غير locks، فالعملية مش atomic. وعلى خريطة الكتاب، المحاضرة دي في Part IV عند فصل Spark، جنب Pig وHive وHBase. وخلاصة المحاضرة في سطر: broadcast للبيانات المشتركة، وpersist للـRDDs اللي بتتكرر، والمقارنة بين RDD وDataFrame وDataset هي اللي بتحدّد الأداة، وdriver وexecutor وcluster manager هي المعمارية، والـsave modes بتحمي البيانات الموجودة.",
     "audio": "audio/R5.mp3",
     "dur": 58.24,
     "off": 1230.48,
     "rect": null
    }
   ],
   "auth": "summary"
  }
 ],
 "totalDur": 1288.72
}
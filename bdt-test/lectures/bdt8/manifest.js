window.CH1_MANIFEST ={
 "version": 4,
 "title": "Big Data Technologies (IS 365) - Lecture 8",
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
   "title": "Tables in Hive"
  },
  {
   "page": 9,
   "title": "Storage Formats"
  },
  {
   "page": 13,
   "title": "Hive Partitioning"
  },
  {
   "page": 19,
   "title": "Hive Bucketing"
  },
  {
   "page": 27,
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
     "dur": 5.36,
     "off": 0.0,
     "rect": [
      21.667,
      33.556,
      56.916,
      18.111
     ]
    },
    {
     "id": "S01.01",
     "kind": "point",
     "label": "Lecture 8",
     "text": "دي المحاضرة التامنة.",
     "audio": "audio/S01-01.mp3",
     "dur": 1.64,
     "off": 5.36,
     "rect": [
      41.5,
      55.111,
      17.167,
      5.111
     ]
    },
    {
     "id": "S01.02",
     "kind": "point",
     "label": "Apache Hive II",
     "text": "ده الجزء التاني من Apache Hive.",
     "audio": "audio/S01-02.mp3",
     "dur": 2.68,
     "off": 7.0,
     "rect": [
      36.75,
      63.444,
      26.25,
      6.334
     ]
    },
    {
     "id": "S01.03",
     "kind": "note",
     "label": "Dr. Wael Abbas and academic year",
     "text": "المحاضرة للعام الدراسي ألفين ستة وعشرين، ألفين سبعة وعشرين.",
     "audio": "audio/S01-03.mp3",
     "dur": 5.52,
     "off": 9.68,
     "rect": [
      42.417,
      74.111,
      16.083,
      7.556
     ]
    },
    {
     "id": "S01.04",
     "kind": "note",
     "label": "Hadoop: The Definitive Guide",
     "text": "الشرائح من الطبعة الرابعة لكتاب Hadoop الدليل الشامل، لتوم وايت، من أوريلي سنة ألفين وخمستاشر.",
     "audio": "audio/S01-04.mp3",
     "dur": 7.76,
     "off": 15.2,
     "rect": [
      3.0,
      86.556,
      92.583,
      8.222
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
     "text": "المحاضرة دي الجزء التاني من أباتشي هايف. هنمشي على أربع محطات. الأولى: الجداول، يعني إيه جدول مُدار وجدول خارجي، وإمتى تختار واحد منهم، وأمر إنشاء الجدول وإعداداته. التانية: صيغ التخزين، النصّي والثنائي، والفرق بين التخزين حسب الصف والتخزين حسب العمود، وإمتى كل واحد يبقى أنسب. التالتة: التقسيم، إزاي البارتيشن بيقلّل البيانات اللي بنقراها، والتحميل الديناميكي وإعداداته. والرابعة: الباكتينج، إزاي دالة الهاش بتوزّع السجلات على عدد باكتس بنحدّده، وإزاي التقسيم والباكتينج بيشتغلوا مع بعض. الفكرة اللي بتجمع المحاضرة إن شكل تخزين الجدول وتقسيمه هو اللي بيحدّد سرعة الاستعلام في هايف.",
     "audio": "audio/I01.mp3",
     "dur": 47.72,
     "off": 22.96,
     "rect": null
    }
   ],
   "auth": "intro"
  },
  {
   "page": 3,
   "srcPage": 2,
   "title": "Hive Table Structure",
   "label": "Hive Table Structure",
   "note": "",
   "rail": "2",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "Hive Table Structure",
     "text": "إزاي Apache Hive بتنظّم البيانات؟",
     "audio": "audio/S02-00.mp3",
     "dur": 3.16,
     "off": 70.68,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.334
     ]
    },
    {
     "id": "S02.01",
     "kind": "point",
     "label": "Hive tables",
     "text": "نبدأ بتركيب الجدول.",
     "audio": "audio/S02-01.mp3",
     "dur": 2.16,
     "off": 73.84,
     "rect": [
      7.167,
      15.667,
      19.583,
      4.333
     ]
    },
    {
     "id": "S02.02",
     "kind": "point",
     "label": "Data and layout",
     "text": "جدول Hive فيه البيانات اللي بنخزّنها، ومعاها بيانات وصفية بتشرح تنظيمها جوه الجدول.",
     "audio": "audio/S02-02.mp3",
     "dur": 6.84,
     "off": 76.0,
     "rect": [
      4.083,
      23.556,
      95.334,
      12.111
     ]
    },
    {
     "id": "S02.03",
     "kind": "point",
     "label": "File locations",
     "text": "البيانات الأساسية غالبًا بتكون على HDFS، وممكن تكون على نظام ملفات Hadoop تاني زي التخزين المحلي أو S3.",
     "audio": "audio/S02-03.mp3",
     "dur": 9.48,
     "off": 82.84,
     "rect": [
      4.083,
      40.0,
      95.334,
      12.111
     ]
    },
    {
     "id": "S02.04",
     "kind": "point",
     "label": "Relational metadata store",
     "text": "أما البيانات الوصفية فـHive بتحفظها في relational database.",
     "audio": "audio/S02-04.mp3",
     "dur": 5.36,
     "off": 92.32,
     "rect": [
      4.083,
      56.556,
      93.25,
      4.777
     ]
    }
   ]
  },
  {
   "page": 4,
   "srcPage": 3,
   "title": "Managed Tables",
   "label": "Managed Tables",
   "note": "",
   "rail": "3",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "Managed Tables",
     "text": "إيه الاختيارات المتاحة لينا في Hive؟",
     "audio": "audio/S03-00.mp3",
     "dur": 3.4,
     "off": 97.68,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.334
     ]
    },
    {
     "id": "S03.01",
     "kind": "point",
     "label": "Table choices",
     "text": "نتكلّم عن أنواع الجداول.",
     "audio": "audio/S03-01.mp3",
     "dur": 2.28,
     "off": 101.08,
     "rect": [
      7.167,
      15.667,
      19.583,
      4.333
     ]
    },
    {
     "id": "S03.02",
     "kind": "point",
     "label": "Two types",
     "text": "عندنا نوعين أساسيين.",
     "audio": "audio/S03-02.mp3",
     "dur": 2.24,
     "off": 103.36,
     "rect": [
      2.417,
      21.222,
      41.166,
      4.778
     ]
    },
    {
     "id": "S03.03",
     "kind": "point",
     "label": "Managed",
     "text": "الأول جداول مُدارة.",
     "audio": "audio/S03-03.mp3",
     "dur": 2.28,
     "off": 105.6,
     "rect": [
      7.5,
      28.0,
      26.25,
      4.778
     ]
    },
    {
     "id": "S03.04",
     "kind": "point",
     "label": "External",
     "text": "والتاني جداول خارجية.",
     "audio": "audio/S03-04.mp3",
     "dur": 2.52,
     "off": 107.88,
     "rect": [
      7.25,
      34.778,
      24.083,
      4.0
     ]
    },
    {
     "id": "S03.05",
     "kind": "note",
     "label": "Warehouse directory",
     "text": "خلي بالك إن Hive ليها مجلّد مستودع خاص بيها.",
     "audio": "audio/S03-05.mp3",
     "dur": 4.4,
     "off": 110.4,
     "rect": [
      2.417,
      41.444,
      58.75,
      4.778
     ]
    },
    {
     "id": "S03.06",
     "kind": "point",
     "label": "Hive-managed data",
     "text": "في الجدول المُدار، Hive بتنقل البيانات للمستودع بتاعها.",
     "audio": "audio/S03-06.mp3",
     "dur": 4.68,
     "off": 114.8,
     "rect": [
      2.417,
      48.222,
      85.083,
      4.778
     ]
    },
    {
     "id": "S03.07",
     "kind": "point",
     "label": "Loading data",
     "text": "النقل ده بيحصل لما نحمّل البيانات في الجدول.",
     "audio": "audio/S03-07.mp3",
     "dur": 3.56,
     "off": 119.48,
     "rect": [
      2.417,
      55.0,
      97.0,
      9.667
     ]
    },
    {
     "id": "S03.08",
     "kind": "example",
     "label": "Creating the table",
     "text": "بنعمل جدول مُدار اسمه managed table، فيه عمود نصّي اسمه دامي.",
     "audio": "audio/S03-08.mp3",
     "dur": 6.08,
     "off": 123.04,
     "rect": [
      2.417,
      66.667,
      93.166,
      4.777
     ]
    },
    {
     "id": "S03.09",
     "kind": "example",
     "label": "Loading the file",
     "text": "وبنستخدم LOAD DATA INPATH لتحميل ملف داتا تكست من مجلّد المستخدم توم.",
     "audio": "audio/S03-09.mp3",
     "dur": 6.52,
     "off": 129.12,
     "rect": [
      6.75,
      73.333,
      87.333,
      4.778
     ]
    },
    {
     "id": "S03.10",
     "kind": "example",
     "label": "Destination path",
     "text": "الملف كده بيتنقل لمجلّد managed table جوه مستودع Hive على HDFS.",
     "audio": "audio/S03-10.mp3",
     "dur": 7.52,
     "off": 135.64,
     "rect": [
      2.167,
      80.111,
      96.25,
      14.556
     ]
    }
   ]
  },
  {
   "page": 5,
   "srcPage": 4,
   "title": "Loading and Dropping Managed Tables",
   "label": "Loading and Dropping Managed Tables",
   "note": "",
   "rail": "4",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "Loading and Dropping Managed Tables",
     "text": "إيه اللي بيحصل للملفات في Hive؟",
     "audio": "audio/S04-00.mp3",
     "dur": 2.76,
     "off": 143.16,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S04.01",
     "kind": "point",
     "label": "Managed table",
     "text": "نركّز على دورة حياة الجدول المُدار.",
     "audio": "audio/S04-01.mp3",
     "dur": 3.76,
     "off": 145.92,
     "rect": [
      3.833,
      18.333,
      42.0,
      4.778
     ]
    },
    {
     "id": "S04.02",
     "kind": "note",
     "label": "Fast loading",
     "text": "التحميل سريع لأنه نقل أو تغيير اسم جوه نظام الملفات، لكن Hive ما بتفحصش وقتها إن الملفات مطابقة لتعريف الجدول.",
     "audio": "audio/S04-02.mp3",
     "dur": 8.92,
     "off": 149.68,
     "rect": [
      2.417,
      25.778,
      97.083,
      11.555
     ]
    },
    {
     "id": "S04.03",
     "kind": "point",
     "label": "Schema mismatches",
     "text": "حتى مع الجدول المُدار، الاختلاف ممكن يظهر وقت الاستعلام في صورة قيمة نَل لحقل ناقص.",
     "audio": "audio/S04-03.mp3",
     "dur": 7.32,
     "off": 158.6,
     "rect": [
      5.917,
      40.444,
      93.583,
      19.445
     ]
    },
    {
     "id": "S04.04",
     "kind": "point",
     "label": "Checking sample rows",
     "text": "ممكن نطّمن إن القراءة صح بأمر SELECT بسيط يعرض كام صف.",
     "audio": "audio/S04-04.mp3",
     "dur": 5.52,
     "off": 165.92,
     "rect": [
      6.0,
      62.889,
      93.417,
      11.667
     ]
    },
    {
     "id": "S04.05",
     "kind": "point",
     "label": "DROP TABLE",
     "text": "لو استخدمنا DROP TABLE على الجدول المُدار، الجدول بيتحذف ببياناته وبياناته الوصفية.",
     "audio": "audio/S04-05.mp3",
     "dur": 6.8,
     "off": 171.44,
     "rect": [
      2.417,
      78.889,
      97.0,
      12.111
     ]
    }
   ]
  },
  {
   "page": 6,
   "srcPage": 5,
   "title": "External Tables",
   "label": "External Tables",
   "note": "",
   "rail": "5",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "External Tables",
     "text": "مين بيتحكم في مكان البيانات في Hive؟",
     "audio": "audio/S05-00.mp3",
     "dur": 3.12,
     "off": 178.24,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S05.01",
     "kind": "point",
     "label": "External data",
     "text": "هنا بنتعامل مع الجدول الخارجي.",
     "audio": "audio/S05-01.mp3",
     "dur": 2.68,
     "off": 181.36,
     "rect": [
      3.833,
      18.333,
      42.75,
      4.667
     ]
    },
    {
     "id": "S05.02",
     "kind": "point",
     "label": "User-controlled location",
     "text": "إنت اللي بتتحكّم في إنشاء البيانات وحذفها، وبتحدّد مكان البيانات الخارجية وقت إنشاء الجدول.",
     "audio": "audio/S05-02.mp3",
     "dur": 6.68,
     "off": 184.04,
     "rect": [
      2.417,
      25.778,
      94.25,
      12.111
     ]
    },
    {
     "id": "S05.03",
     "kind": "example",
     "label": "Creating and loading",
     "text": "في المثال بنعمل external table بعمود نصّي، وبنحدّد مسار خارجي في مجلّد توم، وبنحمّل ملف داتا تكست للجدول.",
     "audio": "audio/S05-03.mp3",
     "dur": 10.4,
     "off": 190.72,
     "rect": [
      2.417,
      40.444,
      94.083,
      19.112
     ]
    },
    {
     "id": "S05.04",
     "kind": "point",
     "label": "File ownership",
     "text": "Hive مش بتدير الملفات هنا، فمش بتنقلها لمجلّد المستودع بتاعها.",
     "audio": "audio/S05-04.mp3",
     "dur": 5.48,
     "off": 201.12,
     "rect": [
      2.417,
      62.444,
      96.25,
      12.112
     ]
    },
    {
     "id": "S05.05",
     "kind": "point",
     "label": "Deferred loading",
     "text": "ومش لازم تتأكّد وقت التعريف إن المسار الخارجي موجود، فممكن ننشئ الجدول الأول ونحمّل بياناته بعدين.",
     "audio": "audio/S05-05.mp3",
     "dur": 7.72,
     "off": 206.6,
     "rect": [
      2.417,
      77.111,
      96.333,
      19.445
     ]
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 6,
   "title": "Choosing a Table Type",
   "label": "Choosing a Table Type",
   "note": "",
   "rail": "6",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "Choosing a Table Type",
     "text": "نختار نوع الجدول في Hive على أي أساس؟",
     "audio": "audio/S06-00.mp3",
     "dur": 3.08,
     "off": 214.32,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S06.01",
     "kind": "point",
     "label": "External tables",
     "text": "نشوف أثر استخدام جدول خارجي.",
     "audio": "audio/S06-01.mp3",
     "dur": 2.92,
     "off": 217.4,
     "rect": [
      3.833,
      18.333,
      42.75,
      4.667
     ]
    },
    {
     "id": "S06.02",
     "kind": "point",
     "label": "Dropping metadata",
     "text": "لما نحذف الجدول الخارجي، Hive بتحذف البيانات الوصفية وبتسيب ملفات البيانات في مكانها.",
     "audio": "audio/S06-02.mp3",
     "dur": 6.84,
     "off": 220.32,
     "rect": [
      2.417,
      25.778,
      95.083,
      12.111
     ]
    },
    {
     "id": "S06.03",
     "kind": "note",
     "label": "Sharing with other tools",
     "text": "لو كل المعالجة بـHive، الجدول المُدار مناسب. لو هنشارك نفس البيانات بين Hive وأدوات تانية، اختار جدول خارجي.",
     "audio": "audio/S06-03.mp3",
     "dur": 9.0,
     "off": 227.16,
     "rect": [
      2.417,
      40.333,
      93.583,
      19.223
     ]
    },
    {
     "id": "S06.04",
     "kind": "point",
     "label": "Multiple schemas",
     "text": "كمان الجدول الخارجي مفيد لو محتاجين نطبّق أكتر من تعريف على نفس مجموعة البيانات.",
     "audio": "audio/S06-04.mp3",
     "dur": 6.48,
     "off": 236.16,
     "rect": [
      2.417,
      62.444,
      96.333,
      11.334
     ]
    },
    {
     "id": "S06.05",
     "kind": "point",
     "label": "Column mapping",
     "text": "Hive بتستخدم معلومات metastore عشان تربط البيانات الخام على HDFS بأسماء الأعمدة وأنواعها.",
     "audio": "audio/S06-05.mp3",
     "dur": 8.28,
     "off": 242.64,
     "rect": [
      2.417,
      77.333,
      92.916,
      11.889
     ]
    }
   ]
  },
  {
   "page": 8,
   "srcPage": 7,
   "title": "CREATE TABLE Syntax",
   "label": "CREATE TABLE Syntax",
   "note": "",
   "rail": "7",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "CREATE TABLE Syntax",
     "text": "نشوف بنكتب تعريف الجدول في Hive إزاي.",
     "audio": "audio/S07-00.mp3",
     "dur": 3.44,
     "off": 250.92,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S07.01",
     "kind": "point",
     "label": "Table syntax",
     "text": "ده الشكل العام لأمر إنشاء جدول.",
     "audio": "audio/S07-01.mp3",
     "dur": 3.0,
     "off": 254.36,
     "rect": [
      1.917,
      18.333,
      97.75,
      7.445
     ]
    },
    {
     "id": "S07.02",
     "kind": "point",
     "label": "Table options",
     "text": "بنبدأ بـCREATE TABLE ونحدّد لو الجدول مؤقت أو خارجي، وممكن نشترط إن الاسم ما يكونش موجود ونحدّد اسم القاعدة والجدول.",
     "audio": "audio/S07-02.mp3",
     "dur": 9.2,
     "off": 257.36,
     "rect": [
      2.0,
      26.0,
      73.333,
      3.778
     ]
    },
    {
     "id": "S07.03",
     "kind": "point",
     "label": "Columns and constraints",
     "text": "بنكتب أسماء الأعمدة وأنواعها والقيود والتعليقات الاختيارية.",
     "audio": "audio/S07-03.mp3",
     "dur": 5.32,
     "off": 266.56,
     "rect": [
      2.25,
      30.0,
      79.167,
      8.333
     ]
    },
    {
     "id": "S07.04",
     "kind": "point",
     "label": "Table comment",
     "text": "وممكن نضيف تعليق للجدول نفسه.",
     "audio": "audio/S07-04.mp3",
     "dur": 2.88,
     "off": 271.88,
     "rect": [
      2.167,
      38.333,
      26.333,
      4.0
     ]
    },
    {
     "id": "S07.05",
     "kind": "point",
     "label": "Partition columns",
     "text": "PARTITIONED BY بتحدّد أعمدة التقسيم.",
     "audio": "audio/S07-05.mp3",
     "dur": 3.6,
     "off": 274.76,
     "rect": [
      2.167,
      42.556,
      63.833,
      4.111
     ]
    },
    {
     "id": "S07.06",
     "kind": "point",
     "label": "Clustering and sorting",
     "text": "وCLUSTERED BY بتحدّد أعمدة التوزيع، ومعاها ترتيب اختياري وعدد buckets.",
     "audio": "audio/S07-06.mp3",
     "dur": 6.56,
     "off": 278.36,
     "rect": [
      2.167,
      46.778,
      91.5,
      8.222
     ]
    },
    {
     "id": "S07.07",
     "kind": "point",
     "label": "Skewed values",
     "text": "SKEWED BY بتحدّد القيم اللي توزيعها غير متوازن وممكن نخزّنها في مجلّدات.",
     "audio": "audio/S07-07.mp3",
     "dur": 7.0,
     "off": 284.92,
     "rect": [
      2.0,
      55.0,
      60.5,
      12.667
     ]
    },
    {
     "id": "S07.08",
     "kind": "point",
     "label": "Row and file formats",
     "text": "بنحدّد شكل السجل وصيغة الملف.",
     "audio": "audio/S07-08.mp3",
     "dur": 3.08,
     "off": 291.92,
     "rect": [
      2.167,
      67.667,
      26.416,
      8.333
     ]
    },
    {
     "id": "S07.09",
     "kind": "point",
     "label": "Storage handler",
     "text": "أو نختار كلاس للتعامل مع التخزين وخصائص التحويل.",
     "audio": "audio/S07-09.mp3",
     "dur": 4.6,
     "off": 295.0,
     "rect": [
      2.25,
      76.0,
      66.0,
      4.444
     ]
    },
    {
     "id": "S07.10",
     "kind": "point",
     "label": "Path and properties",
     "text": "ممكن نعيّن المسار وخصائص الجدول.",
     "audio": "audio/S07-10.mp3",
     "dur": 3.32,
     "off": 299.6,
     "rect": [
      2.167,
      80.444,
      49.833,
      8.334
     ]
    },
    {
     "id": "S07.11",
     "kind": "point",
     "label": "Creating from SELECT",
     "text": "وفي الآخر ممكن ننشئ الجدول من نتيجة استعلام SELECT.",
     "audio": "audio/S07-11.mp3",
     "dur": 4.6,
     "off": 302.92,
     "rect": [
      1.917,
      88.889,
      89.833,
      6.111
     ]
    }
   ]
  },
  {
   "page": 9,
   "srcPage": 8,
   "title": "Text Storage",
   "label": "Text Storage",
   "note": "",
   "rail": "8",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "Text Storage",
     "text": "Hive بتخزّن حقول السجل إزاي؟",
     "audio": "audio/S08-00.mp3",
     "dur": 2.76,
     "off": 307.52,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S08.01",
     "kind": "point",
     "label": "Storage formats",
     "text": "ده بيتحدّد حسب صيغة التخزين.",
     "audio": "audio/S08-01.mp3",
     "dur": 2.68,
     "off": 310.28,
     "rect": [
      3.833,
      18.333,
      22.0,
      4.778
     ]
    },
    {
     "id": "S08.02",
     "kind": "point",
     "label": "Field layout",
     "text": "صيغة الملف هي اللي بتنظّم طريقة حفظ الحقول.",
     "audio": "audio/S08-02.mp3",
     "dur": 3.8,
     "off": 312.96,
     "rect": [
      2.417,
      25.778,
      82.5,
      4.0
     ]
    },
    {
     "id": "S08.03",
     "kind": "point",
     "label": "Text",
     "text": "أول اختيار التخزين النصّي.",
     "audio": "audio/S08-03.mp3",
     "dur": 2.84,
     "off": 316.76,
     "rect": [
      7.333,
      33.0,
      21.25,
      4.111
     ]
    },
    {
     "id": "S08.04",
     "kind": "point",
     "label": "Binary",
     "text": "والتاني ثنائي، يا إمّا حسب الصفوف يا إمّا حسب الأعمدة.",
     "audio": "audio/S08-04.mp3",
     "dur": 4.44,
     "off": 319.6,
     "rect": [
      7.25,
      40.333,
      71.917,
      4.889
     ]
    },
    {
     "id": "S08.05",
     "kind": "point",
     "label": "Default format",
     "text": "النصّي هو الاختيار الافتراضي.",
     "audio": "audio/S08-05.mp3",
     "dur": 3.0,
     "off": 324.04,
     "rect": [
      2.417,
      47.778,
      44.833,
      4.0
     ]
    },
    {
     "id": "S08.06",
     "kind": "example",
     "label": "Text example",
     "text": "خلّينا نشوف مثال لجدول نصّي.",
     "audio": "audio/S08-06.mp3",
     "dur": 2.72,
     "off": 327.04,
     "rect": [
      2.417,
      55.111,
      31.333,
      4.778
     ]
    },
    {
     "id": "S08.07",
     "kind": "example",
     "label": "Comma-separated fields",
     "text": "الأمر بيعمل جدول فيه رقم واسم وسن، وبيحدّد إن الحقول في كل سطر مفصولة بفاصلة.",
     "audio": "audio/S08-07.mp3",
     "dur": 7.84,
     "off": 329.76,
     "rect": [
      2.167,
      62.444,
      94.916,
      11.778
     ]
    }
   ]
  },
  {
   "page": 10,
   "srcPage": 9,
   "title": "Binary Storage",
   "label": "Binary Storage",
   "note": "",
   "rail": "9",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "Binary Storage",
     "text": "إيه الصيغ الثنائية المتاحة في Hive؟",
     "audio": "audio/S09-00.mp3",
     "dur": 3.52,
     "off": 337.6,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S09.01",
     "kind": "point",
     "label": "Storage formats",
     "text": "نكمّل اختيارات التخزين.",
     "audio": "audio/S09-01.mp3",
     "dur": 2.24,
     "off": 341.12,
     "rect": [
      3.833,
      18.333,
      22.0,
      4.778
     ]
    },
    {
     "id": "S09.02",
     "kind": "point",
     "label": "Binary file types",
     "text": "عندنا Sequence Files وAvro وParquet وRC وORC.",
     "audio": "audio/S09-02.mp3",
     "dur": 6.8,
     "off": 343.36,
     "rect": [
      2.417,
      25.778,
      93.5,
      11.778
     ]
    },
    {
     "id": "S09.03",
     "kind": "point",
     "label": "STORED AS",
     "text": "عشان نستخدم واحدة منها بنغيّر STORED AS في أمر إنشاء الجدول، ومش لازم نكتب ROW FORMAT لأن الملف الثنائي نفسه بيحدّد الشكل.",
     "audio": "audio/S09-03.mp3",
     "dur": 11.6,
     "off": 350.16,
     "rect": [
      2.417,
      40.444,
      94.75,
      26.0
     ]
    },
    {
     "id": "S09.04",
     "kind": "example",
     "label": "Binary example",
     "text": "نجرب ده على جدول بسيط.",
     "audio": "audio/S09-04.mp3",
     "dur": 2.32,
     "off": 361.76,
     "rect": [
      2.417,
      69.778,
      33.416,
      4.778
     ]
    },
    {
     "id": "S09.05",
     "kind": "example",
     "label": "ORC table",
     "text": "هنا بنعرّف الرقم والاسم والسن، وبنكتب STORED AS ORC عشان نختار صيغة التخزين.",
     "audio": "audio/S09-05.mp3",
     "dur": 8.48,
     "off": 364.08,
     "rect": [
      2.167,
      77.111,
      83.333,
      12.0
     ]
    }
   ]
  },
  {
   "page": 11,
   "srcPage": 10,
   "title": "Column vs Row Storage",
   "label": "Column vs Row Storage",
   "note": "",
   "rail": "10",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "Column vs Row Storage",
     "text": "تنظيم الملف بيفرق حسب الاستعلامات اللي هنكتبها في Hive.",
     "audio": "audio/S10-00.mp3",
     "dur": 4.88,
     "off": 372.56,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S10.01",
     "kind": "point",
     "label": "Storage formats",
     "text": "نميّز بين طريقتين للتخزين.",
     "audio": "audio/S10-01.mp3",
     "dur": 2.76,
     "off": 377.44,
     "rect": [
      3.833,
      18.333,
      22.0,
      4.778
     ]
    },
    {
     "id": "S10.02",
     "kind": "point",
     "label": "Two binary categories",
     "text": "الصيغ الثنائية بتتقسّم لفئتين.",
     "audio": "audio/S10-02.mp3",
     "dur": 3.24,
     "off": 380.2,
     "rect": [
      2.417,
      25.778,
      66.083,
      4.778
     ]
    },
    {
     "id": "S10.03",
     "kind": "point",
     "label": "Row-oriented",
     "text": "واحدة بترتّب البيانات حسب الصف.",
     "audio": "audio/S10-03.mp3",
     "dur": 3.28,
     "off": 383.44,
     "rect": [
      7.417,
      33.111,
      30.25,
      4.0
     ]
    },
    {
     "id": "S10.04",
     "kind": "point",
     "label": "Column-oriented",
     "text": "والتانية بترتّبها حسب العمود.",
     "audio": "audio/S10-04.mp3",
     "dur": 2.96,
     "off": 386.72,
     "rect": [
      7.417,
      40.444,
      35.083,
      4.0
     ]
    },
    {
     "id": "S10.05",
     "kind": "point",
     "label": "Few columns",
     "text": "لو استعلاماتنا بتحتاج عدد قليل من الأعمدة، التخزين العمودي بيكون مناسب.",
     "audio": "audio/S10-05.mp3",
     "dur": 6.0,
     "off": 389.68,
     "rect": [
      2.417,
      47.667,
      91.25,
      11.444
     ]
    },
    {
     "id": "S10.06",
     "kind": "point",
     "label": "Many columns per row",
     "text": "ولو عايزين نعالج أعمدة كتير لنفس الصف مع بعض، التخزين حسب الصف بيكون أنسب.",
     "audio": "audio/S10-06.mp3",
     "dur": 6.8,
     "off": 395.68,
     "rect": [
      2.417,
      62.333,
      96.0,
      12.223
     ]
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 11,
   "title": "Text and Binary Comparison",
   "label": "Text and Binary Comparison",
   "note": "",
   "rail": "11",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "Text and Binary Comparison",
     "text": "نقارن صيغ التخزين في Hive.",
     "audio": "audio/S11-00.mp3",
     "dur": 2.52,
     "off": 402.48,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S11.01",
     "kind": "point",
     "label": "Storage formats",
     "text": "هنشوف الفرق بين النصّي والثنائي.",
     "audio": "audio/S11-01.mp3",
     "dur": 3.44,
     "off": 405.0,
     "rect": [
      3.833,
      18.333,
      22.0,
      4.778
     ]
    },
    {
     "id": "S11.02",
     "kind": "point",
     "label": "Criteria and formats",
     "text": "أول عمود للمعيار، وبعده النصّي والثنائي.",
     "audio": "audio/S11-02.mp3",
     "dur": 4.52,
     "off": 408.44,
     "rect": [
      9.75,
      27.667,
      73.5,
      6.0
     ]
    },
    {
     "id": "S11.03",
     "kind": "point",
     "label": "Suitable database sizes",
     "text": "حسب المقارنة، النصّي مناسب لقواعد صغيرة والثنائي للقواعد الكبيرة.",
     "audio": "audio/S11-03.mp3",
     "dur": 6.44,
     "off": 412.96,
     "rect": [
      9.75,
      33.667,
      73.5,
      10.333
     ]
    },
    {
     "id": "S11.04",
     "kind": "point",
     "label": "Readability",
     "text": "النصّي نقدر نقراه مباشرة، والثنائي محتاج برنامج يفهم صيغته.",
     "audio": "audio/S11-04.mp3",
     "dur": 5.8,
     "off": 419.4,
     "rect": [
      9.75,
      44.0,
      73.5,
      10.0
     ]
    },
    {
     "id": "S11.05",
     "kind": "point",
     "label": "Speed",
     "text": "السرعة هنا أقل للنصّي وأعلى للثنائي.",
     "audio": "audio/S11-05.mp3",
     "dur": 4.24,
     "off": 425.2,
     "rect": [
      9.75,
      54.0,
      73.5,
      6.0
     ]
    },
    {
     "id": "S11.06",
     "kind": "point",
     "label": "Storage size",
     "text": "النصّي بياخد مساحة أكبر، والثنائي أصغر بسبب الضغط.",
     "audio": "audio/S11-06.mp3",
     "dur": 5.24,
     "off": 429.44,
     "rect": [
      9.75,
      60.0,
      73.5,
      10.0
     ]
    },
    {
     "id": "S11.07",
     "kind": "point",
     "label": "Schema changes",
     "text": "تطوير تعريف البيانات أصعب في النصّي وأسهل في الثنائي حسب الجدول.",
     "audio": "audio/S11-07.mp3",
     "dur": 5.72,
     "off": 434.68,
     "rect": [
      9.75,
      70.0,
      73.5,
      6.0
     ]
    },
    {
     "id": "S11.08",
     "kind": "point",
     "label": "Parsing",
     "text": "ومع القراءة، النصّي محتاج تحويل، والثنائي هنا مش محتاج نفس الخطوة.",
     "audio": "audio/S11-08.mp3",
     "dur": 6.0,
     "off": 440.4,
     "rect": [
      9.75,
      76.0,
      73.5,
      10.333
     ]
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 12,
   "title": "Partition Keys",
   "label": "Partition Keys",
   "note": "",
   "rail": "12",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "Partition Keys",
     "text": "إزاي نقلّل حجم البيانات اللي بنقراها في Hive؟",
     "audio": "audio/S12-00.mp3",
     "dur": 3.8,
     "off": 446.4,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S12.01",
     "kind": "point",
     "label": "Partitions",
     "text": "هنستخدم تقسيم الجدول لـpartitions.",
     "audio": "audio/S12-01.mp3",
     "dur": 3.12,
     "off": 450.2,
     "rect": [
      3.833,
      18.333,
      23.667,
      4.778
     ]
    },
    {
     "id": "S12.02",
     "kind": "point",
     "label": "Grouping by key",
     "text": "Hive بتجمع البيانات المتشابهة في أجزاء حسب قيمة عمود بنسمّيه مفتاح التقسيم.",
     "audio": "audio/S12-02.mp3",
     "dur": 6.48,
     "off": 453.32,
     "rect": [
      0.5,
      27.222,
      97.083,
      12.222
     ]
    },
    {
     "id": "S12.03",
     "kind": "point",
     "label": "Selecting slices",
     "text": "ممكن يبقى فيه مفتاح واحد أو أكتر عشان نحدّد الجزء المطلوب، وده بيسرّع الاستعلام على جزء من البيانات.",
     "audio": "audio/S12-03.mp3",
     "dur": 7.56,
     "off": 459.8,
     "rect": [
      0.5,
      42.0,
      92.583,
      12.111
     ]
    }
   ]
  },
  {
   "page": 14,
   "srcPage": 13,
   "title": "Non-Partitioned Employee Table",
   "label": "Non-Partitioned Employee Table",
   "note": "",
   "rail": "13",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "Non-Partitioned Employee Table",
     "text": "هنجرّب الفكرة على بيانات الموظفين في Hive.",
     "audio": "audio/S13-00.mp3",
     "dur": 3.52,
     "off": 467.36,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S13.01",
     "kind": "point",
     "label": "Preparing employee data",
     "text": "نبدأ بتجهيز البيانات قبل التقسيم.",
     "audio": "audio/S13-01.mp3",
     "dur": 3.08,
     "off": 470.88,
     "rect": [
      3.833,
      18.333,
      23.667,
      4.778
     ]
    },
    {
     "id": "S13.02",
     "kind": "point",
     "label": "Staging table",
     "text": "أول خطوة إنشاء جدول من غير تقسيم.",
     "audio": "audio/S13-02.mp3",
     "dur": 3.6,
     "off": 473.96,
     "rect": [
      0.833,
      25.778,
      61.917,
      4.778
     ]
    },
    {
     "id": "S13.03",
     "kind": "example",
     "label": "Employee details",
     "text": "بننشئ loadtemp، وبنعرّف رقم الموظف واسمه الأول واسم العيلة والبريد والتليفون وتاريخ التعيين ورقم الوظيفة.",
     "audio": "audio/S13-03.mp3",
     "dur": 9.92,
     "off": 477.56,
     "rect": [
      5.75,
      33.111,
      92.833,
      19.111
     ]
    },
    {
     "id": "S13.04",
     "kind": "example",
     "label": "Salary and department",
     "text": "وبعد كده المرتب والعمولة ورقم المدير ورقم القسم، والقسم هنا عمود عادي.",
     "audio": "audio/S13-04.mp3",
     "dur": 6.68,
     "off": 487.48,
     "rect": [
      9.333,
      55.111,
      71.0,
      12.0
     ]
    },
    {
     "id": "S13.05",
     "kind": "example",
     "label": "Comma-separated fields",
     "text": "بنحدّد إن كل سجل حقوله مفصولة بفاصلة.",
     "audio": "audio/S13-05.mp3",
     "dur": 4.04,
     "off": 494.16,
     "rect": [
      9.333,
      69.778,
      39.834,
      11.778
     ]
    }
   ]
  },
  {
   "page": 15,
   "srcPage": 14,
   "title": "Partitioned Employee Table",
   "label": "Partitioned Employee Table",
   "note": "",
   "rail": "14",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "Partitioned Employee Table",
     "text": "إزاي نعرّف الجدول النهائي في Hive؟",
     "audio": "audio/S14-00.mp3",
     "dur": 3.8,
     "off": 498.2,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S14.01",
     "kind": "point",
     "label": "Department partitions",
     "text": "هنقسّم بيانات الموظفين حسب القسم.",
     "audio": "audio/S14-01.mp3",
     "dur": 3.36,
     "off": 502.0,
     "rect": [
      3.833,
      18.333,
      23.667,
      4.778
     ]
    },
    {
     "id": "S14.02",
     "kind": "point",
     "label": "Target table",
     "text": "الخطوة التانية إنشاء جدول مقسّم.",
     "audio": "audio/S14-02.mp3",
     "dur": 3.36,
     "off": 505.36,
     "rect": [
      0.583,
      25.778,
      60.417,
      4.778
     ]
    },
    {
     "id": "S14.03",
     "kind": "example",
     "label": "Employee columns",
     "text": "بننشئ EMPDATA بنفس حقول الموظف، من رقمه واسمه وبيانات الاتصال لحد المرتب والعمولة ورقم المدير.",
     "audio": "audio/S14-03.mp3",
     "dur": 9.16,
     "off": 508.72,
     "rect": [
      5.75,
      33.111,
      92.833,
      33.889
     ]
    },
    {
     "id": "S14.04",
     "kind": "example",
     "label": "Department as partition key",
     "text": "رقم القسم هنا بنعرّفه كعدد صحيح جوه PARTITIONED BY عشان يبقى مفتاح التقسيم.",
     "audio": "audio/S14-04.mp3",
     "dur": 7.32,
     "off": 517.88,
     "rect": [
      8.583,
      69.778,
      58.334,
      4.666
     ]
    },
    {
     "id": "S14.05",
     "kind": "example",
     "label": "Delimited records",
     "text": "وصيغة السجلات لسه بتستخدم الفاصلة بين الحقول.",
     "audio": "audio/S14-05.mp3",
     "dur": 3.96,
     "off": 525.2,
     "rect": [
      8.583,
      77.111,
      39.75,
      11.778
     ]
    }
   ]
  },
  {
   "page": 16,
   "srcPage": 15,
   "title": "Dynamic Partition Loading",
   "label": "Dynamic Partition Loading",
   "note": "",
   "rail": "15",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "Dynamic Partition Loading",
     "text": "ننقل بيانات الموظفين في Hive إزاي؟",
     "audio": "audio/S15-00.mp3",
     "dur": 3.24,
     "off": 529.16,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S15.01",
     "kind": "point",
     "label": "Dynamic partitions",
     "text": "هنا هنفعّل التقسيم الديناميكي.",
     "audio": "audio/S15-01.mp3",
     "dur": 3.12,
     "off": 532.4,
     "rect": [
      3.833,
      18.333,
      23.667,
      4.778
     ]
    },
    {
     "id": "S15.02",
     "kind": "point",
     "label": "Loading the staging table",
     "text": "تالت خطوة تحميل البيانات في الجدول غير المقسّم loadtemp.",
     "audio": "audio/S15-02.mp3",
     "dur": 5.08,
     "off": 535.52,
     "rect": [
      0.583,
      24.111,
      91.084,
      9.556
     ]
    },
    {
     "id": "S15.03",
     "kind": "example",
     "label": "Local employee CSV",
     "text": "بنحمّل ملف employees.csv من سطح المكتب المحلي عند كلاوديرا، وبنستبدل محتوى loadtemp.",
     "audio": "audio/S15-03.mp3",
     "dur": 8.4,
     "off": 540.6,
     "rect": [
      7.417,
      35.556,
      90.666,
      12.111
     ]
    },
    {
     "id": "S15.04",
     "kind": "point",
     "label": "Partition settings",
     "text": "رابع خطوة نفعّل إعداد التقسيم.",
     "audio": "audio/S15-04.mp3",
     "dur": 3.6,
     "off": 549.0,
     "rect": [
      0.5,
      50.222,
      84.417,
      4.778
     ]
    },
    {
     "id": "S15.05",
     "kind": "example",
     "label": "Nonstrict mode",
     "text": "بنضبط وضع التقسيم الديناميكي على nonstrict.",
     "audio": "audio/S15-05.mp3",
     "dur": 4.16,
     "off": 552.6,
     "rect": [
      5.667,
      57.556,
      59.666,
      4.777
     ]
    },
    {
     "id": "S15.06",
     "kind": "point",
     "label": "Loading EMPDATA",
     "text": "خامس خطوة نحمّل البيانات في الجدول المقسّم EMPDATA.",
     "audio": "audio/S15-06.mp3",
     "dur": 4.92,
     "off": 556.76,
     "rect": [
      0.583,
      64.889,
      79.5,
      4.444
     ]
    },
    {
     "id": "S15.07",
     "kind": "example",
     "label": "Dynamic INSERT OVERWRITE",
     "text": "بنستخدم INSERT OVERWRITE مع بارتيشن على رقم القسم، ونختار الحقول من loadtemp، ونحط رقم القسم آخر عمود عشان يحدّد مكان كل صف.",
     "audio": "audio/S15-07.mp3",
     "dur": 11.72,
     "off": 561.68,
     "rect": [
      0.5,
      71.889,
      98.583,
      24.444
     ]
    }
   ]
  },
  {
   "page": 17,
   "srcPage": 16,
   "title": "Partition Directories",
   "label": "Partition Directories",
   "note": "",
   "rail": "16",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "Partition Directories",
     "text": "فين نلاقي الأجزاء اللي عملتها Hive؟",
     "audio": "audio/S16-00.mp3",
     "dur": 2.88,
     "off": 573.4,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S16.01",
     "kind": "point",
     "label": "Partition layout",
     "text": "نشوف شكل التقسيم على نظام الملفات.",
     "audio": "audio/S16-01.mp3",
     "dur": 2.88,
     "off": 576.28,
     "rect": [
      3.833,
      18.333,
      23.667,
      4.778
     ]
    },
    {
     "id": "S16.02",
     "kind": "example",
     "label": "Warehouse path",
     "text": "متصفّح الملفات فاتح مجلّد EMPDATA جوه قاعدة بيانات الكورس في مستودع Hive.",
     "audio": "audio/S16-02.mp3",
     "dur": 7.32,
     "off": 579.16,
     "rect": [
      2.75,
      27.667,
      93.25,
      26.0
     ]
    },
    {
     "id": "S16.03",
     "kind": "example",
     "label": "Department subdirectories",
     "text": "لاحظ المجلّدات اللي بتبدأ باسم عمود القسم. كل قيمة زي عشرة أو عشرين أو خمسين ليها مجلّد منفصل.",
     "audio": "audio/S16-03.mp3",
     "dur": 8.76,
     "off": 586.48,
     "rect": [
      2.75,
      53.667,
      93.25,
      39.666
     ]
    }
   ]
  },
  {
   "page": 18,
   "srcPage": 17,
   "title": "Filtering by Department",
   "label": "Filtering by Department",
   "note": "",
   "rail": "17",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "Filtering by Department",
     "text": "إيه أثر التقسيم على استعلام في Hive؟",
     "audio": "audio/S17-00.mp3",
     "dur": 3.44,
     "off": 595.24,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S17.01",
     "kind": "point",
     "label": "Partition filter",
     "text": "هنجرب فلتر على مفتاح التقسيم.",
     "audio": "audio/S17-01.mp3",
     "dur": 2.92,
     "off": 598.68,
     "rect": [
      2.167,
      18.889,
      23.666,
      4.778
     ]
    },
    {
     "id": "S17.02",
     "kind": "example",
     "label": "Department 50 query",
     "text": "الاستعلام بيختار كل بيانات الموظفين في القسم رقم خمسين.",
     "audio": "audio/S17-02.mp3",
     "dur": 5.4,
     "off": 601.6,
     "rect": [
      0.583,
      27.556,
      87.917,
      5.111
     ]
    },
    {
     "id": "S17.03",
     "kind": "point",
     "label": "Two table layouts",
     "text": "بنقارن التنفيذ على جدول غير مقسّم وجدول مقسّم.",
     "audio": "audio/S17-03.mp3",
     "dur": 4.44,
     "off": 607.0,
     "rect": [
      2.5,
      40.333,
      97.5,
      6.334
     ]
    },
    {
     "id": "S17.04",
     "kind": "point",
     "label": "Scan vs identify partition",
     "text": "في الأول بنفحص الجدول كله، وفي التاني بنحدّد الجزء اللي رقم القسم فيه خمسين.",
     "audio": "audio/S17-04.mp3",
     "dur": 6.84,
     "off": 611.44,
     "rect": [
      2.5,
      46.667,
      97.5,
      11.333
     ]
    },
    {
     "id": "S17.05",
     "kind": "point",
     "label": "Filter vs partition scan",
     "text": "الأول بيطبّق شرط وير على اللي قراه، والتاني بيفحص الجزء المطلوب بس.",
     "audio": "audio/S17-05.mp3",
     "dur": 6.32,
     "off": 618.28,
     "rect": [
      2.5,
      58.0,
      97.5,
      11.0
     ]
    }
   ]
  },
  {
   "page": 19,
   "srcPage": 18,
   "title": "Hive Bucketing",
   "label": "Hive Bucketing",
   "note": "",
   "rail": "18",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "Hive Bucketing",
     "text": "فيه طريقة تانية لتنظيم جداول Hive.",
     "audio": "audio/S18-00.mp3",
     "dur": 3.2,
     "off": 624.6,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S18.01",
     "kind": "point",
     "label": "Buckets",
     "text": "اسمها bucketing، يعني توزيع السجلات على مجموعات.",
     "audio": "audio/S18-01.mp3",
     "dur": 4.4,
     "off": 627.8,
     "rect": [
      3.833,
      18.333,
      20.75,
      4.778
     ]
    },
    {
     "id": "S18.02",
     "kind": "point",
     "label": "Hashing a column",
     "text": "بنقسّم الجدول أو أجزاءه لـbuckets باستخدام دالة hash على عمود، وده بيدّي البيانات تنظيم إضافي ممكن يسرّع الاستعلام.",
     "audio": "audio/S18-02.mp3",
     "dur": 9.12,
     "off": 632.2,
     "rect": [
      0.75,
      27.222,
      94.417,
      19.556
     ]
    },
    {
     "id": "S18.03",
     "kind": "point",
     "label": "Subdividing a partition",
     "text": "نقدر نختار عمود واحد للتوزيع، ونقدر نطبّق ده جوه جدول مقسّم عشان نجزّئ البيانات أكتر.",
     "audio": "audio/S18-03.mp3",
     "dur": 8.24,
     "off": 641.32,
     "rect": [
      0.75,
      49.333,
      96.917,
      19.445
     ]
    },
    {
     "id": "S18.04",
     "kind": "point",
     "label": "Bucket files",
     "text": "كل bucket بتتخزّن كملف في مجلّد الجدول أو الجزء على HDFS.",
     "audio": "audio/S18-04.mp3",
     "dur": 6.72,
     "off": 649.56,
     "rect": [
      0.75,
      71.222,
      94.417,
      11.445
     ]
    },
    {
     "id": "S18.05",
     "kind": "point",
     "label": "Equal key values",
     "text": "والسجلات اللي ليها نفس قيمة العمود بتروح لنفس bucket.",
     "audio": "audio/S18-05.mp3",
     "dur": 4.68,
     "off": 656.28,
     "rect": [
      0.75,
      86.0,
      96.0,
      11.333
     ]
    }
   ]
  },
  {
   "page": 20,
   "srcPage": 19,
   "title": "Bucketing advantages",
   "label": "Bucketing advantages",
   "note": "",
   "rail": "19",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "Bucketing advantages",
     "text": "إيه ميزة التحكم في عدد المجموعات في Hive؟",
     "audio": "audio/S19-00.mp3",
     "dur": 3.72,
     "off": 660.96,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S19.01",
     "kind": "point",
     "label": "Bucketing",
     "text": "نتكلّم عن الـbucketing.",
     "audio": "audio/S19-01.mp3",
     "dur": 2.08,
     "off": 664.68,
     "rect": [
      3.833,
      18.333,
      20.75,
      4.778
     ]
    },
    {
     "id": "S19.02",
     "kind": "point",
     "label": "Two advantages",
     "text": "عندنا ميزتين مهمين.",
     "audio": "audio/S19-02.mp3",
     "dur": 2.24,
     "off": 666.76,
     "rect": [
      0.75,
      24.667,
      34.917,
      4.889
     ]
    },
    {
     "id": "S19.03",
     "kind": "point",
     "label": "Controlling the count",
     "text": "بنختار عدد buckets بنفسنا فبنتفادى إنشاء عدد كبير من المجلّدات.",
     "audio": "audio/S19-03.mp3",
     "dur": 6.28,
     "off": 669.0,
     "rect": [
      5.75,
      32.111,
      91.5,
      12.111
     ]
    },
    {
     "id": "S19.04",
     "kind": "note",
     "label": "Query speed example",
     "text": "المقارنة هنا بتشير لتحسّن أداء الاستعلام على جدول كبير بمرّتين لتلات مرات مقارنة بجدول من غير buckets.",
     "audio": "audio/S19-04.mp3",
     "dur": 8.48,
     "off": 675.28,
     "rect": [
      5.75,
      46.778,
      85.5,
      12.111
     ]
    },
    {
     "id": "S19.05",
     "kind": "point",
     "label": "Distinct partition values",
     "text": "في التقسيم العادي كل قيمة مختلفة في العمود بتعمل جزء، وغالبًا مجلّد فرعي، فمش بنتحكّم مباشرة في العدد.",
     "audio": "audio/S19-05.mp3",
     "dur": 8.6,
     "off": 683.76,
     "rect": [
      0.75,
      59.889,
      98.417,
      19.444
     ]
    },
    {
     "id": "S19.06",
     "kind": "point",
     "label": "NameNode overhead",
     "text": "لو القيم المختلفة كتير، المجلّدات على HDFS هتزيد وده يزوّد عبء إدارتها على NameNode.",
     "audio": "audio/S19-06.mp3",
     "dur": 7.96,
     "off": 692.36,
     "rect": [
      5.75,
      81.0,
      92.833,
      18.667
     ]
    }
   ]
  },
  {
   "page": 21,
   "srcPage": 20,
   "title": "Creating User Buckets",
   "label": "Creating User Buckets",
   "note": "",
   "rail": "20",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "Creating User Buckets",
     "text": "نطبّق التوزيع على جدول مستخدمين في Hive.",
     "audio": "audio/S20-00.mp3",
     "dur": 3.88,
     "off": 700.32,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S20.01",
     "kind": "point",
     "label": "Bucketing",
     "text": "هنستخدم الـbucketing.",
     "audio": "audio/S20-01.mp3",
     "dur": 2.28,
     "off": 704.2,
     "rect": [
      3.833,
      18.333,
      27.667,
      4.778
     ]
    },
    {
     "id": "S20.02",
     "kind": "example",
     "label": "User schema",
     "text": "بنعمل جدول users، بأربع أعمدة، رقم المستخدم والاسم والسن والنوع.",
     "audio": "audio/S20-02.mp3",
     "dur": 7.6,
     "off": 706.48,
     "rect": [
      7.0,
      29.667,
      89.75,
      29.666
     ]
    },
    {
     "id": "S20.03",
     "kind": "example",
     "label": "Four buckets by user ID",
     "text": "CLUSTERED BY بنختار رقم المستخدم كأساس للتوزيع، وبنحدّد أربع buckets.",
     "audio": "audio/S20-03.mp3",
     "dur": 6.92,
     "off": 714.08,
     "rect": [
      7.0,
      59.333,
      89.75,
      11.0
     ]
    }
   ]
  },
  {
   "page": 22,
   "srcPage": 21,
   "title": "Inserting Users",
   "label": "Inserting Users",
   "note": "",
   "rail": "21",
   "image": "slides/slide-022.webp",
   "plate": "slides/plate-022.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "Inserting Users",
     "text": "نضيف بيانات لجدول المستخدمين في Hive.",
     "audio": "audio/S21-00.mp3",
     "dur": 3.4,
     "off": 721.0,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S21.01",
     "kind": "point",
     "label": "User buckets",
     "text": "هنجهّز السجلات للتوزيع على buckets.",
     "audio": "audio/S21-01.mp3",
     "dur": 3.72,
     "off": 724.4,
     "rect": [
      3.833,
      18.333,
      20.75,
      4.778
     ]
    },
    {
     "id": "S21.02",
     "kind": "example",
     "label": "INSERT INTO users",
     "text": "بنستخدم INSERT INTO TABLE users، وبعد VALUES بنكتب كل سجل بالترتيب.",
     "audio": "audio/S21-02.mp3",
     "dur": 6.6,
     "off": 728.12,
     "rect": [
      5.75,
      25.0,
      82.5,
      11.667
     ]
    },
    {
     "id": "S21.03",
     "kind": "example",
     "label": "1 · Alice",
     "text": "الأولى أليس، عندها خمسة وعشرين سنة.",
     "audio": "audio/S21-03.mp3",
     "dur": 3.4,
     "off": 734.72,
     "rect": [
      5.75,
      36.667,
      82.5,
      4.333
     ]
    },
    {
     "id": "S21.04",
     "kind": "example",
     "label": "2 · Bob",
     "text": "التاني بوب، عنده تلاتين.",
     "audio": "audio/S21-04.mp3",
     "dur": 2.96,
     "off": 738.12,
     "rect": [
      5.75,
      41.0,
      82.5,
      4.333
     ]
    },
    {
     "id": "S21.05",
     "kind": "example",
     "label": "3 · Charlie",
     "text": "التالت تشارلي، عنده تمانية وعشرين.",
     "audio": "audio/S21-05.mp3",
     "dur": 3.28,
     "off": 741.08,
     "rect": [
      5.75,
      45.333,
      82.5,
      4.667
     ]
    },
    {
     "id": "S21.06",
     "kind": "example",
     "label": "4 · David",
     "text": "الرابع ديفيد، عنده خمسة وتلاتين.",
     "audio": "audio/S21-06.mp3",
     "dur": 4.0,
     "off": 744.36,
     "rect": [
      5.75,
      50.0,
      82.5,
      4.333
     ]
    },
    {
     "id": "S21.07",
     "kind": "example",
     "label": "5 · Eva",
     "text": "الخامسة إيفا، عندها اتنين وعشرين.",
     "audio": "audio/S21-07.mp3",
     "dur": 3.92,
     "off": 748.36,
     "rect": [
      5.75,
      54.333,
      82.5,
      4.667
     ]
    },
    {
     "id": "S21.08",
     "kind": "example",
     "label": "6 · Frank",
     "text": "السادس فرانك، عنده أربعين.",
     "audio": "audio/S21-08.mp3",
     "dur": 3.04,
     "off": 752.28,
     "rect": [
      5.75,
      59.0,
      82.5,
      4.333
     ]
    },
    {
     "id": "S21.09",
     "kind": "example",
     "label": "7 · Grace",
     "text": "السابعة جريس، عندها سبعة وعشرين.",
     "audio": "audio/S21-09.mp3",
     "dur": 3.68,
     "off": 755.32,
     "rect": [
      5.75,
      63.333,
      82.5,
      4.667
     ]
    },
    {
     "id": "S21.10",
     "kind": "example",
     "label": "8 · Henry",
     "text": "التامن هنري، عنده اتنين وتلاتين.",
     "audio": "audio/S21-10.mp3",
     "dur": 3.08,
     "off": 759.0,
     "rect": [
      5.75,
      68.0,
      82.5,
      4.333
     ]
    },
    {
     "id": "S21.11",
     "kind": "example",
     "label": "9 · Ivy",
     "text": "التاسعة آيفي، عندها تسعة وعشرين.",
     "audio": "audio/S21-11.mp3",
     "dur": 3.68,
     "off": 762.08,
     "rect": [
      5.75,
      72.333,
      82.5,
      4.667
     ]
    },
    {
     "id": "S21.12",
     "kind": "example",
     "label": "10 · Jack",
     "text": "العاشر جاك، عنده أربعة وتلاتين.",
     "audio": "audio/S21-12.mp3",
     "dur": 3.84,
     "off": 765.76,
     "rect": [
      5.75,
      77.0,
      82.5,
      4.333
     ]
    },
    {
     "id": "S21.13",
     "kind": "example",
     "label": "11 · Karen",
     "text": "الحادية عشرة كارِن، عندها واحد وتلاتين.",
     "audio": "audio/S21-13.mp3",
     "dur": 4.52,
     "off": 769.6,
     "rect": [
      5.75,
      81.333,
      82.5,
      4.667
     ]
    },
    {
     "id": "S21.14",
     "kind": "example",
     "label": "12 · Leo",
     "text": "والاتناشر ليو، عنده ستة وعشرين، وبكده عندنا اتناشر سجل.",
     "audio": "audio/S21-14.mp3",
     "dur": 5.44,
     "off": 774.12,
     "rect": [
      5.75,
      86.0,
      82.5,
      6.333
     ]
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 22,
   "title": "User Bucket Distribution",
   "label": "User Bucket Distribution",
   "note": "",
   "rail": "22",
   "image": "slides/slide-023.webp",
   "plate": "slides/plate-023.webp",
   "segments": [
    {
     "id": "S22.00",
     "kind": "title",
     "label": "User Bucket Distribution",
     "text": "نشوف نتيجة التوزيع في Hive.",
     "audio": "audio/S22-00.mp3",
     "dur": 2.6,
     "off": 779.56,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S22.01",
     "kind": "point",
     "label": "Bucketing",
     "text": "دي buckets اللي اتكوّنت.",
     "audio": "audio/S22-01.mp3",
     "dur": 2.16,
     "off": 782.16,
     "rect": [
      3.833,
      18.333,
      22.584,
      4.778
     ]
    },
    {
     "id": "S22.02",
     "kind": "point",
     "label": "Enforcement setting",
     "text": "دالة hash بتوزّع البيانات تلقائي، والإعداد في المثال بيخلّي خاصية enforce.bucketing مفعّلة عند التحميل.",
     "audio": "audio/S22-02.mp3",
     "dur": 7.36,
     "off": 784.32,
     "rect": [
      3.833,
      23.333,
      87.75,
      14.445
     ]
    },
    {
     "id": "S22.03",
     "kind": "example",
     "label": "Bucket 0",
     "text": "في الرسم، bucket صفر فيها أليس وإيفا وآيفي، أرقام واحد وخمسة وتسعة.",
     "audio": "audio/S22-03.mp3",
     "dur": 7.48,
     "off": 791.68,
     "rect": [
      4.417,
      39.333,
      88.583,
      13.667
     ]
    },
    {
     "id": "S22.04",
     "kind": "example",
     "label": "Bucket 1",
     "text": "bucket واحد فيها بوب وفرانك وجاك، أرقام اتنين وستة وعشرة.",
     "audio": "audio/S22-04.mp3",
     "dur": 6.32,
     "off": 799.16,
     "rect": [
      4.417,
      53.667,
      87.75,
      13.889
     ]
    },
    {
     "id": "S22.05",
     "kind": "example",
     "label": "Bucket 2",
     "text": "bucket اتنين فيها تشارلي وجريس وكارِن، أرقام تلاتة وسبعة وحداشر.",
     "audio": "audio/S22-05.mp3",
     "dur": 7.64,
     "off": 805.48,
     "rect": [
      4.417,
      68.111,
      87.416,
      13.778
     ]
    },
    {
     "id": "S22.06",
     "kind": "example",
     "label": "Bucket 3",
     "text": "وbucket تلاتة فيها ديفيد وهنري وليو، أرقام أربعة وتمانية واتناشر.",
     "audio": "audio/S22-06.mp3",
     "dur": 6.96,
     "off": 813.12,
     "rect": [
      4.417,
      82.556,
      84.25,
      13.555
     ]
    }
   ]
  },
  {
   "page": 24,
   "srcPage": 23,
   "title": "Partitioning and Bucketing Together",
   "label": "Partitioning and Bucketing Together",
   "note": "",
   "rail": "23",
   "image": "slides/slide-024.webp",
   "plate": "slides/plate-024.webp",
   "segments": [
    {
     "id": "S23.00",
     "kind": "title",
     "label": "Partitioning and Bucketing Together",
     "text": "نقدر نستخدم الطريقتين مع بعض في Hive؟",
     "audio": "audio/S23-00.mp3",
     "dur": 3.12,
     "off": 820.08,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S23.01",
     "kind": "point",
     "label": "Bucketing",
     "text": "نضيف buckets لجدول الموظفين.",
     "audio": "audio/S23-01.mp3",
     "dur": 2.84,
     "off": 823.2,
     "rect": [
      2.167,
      18.333,
      22.583,
      4.778
     ]
    },
    {
     "id": "S23.02",
     "kind": "example",
     "label": "Employee schema",
     "text": "بنعمل جدول EMPDATA بأعمدة الموظف واسمه وبيانات الاتصال والوظيفة والمرتب والعمولة ورقم المدير.",
     "audio": "audio/S23-02.mp3",
     "dur": 9.88,
     "off": 826.04,
     "rect": [
      2.25,
      28.111,
      90.25,
      18.889
     ]
    },
    {
     "id": "S23.03",
     "kind": "example",
     "label": "Department and employee keys",
     "text": "بنقسّم حسب رقم القسم، وجوه كل قسم بنوزّع السجلات على خمس buckets حسب رقم الموظف.",
     "audio": "audio/S23-03.mp3",
     "dur": 7.8,
     "off": 835.92,
     "rect": [
      2.333,
      47.667,
      78.167,
      9.444
     ]
    },
    {
     "id": "S23.04",
     "kind": "example",
     "label": "Row format",
     "text": "ونحدّد شكل السجل والفاصلة بين الحقول.",
     "audio": "audio/S23-04.mp3",
     "dur": 3.84,
     "off": 843.72,
     "rect": [
      5.25,
      57.444,
      41.417,
      9.334
     ]
    }
   ]
  },
  {
   "page": 25,
   "srcPage": 24,
   "title": "Loading Bucketed Data",
   "label": "Loading Bucketed Data",
   "note": "",
   "rail": "24",
   "image": "slides/slide-025.webp",
   "plate": "slides/plate-025.webp",
   "segments": [
    {
     "id": "S24.00",
     "kind": "title",
     "label": "Loading Bucketed Data",
     "text": "نحمّل الجدول ده في Hive إزاي؟",
     "audio": "audio/S24-00.mp3",
     "dur": 3.12,
     "off": 847.56,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S24.01",
     "kind": "point",
     "label": "Dynamic bucketing",
     "text": "هنفعّل التقسيم والـbucketing مع بعض.",
     "audio": "audio/S24-01.mp3",
     "dur": 3.08,
     "off": 850.68,
     "rect": [
      2.167,
      18.333,
      22.583,
      4.778
     ]
    },
    {
     "id": "S24.02",
     "kind": "example",
     "label": "Enable partitioning",
     "text": "بنشغّل خاصية التقسيم الديناميكي.",
     "audio": "audio/S24-02.mp3",
     "dur": 3.4,
     "off": 853.76,
     "rect": [
      2.25,
      28.111,
      49.833,
      4.556
     ]
    },
    {
     "id": "S24.03",
     "kind": "example",
     "label": "Set nonstrict mode",
     "text": "ونضبط الوضع على nonstrict.",
     "audio": "audio/S24-03.mp3",
     "dur": 2.96,
     "off": 857.16,
     "rect": [
      2.25,
      33.0,
      63.333,
      4.333
     ]
    },
    {
     "id": "S24.04",
     "kind": "example",
     "label": "Enforce bucketing",
     "text": "وبنفعّل فرض التوزيع على buckets.",
     "audio": "audio/S24-04.mp3",
     "dur": 2.96,
     "off": 860.12,
     "rect": [
      2.25,
      37.889,
      43.75,
      4.778
     ]
    },
    {
     "id": "S24.05",
     "kind": "example",
     "label": "Target partition",
     "text": "بنكتب INSERT OVERWRITE لجدول EMPDATA، والتقسيم برقم القسم.",
     "audio": "audio/S24-05.mp3",
     "dur": 6.08,
     "off": 863.08,
     "rect": [
      2.167,
      42.778,
      55.25,
      9.444
     ]
    },
    {
     "id": "S24.06",
     "kind": "example",
     "label": "Select staging columns",
     "text": "بنختار كل حقول الموظف من loadtemp، وبرضه بنسيب رقم القسم في الآخر عشان التوزيع يتم صح.",
     "audio": "audio/S24-06.mp3",
     "dur": 8.08,
     "off": 869.16,
     "rect": [
      2.167,
      52.556,
      94.5,
      19.111
     ]
    }
   ]
  },
  {
   "page": 26,
   "srcPage": 25,
   "title": "Bucket Filtering and Sampling",
   "label": "Bucket Filtering and Sampling",
   "note": "",
   "rail": "25",
   "image": "slides/slide-026.webp",
   "plate": "slides/plate-026.webp",
   "segments": [
    {
     "id": "S25.00",
     "kind": "title",
     "label": "Bucket Filtering and Sampling",
     "text": "إمتى الـbucketing بيفيدنا في Hive؟",
     "audio": "audio/S25-00.mp3",
     "dur": 2.44,
     "off": 877.24,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S25.01",
     "kind": "point",
     "label": "Bucketing",
     "text": "نختبره على جدول المستخدمين.",
     "audio": "audio/S25-01.mp3",
     "dur": 2.72,
     "off": 879.68,
     "rect": [
      3.833,
      18.333,
      20.75,
      4.778
     ]
    },
    {
     "id": "S25.02",
     "kind": "example",
     "label": "User 5 query",
     "text": "الاستعلام بيدوّر على المستخدم رقم خمسة.",
     "audio": "audio/S25-02.mp3",
     "dur": 3.56,
     "off": 882.4,
     "rect": [
      5.75,
      26.889,
      76.917,
      4.778
     ]
    },
    {
     "id": "S25.03",
     "kind": "example",
     "label": "Scanning one bucket",
     "text": "في التوزيع المعروض الرقم ده في bucket صفر، فـHive تقدر تفحص bucket دي بس وتقلّل وقت البحث.",
     "audio": "audio/S25-03.mp3",
     "dur": 7.44,
     "off": 885.96,
     "rect": [
      5.583,
      34.222,
      91.584,
      12.111
     ]
    },
    {
     "id": "S25.04",
     "kind": "point",
     "label": "Two benefits",
     "text": "فيه سببين أساسيين لاستخدام التوزيع ده.",
     "audio": "audio/S25-04.mp3",
     "dur": 3.24,
     "off": 893.4,
     "rect": [
      5.75,
      48.889,
      49.583,
      4.778
     ]
    },
    {
     "id": "S25.05",
     "kind": "point",
     "label": "Filters and joins",
     "text": "الأول رفع كفاءة التصفية والربط باستخدام العمود اللي وزّعنا عليه.",
     "audio": "audio/S25-05.mp3",
     "dur": 5.0,
     "off": 896.64,
     "rect": [
      10.833,
      56.111,
      87.834,
      12.0
     ]
    },
    {
     "id": "S25.06",
     "kind": "point",
     "label": "Sampling",
     "text": "والتاني تسهيل أخذ عيّنة، فلو البيانات كبيرة نقدر نجرّب الاستعلام ونحسّنه على جزء صغير منها.",
     "audio": "audio/S25-06.mp3",
     "dur": 7.76,
     "off": 901.64,
     "rect": [
      10.583,
      70.889,
      88.834,
      19.444
     ]
    }
   ]
  },
  {
   "page": 27,
   "srcPage": 27,
   "title": "الجداول: مين بيملك البيانات؟",
   "label": "الجداول: مين بيملك البيانات؟",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-027.webp",
   "plate": "slides/slide-027.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "الجداول: مين بيملك البيانات؟",
     "text": "خلاصة المحاضرة في تلات حاجات. الأولى إن جداول Hive نوعين. managed table: Hive بتملك الـ metadata والبيانات مع بعض، والملفات بتتخزّن في مجلد الجدول جوه الـ warehouse، فلو عملت DROP TABLE الملفات نفسها بتتمسح. والتانية external table: Hive بتملك الـ metadata بس، والملفات بتفضل مكانها، فـ DROP TABLE بتشيل الجدول ومابتمسحش البيانات. والتالتة إن الاختيار بيتحدد بمين بيملك البيانات: لو كل المعالجة بتحصل في Hive يبقى managed table، ولو نفس الملفات بتتشارك مع أدوات تانية أو محتاجين أكتر من تعريف على نفس البيانات يبقى external table.",
     "audio": "audio/R1.mp3",
     "dur": 39.56,
     "off": 909.4,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 28,
   "srcPage": 28,
   "title": "التخزين: نص ولا ثنائي؟",
   "label": "التخزين: نص ولا ثنائي؟",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-028.webp",
   "plate": "slides/slide-028.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "التخزين: نص ولا ثنائي؟",
     "text": "وفي التخزين، الملفات نوعين. text files زي CSV: أي أداة تقدر تقراها، بس بتاخد مساحة أكبر، وكل قراءة محتاجة parsing، والاستعلام أبطأ. binary files زي Sequence Files و Avro و Parquet و ORC: الـ schema جواها، فبتاخد مساحة أقل بالضغط، وبتقرا أسرع، ومش محتاجة ROW FORMAT، لكن محتاجة برنامج يفهم الصيغة. وفوق النوعين فيه ترتيب تاني: row storage بتحط الصف كامل ورا بعضه، و column storage بتحط قيم العمود الواحد ورا بعضها. فلو الاستعلام بيلمس أعمدة قليلة، column storage أكفأ، ولو بتعالج أعمدة كتير من نفس الصف، row storage أنسب.",
     "audio": "audio/R2.mp3",
     "dur": 42.96,
     "off": 948.96,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 29,
   "srcPage": 29,
   "title": "partition, bucket",
   "label": "partition, bucket",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-029.webp",
   "plate": "slides/slide-029.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "partition, bucket",
     "text": "والتقسيم كله بيرجع لسؤال واحد: نقلّل البيانات اللي بنقراها. الـ partition بيقسّم الجدول لمجلدات على HDFS على حسب قيمة عمود، فالاستعلام اللي بيفلتر بالعمود ده بيقرا مجلد واحد بس. بس لو القيم المختلفة كتير، المجلدات هتزيد وعبء الـ NameNode هيزيد. والـ bucketing بيحل ده: بنحدّد عدد الـ buckets بنفسنا، و Hive بتوزّع الصفوف بدالة hash على عمود، وكل bucket بيتخزّن كملف جوه مجلد الجدول أو الـ partition. وكسبنا حاجتين: الاستعلام على العمود الموزّع بيلمس bucket واحد بدل الجدول كله، والـ sampling بيبقى على جزء صغير بدل كل البيانات.",
     "audio": "audio/R3.mp3",
     "dur": 41.84,
     "off": 991.92,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 30,
   "srcPage": 30,
   "title": "خريطة Tom White",
   "label": "خريطة Tom White",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-030.webp",
   "plate": "slides/slide-030.webp",
   "segments": [
    {
     "id": "R4",
     "kind": "narration",
     "label": "خريطة Tom White",
     "text": "وعلى خريطة الكتاب، المحاضرة دي جوه Part IV، جزء Related Projects، عند فصل Hive، بعد المحاضرة اللي فتحت الموضوع. وكل اللي جوه Part IV أدوات بتشتغل فوق نفس الطبقة: Data Formats و Ingestion و Processing و Storage و Coordination، وجنب Hive فيهم Pig و Spark و HBase. وخلاصة المحاضرة في سطر: Hive بتخلي الملفات على HDFS تتقرا كجداول، والـ metadata هي اللي بتحفظ شكلها، والـ partition والـ bucket بيقلّلوا اللي بيتقرا.",
     "audio": "audio/R4.mp3",
     "dur": 31.84,
     "off": 1033.76,
     "rect": null
    }
   ],
   "auth": "summary"
  }
 ],
 "totalDur": 1065.6
}
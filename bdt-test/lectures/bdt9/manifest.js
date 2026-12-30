window.CH1_MANIFEST ={
 "version": 4,
 "title": "Big Data Technologies (IS 365) - Lecture 9",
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
   "title": "What Is Apache Spark?"
  },
  {
   "page": 7,
   "title": "Spark Unified Stack"
  },
  {
   "page": 16,
   "title": "Cluster Management and Storage"
  },
  {
   "page": 18,
   "title": "Resilient Distributed Datasets"
  },
  {
   "page": 24,
   "title": "Narrow and Wide Transformations"
  },
  {
   "page": 28,
   "title": "Transformation Reference"
  },
  {
   "page": 32,
   "title": "Action Reference"
  },
  {
   "page": 34,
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
     "dur": 5.2,
     "off": 0.0,
     "rect": [
      28.754,
      26.4,
      42.793,
      18.533
     ]
    },
    {
     "id": "S01.01",
     "kind": "point",
     "label": "Lecture 9",
     "text": "دي المحاضرة التاسعة.",
     "audio": "audio/S01-01.mp3",
     "dur": 1.84,
     "off": 5.2,
     "rect": [
      45.42,
      50.533,
      13.063,
      5.334
     ]
    },
    {
     "id": "S01.02",
     "kind": "point",
     "label": "Big Data Processing Engine (Spark)",
     "text": "هنتكلم عن Spark كمحرّك لمعالجة البيانات الضخمة.",
     "audio": "audio/S01-02.mp3",
     "dur": 4.32,
     "off": 7.04,
     "rect": [
      26.051,
      59.067,
      51.577,
      6.666
     ]
    },
    {
     "id": "S01.03",
     "kind": "note",
     "label": "Dr. Wael Abbas and academic year",
     "text": "المحاضرة للعام الدراسي ألفين ستة وعشرين، ألفين سبعة وعشرين.",
     "audio": "audio/S01-03.mp3",
     "dur": 5.32,
     "off": 11.36,
     "rect": [
      42.342,
      66.4,
      12.238,
      7.733
     ]
    },
    {
     "id": "S01.04",
     "kind": "note",
     "label": "Lecture sources",
     "text": "مصادر المحاضرة تلاتة.",
     "audio": "audio/S01-04.mp3",
     "dur": 2.16,
     "off": 16.68,
     "rect": [
      0.3,
      78.667,
      25.676,
      3.733
     ]
    },
    {
     "id": "S01.05",
     "kind": "note",
     "label": "Learning Spark",
     "text": "أولها كتاب Learning Spark لـHolden Karau وزملائها، من O'Reilly سنة ألفين وخمستاشر.",
     "audio": "audio/S01-05.mp3",
     "dur": 6.84,
     "off": 18.84,
     "rect": [
      0.375,
      82.667,
      79.43,
      3.733
     ]
    },
    {
     "id": "S01.06",
     "kind": "note",
     "label": "Apache Spark website",
     "text": "وتانيها الموقع الرسمي لـApache Spark.",
     "audio": "audio/S01-06.mp3",
     "dur": 3.12,
     "off": 25.68,
     "rect": [
      0.3,
      86.667,
      43.394,
      3.733
     ]
    },
    {
     "id": "S01.07",
     "kind": "note",
     "label": "Spark: The Definitive Guide",
     "text": "وتالتها كتاب Spark: The Definitive Guide لـBill Chambers وMatei Zaharia، من O'Reilly سنة ألفين وتمنتاشر.",
     "audio": "audio/S01-07.mp3",
     "dur": 8.6,
     "off": 28.8,
     "rect": [
      0.375,
      90.667,
      98.574,
      4.266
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
     "text": "المحاضرة دي أول محاضرة عن Spark. هنمشي على خمس محطات. الأولى: Spark إيه هي أصلًا، يعني إيه محرّك حساب للبيانات الضخمة، وإيه اللي بيميّزها عن MapReduce، وإزاي مكوّنات المنظومة الموحّدة بتشتغل مع بعض. التانية: إدارة المجموعة والتخزين، يعني مين بيدير الموارد، ومنين Spark بتقرا البيانات. التالتة: الـRDD، وهي البنية اللي كل حاجة في Spark Core مبنية عليها: مجموعة موزّعة غير قابلة للتعديل، ليها partitions، وليها lineage graph. والرابعة: الـtransformations، والفرق بين narrow transformation وwide transformation، وإمتى بنحتاج shuffle. والخامسة: الـactions، والجداول اللي بتجمع أهم الـtransformations والـactions ومعنى كل واحدة. الفكرة اللي بتجمع المحاضرة إن Spark بتخلي الشغل كله سلسلة transformations على RDDs، والـaction هو اللي بيشغّل التنفيذ فعلًا.\n خلونا نبدأ.",
     "audio": "audio/I01.mp3",
     "dur": 57.84,
     "off": 37.4,
     "rect": null
    }
   ],
   "auth": "intro"
  },
  {
   "page": 3,
   "srcPage": 2,
   "title": "Apache Spark and Speed",
   "label": "Apache Spark and Speed",
   "note": "",
   "rail": "2",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "Apache Spark and Speed",
     "text": "إيه هو Apache Spark؟",
     "audio": "audio/S02-00.mp3",
     "dur": 2.52,
     "off": 95.24,
     "rect": [
      26.95,
      8.4,
      46.2,
      9.33
     ]
    },
    {
     "id": "S02.01",
     "kind": "point",
     "label": "General-purpose computing",
     "text": "Spark منصّة للحوسبة على مجموعة أجهزة، مصمّمة للسرعة ولاستخدامات مختلفة.",
     "audio": "audio/S02-01.mp3",
     "dur": 7.0,
     "off": 97.76,
     "rect": [
      5.45,
      21.2,
      83.21,
      13.2
     ]
    },
    {
     "id": "S02.02",
     "kind": "point",
     "label": "Beyond MapReduce",
     "text": "Spark وسّعت نموذج MapReduce عشان يتعامل بكفاءة مع حاجات زي الاستعلامات التفاعلية ومعالجة تدفّق البيانات.",
     "audio": "audio/S02-02.mp3",
     "dur": 9.12,
     "off": 104.76,
     "rect": [
      5.41,
      36.1,
      90.32,
      13.1
     ]
    },
    {
     "id": "S02.03",
     "kind": "point",
     "label": "Interactive response time",
     "text": "مع البيانات الكبيرة، السرعة بتفرق بين إنك تستكشف البيانات وتتفاعل معاها في وقتها وإنك تستنى دقايق أو ساعات.",
     "audio": "audio/S02-03.mp3",
     "dur": 9.0,
     "off": 113.88,
     "rect": [
      8.108,
      51.467,
      86.487,
      12.4
     ]
    },
    {
     "id": "S02.04",
     "kind": "point",
     "label": "Memory and disk performance",
     "text": "من أسباب السرعة إن الحسابات ممكن تتنفّذ في الذاكرة، وفيه كفاءة أعلى كمان مع التطبيقات المعقّدة اللي بتشتغل على القرص.",
     "audio": "audio/S02-04.mp3",
     "dur": 9.08,
     "off": 122.88,
     "rect": [
      8.108,
      66.133,
      80.856,
      12.4
     ]
    }
   ]
  },
  {
   "page": 4,
   "srcPage": 3,
   "title": "Workloads and Integration",
   "label": "Workloads and Integration",
   "note": "",
   "rail": "3",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "Workloads and Integration",
     "text": "إيه اللي بيخلّي Spark تنفع لأكتر من استخدام؟",
     "audio": "audio/S03-00.mp3",
     "dur": 2.96,
     "off": 131.96,
     "rect": [
      26.95,
      8.4,
      46.2,
      9.33
     ]
    },
    {
     "id": "S03.01",
     "kind": "point",
     "label": "Four workloads",
     "text": "Spark بتجمع شغل الدفعات والخوارزميات التكرارية والاستعلامات التفاعلية والتدفّق، ودي حاجات كانت بتحتاج أنظمة موزّعة منفصلة.",
     "audio": "audio/S03-01.mp3",
     "dur": 9.72,
     "off": 134.92,
     "rect": [
      1.65,
      22.67,
      97.45,
      13.06
     ]
    },
    {
     "id": "S03.02",
     "kind": "point",
     "label": "One engine",
     "text": "لما الأنواع دي تشتغل على محرك واحد، نقدر ندمجهم بسهولة وبتكلفة أقل في مراحل التحليل ونقلّل مجهود إدارة أدوات منفصلة.",
     "audio": "audio/S03-02.mp3",
     "dur": 9.8,
     "off": 144.64,
     "rect": [
      4.354,
      37.867,
      93.769,
      19.866
     ]
    },
    {
     "id": "S03.03",
     "kind": "point",
     "label": "APIs and libraries",
     "text": "Spark بتوفّر واجهات بسيطة لـPython وJava وScala وSQL، ومكتبات مدمجة وتكامل مع أدوات البيانات الضخمة.",
     "audio": "audio/S03-03.mp3",
     "dur": 9.76,
     "off": 154.44,
     "rect": [
      1.65,
      60.33,
      96.47,
      13.14
     ]
    },
    {
     "id": "S03.04",
     "kind": "example",
     "label": "Hadoop integration",
     "text": "ممكن نشغّلها على مجموعة Hadoop ونوصل لمصادر البيانات المتاحة ليه، ومنها Cassandra.",
     "audio": "audio/S03-04.mp3",
     "dur": 6.8,
     "off": 164.2,
     "rect": [
      4.354,
      75.733,
      71.247,
      5.067
     ]
    }
   ]
  },
  {
   "page": 5,
   "srcPage": 4,
   "title": "Spark Characteristics",
   "label": "Spark Characteristics",
   "note": "",
   "rail": "4",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "Spark Characteristics",
     "text": "نلخّص أهم خصائص Apache Spark.",
     "audio": "audio/S04-00.mp3",
     "dur": 3.2,
     "off": 171.0,
     "rect": [
      26.95,
      8.4,
      46.2,
      9.33
     ]
    },
    {
     "id": "S04.01",
     "kind": "point",
     "label": "Demand for fast results",
     "text": "الحصول على نتائج التحليل بسرعة بقى مهم بشكل متزايد.",
     "audio": "audio/S04-01.mp3",
     "dur": 4.8,
     "off": 174.2,
     "rect": [
      5.631,
      23.867,
      77.252,
      5.333
     ]
    },
    {
     "id": "S04.02",
     "kind": "point",
     "label": "Platform goals",
     "text": "Spark بتجمع بين السرعة وتعدّد الاستخدامات وسهولة التعامل.",
     "audio": "audio/S04-02.mp3",
     "dur": 5.04,
     "off": 179.0,
     "rect": [
      5.631,
      30.533,
      85.81,
      10.534
     ]
    },
    {
     "id": "S04.03",
     "kind": "point",
     "label": "Speed",
     "text": "السرعة بتيجي من الحساب في الذاكرة ومن كفاءة تنفيذ الشغل المعقّد على القرص مقارنة بـMapReduce.",
     "audio": "audio/S04-03.mp3",
     "dur": 7.36,
     "off": 184.04,
     "rect": [
      6.306,
      46.8,
      84.235,
      10.0
     ]
    },
    {
     "id": "S04.04",
     "kind": "point",
     "label": "Generality",
     "text": "تعدّد الاستخدامات معناه نظام واحد للدفعات زي MapReduce، والتكرار والتفاعل والتدفّق.",
     "audio": "audio/S04-04.mp3",
     "dur": 7.4,
     "off": 191.4,
     "rect": [
      6.306,
      56.8,
      84.235,
      17.2
     ]
    },
    {
     "id": "S04.05",
     "kind": "point",
     "label": "Ease of use",
     "text": "سهولة الاستخدام بتيجي من واجهات Scala وPython وJava وR ومكتبات الاستعلام وmachine learning والتدفّق والgraphs، وإمكانية التشغيل مستقل أو مع Hadoop.",
     "audio": "audio/S04-05.mp3",
     "dur": 13.04,
     "off": 198.8,
     "rect": [
      6.306,
      74.0,
      84.235,
      19.2
     ]
    }
   ]
  },
  {
   "page": 6,
   "srcPage": 5,
   "title": "Spark Users",
   "label": "Spark Users",
   "note": "",
   "rail": "5",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "Spark Users",
     "text": "مين بيستخدم Spark وليه؟",
     "audio": "audio/S05-00.mp3",
     "dur": 2.4,
     "off": 211.84,
     "rect": [
      23.65,
      8.4,
      52.78,
      9.33
     ]
    },
    {
     "id": "S05.01",
     "kind": "point",
     "label": "Data scientists",
     "text": "أول فئة علماء البيانات.",
     "audio": "audio/S05-01.mp3",
     "dur": 2.92,
     "off": 214.24,
     "rect": [
      3.303,
      24.8,
      21.247,
      4.267
     ]
    },
    {
     "id": "S05.02",
     "kind": "point",
     "label": "Ad hoc analysis",
     "text": "بيحلّلوا البيانات ويبْنوا نماذج عشان يجاوبوا على أسئلة بتظهر وقت التحليل.",
     "audio": "audio/S05-02.mp3",
     "dur": 6.36,
     "off": 217.16,
     "rect": [
      6.532,
      30.533,
      82.507,
      4.667
     ]
    },
    {
     "id": "S05.03",
     "kind": "point",
     "label": "Data preparation",
     "text": "وبيحوّلوا البيانات لشكل ينفع يشتغلوا عليه.",
     "audio": "audio/S05-03.mp3",
     "dur": 3.84,
     "off": 223.52,
     "rect": [
      6.532,
      36.0,
      55.03,
      4.667
     ]
    },
    {
     "id": "S05.04",
     "kind": "point",
     "label": "Statistics, ML and SQL",
     "text": "وبيستخدموا الإحصاء وmachine learning وSQL.",
     "audio": "audio/S05-04.mp3",
     "dur": 4.04,
     "off": 227.36,
     "rect": [
      6.532,
      41.467,
      42.342,
      4.666
     ]
    },
    {
     "id": "S05.05",
     "kind": "point",
     "label": "Data engineers",
     "text": "تاني فئة مهندسين البيانات.",
     "audio": "audio/S05-05.mp3",
     "dur": 2.84,
     "off": 231.4,
     "rect": [
      3.303,
      47.2,
      23.499,
      4.933
     ]
    },
    {
     "id": "S05.06",
     "kind": "point",
     "label": "Building applications",
     "text": "بيطوّروا نظام أو تطبيق لمعالجة البيانات.",
     "audio": "audio/S05-06.mp3",
     "dur": 4.36,
     "off": 234.24,
     "rect": [
      6.532,
      52.933,
      60.585,
      4.667
     ]
    },
    {
     "id": "S05.07",
     "kind": "point",
     "label": "Tuning applications",
     "text": "وبيفحصوا التطبيقات ويحسّنوا أداءها.",
     "audio": "audio/S05-07.mp3",
     "dur": 3.56,
     "off": 238.6,
     "rect": [
      6.532,
      58.4,
      43.543,
      4.533
     ]
    },
    {
     "id": "S05.08",
     "kind": "point",
     "label": "Spark APIs",
     "text": "وبيكتبوا برامج باستخدام واجهات Spark.",
     "audio": "audio/S05-08.mp3",
     "dur": 3.56,
     "off": 242.16,
     "rect": [
      6.532,
      63.733,
      43.468,
      4.667
     ]
    },
    {
     "id": "S05.09",
     "kind": "point",
     "label": "Other users",
     "text": "فيه كمان مميزات تهم أي مستخدم.",
     "audio": "audio/S05-09.mp3",
     "dur": 3.52,
     "off": 245.72,
     "rect": [
      3.303,
      69.467,
      22.147,
      4.933
     ]
    },
    {
     "id": "S05.10",
     "kind": "point",
     "label": "Ease of use",
     "text": "منها سهولة الاستخدام.",
     "audio": "audio/S05-10.mp3",
     "dur": 2.16,
     "off": 249.24,
     "rect": [
      6.532,
      75.2,
      16.891,
      4.0
     ]
    },
    {
     "id": "S05.11",
     "kind": "point",
     "label": "Range of features",
     "text": "وتنوّع الوظائف المتاحة.",
     "audio": "audio/S05-11.mp3",
     "dur": 2.4,
     "off": 251.4,
     "rect": [
      6.532,
      80.667,
      35.51,
      4.666
     ]
    },
    {
     "id": "S05.12",
     "kind": "point",
     "label": "Reliability",
     "text": "وإن المنصة ناضجة ونقدر نعتمد عليها.",
     "audio": "audio/S05-12.mp3",
     "dur": 3.6,
     "off": 253.8,
     "rect": [
      6.532,
      86.133,
      25.75,
      3.867
     ]
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 6,
   "title": "Spark Stack Diagram",
   "label": "Spark Stack Diagram",
   "note": "",
   "rail": "6",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "Spark Stack Diagram",
     "text": "إزاي مكوّنات Spark بتشتغل كمنظومة واحدة؟",
     "audio": "audio/S06-00.mp3",
     "dur": 3.44,
     "off": 257.4,
     "rect": [
      32.21,
      8.46,
      35.66,
      9.16
     ]
    },
    {
     "id": "S06.01",
     "kind": "point",
     "label": "Spark SQL",
     "text": "فوق على الشمال Spark SQL للبيانات المنظّمة.",
     "audio": "audio/S06-01.mp3",
     "dur": 4.12,
     "off": 260.84,
     "rect": [
      10.811,
      24.4,
      17.567,
      26.0
     ]
    },
    {
     "id": "S06.02",
     "kind": "point",
     "label": "Spark Streaming",
     "text": "وSpark Streaming لمعالجة البيانات وقت وصولها.",
     "audio": "audio/S06-02.mp3",
     "dur": 3.72,
     "off": 264.96,
     "rect": [
      30.405,
      24.4,
      17.568,
      26.0
     ]
    },
    {
     "id": "S06.03",
     "kind": "point",
     "label": "MLlib",
     "text": "وMLlib لـmachine learning.",
     "audio": "audio/S06-03.mp3",
     "dur": 2.28,
     "off": 268.68,
     "rect": [
      50.0,
      24.4,
      17.793,
      26.0
     ]
    },
    {
     "id": "S06.04",
     "kind": "point",
     "label": "GraphX",
     "text": "وGraphX لمعالجة الرسوم البيانية اللي فيها عُقد وروابط.",
     "audio": "audio/S06-04.mp3",
     "dur": 4.96,
     "off": 270.96,
     "rect": [
      69.82,
      24.4,
      17.793,
      26.0
     ]
    },
    {
     "id": "S06.05",
     "kind": "point",
     "label": "Spark Core",
     "text": "كل دول مبنيين على Spark Core، المحرك الأساسي.",
     "audio": "audio/S06-05.mp3",
     "dur": 4.04,
     "off": 275.92,
     "rect": [
      10.811,
      53.6,
      76.802,
      15.2
     ]
    },
    {
     "id": "S06.06",
     "kind": "point",
     "label": "Cluster management",
     "text": "وتحت المحرك نقدر نستخدم standalone scheduler أو YARN أو Mesos لإدارة المجموعة.",
     "audio": "audio/S06-06.mp3",
     "dur": 7.4,
     "off": 279.96,
     "rect": [
      10.811,
      72.4,
      76.802,
      14.8
     ]
    }
   ]
  },
  {
   "page": 8,
   "srcPage": 7,
   "title": "Integrated Components",
   "label": "Integrated Components",
   "note": "",
   "rail": "7",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "Integrated Components",
     "text": "ليه بنسمّيها منظومة Spark الموحّدة؟",
     "audio": "audio/S07-00.mp3",
     "dur": 3.08,
     "off": 287.36,
     "rect": [
      32.21,
      8.46,
      35.66,
      9.16
     ]
    },
    {
     "id": "S07.01",
     "kind": "point",
     "label": "Integrated components",
     "text": "المشروع متكوّن من أجزاء مرتبطة ببعض ارتباط وثيق.",
     "audio": "audio/S07-01.mp3",
     "dur": 4.96,
     "off": 290.44,
     "rect": [
      1.65,
      22.67,
      65.33,
      5.73
     ]
    },
    {
     "id": "S07.02",
     "kind": "point",
     "label": "Task scheduling",
     "text": "Spark محرّك حساب بيجدول مهام التطبيق الكتير ويوزّعها ويتابعها على مجموعة أجهزة عاملة.",
     "audio": "audio/S07-02.mp3",
     "dur": 8.12,
     "off": 295.4,
     "rect": [
      1.65,
      30.99,
      94.59,
      13.14
     ]
    },
    {
     "id": "S07.03",
     "kind": "point",
     "label": "Higher-level libraries",
     "text": "وسرعة المحرك الأساسي وعموميته بتخليه يشغّل مكوّنات أعلى متخصّصة، زي SQL وmachine learning.",
     "audio": "audio/S07-03.mp3",
     "dur": 8.8,
     "off": 303.52,
     "rect": [
      4.354,
      46.4,
      93.619,
      12.4
     ]
    },
    {
     "id": "S07.04",
     "kind": "point",
     "label": "Combining libraries",
     "text": "والمكوّنات دي معمولة عشان نقدر نستخدمها مع بعض زي مكتبات جوه مشروع برمجي واحد.",
     "audio": "audio/S07-04.mp3",
     "dur": 7.24,
     "off": 312.32,
     "rect": [
      1.65,
      61.3,
      94.82,
      13.1
     ]
    }
   ]
  },
  {
   "page": 9,
   "srcPage": 8,
   "title": "Benefits of Integration",
   "label": "Benefits of Integration",
   "note": "",
   "rail": "8",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "Benefits of Integration",
     "text": "إيه فايدة توحيد مكوّنات Spark؟",
     "audio": "audio/S08-00.mp3",
     "dur": 2.56,
     "off": 319.56,
     "rect": [
      32.21,
      8.46,
      35.66,
      9.16
     ]
    },
    {
     "id": "S08.01",
     "kind": "point",
     "label": "Integration benefits",
     "text": "الترابط بين الطبقات ليه كذا ميزة.",
     "audio": "audio/S08-01.mp3",
     "dur": 2.92,
     "off": 322.12,
     "rect": [
      0.38,
      19.78,
      53.06,
      5.82
     ]
    },
    {
     "id": "S08.02",
     "kind": "point",
     "label": "Shared optimizations",
     "text": "أولًا كل المكتبات بتستفيد من تحسين الطبقات اللي تحتها، يعني لو حسّنّا المحرك الأساسي، مكتبات الاستعلام وmachine learning ممكن تسرع تلقائي.",
     "audio": "audio/S08-02.mp3",
     "dur": 11.36,
     "off": 325.04,
     "rect": [
      4.2,
      28.8,
      92.65,
      19.73
     ]
    },
    {
     "id": "S08.03",
     "kind": "point",
     "label": "Operating costs",
     "text": "تانيًا بدل تشغيل خمسة لعشرة أنظمة مستقلة، المؤسسة بتشغّل نظام واحد، فبتقل تكلفة النشر والصيانة والاختبار والدعم.",
     "audio": "audio/S08-03.mp3",
     "dur": 10.04,
     "off": 336.4,
     "rect": [
      4.129,
      51.733,
      89.189,
      19.734
     ]
    },
    {
     "id": "S08.04",
     "kind": "point",
     "label": "Trying new components",
     "text": "ولما يتضاف مكوّن جديد، نقدر نجرّبه بتحديث Spark، وده بيوفّر تنزيل ونشر وتعلّم مشروع جديد من الأول.",
     "audio": "audio/S08-04.mp3",
     "dur": 8.64,
     "off": 346.44,
     "rect": [
      7.808,
      73.733,
      87.687,
      19.734
     ]
    }
   ]
  },
  {
   "page": 10,
   "srcPage": 9,
   "title": "Combining Processing Models",
   "label": "Combining Processing Models",
   "note": "",
   "rail": "9",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "Combining Processing Models",
     "text": "نشوف ميزة تالتة لتكامل مكوّنات Spark.",
     "audio": "audio/S09-00.mp3",
     "dur": 3.6,
     "off": 355.08,
     "rect": [
      32.21,
      8.46,
      35.66,
      9.16
     ]
    },
    {
     "id": "S09.01",
     "kind": "point",
     "label": "Multiple models in one application",
     "text": "نقدر نبني تطبيق واحد يربط المراحل المختلفة من غير ما نفصلها على أنظمة مستقلة.",
     "audio": "audio/S09-01.mp3",
     "dur": 7.28,
     "off": 358.68,
     "rect": [
      6.006,
      26.8,
      87.312,
      13.333
     ]
    },
    {
     "id": "S09.02",
     "kind": "example",
     "label": "Real-time classification",
     "text": "مثلًا نصنّف البيانات بـmachine learning لحظة وصولها من مصدر متدفّق، وفي نفس الوقت المحلّلين يستعلموا عن النتايج مباشرة.",
     "audio": "audio/S09-02.mp3",
     "dur": 9.76,
     "off": 365.96,
     "rect": [
      9.76,
      43.467,
      86.711,
      13.333
     ]
    },
    {
     "id": "S09.03",
     "kind": "example",
     "label": "SQL joins and Python",
     "text": "ممكن يستخدموا SQL لربط النتايج بسجلات غير منظّمة، والمهندسين وعلماء البيانات يقدروا يفتحوا نفس البيانات من Python.",
     "audio": "audio/S09-03.mp3",
     "dur": 10.16,
     "off": 375.72,
     "rect": [
      9.685,
      60.0,
      83.408,
      13.467
     ]
    },
    {
     "id": "S09.04",
     "kind": "example",
     "label": "Batch use and maintenance",
     "text": "ده يسمح بتحليل حسب الحاجة أو تشغيل دفعات مستقلة، وفريق تقنية المعلومات بيفضل مسؤول عن صيانة نظام واحد.",
     "audio": "audio/S09-04.mp3",
     "dur": 9.16,
     "off": 385.88,
     "rect": [
      9.685,
      76.667,
      85.135,
      13.333
     ]
    }
   ]
  },
  {
   "page": 11,
   "srcPage": 10,
   "title": "Spark Core",
   "label": "Spark Core",
   "note": "",
   "rail": "10",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "Spark Core",
     "text": "نبدأ من أساس منظومة Spark.",
     "audio": "audio/S10-00.mp3",
     "dur": 2.44,
     "off": 395.04,
     "rect": [
      32.21,
      8.46,
      35.66,
      9.16
     ]
    },
    {
     "id": "S10.01",
     "kind": "point",
     "label": "Core engine",
     "text": "ده Spark Core.",
     "audio": "audio/S10-01.mp3",
     "dur": 1.6,
     "off": 397.48,
     "rect": [
      5.931,
      27.067,
      14.039,
      5.333
     ]
    },
    {
     "id": "S10.02",
     "kind": "point",
     "label": "Basic responsibilities",
     "text": "المحرك مسؤول عن جدولة المهام وإدارة الذاكرة والتعافي من الأعطال والتعامل مع أنظمة التخزين.",
     "audio": "audio/S10-02.mp3",
     "dur": 8.36,
     "off": 399.08,
     "rect": [
      5.93,
      35.38,
      88.81,
      13.15
     ]
    },
    {
     "id": "S10.03",
     "kind": "point",
     "label": "RDD abstraction",
     "text": "وكمان بيعرّف واجهة التعامل مع RDD، وهي البنية الأساسية لتمثيل البيانات الموزّعة في Spark.",
     "audio": "audio/S10-03.mp3",
     "dur": 8.12,
     "off": 407.44,
     "rect": [
      8.333,
      50.8,
      85.436,
      12.4
     ]
    },
    {
     "id": "S10.04",
     "kind": "point",
     "label": "Parallel collections",
     "text": "العناصر بتتوزّع على أجهزة كتير عشان نعالجها بالتوازي، وSpark Core بيوفّر واجهات لإنشاء المجموعات دي والتعامل معاها.",
     "audio": "audio/S10-04.mp3",
     "dur": 9.4,
     "off": 415.56,
     "rect": [
      8.258,
      65.467,
      84.46,
      12.4
     ]
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 11,
   "title": "Spark SQL",
   "label": "Spark SQL",
   "note": "",
   "rail": "11",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "Spark SQL",
     "text": "إزاي مكوّنات Spark بتخدم الاستعلامات؟",
     "audio": "audio/S11-00.mp3",
     "dur": 3.52,
     "off": 424.96,
     "rect": [
      32.21,
      8.46,
      35.66,
      9.16
     ]
    },
    {
     "id": "S11.01",
     "kind": "point",
     "label": "SQL library",
     "text": "هنا دور Spark SQL.",
     "audio": "audio/S11-01.mp3",
     "dur": 2.08,
     "off": 428.48,
     "rect": [
      4.655,
      24.4,
      13.964,
      5.333
     ]
    },
    {
     "id": "S11.02",
     "kind": "point",
     "label": "Languages and sources",
     "text": "دي حزمة للتعامل مع البيانات المنظّمة بـSQL ولغة HiveQL، وبتدعم مصادر زي جداول Hive وParquet وJSON.",
     "audio": "audio/S11-02.mp3",
     "dur": 9.4,
     "off": 430.56,
     "rect": [
      4.66,
      32.72,
      91.74,
      20.48
     ]
    },
    {
     "id": "S11.03",
     "kind": "point",
     "label": "Combining SQL and RDDs",
     "text": "المطوّر يقدر يمزج الاستعلامات مع عمليات RDD في Python أو Java أو Scala جوه تطبيق واحد، ويجمع بين الاستعلام والتحليل المعقّد.",
     "audio": "audio/S11-03.mp3",
     "dur": 10.92,
     "off": 439.96,
     "rect": [
      4.66,
      55.7,
      93.09,
      20.43
     ]
    },
    {
     "id": "S11.04",
     "kind": "note",
     "label": "Spark 1.0",
     "text": "التكامل مع إمكانيات Spark الحسابية بيميّزها عن أدوات الـdata warehouse التانية، واتضافت في إصدار واحد نقطة صفر.",
     "audio": "audio/S11-04.mp3",
     "dur": 8.04,
     "off": 450.88,
     "rect": [
      7.057,
      78.4,
      90.09,
      12.4
     ]
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 12,
   "title": "Spark Streaming",
   "label": "Spark Streaming",
   "note": "",
   "rail": "12",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "Spark Streaming",
     "text": "طيب لو البيانات بتوصل باستمرار؟",
     "audio": "audio/S12-00.mp3",
     "dur": 2.68,
     "off": 458.92,
     "rect": [
      32.21,
      8.46,
      35.66,
      9.16
     ]
    },
    {
     "id": "S12.01",
     "kind": "point",
     "label": "Streaming component",
     "text": "Spark Streaming مسؤولة عن التدفقات.",
     "audio": "audio/S12-01.mp3",
     "dur": 3.36,
     "off": 461.6,
     "rect": [
      4.655,
      24.4,
      20.045,
      5.333
     ]
    },
    {
     "id": "S12.02",
     "kind": "point",
     "label": "Live data examples",
     "text": "بتعالج البيانات الحيّة، زي سجلات سيرفرات الويب اللي شغّالة فعلًا أو طوابير رسايل فيها تحديثات المستخدمين.",
     "audio": "audio/S12-02.mp3",
     "dur": 7.88,
     "off": 464.96,
     "rect": [
      4.66,
      32.72,
      93.17,
      20.48
     ]
    },
    {
     "id": "S12.03",
     "kind": "point",
     "label": "RDD-like API",
     "text": "واجهتها قريبة من واجهة RDD، فالمبرمج يقدر ينتقل بسهولة بين شغل على بيانات في الذاكرة أو على القرص أو جاية في وقتها.",
     "audio": "audio/S12-03.mp3",
     "dur": 9.36,
     "off": 472.84,
     "rect": [
      4.66,
      55.7,
      91.59,
      20.43
     ]
    },
    {
     "id": "S12.04",
     "kind": "point",
     "label": "Fault tolerance and scale",
     "text": "وتصميمها بيستهدف نفس قدرة Spark Core على تحمّل الأعطال ومعالجة كميات كبيرة والتوسّع.",
     "audio": "audio/S12-04.mp3",
     "dur": 7.52,
     "off": 482.2,
     "rect": [
      7.057,
      78.4,
      89.64,
      12.4
     ]
    }
   ]
  },
  {
   "page": 14,
   "srcPage": 13,
   "title": "Spark MLlib",
   "label": "Spark MLlib",
   "note": "",
   "rail": "13",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "Spark MLlib",
     "text": "إزاي نستخدم Spark في machine learning؟",
     "audio": "audio/S13-00.mp3",
     "dur": 3.0,
     "off": 489.72,
     "rect": [
      32.21,
      8.46,
      35.66,
      9.16
     ]
    },
    {
     "id": "S13.01",
     "kind": "point",
     "label": "MLlib",
     "text": "المكتبة هنا اسمها MLlib.",
     "audio": "audio/S13-01.mp3",
     "dur": 2.8,
     "off": 492.72,
     "rect": [
      4.655,
      24.4,
      15.765,
      5.333
     ]
    },
    {
     "id": "S13.02",
     "kind": "point",
     "label": "Learning algorithms",
     "text": "بتوفّر خوارزميات شائعة زي classification وregression وclustering وcollaborative filtering.",
     "audio": "audio/S13-02.mp3",
     "dur": 7.56,
     "off": 495.52,
     "rect": [
      4.66,
      32.72,
      90.47,
      20.48
     ]
    },
    {
     "id": "S13.03",
     "kind": "point",
     "label": "Evaluation and imports",
     "text": "وفيها أدوات مساعدة لتقييم النماذج واستيراد البيانات.",
     "audio": "audio/S13-03.mp3",
     "dur": 4.2,
     "off": 503.08,
     "rect": [
      7.057,
      55.467,
      88.514,
      5.066
     ]
    },
    {
     "id": "S13.04",
     "kind": "point",
     "label": "Optimization primitives",
     "text": "وكمان لبنات أساسية زي خوارزمية تحسين بـgradient descent، والطرق دي متصمّمة تتوسّع على مجموعة الأجهزة.",
     "audio": "audio/S13-04.mp3",
     "dur": 7.92,
     "off": 507.28,
     "rect": [
      7.06,
      62.8,
      87.91,
      12.16
     ]
    }
   ]
  },
  {
   "page": 15,
   "srcPage": 14,
   "title": "Spark GraphX",
   "label": "Spark GraphX",
   "note": "",
   "rail": "14",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "Spark GraphX",
     "text": "لو البيانات علاقات بين عناصر، نستخدم إيه؟",
     "audio": "audio/S14-00.mp3",
     "dur": 3.88,
     "off": 515.2,
     "rect": [
      32.21,
      8.46,
      35.66,
      9.16
     ]
    },
    {
     "id": "S14.01",
     "kind": "point",
     "label": "GraphX",
     "text": "عندنا مكتبة GraphX.",
     "audio": "audio/S14-01.mp3",
     "dur": 2.4,
     "off": 519.08,
     "rect": [
      4.655,
      24.4,
      18.468,
      5.333
     ]
    },
    {
     "id": "S14.02",
     "kind": "example",
     "label": "Graph computation",
     "text": "بتتعامل مع graphs زي شبكة الصداقات، وبتنفّذ حسابات عليها بالتوازي.",
     "audio": "audio/S14-02.mp3",
     "dur": 6.12,
     "off": 521.48,
     "rect": [
      4.66,
      32.72,
      93.32,
      13.15
     ]
    },
    {
     "id": "S14.03",
     "kind": "point",
     "label": "Directed graphs",
     "text": "زي Spark Streaming وSQL، بتوسّع واجهة RDD عشان نقدر ننشئ directed graph، ونربط خصائص بكل عُقدة وكل وصلة.",
     "audio": "audio/S14-03.mp3",
     "dur": 10.16,
     "off": 527.6,
     "rect": [
      7.057,
      48.133,
      89.79,
      12.4
     ]
    },
    {
     "id": "S14.04",
     "kind": "point",
     "label": "Operators and algorithms",
     "text": "وبتوفّر عمليات زي استخراج subgraph وتطبيق دالة على العُقد، وخوارزميات زي PageRank وtriangle count.",
     "audio": "audio/S14-04.mp3",
     "dur": 8.72,
     "off": 537.76,
     "rect": [
      4.66,
      63.04,
      93.02,
      13.09
     ]
    }
   ]
  },
  {
   "page": 16,
   "srcPage": 15,
   "title": "Cluster Managers",
   "label": "Cluster Managers",
   "note": "",
   "rail": "15",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "Cluster Managers",
     "text": "مين بيدير مجموعة الأجهزة اللي Spark بتشتغل عليها؟",
     "audio": "audio/S15-00.mp3",
     "dur": 3.92,
     "off": 546.48,
     "rect": [
      34.3,
      8.46,
      31.54,
      9.16
     ]
    },
    {
     "id": "S15.01",
     "kind": "point",
     "label": "Available managers",
     "text": "Spark بتتوسّع من عُقدة واحدة لآلاف العُقد، وبتدعم مديري موارد مختلفين زي Hadoop YARN وApache Mesos، ومعاها standalone scheduler مدمج.",
     "audio": "audio/S15-01.mp3",
     "dur": 11.0,
     "off": 550.4,
     "rect": [
      4.66,
      22.67,
      90.92,
      27.57
     ]
    },
    {
     "id": "S15.02",
     "kind": "point",
     "label": "Choosing a cluster manager",
     "text": "لو بنبدأ على أجهزة فاضية، standalone scheduler بداية سهلة. ولو عندنا مجموعة شغّالة بـYARN أو Mesos، نقدر نشغّل التطبيق عليها.",
     "audio": "audio/S15-02.mp3",
     "dur": 9.92,
     "off": 561.4,
     "rect": [
      4.66,
      52.99,
      93.39,
      20.47
     ]
    }
   ]
  },
  {
   "page": 17,
   "srcPage": 16,
   "title": "Storage Layers",
   "label": "Storage Layers",
   "note": "",
   "rail": "16",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "Storage Layers",
     "text": "Spark بتقرا البيانات منين؟",
     "audio": "audio/S16-00.mp3",
     "dur": 2.2,
     "off": 571.32,
     "rect": [
      27.37,
      8.46,
      45.3,
      9.16
     ]
    },
    {
     "id": "S16.01",
     "kind": "point",
     "label": "Supported file systems",
     "text": "تقدر تنشئ مجموعات موزّعة من ملفات HDFS أو أنظمة بتدعم واجهات Hadoop، زي النظام المحلي وS3 وCassandra وHive وHBase.",
     "audio": "audio/S16-01.mp3",
     "dur": 11.24,
     "off": 573.52,
     "rect": [
      4.66,
      22.67,
      92.42,
      20.23
     ]
    },
    {
     "id": "S16.02",
     "kind": "note",
     "label": "Hadoop is optional",
     "text": "دعم واجهات التخزين بتاعة Hadoop مش معناه إن تشغيل Spark نفسه محتاج Hadoop.",
     "audio": "audio/S16-02.mp3",
     "dur": 5.68,
     "off": 584.76,
     "rect": [
      4.66,
      45.65,
      91.37,
      13.15
     ]
    },
    {
     "id": "S16.03",
     "kind": "point",
     "label": "File formats",
     "text": "ومن صيغ القراءة الملفات النصية وSequence Files وAvro وParquet وأي InputFormat تاني لـHadoop.",
     "audio": "audio/S16-03.mp3",
     "dur": 9.48,
     "off": 590.44,
     "rect": [
      4.66,
      61.3,
      87.46,
      5.76
     ]
    }
   ]
  },
  {
   "page": 18,
   "srcPage": 17,
   "title": "RDD Basics",
   "label": "RDD Basics",
   "note": "",
   "rail": "17",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "RDD Basics",
     "text": "نركّز على طريقة تمثيل البيانات في Spark Core.",
     "audio": "audio/S17-00.mp3",
     "dur": 3.4,
     "off": 599.92,
     "rect": [
      39.62,
      8.46,
      20.74,
      9.16
     ]
    },
    {
     "id": "S17.01",
     "kind": "point",
     "label": "Distributed collections",
     "text": "RDD اختصار لـResilient Distributed Dataset، وهي مجموعة عناصر موزّعة.",
     "audio": "audio/S17-01.mp3",
     "dur": 7.36,
     "off": 603.32,
     "rect": [
      4.2,
      22.67,
      81.31,
      5.73
     ]
    },
    {
     "id": "S17.02",
     "kind": "point",
     "label": "Immutability",
     "text": "المجموعة دي من الكائنات ما بتتعدّلش في مكانها.",
     "audio": "audio/S17-02.mp3",
     "dur": 3.48,
     "off": 610.68,
     "rect": [
      4.2,
      30.99,
      68.47,
      5.81
     ]
    },
    {
     "id": "S17.03",
     "kind": "point",
     "label": "Partitions across nodes",
     "text": "كل مجموعة بتتقسّم لـpartitions، وممكن كل partition يتحسب على عُقدة مختلفة.",
     "audio": "audio/S17-03.mp3",
     "dur": 5.64,
     "off": 614.16,
     "rect": [
      4.2,
      39.3,
      88.06,
      12.9
     ]
    },
    {
     "id": "S17.04",
     "kind": "point",
     "label": "Supported objects",
     "text": "العناصر ممكن تبقى كائنات Python أو Java أو Scala، بما فيها أنواع إحنا معرّفينها.",
     "audio": "audio/S17-04.mp3",
     "dur": 7.04,
     "off": 619.8,
     "rect": [
      4.2,
      54.95,
      87.99,
      5.72
     ]
    },
    {
     "id": "S17.05",
     "kind": "point",
     "label": "Three ways to work with RDDs",
     "text": "والشغل يا إمّا إنشاء مجموعة جديدة، يا تحويل مجموعة موجودة، يا تنفيذ عملية تحسب نتيجة منها.",
     "audio": "audio/S17-05.mp3",
     "dur": 7.56,
     "off": 626.84,
     "rect": [
      4.2,
      63.26,
      92.27,
      13.14
     ]
    }
   ]
  },
  {
   "page": 19,
   "srcPage": 18,
   "title": "Immutability and Lineage",
   "label": "Immutability and Lineage",
   "note": "",
   "rail": "18",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "Immutability and Lineage",
     "text": "لو البيانات ثابتة في Spark Core، إزاي نغيّرها؟",
     "audio": "audio/S18-00.mp3",
     "dur": 3.6,
     "off": 634.4,
     "rect": [
      39.62,
      8.46,
      20.74,
      9.16
     ]
    },
    {
     "id": "S18.01",
     "kind": "point",
     "label": "Fixed contents",
     "text": "مجموعة RDD نفسها غير قابلة للتعديل.",
     "audio": "audio/S18-01.mp3",
     "dur": 3.72,
     "off": 638.0,
     "rect": [
      4.2,
      22.67,
      24.85,
      5.56
     ]
    },
    {
     "id": "S18.02",
     "kind": "point",
     "label": "Transformation sequence",
     "text": "بنطبّق سلسلة transformations حسب التغيير المطلوب.",
     "audio": "audio/S18-02.mp3",
     "dur": 4.56,
     "off": 641.72,
     "rect": [
      4.2,
      30.99,
      52.4,
      5.81
     ]
    },
    {
     "id": "S18.03",
     "kind": "point",
     "label": "New RDD",
     "text": "نتيجة الـtransformation بتروح لمجموعة جديدة، وده بيسمح لنا نحتفظ بالأصل.",
     "audio": "audio/S18-03.mp3",
     "dur": 5.88,
     "off": 646.28,
     "rect": [
      4.2,
      39.3,
      79.88,
      12.9
     ]
    },
    {
     "id": "S18.04",
     "kind": "point",
     "label": "Tracking stages",
     "text": "طيب Spark بتفتكر المراحل المتعدّدة إزاي؟",
     "audio": "audio/S18-04.mp3",
     "dur": 3.92,
     "off": 652.16,
     "rect": [
      4.2,
      54.95,
      47.3,
      5.72
     ]
    },
    {
     "id": "S18.05",
     "kind": "point",
     "label": "Lineage graph",
     "text": "بتسجّل كل خطوة تحويل في رسم اسمه lineage graph بيوضّح كل نتيجة جاية منين.",
     "audio": "audio/S18-05.mp3",
     "dur": 6.92,
     "off": 656.08,
     "rect": [
      4.2,
      63.26,
      70.42,
      5.81
     ]
    }
   ]
  },
  {
   "page": 20,
   "srcPage": 19,
   "title": "Transformations and Actions",
   "label": "Transformations and Actions",
   "note": "",
   "rail": "19",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "Transformations and Actions",
     "text": "إيه العمليات المتاحة في Spark Core؟",
     "audio": "audio/S19-00.mp3",
     "dur": 2.6,
     "off": 663.0,
     "rect": [
      39.62,
      8.46,
      20.74,
      9.16
     ]
    },
    {
     "id": "S19.01",
     "kind": "point",
     "label": "Two operation types",
     "text": "بعد ما نعمل RDD، عندنا نوعين من العمليات.",
     "audio": "audio/S19-01.mp3",
     "dur": 4.08,
     "off": 665.6,
     "rect": [
      4.2,
      22.67,
      55.73,
      5.73
     ]
    },
    {
     "id": "S19.02",
     "kind": "point",
     "label": "Creating new datasets",
     "text": "transformations بتنشئ مجموعة جديدة من واحدة موجودة، زي map وfilter.",
     "audio": "audio/S19-02.mp3",
     "dur": 5.36,
     "off": 669.68,
     "rect": [
      7.58,
      31.05,
      84.68,
      5.75
     ]
    },
    {
     "id": "S19.03",
     "kind": "point",
     "label": "Computing results",
     "text": "وactions بتحسب نتيجة من المجموعة، وبعدها ترجعها لبرنامج driver أو تحفظها في نظام تخزين خارجي زي HDFS.",
     "audio": "audio/S19-03.mp3",
     "dur": 8.6,
     "off": 675.04,
     "rect": [
      7.508,
      40.0,
      90.99,
      19.733
     ]
    }
   ]
  },
  {
   "page": 21,
   "srcPage": 20,
   "title": "RDD Operation Paths",
   "label": "RDD Operation Paths",
   "note": "",
   "rail": "20",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "RDD Operation Paths",
     "text": "الرسم بيوضّح مسارين للتعامل مع البيانات في Spark Core.",
     "audio": "audio/S20-00.mp3",
     "dur": 4.04,
     "off": 683.64,
     "rect": [
      39.62,
      8.46,
      20.74,
      9.16
     ]
    },
    {
     "id": "S20.01",
     "kind": "point",
     "label": "Original RDD",
     "text": "المكعّب الأحمر هو مجموعة RDD الأصلية الثابتة.",
     "audio": "audio/S20-01.mp3",
     "dur": 4.92,
     "off": 687.68,
     "rect": [
      17.117,
      28.8,
      19.369,
      23.2
     ]
    },
    {
     "id": "S20.02",
     "kind": "point",
     "label": "New RDD and lineage",
     "text": "بـtransformations زي map وfilter بنطلع مجموعة جديدة باللون الأخضر، ولسه فيه ارتباط بالمجموعة الأصلية.",
     "audio": "audio/S20-02.mp3",
     "dur": 7.56,
     "off": 692.6,
     "rect": [
      36.712,
      28.8,
      48.198,
      26.0
     ]
    },
    {
     "id": "S20.03",
     "kind": "point",
     "label": "Saving or displaying",
     "text": "أما actions زي reduce أو الحفظ في ملف نصّي، فمسارها لتحت عشان تعرض النتيجة أو تخزّنها.",
     "audio": "audio/S20-03.mp3",
     "dur": 6.92,
     "off": 700.16,
     "rect": [
      9.685,
      52.4,
      30.856,
      34.0
     ]
    }
   ]
  },
  {
   "page": 22,
   "srcPage": 21,
   "title": "RDD Partitions",
   "label": "RDD Partitions",
   "note": "",
   "rail": "21",
   "image": "slides/slide-022.webp",
   "plate": "slides/plate-022.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "RDD Partitions",
     "text": "Spark Core بتوزّع الشغل إزاي؟",
     "audio": "audio/S21-00.mp3",
     "dur": 2.48,
     "off": 707.08,
     "rect": [
      39.62,
      8.46,
      20.74,
      9.16
     ]
    },
    {
     "id": "S21.01",
     "kind": "point",
     "label": "One input collection",
     "text": "على الشمال مجموعة RDD واحدة.",
     "audio": "audio/S21-01.mp3",
     "dur": 3.32,
     "off": 709.56,
     "rect": [
      13.288,
      48.4,
      19.37,
      31.2
     ]
    },
    {
     "id": "S21.02",
     "kind": "point",
     "label": "One task per partition",
     "text": "الـpartitions على اليمين بتوضّح التقسيم، وكل partition من دول ليه مهمة واحدة تعالجه.",
     "audio": "audio/S21-02.mp3",
     "dur": 6.8,
     "off": 712.88,
     "rect": [
      32.658,
      33.2,
      54.054,
      44.0
     ]
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 22,
   "title": "Lazy Evaluation",
   "label": "Lazy Evaluation",
   "note": "",
   "rail": "22",
   "image": "slides/slide-023.webp",
   "plate": "slides/plate-023.webp",
   "segments": [
    {
     "id": "S22.00",
     "kind": "title",
     "label": "Lazy Evaluation",
     "text": "إمتى Spark بتبدأ تنفّذ transformations؟",
     "audio": "audio/S22-00.mp3",
     "dur": 3.04,
     "off": 719.68,
     "rect": [
      35.44,
      8.46,
      29.13,
      9.16
     ]
    },
    {
     "id": "S22.01",
     "kind": "point",
     "label": "Execution trigger",
     "text": "transformations RDD بتتقيّم وقت الحاجة، يعني Spark مش هتبدأ التنفيذ الفعلي لحد ما تقابل action.",
     "audio": "audio/S22-01.mp3",
     "dur": 7.84,
     "off": 722.72,
     "rect": [
      1.07,
      22.7,
      98.32,
      13.04
     ]
    },
    {
     "id": "S22.02",
     "kind": "note",
     "label": "Functional programming comparison",
     "text": "ده ممكن يبقى غريب لو لسه بادئ، بس مألوف للي استخدم لغات وظيفية زي Haskell أو أُطر معالجة شبه LINQ.",
     "audio": "audio/S22-02.mp3",
     "dur": 8.76,
     "off": 730.56,
     "rect": [
      1.07,
      38.35,
      93.97,
      13.12
     ]
    }
   ]
  },
  {
   "page": 24,
   "srcPage": 23,
   "title": "Narrow Transformation",
   "label": "Narrow Transformation",
   "note": "",
   "rail": "23",
   "image": "slides/slide-024.webp",
   "plate": "slides/plate-024.webp",
   "segments": [
    {
     "id": "S23.00",
     "kind": "title",
     "label": "Narrow Transformation",
     "text": "هنتعرّف على أنواع transformations.",
     "audio": "audio/S23-00.mp3",
     "dur": 2.76,
     "off": 739.32,
     "rect": [
      34.38,
      8.53,
      31.34,
      8.8
     ]
    },
    {
     "id": "S23.01",
     "kind": "point",
     "label": "Two transformation types",
     "text": "عندنا نوعين من transformations.",
     "audio": "audio/S23-01.mp3",
     "dur": 2.8,
     "off": 742.08,
     "rect": [
      5.41,
      21.1,
      39.79,
      5.84
     ]
    },
    {
     "id": "S23.02",
     "kind": "point",
     "label": "One parent partition",
     "text": "أول نوع narrow transformation، كل اللي محتاجينه لحساب partition من الناتج موجود في partition واحد من المجموعة الأصلية.",
     "audio": "audio/S23-02.mp3",
     "dur": 9.0,
     "off": 744.88,
     "rect": [
      5.41,
      34.47,
      87.76,
      13.0
     ]
    },
    {
     "id": "S23.03",
     "kind": "example",
     "label": "Map and filter",
     "text": "زي map وfilter، بنشتغل على البيانات الموجودة في نفس الـpartition، فمش محتاجين ننقل بيانات بين الـpartitions.",
     "audio": "audio/S23-03.mp3",
     "dur": 8.2,
     "off": 753.88,
     "rect": [
      9.084,
      49.733,
      84.46,
      19.734
     ]
    }
   ]
  },
  {
   "page": 25,
   "srcPage": 24,
   "title": "Narrow Transformation Diagram",
   "label": "Narrow Transformation Diagram",
   "note": "",
   "rail": "24",
   "image": "slides/slide-025.webp",
   "plate": "slides/plate-025.webp",
   "segments": [
    {
     "id": "S24.00",
     "kind": "title",
     "label": "Narrow Transformation Diagram",
     "text": "نشوف narrow transformation في الرسم.",
     "audio": "audio/S24-00.mp3",
     "dur": 2.64,
     "off": 762.08,
     "rect": [
      34.38,
      8.53,
      31.34,
      8.8
     ]
    },
    {
     "id": "S24.01",
     "kind": "point",
     "label": "Narrow dependency",
     "text": "العنوان هنا بيحدّد إن الـdependency من نوع narrow.",
     "audio": "audio/S24-01.mp3",
     "dur": 4.04,
     "off": 764.72,
     "rect": [
      11.712,
      24.4,
      71.621,
      10.8
     ]
    },
    {
     "id": "S24.02",
     "kind": "point",
     "label": "Independent paths",
     "text": "لاحظ الأسهم مستقيمة، كل partition على الشمال بيطلّع نتيجته من غير ما يحتاج بيانات الـpartitions التانية.",
     "audio": "audio/S24-02.mp3",
     "dur": 7.68,
     "off": 768.76,
     "rect": [
      11.712,
      35.2,
      40.765,
      42.0
     ]
    },
    {
     "id": "S24.03",
     "kind": "example",
     "label": "Example operations",
     "text": "الأمثلة هنا map وflatMap وmapPartitions وfilter وsample وunion.",
     "audio": "audio/S24-03.mp3",
     "dur": 8.24,
     "off": 776.44,
     "rect": [
      52.477,
      35.2,
      30.856,
      42.0
     ]
    },
    {
     "id": "S24.04",
     "kind": "note",
     "label": "Diagram caption",
     "text": "الرسم بيوضّح عملية narrow transformation في Spark.",
     "audio": "audio/S24-04.mp3",
     "dur": 4.2,
     "off": 784.68,
     "rect": [
      11.712,
      77.2,
      71.621,
      6.0
     ]
    },
    {
     "id": "S24.05",
     "kind": "note",
     "label": "DataFlair source",
     "text": "المصدر مقال Data Flair عن transformations وactions RDD.",
     "audio": "audio/S24-05.mp3",
     "dur": 5.36,
     "off": 788.88,
     "rect": [
      25.3,
      86.93,
      41.89,
      8.41
     ]
    }
   ]
  },
  {
   "page": 26,
   "srcPage": 25,
   "title": "Wide Transformation",
   "label": "Wide Transformation",
   "note": "",
   "rail": "25",
   "image": "slides/slide-026.webp",
   "plate": "slides/plate-026.webp",
   "segments": [
    {
     "id": "S25.00",
     "kind": "title",
     "label": "Wide Transformation",
     "text": "إيه اللي بيتغيّر في النوع التاني من transformations؟",
     "audio": "audio/S25-00.mp3",
     "dur": 3.6,
     "off": 794.24,
     "rect": [
      34.38,
      8.53,
      31.34,
      8.8
     ]
    },
    {
     "id": "S25.01",
     "kind": "point",
     "label": "Multiple parent partitions",
     "text": "في wide transformation، حساب partition واحد من الناتج ممكن يحتاج بيانات موزّعة على partitions كتير من المجموعة الأصلية، زي groupByKey وreduceByKey.",
     "audio": "audio/S25-01.mp3",
     "dur": 10.72,
     "off": 797.84,
     "rect": [
      5.33,
      22.73,
      90.47,
      27.67
     ]
    },
    {
     "id": "S25.02",
     "kind": "point",
     "label": "Data shuffling",
     "text": "عشان ننفّذ الـtransformation لازم ننقل بيانات بين الـpartitions ونعيد توزيعها، وعشان كده بنسمّيه كمان shuffle transformation.",
     "audio": "audio/S25-02.mp3",
     "dur": 9.44,
     "off": 808.56,
     "rect": [
      5.41,
      53.73,
      87.69,
      19.73
     ]
    }
   ]
  },
  {
   "page": 27,
   "srcPage": 26,
   "title": "Wide Transformation Diagram",
   "label": "Wide Transformation Diagram",
   "note": "",
   "rail": "26",
   "image": "slides/slide-027.webp",
   "plate": "slides/plate-027.webp",
   "segments": [
    {
     "id": "S26.00",
     "kind": "title",
     "label": "Wide Transformation Diagram",
     "text": "نتتبّع الأسهم في حالة wide transformation.",
     "audio": "audio/S26-00.mp3",
     "dur": 3.0,
     "off": 818.0,
     "rect": [
      34.38,
      8.53,
      31.34,
      8.8
     ]
    },
    {
     "id": "S26.01",
     "kind": "point",
     "label": "Wide dependency",
     "text": "العنوان بيحدّد نوع الـtransformation هنا.",
     "audio": "audio/S26-01.mp3",
     "dur": 3.28,
     "off": 821.0,
     "rect": [
      9.234,
      25.6,
      77.478,
      9.6
     ]
    },
    {
     "id": "S26.02",
     "kind": "point",
     "label": "Crossing paths",
     "text": "الأسهم بتتقاطع، لأن عناصر من كذا partition أصلي ممكن تروح لنفس الـpartition في الناتج.",
     "audio": "audio/S26-02.mp3",
     "dur": 5.96,
     "off": 824.28,
     "rect": [
      9.234,
      35.2,
      44.82,
      45.2
     ]
    },
    {
     "id": "S26.03",
     "kind": "example",
     "label": "Example transformations",
     "text": "من الأمثلة intersection وdistinct وreduceByKey وgroupByKey وjoin وcartesian وrepartition وcoalesce في الرسم.",
     "audio": "audio/S26-03.mp3",
     "dur": 10.96,
     "off": 830.24,
     "rect": [
      54.279,
      35.2,
      32.433,
      45.2
     ]
    },
    {
     "id": "S26.04",
     "kind": "note",
     "label": "DataFlair source",
     "text": "الرسم من Data Flair، والرابط لمقال عمليات RDD.",
     "audio": "audio/S26-04.mp3",
     "dur": 4.4,
     "off": 841.2,
     "rect": [
      25.3,
      86.93,
      41.89,
      8.41
     ]
    }
   ]
  },
  {
   "page": 28,
   "srcPage": 27,
   "title": "Mapping and Filtering",
   "label": "Mapping and Filtering",
   "note": "",
   "rail": "27",
   "image": "slides/slide-028.webp",
   "plate": "slides/plate-028.webp",
   "segments": [
    {
     "id": "S27.00",
     "kind": "title",
     "label": "Mapping and Filtering",
     "text": "نرتّب أهم transformations حسب وظيفة كل واحدة.",
     "audio": "audio/S27-00.mp3",
     "dur": 3.36,
     "off": 845.6,
     "rect": [
      34.38,
      8.53,
      31.34,
      8.8
     ]
    },
    {
     "id": "S27.01",
     "kind": "point",
     "label": "Operation and meaning",
     "text": "العمود الأول للعملية، والتاني لمعناها.",
     "audio": "audio/S27-01.mp3",
     "dur": 4.04,
     "off": 848.96,
     "rect": [
      4.96,
      18.8,
      94.82,
      5.2
     ]
    },
    {
     "id": "S27.02",
     "kind": "point",
     "label": "map",
     "text": "map بتمرّر كل عنصر لدالة وتجمع النتايج في مجموعة موزّعة جديدة.",
     "audio": "audio/S27-02.mp3",
     "dur": 6.4,
     "off": 853.0,
     "rect": [
      4.96,
      24.0,
      94.82,
      9.34
     ]
    },
    {
     "id": "S27.03",
     "kind": "point",
     "label": "filter",
     "text": "filter بترجّع بس العناصر اللي الدالة رجّعت لها قيمة صحيحة.",
     "audio": "audio/S27-03.mp3",
     "dur": 4.84,
     "off": 859.4,
     "rect": [
      4.955,
      33.2,
      94.82,
      9.6
     ]
    },
    {
     "id": "S27.04",
     "kind": "point",
     "label": "flatMap",
     "text": "flatMap بتسمح لكل مدخل يطلّع صفر أو أكتر من العناصر، فالدالة بترجّع تسلسل من النتايج.",
     "audio": "audio/S27-04.mp3",
     "dur": 7.6,
     "off": 864.24,
     "rect": [
      4.96,
      42.8,
      94.82,
      9.21
     ]
    },
    {
     "id": "S27.05",
     "kind": "point",
     "label": "mapPartitions",
     "text": "mapPartitions بتشغّل الدالة لكل partition على حدة، وبتاخد أداة تكرار لعناصر المدخل وترجع أداة تكرار للناتج.",
     "audio": "audio/S27-05.mp3",
     "dur": 8.48,
     "off": 871.84,
     "rect": [
      4.955,
      52.0,
      94.82,
      13.6
     ]
    },
    {
     "id": "S27.06",
     "kind": "point",
     "label": "mapPartitionsWithIndex",
     "text": "mapPartitionsWithIndex بتضيف للدالة رقم صحيح هو فهرس الـpartition، جنب أداة التكرار.",
     "audio": "audio/S27-06.mp3",
     "dur": 7.28,
     "off": 880.32,
     "rect": [
      4.955,
      65.6,
      94.82,
      13.2
     ]
    },
    {
     "id": "S27.07",
     "kind": "point",
     "label": "sample",
     "text": "sample بتاخد نسبة من البيانات بعشوائية، مع أو من غير إرجاع، وببذرة لمولّد الأرقام.",
     "audio": "audio/S27-07.mp3",
     "dur": 8.24,
     "off": 887.6,
     "rect": [
      4.955,
      78.8,
      94.82,
      9.6
     ]
    },
    {
     "id": "S27.08",
     "kind": "point",
     "label": "union",
     "text": "union بتعمل مجموعة جديدة فيها عناصر المجموعتين مع بعض.",
     "audio": "audio/S27-08.mp3",
     "dur": 4.72,
     "off": 895.84,
     "rect": [
      4.955,
      88.4,
      94.82,
      9.6
     ]
    }
   ]
  },
  {
   "page": 29,
   "srcPage": 28,
   "title": "Set and Key Operations",
   "label": "Set and Key Operations",
   "note": "",
   "rail": "28",
   "image": "slides/slide-029.webp",
   "plate": "slides/plate-029.webp",
   "segments": [
    {
     "id": "S28.00",
     "kind": "title",
     "label": "Set and Key Operations",
     "text": "نكمّل بـtransformations المجموعات والمفاتيح.",
     "audio": "audio/S28-00.mp3",
     "dur": 4.84,
     "off": 900.56,
     "rect": [
      34.38,
      8.53,
      31.34,
      8.8
     ]
    },
    {
     "id": "S28.01",
     "kind": "point",
     "label": "Operation and meaning",
     "text": "كل عملية قدّامها النتيجة اللي بنحصل عليها.",
     "audio": "audio/S28-01.mp3",
     "dur": 3.48,
     "off": 905.4,
     "rect": [
      2.477,
      18.0,
      94.82,
      5.2
     ]
    },
    {
     "id": "S28.02",
     "kind": "point",
     "label": "intersection",
     "text": "intersection بترجّع العناصر المشتركة بين المجموعتين في RDD جديدة.",
     "audio": "audio/S28-02.mp3",
     "dur": 4.8,
     "off": 908.88,
     "rect": [
      2.477,
      23.2,
      94.82,
      9.2
     ]
    },
    {
     "id": "S28.03",
     "kind": "point",
     "label": "distinct",
     "text": "distinct بتشيل التكرار وبتسمح بتحديد عدد الـpartitions.",
     "audio": "audio/S28-03.mp3",
     "dur": 5.24,
     "off": 913.68,
     "rect": [
      2.477,
      32.4,
      94.82,
      9.6
     ]
    },
    {
     "id": "S28.04",
     "kind": "point",
     "label": "groupByKey",
     "text": "groupByKey بترجّع كل مفتاح مع مجموعة قيم نقدر نلف عليها. لو الهدف مجموع أو متوسّط، reduceByKey أو aggregateByKey أكفأ. التوازي بيتحدّد بـpartitions الأصل إلا لو حدّدنا عدد تاني.",
     "audio": "audio/S28-04.mp3",
     "dur": 14.2,
     "off": 918.92,
     "rect": [
      2.48,
      42.0,
      94.82,
      32.9
     ]
    },
    {
     "id": "S28.05",
     "kind": "point",
     "label": "reduceByKey",
     "text": "reduceByKey بتدمج قيم كل مفتاح بدالة بتاخد قيمتين وترجّع واحدة من نفس النوع، وممكن نحدّد عدد مهام التجميع.",
     "audio": "audio/S28-05.mp3",
     "dur": 8.84,
     "off": 933.12,
     "rect": [
      2.477,
      74.8,
      94.82,
      18.0
     ]
    }
   ]
  },
  {
   "page": 30,
   "srcPage": 29,
   "title": "Aggregation, Sorting and Joins",
   "label": "Aggregation, Sorting and Joins",
   "note": "",
   "rail": "29",
   "image": "slides/slide-030.webp",
   "plate": "slides/plate-030.webp",
   "segments": [
    {
     "id": "S29.00",
     "kind": "title",
     "label": "Aggregation, Sorting and Joins",
     "text": "إيه transformations اللي بتجمع وترتّب وتربط البيانات؟",
     "audio": "audio/S29-00.mp3",
     "dur": 4.08,
     "off": 941.96,
     "rect": [
      34.38,
      8.53,
      31.34,
      8.8
     ]
    },
    {
     "id": "S29.01",
     "kind": "point",
     "label": "Operation and meaning",
     "text": "هنقرا كل تحويل مع معنى الناتج.",
     "audio": "audio/S29-01.mp3",
     "dur": 3.4,
     "off": 946.04,
     "rect": [
      2.477,
      18.0,
      94.82,
      5.2
     ]
    },
    {
     "id": "S29.02",
     "kind": "point",
     "label": "aggregateByKey",
     "text": "aggregateByKey بتبدأ بقيمة محايدة وتستخدم دوال لتجميع القيم ودمج النتايج لكل مفتاح. نوع النتيجة ممكن يختلف عن المدخل، وبنتفادى حجز ذاكرة مش لازمة، ونقدر نحدّد عدد المهام.",
     "audio": "audio/S29-02.mp3",
     "dur": 13.24,
     "off": 949.44,
     "rect": [
      2.477,
      23.2,
      94.82,
      25.2
     ]
    },
    {
     "id": "S29.03",
     "kind": "point",
     "label": "sortByKey",
     "text": "sortByKey بترتّب الأزواج حسب المفاتيح القابلة للمقارنة، تصاعدي أو تنازلي حسب الاختيار، مع إمكانية تحديد عدد الـpartitions.",
     "audio": "audio/S29-03.mp3",
     "dur": 10.12,
     "off": 962.68,
     "rect": [
      2.477,
      48.4,
      94.82,
      13.6
     ]
    },
    {
     "id": "S29.04",
     "kind": "point",
     "label": "join",
     "text": "join بتطلع كل أزواج القيم من الجانبين لنفس المفتاح، وفيه ربط خارجي أيسر وأيمن وكامل.",
     "audio": "audio/S29-04.mp3",
     "dur": 7.88,
     "off": 972.8,
     "rect": [
      2.48,
      62.0,
      94.82,
      12.9
     ]
    },
    {
     "id": "S29.05",
     "kind": "point",
     "label": "cogroup",
     "text": "cogroup أو groupWith بترجّع كل مفتاح ومعاه مجموعتين من القيم، واحدة من كل مصدر.",
     "audio": "audio/S29-05.mp3",
     "dur": 7.36,
     "off": 980.68,
     "rect": [
      2.477,
      74.8,
      94.82,
      9.6
     ]
    },
    {
     "id": "S29.06",
     "kind": "point",
     "label": "cartesian",
     "text": "cartesian بتكوّن كل الأزواج الممكنة، كل عنصر من المجموعة الأولى مع كل عنصر من التانية.",
     "audio": "audio/S29-06.mp3",
     "dur": 7.24,
     "off": 988.04,
     "rect": [
      2.477,
      84.4,
      94.82,
      9.6
     ]
    },
    {
     "id": "S29.07",
     "kind": "point",
     "label": "coalesce",
     "text": "coalesce بتقلّل عدد partitions الـRDD للعدد اللي بنحدّده.",
     "audio": "audio/S29-07.mp3",
     "dur": 4.52,
     "off": 995.28,
     "rect": [
      2.477,
      94.0,
      94.82,
      6.0
     ]
    }
   ]
  },
  {
   "page": 31,
   "srcPage": 30,
   "title": "Repartitioning",
   "label": "Repartitioning",
   "note": "",
   "rail": "30",
   "image": "slides/slide-031.webp",
   "plate": "slides/plate-031.webp",
   "segments": [
    {
     "id": "S30.00",
     "kind": "title",
     "label": "Repartitioning",
     "text": "نركّز على transformations إعادة التقسيم.",
     "audio": "audio/S30-00.mp3",
     "dur": 3.48,
     "off": 999.8,
     "rect": [
      34.38,
      8.53,
      31.34,
      8.8
     ]
    },
    {
     "id": "S30.01",
     "kind": "point",
     "label": "Operation and meaning",
     "text": "عندنا عمليتين ووظيفة كل واحدة.",
     "audio": "audio/S30-01.mp3",
     "dur": 3.4,
     "off": 1003.28,
     "rect": [
      2.477,
      18.0,
      94.82,
      5.2
     ]
    },
    {
     "id": "S30.02",
     "kind": "point",
     "label": "repartition",
     "text": "repartition بتعيد توزيع البيانات عشوائيًا عشان نزوّد أو نقلّل الـpartitions ونوازن بينها، وده بينقل البيانات كلها على الشبكة.",
     "audio": "audio/S30-02.mp3",
     "dur": 8.88,
     "off": 1006.68,
     "rect": [
      2.477,
      23.2,
      94.82,
      13.2
     ]
    },
    {
     "id": "S30.03",
     "kind": "point",
     "label": "repartitionAndSortWithinPartitions",
     "text": "repartitionAndSortWithinPartitions بتقسّم بالطريقة المحدّدة وترتّب السجلات بالمفتاح جوه كل partition. دمج الترتيب جوه الـshuffle أكفأ من خطوتين منفصلتين.",
     "audio": "audio/S30-03.mp3",
     "dur": 12.4,
     "off": 1015.56,
     "rect": [
      2.477,
      36.4,
      94.82,
      17.6
     ]
    }
   ]
  },
  {
   "page": 32,
   "srcPage": 31,
   "title": "Actions and Results",
   "label": "Actions and Results",
   "note": "",
   "rail": "31",
   "image": "slides/slide-032.webp",
   "plate": "slides/plate-032.webp",
   "segments": [
    {
     "id": "S31.00",
     "kind": "title",
     "label": "Actions and Results",
     "text": "ننتقل للactions اللي بتحسب أو تحفظ نتيجة.",
     "audio": "audio/S31-00.mp3",
     "dur": 3.88,
     "off": 1027.96,
     "rect": [
      42.64,
      5.6,
      14.78,
      8.84
     ]
    },
    {
     "id": "S31.01",
     "kind": "point",
     "label": "Action and meaning",
     "text": "كل صف بيوضّح action ومعناها.",
     "audio": "audio/S31-01.mp3",
     "dur": 2.8,
     "off": 1031.84,
     "rect": [
      2.48,
      15.2,
      94.82,
      5.25
     ]
    },
    {
     "id": "S31.02",
     "kind": "point",
     "label": "reduce",
     "text": "reduce بتجمّع العناصر بدالة تاخد اتنين وترجّع واحد. لازم التبديل وتغيير التجميع ما يغيّروش النتيجة عشان التنفيذ المتوازي يبقى صحيح.",
     "audio": "audio/S31-02.mp3",
     "dur": 11.6,
     "off": 1034.64,
     "rect": [
      2.477,
      20.4,
      94.82,
      13.6
     ]
    },
    {
     "id": "S31.03",
     "kind": "point",
     "label": "collect",
     "text": "collect بترجّع كل العناصر في مصفوفة عند driver، فبتناسب نتيجة صغيرة كفاية بعد فلتر مثلًا.",
     "audio": "audio/S31-03.mp3",
     "dur": 7.04,
     "off": 1046.24,
     "rect": [
      2.477,
      34.0,
      94.82,
      13.6
     ]
    },
    {
     "id": "S31.04",
     "kind": "point",
     "label": "count",
     "text": "count بترجّع عدد العناصر.",
     "audio": "audio/S31-04.mp3",
     "dur": 2.72,
     "off": 1053.28,
     "rect": [
      2.477,
      47.6,
      94.82,
      5.2
     ]
    },
    {
     "id": "S31.05",
     "kind": "point",
     "label": "first",
     "text": "first بتجيب أول عنصر، زي طلب عنصر واحد بـtake.",
     "audio": "audio/S31-05.mp3",
     "dur": 3.96,
     "off": 1056.0,
     "rect": [
      2.477,
      52.8,
      94.82,
      5.6
     ]
    },
    {
     "id": "S31.06",
     "kind": "point",
     "label": "take",
     "text": "take بترجّع مصفوفة فيها أول عدد نطلبه من العناصر.",
     "audio": "audio/S31-06.mp3",
     "dur": 4.84,
     "off": 1059.96,
     "rect": [
      2.477,
      58.4,
      94.82,
      5.2
     ]
    },
    {
     "id": "S31.07",
     "kind": "point",
     "label": "takeSample",
     "text": "takeSample بتجيب عيّنة عشوائية بعدد محدّد مع أو من غير إرجاع، وممكن نختار بذرة العشوائية.",
     "audio": "audio/S31-07.mp3",
     "dur": 7.56,
     "off": 1064.8,
     "rect": [
      2.477,
      63.6,
      94.82,
      9.6
     ]
    },
    {
     "id": "S31.08",
     "kind": "point",
     "label": "takeOrdered",
     "text": "takeOrdered بترجّع أول عدد من العناصر حسب الترتيب الطبيعي أو مقارنة إحنا محدّدينها.",
     "audio": "audio/S31-08.mp3",
     "dur": 7.44,
     "off": 1072.36,
     "rect": [
      2.48,
      73.2,
      94.82,
      8.82
     ]
    },
    {
     "id": "S31.09",
     "kind": "point",
     "label": "saveAsTextFile",
     "text": "saveAsTextFile بتحوّل كل عنصر لسطر باستخدام toString، وبتكتب ملف أو أكتر في مجلّد محلي أو HDFS أو أي نظام بيدعمه Hadoop.",
     "audio": "audio/S31-09.mp3",
     "dur": 10.52,
     "off": 1079.8,
     "rect": [
      2.477,
      82.0,
      94.82,
      13.6
     ]
    }
   ]
  },
  {
   "page": 33,
   "srcPage": 32,
   "title": "Saving and Counting by Key",
   "label": "Saving and Counting by Key",
   "note": "",
   "rail": "32",
   "image": "slides/slide-033.webp",
   "plate": "slides/plate-033.webp",
   "segments": [
    {
     "id": "S32.00",
     "kind": "title",
     "label": "Saving and Counting by Key",
     "text": "نكمّل بـactions الحفظ والعدّ والتعامل مع العناصر.",
     "audio": "audio/S32-00.mp3",
     "dur": 4.44,
     "off": 1090.32,
     "rect": [
      42.64,
      5.6,
      14.78,
      8.84
     ]
    },
    {
     "id": "S32.01",
     "kind": "point",
     "label": "Action and meaning",
     "text": "كل اسم قدّامه طريقة استخدامه.",
     "audio": "audio/S32-01.mp3",
     "dur": 2.84,
     "off": 1094.76,
     "rect": [
      2.7,
      18.8,
      94.82,
      5.2
     ]
    },
    {
     "id": "S32.02",
     "kind": "point",
     "label": "saveAsSequenceFile",
     "text": "saveAsSequenceFile بتكتب أزواج المفاتيح والقيم بصيغة Hadoop في المسار المختار. الأنواع لازم تدعم Writable، وفي Scala ينفع كمان التحويل الضمني لأنواع زي Int وDouble وString.",
     "audio": "audio/S32-02.mp3",
     "dur": 14.08,
     "off": 1097.6,
     "rect": [
      2.7,
      24.0,
      94.82,
      21.34
     ]
    },
    {
     "id": "S32.03",
     "kind": "point",
     "label": "saveAsObjectFile",
     "text": "saveAsObjectFile بتحفظ الكائنات بتحويل Java، ونقدر نحمّلها تاني بدالة objectFile من SparkContext.",
     "audio": "audio/S32-03.mp3",
     "dur": 8.64,
     "off": 1111.68,
     "rect": [
      2.703,
      45.2,
      94.82,
      10.0
     ]
    },
    {
     "id": "S32.04",
     "kind": "point",
     "label": "countByKey",
     "text": "countByKey بتشتغل على أزواج المفتاح والقيمة، وبترجّع HashMap فيها كل مفتاح وعدد مرات ظهوره.",
     "audio": "audio/S32-04.mp3",
     "dur": 8.04,
     "off": 1120.32,
     "rect": [
      2.703,
      55.2,
      94.82,
      9.2
     ]
    },
    {
     "id": "S32.05",
     "kind": "point",
     "label": "foreach",
     "text": "foreach بتنفّذ دالة لكل عنصر، زي تحديث accumulator أو التعامل مع تخزين خارجي. تعديل متغيّرات خارج الدالة غير الـaccumulators ممكن يدي سلوك غير محدّد، والرابط بيشرح closures.",
     "audio": "audio/S32-05.mp3",
     "dur": 15.84,
     "off": 1128.36,
     "rect": [
      2.703,
      64.4,
      94.82,
      21.2
     ]
    }
   ]
  },
  {
   "page": 34,
   "srcPage": 34,
   "title": "المحرّك: ليه Spark سريعة؟",
   "label": "المحرّك: ليه Spark سريعة؟",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-034.webp",
   "plate": "slides/slide-034.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "المحرّك: ليه Spark سريعة؟",
     "text": "خلاصة المحاضرة في أربع حاجات. الأولى إن Spark منصّة حوسبة على مجموعة أجهزة، مصمّمة للسرعة وللاستخدامات المختلفة. والتانية إن السرعة مصدرها الحساب في الذاكرة وكفاءة تنفيذ الشغل المعقّد، فبتفرق بين إنك تستكشف البيانات وتتفاعل معاها في نفس الجلسة وبين إنك تستنى. والتالتة إن العمومية جاية من إن نظام واحد بيغطي batch applications وiterative algorithms وinteractive queries وstreaming، بدل ما تجمّع أدوات منفصلة وتديرها لوحدك. والرابعة إن المنظومة موحّدة: Spark Core في النص، وتحته standalone scheduler أو YARN أو Mesos لإدارة الموارد، وفوقه Spark SQL وSpark Streaming وMLlib وGraphX مبنيين على نفس المحرّك، فالمكتبة اللي فوق بتستفيد من تحسينات المحرّك، والـAPI واحدة. وSpark بتشتغل على مجموعة Hadoop وبتوصل لمصادر البيانات المتاحة ليه زي HDFS وCassandra.",
     "audio": "audio/R1.mp3",
     "dur": 56.24,
     "off": 1144.2,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 35,
   "srcPage": 35,
   "title": "الـRDD: الوحدة الأساسية",
   "label": "الـRDD: الوحدة الأساسية",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-035.webp",
   "plate": "slides/slide-035.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "الـRDD: الوحدة الأساسية",
     "text": "والوحدة الأساسية اللي كل حاجة بتتبني عليها هي الـRDD، يعني resilient distributed datasets. هي مجموعة عناصر موزّعة على عُقد المجموعة، ومتقسّمة partitions، وكل partition ليها مهمة واحدة تعالجها، والتوزيع ده هو اللي بيخلّي الشغل متوازي. والـRDD ثابتة، يعني مابتتغيّرش بعد ما تتعمل: أي transformation بتطلّع RDD جديد وبتسيب الأصل مكانه. وكل RDD جديد بيفضل متّصل بالأصل في lineage graph، وده اللي بيخلّي Spark تقدر تعيد حساب أي جزء ضاع بدل ما تبدأ من الأول. والتنفيذ بيتأجّل: الـtransformations بتتقيّم وقت الحاجة، ومفيش شغل فعلي غير لما تقابل action، فبتتجمع الخطّة كلها وتتنفّذ مرة واحدة.",
     "audio": "audio/R2.mp3",
     "dur": 45.4,
     "off": 1200.44,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 36,
   "srcPage": 36,
   "title": "narrow وwide: مين بينقل البيانات؟",
   "label": "narrow وwide: مين بينقل البيانات؟",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-036.webp",
   "plate": "slides/slide-036.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "narrow وwide: مين بينقل البيانات؟",
     "text": "والـtransformations نوعين. الـnarrow transformation كل partition من الناتج بتحتاج partition واحد من الأصل، زي map وfilter وflatMap وmapPartitions وsample وunion، فمفيش نقل بيانات بين الـpartitions. والـwide transformation بتحتاج بيانات من partitions كتير عشان تحسب partition واحد، زي groupByKey وreduceByKey وjoin وdistinct، فبتنقل البيانات على الشبكة وتعيد توزيعها، وعشان كده اسمها كمان shuffle transformation. والقاعدة العملية: الـshuffle هو اللي بيكلّف، فلو الهدف مجموع أو متوسّط لمفتاح، reduceByKey أو aggregateByKey أكفأ من groupByKey.",
     "audio": "audio/R3.mp3",
     "dur": 41.28,
     "off": 1245.84,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 37,
   "srcPage": 37,
   "title": "الـAPI: transformations وactions",
   "label": "الـAPI: transformations وactions",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-037.webp",
   "plate": "slides/slide-037.webp",
   "segments": [
    {
     "id": "R4",
     "kind": "narration",
     "label": "الـAPI: transformations وactions",
     "text": "والـAPI كلها بتدور على نوعين. الـtransformations بتبني خطّة وترجّع RDD جديد: map وfilter وflatMap وmapPartitions وsample وunion وintersection وdistinct، وللتجميع والمفاتيح groupByKey وreduceByKey وaggregateByKey وsortByKey وjoin وcogroup، وللتقسيم repartition وcoalesce وrepartitionAndSortWithinPartitions. والـactions هي اللي بتنفّذ وترجّع نتيجة لبرنامج الـdriver أو تحفظها: reduce وcollect وcount وfirst وtake وtakeSample وtakeOrdered وcountByKey، وللحفظ saveAsTextFile وsaveAsSequenceFile وsaveAsObjectFile، وforeach لكل عنصر. وفاكر: من غير action مفيش تنفيذ، والـcollect بترجّع كل العناصر للـdriver فبتناسب نتيجة صغيرة بعد فلتر، وtake وtakeOrdered أنسب لما النتيجة تبقى كبيرة.",
     "audio": "audio/R4.mp3",
     "dur": 53.68,
     "off": 1287.12,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 38,
   "srcPage": 38,
   "title": "خريطة Tom White",
   "label": "خريطة Tom White",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-038.webp",
   "plate": "slides/slide-038.webp",
   "segments": [
    {
     "id": "R5",
     "kind": "narration",
     "label": "خريطة Tom White",
     "text": "وعلى خريطة الكتاب، المحاضرة دي جوه Part IV، جزء Related Projects، عند فصل Spark، بعد محاضرة Hive اللي فتحت الموضوع. وكل اللي جوه Part IV أدوات بتشتغل فوق نفس الطبقة: Data Formats وIngestion وProcessing وStorage وCoordination، وجنب Spark فيهم Pig وHive وHBase. وخلاصة المحاضرة في سطر: Spark بتخلي الحساب على البيانات الموزّعة أسرع لأنه بيفضل في الذاكرة، والـRDD هي الوحدة اللي بتوصف البيانات دي وتوزيعها، والـtransformations بتبني الخطّة والـactions بتنفّذها.",
     "audio": "audio/R5.mp3",
     "dur": 35.0,
     "off": 1340.8,
     "rect": null
    }
   ],
   "auth": "summary"
  }
 ],
 "totalDur": 1375.8
}
window.CH1_MANIFEST ={
 "version": 4,
 "title": "Big Data Technologies (IS 365) - Lecture 2",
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
   "title": "Big Data and Processing Models"
  },
  {
   "page": 14,
   "title": "MapReduce and Relational Databases"
  },
  {
   "page": 19,
   "title": "Hadoop and Grid Computing"
  },
  {
   "page": 23,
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
     "text": "هنكمّل في مادة تكنولوجيا البيانات الضخمة، آي إس تلتمية خمسة وستين.",
     "audio": "audio/S01-00.mp3",
     "dur": 5.08,
     "off": 0.0,
     "rect": [
      21.67,
      33.56,
      56.92,
      18.22
     ]
    },
    {
     "id": "S01.01",
     "kind": "point",
     "label": "Lecture 2",
     "text": "دي المحاضرة التانية.",
     "audio": "audio/S01-01.mp3",
     "dur": 1.92,
     "off": 5.08,
     "rect": [
      41.5,
      58.44,
      17.08,
      5.11
     ]
    },
    {
     "id": "S01.02",
     "kind": "point",
     "label": "Introduction to Big Data",
     "text": "هناخد مقدمة عن الـbig data وطرق معالجتها.",
     "audio": "audio/S01-02.mp3",
     "dur": 4.36,
     "off": 7.0,
     "rect": [
      28.42,
      66.78,
      43.17,
      6.33
     ]
    },
    {
     "id": "S01.03",
     "kind": "note",
     "label": "Dr. Wael Abbas and academic year",
     "text": "المحاضرة للعام الدراسي ألفين ستة وعشرين، ألفين سبعة وعشرين.",
     "audio": "audio/S01-03.mp3",
     "dur": 4.92,
     "off": 11.36,
     "rect": [
      42.42,
      86.33,
      16.08,
      7.56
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
     "text": "المحاضرة دي مقدمة عن الـbig data نفسها. هنمشي على تلات محطات. الأولى: يعني إيه big data، والأبعاد التلاتة volume، velocity، variety، والقيمة التجارية اللي بتطلع منها، وبعدها نماذج المعالجة: batch، stream، interactive، iterative، والمحركات اللي بتعمل كل واحدة زي MapReduce، Spark، Flink، وبعدها YARN اللي سمح لكل النماذج دي تشتغل على نفس المجموعة. التانية: المقارنة بين MapReduce وقواعد البيانات العلائقية، من ناحية الحجم ونمط القراية والكتابة وخصائص الـACID، وكذلك الـschema، وإمتى كل واحد يبقى أنسب. والتالتة: Hadoop مقابل الحوسبة الشبكية وعالية الأداء، يعني إيه data locality، وكذلك الـpartial failure، وإزاي MapReduce بيعيد تشغيل المهام لوحدها. الفكرة اللي بتجمع المحاضرة إن Hadoop مش أداة واحدة، هو مجموعة نماذج معالجة بتشتغل على نفس البيانات.",
     "audio": "audio/I01.mp3",
     "dur": 57.72,
     "off": 16.28,
     "rect": null
    }
   ],
   "auth": "intro"
  },
  {
   "page": 3,
   "srcPage": 2,
   "title": "The Three Dimensions",
   "label": "The Three Dimensions",
   "note": "",
   "rail": "2",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "The Three Dimensions",
     "text": "الدائرة دي بتورّينا كل بُعد من أبعاد الـbig data بيتغيّر إزاي.",
     "audio": "audio/S02-00.mp3",
     "dur": 5.36,
     "off": 74.0,
     "rect": [
      35.33,
      8.78,
      29.36,
      8.4
     ]
    },
    {
     "id": "S02.01",
     "kind": "point",
     "label": "Variety of sources",
     "text": "على الشمال الـvariety، بننتقل من بيانات structured لبيانات بتجمع structured مع غير structured.",
     "audio": "audio/S02-01.mp3",
     "dur": 7.64,
     "off": 79.36,
     "rect": [
      14,
      30,
      24,
      58
     ]
    },
    {
     "id": "S02.02",
     "kind": "point",
     "label": "Velocity of data",
     "text": "وعلى اليمين الـvelocity، بدل ما نستنى batch كاملة ممكن البيانات توصل كـstream مستمر.",
     "audio": "audio/S02-02.mp3",
     "dur": 7.24,
     "off": 87.0,
     "rect": [
      62,
      30,
      24,
      58
     ]
    },
    {
     "id": "S02.03",
     "kind": "point",
     "label": "Volume of data",
     "text": "وتحت الـvolume، السهم بياخدنا من قياس بالـterabytes لأحجام أكبر بكتير بالـpetabytes.",
     "audio": "audio/S02-03.mp3",
     "dur": 7.0,
     "off": 94.24,
     "rect": [
      36,
      56,
      28,
      34
     ]
    }
   ]
  },
  {
   "page": 4,
   "srcPage": 3,
   "title": "Business Value of Big Data",
   "label": "Business Value of Big Data",
   "note": "",
   "rail": "3",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "Business Value of Big Data",
     "text": "إيه علاقة كل ده بالقيمة اللي المؤسسات عايزة تطلعها من البيانات؟",
     "audio": "audio/S03-00.mp3",
     "dur": 5.16,
     "off": 101.24,
     "rect": [
      34.65,
      7.96,
      29.35,
      8.4
     ]
    },
    {
     "id": "S03.01",
     "kind": "point",
     "label": "Scale and business opportunities",
     "text": "حجم البيانات وتوزيعها وتنوّعها وتوقيت وصولها ممكن يخلّونا نحتاج بنية تقنية وتحليلات جديدة عشان نكتشف فرص تفيد الشغل.",
     "audio": "audio/S03-01.mp3",
     "dur": 10.56,
     "off": 106.4,
     "rect": [
      5.75,
      18.94,
      88.0,
      18.61
     ]
    },
    {
     "id": "S03.02",
     "kind": "point",
     "label": "New analytical tools",
     "text": "عشان كده المؤسسات بتحتاج طرق جديدة لتنظيم البيانات، وبيئات منفصلة لتجربة التحليلات، وأدوات وأساليب تحليل تناسبها.",
     "audio": "audio/S03-02.mp3",
     "dur": 9.72,
     "off": 116.96,
     "rect": [
      5.75,
      41.5,
      83.58,
      14.17
     ]
    },
    {
     "id": "S03.03",
     "kind": "note",
     "label": "McKinsey Global Institute",
     "text": "التعريف راجع لتقرير McKinsey Global Institute عن الـbig data والابتكار والمنافسة والإنتاجية سنة ألفين وحداشر.",
     "audio": "audio/S03-03.mp3",
     "dur": 8.52,
     "off": 126.68,
     "rect": [
      8.25,
      83.77,
      85.08,
      8.79
     ]
    }
   ]
  },
  {
   "page": 5,
   "srcPage": 4,
   "title": "MapReduce vs Spark vs Flink",
   "label": "MapReduce vs Spark vs Flink",
   "note": "",
   "rail": "4",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "MapReduce vs Spark vs Flink",
     "text": "نقارن بين تلات engines: MapReduce، Spark، Flink، من ناحية شكل التنفيذ ونوع التحليل.",
     "audio": "audio/S04-00.mp3",
     "dur": 7.92,
     "off": 135.2,
     "rect": [
      7.39,
      5.63,
      71.7,
      9.16
     ]
    },
    {
     "id": "S04.01",
     "kind": "point",
     "label": "Processing engines",
     "text": "عندنا MapReduce ثم Spark ثم Flink بالترتيب.",
     "audio": "audio/S04-01.mp3",
     "dur": 5.08,
     "off": 143.12,
     "rect": [
      5.0,
      15.33,
      88.0,
      7.67
     ]
    },
    {
     "id": "S04.02",
     "kind": "point",
     "label": "Batch execution",
     "text": "التلاتة بيدعموا الـbatch processing، يعني نشتغل على مجموعة بيانات محددة.",
     "audio": "audio/S04-02.mp3",
     "dur": 6.04,
     "off": 148.2,
     "rect": [
      5,
      23.2,
      88,
      7.7
     ]
    },
    {
     "id": "S04.03",
     "kind": "point",
     "label": "Stream processing",
     "text": "في الـstream processing الجدول بيميّز بين Spark القريب من الزمن الحقيقي، أما Flink فبيشتغل في الزمن الحقيقي.",
     "audio": "audio/S04-03.mp3",
     "dur": 8.64,
     "off": 154.24,
     "rect": [
      5,
      30.9,
      88,
      14.1
     ]
    },
    {
     "id": "S04.04",
     "kind": "point",
     "label": "Interactive analysis",
     "text": "الـinteractive analysis محتاج نتايج سريعة، وده مدعوم في Spark، وكمان Flink، أما MapReduce فمش بيدعمه بالشكل ده.",
     "audio": "audio/S04-04.mp3",
     "dur": 8.16,
     "off": 162.88,
     "rect": [
      5,
      45.0,
      88,
      21.9
     ]
    },
    {
     "id": "S04.05",
     "kind": "point",
     "label": "Iterative processing",
     "text": "ولو الحساب بيتكرر على البيانات، MapReduce مش مناسب، Spark مناسب للتكرار، Flink عنده دعم أصلي ليه.",
     "audio": "audio/S04-05.mp3",
     "dur": 8.84,
     "off": 171.04,
     "rect": [
      5,
      67.0,
      88,
      21.9
     ]
    }
   ]
  },
  {
   "page": 6,
   "srcPage": 5,
   "title": "Interactive SQL",
   "label": "Interactive SQL",
   "note": "",
   "rail": "5",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "Interactive SQL",
     "text": "فيه أكتر من أسلوب معالجة نقدر نستخدمه مع Hadoop.",
     "audio": "audio/S05-00.mp3",
     "dur": 3.92,
     "off": 179.88,
     "rect": [
      10.93,
      7.96,
      76.82,
      8.4
     ]
    },
    {
     "id": "S05.01",
     "kind": "point",
     "label": "Processing alternatives",
     "text": "في السنين الأخيرة ظهرت طرق كتير، وكل طريقة بتعالج احتياج مختلف.",
     "audio": "audio/S05-01.mp3",
     "dur": 7.04,
     "off": 183.8,
     "rect": [
      5.58,
      20.11,
      87.67,
      12.11
     ]
    },
    {
     "id": "S05.02",
     "kind": "point",
     "label": "Interactive SQL queries",
     "text": "أول مثال: استعلامات SQL تفاعلية.",
     "audio": "audio/S05-02.mp3",
     "dur": 3.8,
     "off": 190.84,
     "rect": [
      5.81,
      36.82,
      31.35,
      6.81
     ]
    },
    {
     "id": "S05.03",
     "kind": "example",
     "label": "Impala and Hive on Tez",
     "text": "عشان نقلّل وقت انتظار الـquery، ممكن نستخدم engine موزّع بخدمات شغالة طول الوقت زي Impala، أو نعيد استخدام الـcontainers زي Hive مع Tez.",
     "audio": "audio/S05-03.mp3",
     "dur": 10.76,
     "off": 194.64,
     "rect": [
      5.67,
      46.33,
      87.33,
      19.44
     ]
    },
    {
     "id": "S05.04",
     "kind": "point",
     "label": "Faster query responses",
     "text": "كده نقدر نوصل لرد سريع حتى مع زيادة حجم البيانات، ونستخدم أدوات وطرق تحليل جديدة.",
     "audio": "audio/S05-04.mp3",
     "dur": 7.08,
     "off": 205.4,
     "rect": [
      5.67,
      68.44,
      80.08,
      12.0
     ]
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 6,
   "title": "Iterative Processing",
   "label": "Iterative Processing",
   "note": "",
   "rail": "6",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "Iterative Processing",
     "text": "إيه اللي يحصل لو نفس الحساب محتاج يتعاد كذا مرة؟",
     "audio": "audio/S06-00.mp3",
     "dur": 4.36,
     "off": 212.48,
     "rect": [
      10.93,
      7.96,
      76.82,
      8.4
     ]
    },
    {
     "id": "S06.01",
     "kind": "point",
     "label": "Repeated computation",
     "text": "ده اسمه iterative processing.",
     "audio": "audio/S06-01.mp3",
     "dur": 2.44,
     "off": 216.84,
     "rect": [
      5.81,
      19.39,
      37.1,
      6.83
     ]
    },
    {
     "id": "S06.02",
     "kind": "example",
     "label": "Keeping intermediate data in memory",
     "text": "خوارزميات كتير في الـmachine learning بتشتغل في دورات، فالاحتفاظ بالنتايج الوسيطة في الذاكرة أوفر من قرايتها من القرص كل مرة.",
     "audio": "audio/S06-02.mp3",
     "dur": 9.04,
     "off": 219.28,
     "rect": [
      5.67,
      28.17,
      86.67,
      20.28
     ]
    },
    {
     "id": "S06.03",
     "kind": "point",
     "label": "Spark and iterative exploration",
     "text": "تصميم MapReduce ما بيسهّلش ده، لكن في Spark نقدر نحتفظ بالبيانات في الذاكرة ونستكشفها بحسابات متتابعة.",
     "audio": "audio/S06-03.mp3",
     "dur": 8.68,
     "off": 228.32,
     "rect": [
      5.67,
      51.0,
      85.0,
      19.44
     ]
    }
   ]
  },
  {
   "page": 8,
   "srcPage": 7,
   "title": "Streaming and Search",
   "label": "Streaming and Search",
   "note": "",
   "rail": "7",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "Streaming and Search",
     "text": "فيه استخدامين كمان لـHadoop: معالجة الـstreams والبحث.",
     "audio": "audio/S07-00.mp3",
     "dur": 4.24,
     "off": 237.0,
     "rect": [
      10.93,
      4.92,
      76.82,
      8.4
     ]
    },
    {
     "id": "S07.01",
     "kind": "point",
     "label": "Stream processing",
     "text": "نبدأ بالبيانات اللي بتوصل باستمرار.",
     "audio": "audio/S07-01.mp3",
     "dur": 2.96,
     "off": 241.24,
     "rect": [
      5.75,
      14.8,
      28.42,
      5.65
     ]
    },
    {
     "id": "S07.02",
     "kind": "example",
     "label": "Storm, Spark Streaming and Samza",
     "text": "أنظمة زي Storm، Spark Streaming، Samza بتوزع الحساب على stream مالوش نهاية محددة، وتبعت الناتج لتخزين Hadoop أو نظام خارجي.",
     "audio": "audio/S07-02.mp3",
     "dur": 10.16,
     "off": 244.2,
     "rect": [
      5.58,
      23.11,
      87.69,
      19.44
     ]
    },
    {
     "id": "S07.03",
     "kind": "point",
     "label": "Search",
     "text": "والاستخدام التاني هو البحث.",
     "audio": "audio/S07-03.mp3",
     "dur": 2.76,
     "off": 254.36,
     "rect": [
      5.75,
      45.22,
      13.5,
      5.56
     ]
    },
    {
     "id": "S07.04",
     "kind": "example",
     "label": "Solr indexing",
     "text": "Solr ممكن يشتغل على مجموعة أجهزة Hadoop، ويفهرس الـdocuments وهي بتتضاف لنظام الملفات الموزّع.",
     "audio": "audio/S07-04.mp3",
     "dur": 7.2,
     "off": 257.12,
     "rect": [
      5.67,
      54.33,
      81.42,
      12.11
     ]
    },
    {
     "id": "S07.05",
     "kind": "point",
     "label": "Queries against indexes",
     "text": "وبيجاوب على استعلامات البحث من الـindexes المخزنة هناك، ومن أدوات information retrieval كمان زي Lucene.",
     "audio": "audio/S07-05.mp3",
     "dur": 8.44,
     "off": 264.32,
     "rect": [
      5.67,
      69.11,
      75.42,
      11.99
     ]
    }
   ]
  },
  {
   "page": 9,
   "srcPage": 8,
   "title": "Why Study MapReduce?",
   "label": "Why Study MapReduce?",
   "note": "",
   "rail": "8",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "Why Study MapReduce",
     "text": "مع وجود كل البدائل دي، ليه لسه بندرس MapReduce؟",
     "audio": "audio/S08-00.mp3",
     "dur": 3.84,
     "off": 272.76,
     "rect": [
      9.0,
      4.97,
      80.58,
      8.4
     ]
    },
    {
     "id": "S08.01",
     "kind": "point",
     "label": "Batch workloads",
     "text": "لسه ليه دور مهم لما يكون المطلوب معالجة البيانات على دفعات.",
     "audio": "audio/S08-01.mp3",
     "dur": 5.16,
     "off": 276.6,
     "rect": [
      2.17,
      17.78,
      93.92,
      11.67
     ]
    },
    {
     "id": "S08.02",
     "kind": "point",
     "label": "Reusable input concepts",
     "text": "وفيه مفاهيم هتقابلنا في طرق تانية برضه، زي تحديد شكل المدخلات وتقسيم مجموعة البيانات لأجزاء نقدر نعالجها.",
     "audio": "audio/S08-02.mp3",
     "dur": 8.44,
     "off": 281.76,
     "rect": [
      2.17,
      31.56,
      93.92,
      18.44
     ]
    }
   ]
  },
  {
   "page": 10,
   "srcPage": 9,
   "title": "MapReduce Engine",
   "label": "MapReduce Engine",
   "note": "",
   "rail": "9",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "MapReduce Engine",
     "text": "خلينا نحدد نوع الشغل اللي يناسب MapReduce engine.",
     "audio": "audio/S09-00.mp3",
     "dur": 4.6,
     "off": 290.2,
     "rect": [
      27.32,
      4.97,
      44.0,
      8.4
     ]
    },
    {
     "id": "S09.01",
     "kind": "point",
     "label": "Batch query latency",
     "text": "MapReduce بيشتغل على دفعات، وأغلب الـqueries بتاخد دقايق أو أكتر، فأنسب استخدام ليه شغل يخلص في الخلفية من غير شخص مستني رد خلال ثواني.",
     "audio": "audio/S09-01.mp3",
     "dur": 11.36,
     "off": 294.8,
     "rect": [
      2.17,
      17.38,
      94.08,
      35.96
     ]
    },
    {
     "id": "S09.02",
     "kind": "note",
     "label": "The wider Hadoop ecosystem",
     "text": "وكلمة Hadoop ساعات بنقصد بيها مجموعة مشاريع كاملة للحوسبة الموزعة ومعالجة البيانات الكبيرة، أوسع من HDFS، MapReduce، لوحدهم.",
     "audio": "audio/S09-02.mp3",
     "dur": 10.24,
     "off": 306.16,
     "rect": [
      2.37,
      56.01,
      93.97,
      20.21
     ]
    }
   ]
  },
  {
   "page": 11,
   "srcPage": 10,
   "title": "Stream Processing",
   "label": "Stream Processing",
   "note": "",
   "rail": "10",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "Stream Processing",
     "text": "في الـstream processing بنحدّث النتيجة مع كل بيانات جديدة.",
     "audio": "audio/S10-00.mp3",
     "dur": 4.2,
     "off": 316.4,
     "rect": [
      26.0,
      2.99,
      41.5,
      8.4
     ]
    },
    {
     "id": "S10.01",
     "kind": "point",
     "label": "Unbounded events",
     "text": "المدخلات مش مجموعة مقفولة، هي events بتوصل للنظام من غير نهاية محددة.",
     "audio": "audio/S10-01.mp3",
     "dur": 7.32,
     "off": 320.6,
     "rect": [
      1.42,
      12.67,
      95.5,
      12.11
     ]
    },
    {
     "id": "S10.02",
     "kind": "example",
     "label": "Transactions, clicks and sensors",
     "text": "زي معاملات بطاقات الائتمان، أو الـclicks على موقع، أو قراءات حساسات الـIoT. إمتى نحتاج الأسلوب ده؟",
     "audio": "audio/S10-02.mp3",
     "dur": 8.76,
     "off": 327.92,
     "rect": [
      1.42,
      27.37,
      94.67,
      19.41
     ]
    },
    {
     "id": "S10.03",
     "kind": "point",
     "label": "Low response time",
     "text": "أول حاجة لو لازم نرد بسرعة في دقايق أو ثواني أو أجزاء من الثانية، بنحتاج نظام يحتفظ بحالة الحساب في الذاكرة عشان يوصل للأداء المطلوب.",
     "audio": "audio/S10-03.mp3",
     "dur": 10.88,
     "off": 336.68,
     "rect": [
      1.53,
      49.33,
      95.63,
      26.78
     ]
    },
    {
     "id": "S10.04",
     "kind": "point",
     "label": "Incremental computation",
     "text": "وتاني حاجة بنحدّث الحساب بالجزء الجديد، وده ممكن يبقى أوفر من إعادة تشغيل job كامل على دفعات كل مرة.",
     "audio": "audio/S10-04.mp3",
     "dur": 7.72,
     "off": 347.56,
     "rect": [
      1.42,
      78.67,
      89.08,
      19.44
     ]
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 11,
   "title": "YARN",
   "label": "YARN",
   "note": "",
   "rail": "11",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "YARN",
     "text": "إيه اللي سمح لطرق معالجة مختلفة تشتغل على Hadoop؟",
     "audio": "audio/S11-00.mp3",
     "dur": 4.24,
     "off": 355.28,
     "rect": [
      42.83,
      4.97,
      12.83,
      8.4
     ]
    },
    {
     "id": "S11.01",
     "kind": "point",
     "label": "Shared resource management",
     "text": "مع Hadoop 2 ظهر YARN، والاسم اختصار لـYet Another Resource Negotiator.",
     "audio": "audio/S11-01.mp3",
     "dur": 6.32,
     "off": 359.52,
     "rect": [
      2.33,
      17.35,
      93.83,
      20.31
     ]
    },
    {
     "id": "S11.02",
     "kind": "point",
     "label": "Running multiple engines",
     "text": "ده نظام لإدارة موارد مجموعة الأجهزة، بيسمح لبرامج موزعة مختلفة إنها تشتغل على البيانات المخزنة في مجموعة Hadoop.",
     "audio": "audio/S11-02.mp3",
     "dur": 9.04,
     "off": 365.84,
     "rect": [
      5.92,
      40.22,
      90.17,
      12.11
     ]
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 12,
   "title": "Hadoop Layers",
   "label": "Hadoop Layers",
   "note": "",
   "rail": "12",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "Hadoop Layers",
     "text": "الرسم بيوضح مكان YARN بين التطبيقات والتخزين.",
     "audio": "audio/S12-00.mp3",
     "dur": 4.16,
     "off": 374.88,
     "rect": [
      36.75,
      5.96,
      12.78,
      8.4
     ]
    },
    {
     "id": "S12.01",
     "kind": "point",
     "label": "Application layer",
     "text": "فوق طبقة التطبيقات، وتقدر تشغّل عليها MapReduce، أو Spark، أو Tez، أو غيرهم.",
     "audio": "audio/S12-01.mp3",
     "dur": 7.16,
     "off": 379.04,
     "rect": [
      14,
      27,
      84,
      15
     ]
    },
    {
     "id": "S12.02",
     "kind": "point",
     "label": "Compute layer",
     "text": "في النص YARN هو الطبقة المشتركة اللي بتنظم موارد تشغيل الحسابات.",
     "audio": "audio/S12-02.mp3",
     "dur": 5.96,
     "off": 386.2,
     "rect": [
      14,
      43,
      84,
      13
     ]
    },
    {
     "id": "S12.03",
     "kind": "point",
     "label": "Storage layer",
     "text": "وتحت طبقة التخزين، فيها HDFS، HBase، والتطبيقات المختلفة بتستفيد من نفس الأساس.",
     "audio": "audio/S12-03.mp3",
     "dur": 8.48,
     "off": 392.16,
     "rect": [
      14,
      57,
      84,
      15
     ]
    }
   ]
  },
  {
   "page": 14,
   "srcPage": 13,
   "title": "Database Comparison",
   "label": "Database Comparison",
   "note": "",
   "rail": "13",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "Database Comparison",
     "text": "نقارن بين MapReduce وقواعد البيانات التقليدية.",
     "audio": "audio/S13-00.mp3",
     "dur": 3.92,
     "off": 400.64,
     "rect": [
      9.37,
      4.97,
      79.89,
      8.4
     ]
    },
    {
     "id": "S13.01",
     "kind": "point",
     "label": "RDBMS and MapReduce",
     "text": "الجدول حاطط الـRDBMS على الشمال، أما MapReduce فعلى اليمين.",
     "audio": "audio/S13-01.mp3",
     "dur": 4.92,
     "off": 404.56,
     "rect": [
      4,
      20.5,
      92,
      5.6
     ]
    },
    {
     "id": "S13.02",
     "kind": "point",
     "label": "Data size",
     "text": "في مثال الحجم بنقارن gigabytes في القاعدة التقليدية بـpetabytes في MapReduce.",
     "audio": "audio/S13-02.mp3",
     "dur": 6.56,
     "off": 409.48,
     "rect": [
      4,
      29.5,
      92,
      6.6
     ]
    },
    {
     "id": "S13.03",
     "kind": "point",
     "label": "Interactive and batch processing",
     "text": "القاعدة بتدعم التفاعل والدفعات، أما MapReduce فللدفعات.",
     "audio": "audio/S13-03.mp3",
     "dur": 5.4,
     "off": 416.04,
     "rect": [
      4,
      38.3,
      92,
      6.4
     ]
    },
    {
     "id": "S13.04",
     "kind": "point",
     "label": "Read and write patterns",
     "text": "في القاعدة بنقرا ونكتب كتير، أما النمط هنا فكتابة مرة وقراية مرات كتير.",
     "audio": "audio/S13-04.mp3",
     "dur": 6.56,
     "off": 421.44,
     "rect": [
      4,
      47.5,
      92,
      6.9
     ]
    },
    {
     "id": "S13.05",
     "kind": "point",
     "label": "ACID transactions",
     "text": "القاعدة بتدعم خصائص الـACID transactions، أما MapReduce فنفسه مش بيوفّر نظام معاملات زيها.",
     "audio": "audio/S13-05.mp3",
     "dur": 8.28,
     "off": 428.0,
     "rect": [
      4,
      56.2,
      92,
      5.9
     ]
    },
    {
     "id": "S13.06",
     "kind": "point",
     "label": "Schema timing",
     "text": "بنحدد شكل البيانات وقت الكتابة في القاعدة، وفي MapReduce بنفسّر الشكل وقت القراية.",
     "audio": "audio/S13-06.mp3",
     "dur": 7.2,
     "off": 436.28,
     "rect": [
      4,
      65.2,
      92,
      5.9
     ]
    },
    {
     "id": "S13.07",
     "kind": "point",
     "label": "Integrity guarantees",
     "text": "الجدول بيقارن ضمان سلامة البيانات العالي في القواعد بضمان أقل في نموذج MapReduce.",
     "audio": "audio/S13-07.mp3",
     "dur": 6.96,
     "off": 443.48,
     "rect": [
      4,
      74.0,
      92,
      7.4
     ]
    },
    {
     "id": "S13.08",
     "kind": "point",
     "label": "Scalability",
     "text": "والتوسع في القاعدة موصوف بإنه غير خطي، وفي MapReduce خطي.",
     "audio": "audio/S13-08.mp3",
     "dur": 5.84,
     "off": 450.44,
     "rect": [
      4,
      82.8,
      92,
      6.4
     ]
    }
   ]
  },
  {
   "page": 15,
   "srcPage": 14,
   "title": "Complementary Workloads",
   "label": "Complementary Workloads",
   "note": "",
   "rail": "14",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "Complementary Workloads",
     "text": "إمتى نختار قاعدة بيانات وإمتى نستخدم MapReduce؟",
     "audio": "audio/S14-00.mp3",
     "dur": 3.56,
     "off": 456.28,
     "rect": [
      9.37,
      4.97,
      79.89,
      8.4
     ]
    },
    {
     "id": "S14.01",
     "kind": "point",
     "label": "Complementary tools",
     "text": "في استخدامات كتير كل واحد فيهم بيكمّل التاني.",
     "audio": "audio/S14-01.mp3",
     "dur": 4.16,
     "off": 459.84,
     "rect": [
      2.37,
      17.53,
      87.05,
      14.03
     ]
    },
    {
     "id": "S14.02",
     "kind": "point",
     "label": "Whole-dataset analysis",
     "text": "MapReduce مناسب لو هنحلل كل البيانات دفعة واحدة.",
     "audio": "audio/S14-02.mp3",
     "dur": 4.96,
     "off": 464.0,
     "rect": [
      2.37,
      34.36,
      88.8,
      12.87
     ]
    },
    {
     "id": "S14.03",
     "kind": "point",
     "label": "Indexed access",
     "text": "القاعدة العلائقية بتستفيد من الـindex لو هنجيب أو نعدّل جزء صغير بسرعة.",
     "audio": "audio/S14-03.mp3",
     "dur": 6.04,
     "off": 468.96,
     "rect": [
      2.37,
      50.0,
      91.55,
      20.22
     ]
    },
    {
     "id": "S14.04",
     "kind": "point",
     "label": "Update frequency",
     "text": "فلو البيانات بتتكتب مرة وبنقراها كتير يناسبها MapReduce، ولو بتتحدّث طول الوقت القاعدة العلائقية مناسبة أكتر.",
     "audio": "audio/S14-04.mp3",
     "dur": 9.16,
     "off": 475.0,
     "rect": [
      2.37,
      73.22,
      93.63,
      22.11
     ]
    }
   ]
  },
  {
   "page": 16,
   "srcPage": 15,
   "title": "Structured and Semi-structured Data",
   "label": "Structured and Semi-structured Data",
   "note": "",
   "rail": "15",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "Structured and Semi-structured Data",
     "text": "الحدود بين أنظمة Hadoop وقواعد البيانات بتتقارب إزاي؟",
     "audio": "audio/S15-00.mp3",
     "dur": 4.08,
     "off": 484.16,
     "rect": [
      9.37,
      4.97,
      79.89,
      8.4
     ]
    },
    {
     "id": "S15.01",
     "kind": "point",
     "label": "Convergence of platforms",
     "text": "قواعد البيانات بدأت تستفيد من أفكار Hadoop، وفي المقابل نظم زي Hive بقت تفاعلية أكتر لما استخدمت بدائل لـMapReduce وأضافت indexes ومعاملات.",
     "audio": "audio/S15-01.mp3",
     "dur": 11.28,
     "off": 488.24,
     "rect": [
      2.37,
      14.25,
      92.47,
      27.64
     ]
    },
    {
     "id": "S15.02",
     "kind": "point",
     "label": "Structured data",
     "text": "البيانات المنظمة ليها شكل محدد مسبقًا، زي مستندات XML أو جداول ماشية على schema معروف، ودي مناسبة للقواعد العلائقية.",
     "audio": "audio/S15-02.mp3",
     "dur": 10.96,
     "off": 499.52,
     "rect": [
      2.37,
      44.44,
      91.55,
      20.33
     ]
    },
    {
     "id": "S15.03",
     "kind": "example",
     "label": "Semi-structured spreadsheets",
     "text": "البيانات شبه المنظمة أوسع شوية، ممكن الـschema يبقى مجرد دليل، زي الـspreadsheet اللي ليها rows وخلايا لكن محتوى الخلايا ممكن يختلف.",
     "audio": "audio/S15-03.mp3",
     "dur": 11.16,
     "off": 510.48,
     "rect": [
      5.92,
      67.33,
      89.0,
      32.67
     ]
    }
   ]
  },
  {
   "page": 17,
   "srcPage": 16,
   "title": "Schema on Read and Normalization",
   "label": "Schema on Read and Normalization",
   "note": "",
   "rail": "16",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "Schema on Read and Normalization",
     "text": "طيب لو البيانات مفيش ليها تركيب داخلي ثابت؟",
     "audio": "audio/S16-00.mp3",
     "dur": 3.96,
     "off": 521.64,
     "rect": [
      9.37,
      4.97,
      79.89,
      8.4
     ]
    },
    {
     "id": "S16.01",
     "kind": "example",
     "label": "Text and images",
     "text": "النص العادي والصور أمثلة لبيانات غير منظمة.",
     "audio": "audio/S16-01.mp3",
     "dur": 4.84,
     "off": 525.6,
     "rect": [
      2.33,
      14.22,
      93.83,
      13.0
     ]
    },
    {
     "id": "S16.02",
     "kind": "point",
     "label": "Schema on read",
     "text": "Hadoop بيفسّر البيانات وقت المعالجة، وده اسمه schema on read. بيدّينا مرونة مع البيانات غير المنظمة وشبه المنظمة، والتحميل ممكن يبقى مجرد نسخ ملف.",
     "audio": "audio/S16-02.mp3",
     "dur": 11.4,
     "off": 530.44,
     "rect": [
      5.92,
      29.78,
      90.25,
      26.78
     ]
    },
    {
     "id": "S16.03",
     "kind": "point",
     "label": "Normalization",
     "text": "في القواعد العلائقية بنستخدم الـnormalization عشان نحافظ على سلامة البيانات ونقلل التكرار، بس ساعتها قراية record ممكن تحتاج بيانات من أماكن مختلفة.",
     "audio": "audio/S16-03.mp3",
     "dur": 11.2,
     "off": 541.84,
     "rect": [
      2.33,
      59.21,
      93.83,
      20.35
     ]
    },
    {
     "id": "S16.04",
     "kind": "point",
     "label": "Sequential access",
     "text": "وده بيصعّب الاستفادة من افتراض Hadoop إننا نقدر نقرا ونكتب البيانات بتدفق سريع ومتتابع.",
     "audio": "audio/S16-04.mp3",
     "dur": 6.92,
     "off": 553.04,
     "rect": [
      6.0,
      82.11,
      90.17,
      12.11
     ]
    }
   ]
  },
  {
   "page": 18,
   "srcPage": 17,
   "title": "Logs and Linear Scaling",
   "label": "Logs and Linear Scaling",
   "note": "",
   "rail": "17",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "Logs and Linear Scaling",
     "text": "نشوف مثال للبيانات غير المطبّعة ومعنى الـlinear scaling.",
     "audio": "audio/S17-00.mp3",
     "dur": 4.8,
     "off": 559.96,
     "rect": [
      9.37,
      4.97,
      79.89,
      8.4
     ]
    },
    {
     "id": "S17.01",
     "kind": "example",
     "label": "Repeated hostnames",
     "text": "في سجل web server اسم جهاز العميل ممكن يتكتب بالكامل في كل request حتى لو متكرر، وده من أسباب إن تحليل السجلات مناسب لـHadoop.",
     "audio": "audio/S17-01.mp3",
     "dur": 9.88,
     "off": 564.76,
     "rect": [
      0.67,
      14.22,
      98.83,
      27.67
     ]
    },
    {
     "id": "S17.02",
     "kind": "point",
     "label": "Joining datasets",
     "text": "Hadoop يقدر ينفذ عمليات join بين البيانات، بس استخدامها أقل من القواعد العلائقية.",
     "audio": "audio/S17-02.mp3",
     "dur": 7.24,
     "off": 574.64,
     "rect": [
      4.25,
      44.44,
      95.25,
      12.02
     ]
    },
    {
     "id": "S17.03",
     "kind": "point",
     "label": "Parallel processing",
     "text": "MapReduce بيقسم البيانات لأجزاء، وبيشغّل عمليات زي map، reduce، على أجزاء منفصلة بالتوازي، وده بيساعد على الـlinear scaling.",
     "audio": "audio/S17-03.mp3",
     "dur": 10.4,
     "off": 581.88,
     "rect": [
      0.67,
      59.21,
      98.83,
      20.35
     ]
    },
    {
     "id": "S17.04",
     "kind": "example",
     "label": "Doubling data and hardware",
     "text": "في النموذج ده لو ضاعفنا البيانات الوقت يتضاعف، ولو ضاعفنا الأجهزة كمان نرجع لنفس الوقت تقريبًا. ده مش مضمون عمومًا مع استعلامات SQL.",
     "audio": "audio/S17-04.mp3",
     "dur": 11.28,
     "off": 592.28,
     "rect": [
      4.25,
      82.11,
      95.25,
      17.89
     ]
    }
   ]
  },
  {
   "page": 19,
   "srcPage": 18,
   "title": "Shared Storage",
   "label": "Shared Storage",
   "note": "",
   "rail": "18",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "Shared Storage",
     "text": "نقارن Hadoop بالـgrid computing، وكمان بالـhigh-performance computing.",
     "audio": "audio/S18-00.mp3",
     "dur": 4.84,
     "off": 603.56,
     "rect": [
      16.63,
      8.53,
      66.79,
      9.16
     ]
    },
    {
     "id": "S18.01",
     "kind": "point",
     "label": "MPI and high-performance computing",
     "text": "الأنظمة دي بتعالج بيانات كبيرة من زمان، وبتستخدم واجهات برمجة زي MPI لتبادل الرسائل.",
     "audio": "audio/S18-01.mp3",
     "dur": 8.32,
     "off": 608.4,
     "rect": [
      2.37,
      22.51,
      96.38,
      18.48
     ]
    },
    {
     "id": "S18.02",
     "kind": "point",
     "label": "Shared storage networks",
     "text": "في الـhigh-performance computing بنوزّع الشغل على أجهزة بتوصل لنظام ملفات مشترك على شبكة تخزين، وده مناسب للمهام اللي محتاجة حسابات كتير.",
     "audio": "audio/S18-02.mp3",
     "dur": 10.16,
     "off": 616.72,
     "rect": [
      2.37,
      43.4,
      95.63,
      18.48
     ]
    },
    {
     "id": "S18.03",
     "kind": "point",
     "label": "Network bottlenecks",
     "text": "لكن لو الأجهزة بتطلب مئات الـgigabytes، سعة الشبكة ممكن تحدّ السرعة وتخلي المعالجات تستنى، وهنا بتبان ميزة Hadoop.",
     "audio": "audio/S18-03.mp3",
     "dur": 9.36,
     "off": 626.88,
     "rect": [
      5.92,
      64.11,
      93.42,
      17.89
     ]
    }
   ]
  },
  {
   "page": 20,
   "srcPage": 19,
   "title": "Data Locality",
   "label": "Data Locality",
   "note": "",
   "rail": "19",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "Data Locality",
     "text": "ليه مكان البيانات بيفرق في سرعة Hadoop؟",
     "audio": "audio/S19-00.mp3",
     "dur": 3.6,
     "off": 636.24,
     "rect": [
      16.63,
      8.53,
      66.79,
      9.16
     ]
    },
    {
     "id": "S19.01",
     "kind": "point",
     "label": "Handling data transfers",
     "text": "في الـgrid computing المبرمج بيتعامل مع تفاصيل نقل البيانات، وفي Hadoop بيكتب على مستوى أعلى.",
     "audio": "audio/S19-01.mp3",
     "dur": 6.96,
     "off": 639.84,
     "rect": [
      2.37,
      22.51,
      93.38,
      12.53
     ]
    },
    {
     "id": "S19.02",
     "kind": "point",
     "label": "Recovery responsibilities",
     "text": "وفي الشبكية بيدير بنفسه حفظ الـcheckpoints والتعافي، بينما MapReduce engine بيديرهم في Hadoop.",
     "audio": "audio/S19-02.mp3",
     "dur": 7.44,
     "off": 646.8,
     "rect": [
      2.37,
      37.4,
      91.97,
      11.93
     ]
    },
    {
     "id": "S19.03",
     "kind": "point",
     "label": "Cost of resources",
     "text": "والمقارنة هنا بتعتبر موارد الـgrid computing أغلى من موارد Hadoop.",
     "audio": "audio/S19-03.mp3",
     "dur": 5.4,
     "off": 654.24,
     "rect": [
      2.37,
      51.91,
      92.55,
      5.65
     ]
    },
    {
     "id": "S19.04",
     "kind": "point",
     "label": "Moving computation to data",
     "text": "Hadoop بيحاول يشغّل الحساب جنب البيانات على نفس الجهاز عشان الوصول المحلي أسرع، وده اللي بنسميه data locality.",
     "audio": "audio/S19-04.mp3",
     "dur": 9.56,
     "off": 659.64,
     "rect": [
      2.37,
      60.22,
      96.8,
      20.23
     ]
    }
   ]
  },
  {
   "page": 21,
   "srcPage": 20,
   "title": "Bandwidth and Partial Failure",
   "label": "Bandwidth and Partial Failure",
   "note": "",
   "rail": "20",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "Bandwidth and Partial Failure",
     "text": "توزيع الحسابات بيخلّينا نفكر في الشبكة وفشل الأجهزة.",
     "audio": "audio/S20-00.mp3",
     "dur": 4.64,
     "off": 669.2,
     "rect": [
      16.63,
      8.53,
      66.79,
      9.16
     ]
    },
    {
     "id": "S20.01",
     "kind": "point",
     "label": "Network topology",
     "text": "نقل نسخ كتير من البيانات ممكن يشبع وصلات الشبكة بسرعة، فـHadoop بيراعي شكل توصيل الأجهزة عشان يوفر في النقل، ولسه ينفع نستخدمه في تحليل محتاج معالج قوي.",
     "audio": "audio/S20-01.mp3",
     "dur": 13.56,
     "off": 673.84,
     "rect": [
      0.7,
      19.07,
      99.13,
      31.04
     ]
    },
    {
     "id": "S20.02",
     "kind": "point",
     "label": "Partial failure",
     "text": "وأصعب جزء في التنسيق هو الـpartial failure، إزاي الشغل يكمل وإحنا مش متأكدين إذا كانت عملية على جهاز بعيد وقفت ولا لأ؟",
     "audio": "audio/S20-02.mp3",
     "dur": 8.44,
     "off": 687.4,
     "rect": [
      0.7,
      52.19,
      97.97,
      26.14
     ]
    },
    {
     "id": "S20.03",
     "kind": "point",
     "label": "Rescheduling tasks",
     "text": "MapReduce بيخفّف الحمل ده عن المبرمج، يكتشف الـtasks اللي فشلت ويعيد جدولتها على أجهزة سليمة.",
     "audio": "audio/S20-03.mp3",
     "dur": 7.36,
     "off": 695.84,
     "rect": [
      0.67,
      80.53,
      96.92,
      19.36
     ]
    }
   ]
  },
  {
   "page": 22,
   "srcPage": 21,
   "title": "Task Independence and Recovery",
   "label": "Task Independence and Recovery",
   "note": "",
   "rail": "21",
   "image": "slides/slide-022.webp",
   "plate": "slides/plate-022.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "Task Independence and Recovery",
     "text": "إزاي نعيد تشغيل task من غير ما نعيد الشغل كله؟",
     "audio": "audio/S21-00.mp3",
     "dur": 3.36,
     "off": 703.2,
     "rect": [
      16.63,
      8.53,
      66.79,
      9.16
     ]
    },
    {
     "id": "S21.01",
     "kind": "point",
     "label": "Independent tasks",
     "text": "الفكرة اسمها shared nothing، بنحاول نخلي الـtasks مستقلة عن بعض، لكن مخرجات الـmap بتروح للـreducers وده اعتماد بيديره النظام.",
     "audio": "audio/S21-01.mp3",
     "dur": 11.6,
     "off": 706.56,
     "rect": [
      0.7,
      19.8,
      97.22,
      20.21
     ]
    },
    {
     "id": "S21.02",
     "kind": "point",
     "label": "Recovering map outputs",
     "text": "عشان كده إعادة reducer فشل محتاجة نتأكد إن مخرجات الـmap اللي بيعتمد عليها متاحة، ولو مش متاحة نشغّل مهام الـmap المعنية تاني عشان نرجّعها.",
     "audio": "audio/S21-02.mp3",
     "dur": 11.4,
     "off": 718.16,
     "rect": [
      4.25,
      38.78,
      93.5,
      30.67
     ]
    },
    {
     "id": "S21.03",
     "kind": "point",
     "label": "Programmer responsibilities",
     "text": "المبرمج هنا مش محتاج يرتب بنفسه تشغيل الـtasks، بينما في MPI بيتولى الـcheckpoints والتعافي. ده بيديه تحكم أكتر بس بيصعّب كتابة البرنامج.",
     "audio": "audio/S21-03.mp3",
     "dur": 11.0,
     "off": 729.56,
     "rect": [
      0.7,
      71.74,
      95.8,
      26.15
     ]
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 23,
   "title": "الأساسيات: أبعاد البيانات وطرق المعالجة",
   "label": "الخلاصة",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-023.webp",
   "plate": "slides/slide-023.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "الأساسيات: أبعاد البيانات وطرق المعالجة",
     "text": "خلاصة المحاضرة في تلات محطات. المحطة الأولى أبعاد الـbig data: الـvolume اللي بياخدنا من الـterabytes للـpetabytes، ثم الـvelocity اللي بياخدنا من batch كاملة لـstream مستمر، ثم الـvariety اللي بياخدنا من بيانات structured لبيانات بتجمع structured مع غير structured. والأبعاد دي هي اللي بتخلّي المؤسسات تحتاج بنية تقنية وتحليلات جديدة، زي ما تقرير McKinsey Global Institute سنة ألفين وحداشر بيقول. والمحطة التانية طرق المعالجة: batch، ثم stream، ثم interactive، ثم iterative. الـMapReduce بيعمل batch، والـSpark بيدعم batch وstream قريب من الزمن الحقيقي وinteractive وiterative، والـFlink عنده stream في الزمن الحقيقي ودعم أصلي للـiterative. وفيه كمان استعلامات SQL تفاعلية زي Impala، والبحث زي Solr فوق Hadoop. وكل ده بقى ممكن لأن YARN في Hadoop 2 فصل إدارة الموارد عن طريقة المعالجة، فبقى فوق HDFS وHBase أكتر من engine يشتغل.",
     "audio": "audio/R1.mp3",
     "dur": 65.4,
     "off": 740.56,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 24,
   "srcPage": 24,
   "title": "MapReduce مقابل قواعد البيانات العلائقية",
   "label": "الخلاصة",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-024.webp",
   "plate": "slides/slide-024.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "MapReduce مقابل قواعد البيانات العلائقية",
     "text": "المحطة التانية في الخلاصة: MapReduce مقابل قواعد البيانات العلائقية. الجدول بيقارن من سبع نواحي. الحجم: gigabytes في القاعدة، وpetabytes في MapReduce. التفاعل: القاعدة بتدعم التفاعل والدفعات، وMapReduce للدفعات. نمط القراية والكتابة: القاعدة بنقرا ونكتب كتير، وMapReduce كتابة مرة وقراية مرات كتير. المعاملات: القاعدة بتدعم خصائص الـACID transactions، وMapReduce نفسه مش بيوفّر نظام معاملات زيها. الشكل: القاعدة بتحدده وقت الكتابة، وMapReduce بيفسّره وقت القراية، وده اللي بنسميه schema on read. سلامة البيانات: عالية في القاعدة وأقل في MapReduce. والتوسع: غير خطي في القاعدة وخطي في MapReduce. بس الاختيار مش إما ده أو ده. لو البيانات بتتكتب مرة وبتتقرا كتير، MapReduce مناسب. ولو بتتحدّث طول الوقت ومحتاج تجيب أو تعدّل جزء صغير بسرعة، القاعدة العلائقية أنسب. والحدود بينهم بتقرب: Hive بقى تفاعلي أكتر لما استخدم بدائل لـMapReduce وأضاف indexes ومعاملات.",
     "audio": "audio/R2.mp3",
     "dur": 70.04,
     "off": 805.96,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 25,
   "srcPage": 25,
   "title": "Hadoop مقابل الحوسبة الشبكية",
   "label": "الخلاصة",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-025.webp",
   "plate": "slides/slide-025.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "Hadoop مقابل الحوسبة الشبكية",
     "text": "المحطة التالتة: Hadoop مقابل الحوسبة الشبكية والحوسبة عالية الأداء. الأنظمة دي بتعالج بيانات كبيرة من زمان وبتستخدم MPI لتبادل الرسائل، بس فيه تلات فروق مهمة. الأول مكان البيانات: في الـhigh-performance computing الأجهزة بتوصل لنظام ملفات مشترك على شبكة تخزين، ولو الطلبات بقت مئات الـgigabytes الشبكة بتحدّ السرعة والمعالجات تستنى. Hadoop بيعكس ده، بيشغّل الحساب على نفس الجهاز اللي فيه البيانات، وده الـdata locality. التاني الفشل الجزئي: أصعب حاجة في التنسيق إنك مش متأكد إذا كانت عملية على جهاز بعيد وقفت ولا لأ. MapReduce بيشيل الحمل ده عن المبرمج، بيكتشف الـtasks اللي فشلت ويعيد جدولتها على أجهزة سليمة. التالت استقلال الـtasks: الفكرة اسمها shared nothing، فإعادة reducer فشل محتاجة مخرجات الـmap اللي بيعتمد عليها، ولو مش موجودة النظام بيعيد تشغيل مهام الـmap دي. والمبرمج مش بيدير الـcheckpoints ولا التعافي بنفسه، وده أسهل بس بيقلل التحكم اللي في MPI.",
     "audio": "audio/R3.mp3",
     "dur": 66.6,
     "off": 876.0,
     "rect": null
    }
   ],
   "auth": "summary"
  }
 ],
 "totalDur": 942.6
}
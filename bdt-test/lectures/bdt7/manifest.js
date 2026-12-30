window.CH1_MANIFEST ={
 "version": 4,
 "title": "Big Data Technologies (IS 365) - Lecture 7",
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
   "title": "Hive and Traditional Databases"
  },
  {
   "page": 10,
   "title": "Fine-Grained and Coarse-Grained Updates"
  },
  {
   "page": 17,
   "title": "Sales Example and File Rewrites"
  },
  {
   "page": 22,
   "title": "Transactional Updates and Compaction"
  },
  {
   "page": 31,
   "title": "Hive Alternatives"
  },
  {
   "page": 34,
   "title": "Hive Architecture and Clients"
  },
  {
   "page": 39,
   "title": "Hive Query Execution"
  },
  {
   "page": 42,
   "title": "Hive Metastore and Tables"
  },
  {
   "page": 48,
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
   "rail": "Big Data Technologies",
   "image": "slides/slide-001.webp",
   "plate": "slides/plate-001.webp",
   "segments": [
    {
     "id": "S01.00",
     "kind": "title",
     "label": "Big Data Technologies",
     "text": "أهلا بيكم في تكنولوجيا البيانات الضخمة، آي إس تلتمية خمسة وستين.",
     "audio": "audio/S01-00.mp3",
     "dur": 5.28,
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
     "label": "Lecture 7",
     "text": "دي المحاضرة السابعة.",
     "audio": "audio/S01-01.mp3",
     "dur": 1.72,
     "off": 5.28,
     "rect": [
      41.5,
      55.222,
      17.167,
      5.0
     ]
    },
    {
     "id": "S01.02",
     "kind": "point",
     "label": "Apache Hive",
     "text": "موضوعنا هو أباتشي هايف.",
     "audio": "audio/S01-02.mp3",
     "dur": 2.88,
     "off": 7.0,
     "rect": [
      38.333,
      63.444,
      23.167,
      6.334
     ]
    },
    {
     "id": "S01.03",
     "kind": "note",
     "label": "Dr. Wael Abbas and academic year",
     "text": "المحاضرة للعام الدراسي ألفين ستة وعشرين، ألفين سبعة وعشرين.",
     "audio": "audio/S01-03.mp3",
     "dur": 4.56,
     "off": 9.88,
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
     "text": "الشرائح من الطبعة الرابعة لكتاب هادوب الدليل الشامل، لتوم وايت، من أوريلي سنة ألفين وخمستاشر.",
     "audio": "audio/S01-04.mp3",
     "dur": 8.04,
     "off": 14.44,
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
   "rail": "المقدمة",
   "image": "slides/slide-002.webp",
   "plate": "slides/plate-002.webp",
   "segments": [
    {
     "id": "I01",
     "kind": "narration",
     "label": "المقدمة",
     "text": "المحاضرة دي عن أباتشي هايف، الطبقة اللي بتخلّي البيانات على هادوب تتقرا كأنها جداول. هنمشي على تسع محطات. الأولى: هايف جت من فين، وليه فيسبوك بنتها. التانية: الفرق بينها وبين قواعد البيانات التقليدية، وأهم فرق فيهم: السكيما أون رايت والسكيما أون ريد. التالتة: التحديثات، يعني إيه تغيير دقيق وتغيير واسع، وتكلفة كل واحد وحدوده. الرابعة: مثال المبيعات وإزاي إعادة كتابة الملفات بتنفّذ التغيير. الخامسة: ملفات الدلتا والكومباكشن والأقفال. السادسة: بدائل هايف، إمبالا وبريستو ودريل وسبارك إس كيو إل وفينيكس. السابعة: معمارية هايف والعملاء والخدمات. التامنة: إزاي الاستعلام بيتنفّذ، من الدرايفر والمترجم والمُحسّن لحد محرك التنفيذ. والتاسعة: الميتاستور، والفرق بين الجداول المُدارة والجداول الخارجية. الفكرة اللي بتجمع المحاضرة إن هايف مش قاعدة بيانات بالمعنى التقليدي، هي واجهة إس كيو إل فوق ملفات على إتش دي إف إس، وده اللي بيحدّد قوّتها وحدودها.",
     "audio": "audio/I01.mp3",
     "dur": 68.2,
     "off": 22.48,
     "rect": null
    }
   ]
  },
  {
   "page": 3,
   "srcPage": 2,
   "title": "Origins of Apache Hive",
   "label": "Origins of Apache Hive",
   "note": "",
   "rail": "Origins of Apache Hive",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "Origins of Apache Hive",
     "text": "ليه فيسبوك طوّرت أباتشي هايف؟",
     "audio": "audio/S02-00.mp3",
     "dur": 3.2,
     "off": 90.68,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S02.01",
     "kind": "point",
     "label": "Data warehousing",
     "text": "فيسبوك بنت هايف فوق هادوب عشان تستخدمه كمستودع بيانات.",
     "audio": "audio/S02-01.mp3",
     "dur": 5.64,
     "off": 93.88,
     "rect": [
      4.083,
      23.556,
      95.417,
      12.111
     ]
    },
    {
     "id": "S02.02",
     "kind": "point",
     "label": "Facebook data growth",
     "text": "الشبكة الاجتماعية كانت بتكبر وبتنتج بيانات ضخمة كل يوم، والفريق كان محتاج يديرها ويستفيد منها.",
     "audio": "audio/S02-02.mp3",
     "dur": 7.4,
     "off": 99.52,
     "rect": [
      4.083,
      40.0,
      95.584,
      18.667
     ]
    },
    {
     "id": "S02.03",
     "kind": "point",
     "label": "Why Hadoop",
     "text": "بعد تجربة أكتر من نظام، اختاروا هادوب للتخزين والمعالجة عشان تكلفته مناسبة ويقدر يتوسّع معاهم.",
     "audio": "audio/S02-03.mp3",
     "dur": 8.64,
     "off": 106.92,
     "rect": [
      4.083,
      63.889,
      95.334,
      19.444
     ]
    }
   ]
  },
  {
   "page": 4,
   "srcPage": 3,
   "title": "SQL for Analysts",
   "label": "SQL for Analysts",
   "note": "",
   "rail": "SQL for Analysts",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "SQL for Analysts",
     "text": "هايف سهّلت إيه على المحلّلين؟",
     "audio": "audio/S03-00.mp3",
     "dur": 3.04,
     "off": 115.56,
     "rect": [
      32.5,
      9.333,
      26.583,
      6.889
     ]
    },
    {
     "id": "S03.01",
     "kind": "point",
     "label": "SQL access to HDFS",
     "text": "المحلّل اللي شاطر في إس كيو إل حتى لو خبرته في جافا محدودة، قدر يكتب استعلامات على بيانات فيسبوك الضخمة في إتش دي إف إس.",
     "audio": "audio/S03-01.mp3",
     "dur": 10.76,
     "off": 118.6,
     "rect": [
      4.083,
      23.556,
      95.25,
      18.666
     ]
    },
    {
     "id": "S03.02",
     "kind": "point",
     "label": "General processing platform",
     "text": "هايف بقت مشروع من أباتشي بتستخدمه مؤسسات كتير كمنصة عامة لمعالجة البيانات قابلة للتوسّع.",
     "audio": "audio/S03-02.mp3",
     "dur": 8.92,
     "off": 129.36,
     "rect": [
      4.083,
      47.333,
      95.25,
      12.111
     ]
    },
    {
     "id": "S03.03",
     "kind": "note",
     "label": "Release cited in the lecture",
     "text": "الإصدار المذكور هنا أربعة نقطة صفر نقطة صفر بيتا واحد، بتاريخ أربعتاشر أغسطس ألفين تلاتة وعشرين.",
     "audio": "audio/S03-03.mp3",
     "dur": 10.24,
     "off": 138.28,
     "rect": [
      4.083,
      63.778,
      91.834,
      4.889
     ]
    }
   ]
  },
  {
   "page": 5,
   "srcPage": 4,
   "title": "Hive vs Traditional Databases",
   "label": "Hive vs Traditional Databases",
   "note": "",
   "rail": "Hive vs Traditional Databases",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "Hive vs Traditional Databases",
     "text": "نقارن أباتشي هايف بقاعدة البيانات التقليدية.",
     "audio": "audio/S04-00.mp3",
     "dur": 4.12,
     "off": 148.52,
     "rect": [
      8.0,
      9.333,
      75.583,
      6.889
     ]
    },
    {
     "id": "S04.01",
     "kind": "point",
     "label": "Comparison columns",
     "text": "هنشوف كل خاصية في هايف وفي النظام التقليدي.",
     "audio": "audio/S04-01.mp3",
     "dur": 3.32,
     "off": 152.64,
     "rect": [
      4.0,
      18.667,
      93.5,
      5.666
     ]
    },
    {
     "id": "S04.02",
     "kind": "point",
     "label": "Purpose",
     "text": "الهدف في هايف تحليل البيانات الضخمة، وفي التقليدي معالجة المعاملات ومستودعات البيانات.",
     "audio": "audio/S04-02.mp3",
     "dur": 7.36,
     "off": 155.96,
     "rect": [
      4.0,
      24.333,
      93.5,
      9.334
     ]
    },
    {
     "id": "S04.03",
     "kind": "point",
     "label": "Data volume",
     "text": "هايف مصمّمة لأحجام بالبيتابايت، والتقليدي غالبًا من جيجابايت لتيرابايت، وبعض الأنظمة توصل لبيتابايت بتكلفة أعلى.",
     "audio": "audio/S04-03.mp3",
     "dur": 10.56,
     "off": 163.32,
     "rect": [
      4.0,
      33.667,
      93.5,
      13.333
     ]
    },
    {
     "id": "S04.04",
     "kind": "point",
     "label": "ACID support",
     "text": "دعم خصائص المعاملات أسيد محدود في هايف في المقارنة دي، وكامل في التقليدي.",
     "audio": "audio/S04-04.mp3",
     "dur": 6.52,
     "off": 173.88,
     "rect": [
      4.0,
      47.0,
      93.5,
      5.333
     ]
    },
    {
     "id": "S04.05",
     "kind": "point",
     "label": "Speed",
     "text": "هايف مهيّأة للشغل على دفعات، والتقليدي أسرع في المعاملات الفورية.",
     "audio": "audio/S04-05.mp3",
     "dur": 6.28,
     "off": 180.4,
     "rect": [
      4.0,
      52.333,
      93.5,
      9.334
     ]
    },
    {
     "id": "S04.06",
     "kind": "point",
     "label": "Storage",
     "text": "هايف مبنية على إتش دي إف إس، والتقليدي ليه آليات تخزين داخلية.",
     "audio": "audio/S04-06.mp3",
     "dur": 5.32,
     "off": 186.68,
     "rect": [
      4.0,
      61.667,
      93.5,
      5.333
     ]
    },
    {
     "id": "S04.07",
     "kind": "point",
     "label": "Execution engine",
     "text": "محركات هايف تشمل ماب ريديوس وسبارك وتيز، والتقليدي عنده محرك مدمج.",
     "audio": "audio/S04-07.mp3",
     "dur": 7.08,
     "off": 192.0,
     "rect": [
      4.0,
      67.0,
      93.5,
      9.333
     ]
    },
    {
     "id": "S04.08",
     "kind": "point",
     "label": "Metadata",
     "text": "البيانات الوصفية في هايف ميتاستور، وفي التقليدي جوه كتالوجات النظام.",
     "audio": "audio/S04-08.mp3",
     "dur": 6.08,
     "off": 199.08,
     "rect": [
      4.0,
      76.333,
      93.5,
      9.334
     ]
    },
    {
     "id": "S04.09",
     "kind": "point",
     "label": "Query language",
     "text": "لغة الاستعلام هايف كيو إل في هايف، وإس كيو إل في التقليدي.",
     "audio": "audio/S04-09.mp3",
     "dur": 5.2,
     "off": 205.16,
     "rect": [
      4.0,
      85.667,
      93.5,
      9.666
     ]
    }
   ]
  },
  {
   "page": 6,
   "srcPage": 5,
   "title": "Schema on Write and Read",
   "label": "Schema on Write and Read",
   "note": "",
   "rail": "Schema on Write and Read",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "Schema on Write and Read",
     "text": "الفرق الأساسي هنا إمتى بنفحص شكل البيانات.",
     "audio": "audio/S05-00.mp3",
     "dur": 4.36,
     "off": 210.36,
     "rect": [
      8.0,
      9.333,
      75.583,
      6.889
     ]
    },
    {
     "id": "S05.01",
     "kind": "point",
     "label": "Schema on write",
     "text": "قاعدة البيانات التقليدية بتفحص البيانات وقت التحميل وبترفض اللي مش مطابق لتعريف الجدول. ده اسمه سكيما أون رايت، لأن الفحص بيحصل وقت الكتابة.",
     "audio": "audio/S05-01.mp3",
     "dur": 12.36,
     "off": 214.72,
     "rect": [
      4.083,
      24.0,
      87.917,
      33.333
     ]
    },
    {
     "id": "S05.02",
     "kind": "point",
     "label": "Schema on read",
     "text": "هايف بتأجّل التحقق لوقت تنفيذ الاستعلام، وده اسمه سكيما أون ريد.",
     "audio": "audio/S05-02.mp3",
     "dur": 5.8,
     "off": 227.08,
     "rect": [
      4.083,
      60.667,
      84.334,
      12.111
     ]
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 6,
   "title": "Schema Trade-offs",
   "label": "Schema Trade-offs",
   "note": "",
   "rail": "Schema Trade-offs",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "Schema Trade-offs",
     "text": "توقيت فحص البيانات بيأثّر على الأداء إزاي؟",
     "audio": "audio/S06-00.mp3",
     "dur": 3.88,
     "off": 232.88,
     "rect": [
      8.0,
      5.667,
      75.583,
      6.889
     ]
    },
    {
     "id": "S06.01",
     "kind": "point",
     "label": "Costs and benefits",
     "text": "فيه مكسب وتكلفة لكل طريقة.",
     "audio": "audio/S06-01.mp3",
     "dur": 2.84,
     "off": 236.76,
     "rect": [
      0.75,
      15.111,
      68.833,
      4.778
     ]
    },
    {
     "id": "S06.02",
     "kind": "point",
     "label": "Fast initial loading",
     "text": "مع الفحص وقت القراءة، التحميل الأول سريع لأنه ممكن يبقى مجرد نسخ أو نقل للملفات من غير تحليل البيانات وتحويلها لصيغة داخلية.",
     "audio": "audio/S06-02.mp3",
     "dur": 10.56,
     "off": 239.6,
     "rect": [
      5.75,
      22.333,
      88.667,
      19.556
     ]
    },
    {
     "id": "S06.03",
     "kind": "point",
     "label": "Multiple schemas",
     "text": "وكمان نقدر نطبّق تعريفين مختلفين على نفس البيانات حسب نوع التحليل.",
     "audio": "audio/S06-03.mp3",
     "dur": 6.4,
     "off": 250.16,
     "rect": [
      9.25,
      44.444,
      76.083,
      12.112
     ]
    },
    {
     "id": "S06.04",
     "kind": "point",
     "label": "Indexes and compression",
     "text": "الفحص وقت الكتابة بيسمح بالفهرسة والضغط، فممكن يسرّع الاستعلامات، بس التحميل بياخد وقت أطول.",
     "audio": "audio/S06-04.mp3",
     "dur": 7.92,
     "off": 256.56,
     "rect": [
      5.75,
      59.0,
      91.0,
      19.556
     ]
    },
    {
     "id": "S06.05",
     "kind": "point",
     "label": "Unknown query patterns",
     "text": "ساعات وقت التحميل لسه مش عارفين شكل الاستعلامات ولا الفهارس المطلوبة، وهنا بتبان ميزة هايف.",
     "audio": "audio/S06-05.mp3",
     "dur": 7.36,
     "off": 264.48,
     "rect": [
      9.25,
      81.111,
      87.25,
      18.889
     ]
    }
   ]
  },
  {
   "page": 8,
   "srcPage": 7,
   "title": "Updates, Transactions and Indexes",
   "label": "Updates, Transactions and Indexes",
   "note": "",
   "rail": "Updates, Transactions and Indexes",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "Updates, Transactions and Indexes",
     "text": "نقارن التعديل والمعاملات والفهرسة.",
     "audio": "audio/S07-00.mp3",
     "dur": 4.44,
     "off": 271.84,
     "rect": [
      8.0,
      5.667,
      75.583,
      6.889
     ]
    },
    {
     "id": "S07.01",
     "kind": "point",
     "label": "Database features",
     "text": "التلاتة دول مهمين في قواعد البيانات.",
     "audio": "audio/S07-01.mp3",
     "dur": 3.4,
     "off": 276.28,
     "rect": [
      0.5,
      15.111,
      47.083,
      4.778
     ]
    },
    {
     "id": "S07.02",
     "kind": "point",
     "label": "Full scans",
     "text": "في النظام التقليدي دول خصائص أساسية، لكن هايف اتبنت على إتش دي إف إس وماب ريديوس، والمسح الكامل للجداول كان هو المعتاد، فاتأخر دعم الخصائص دي.",
     "audio": "audio/S07-02.mp3",
     "dur": 12.0,
     "off": 279.68,
     "rect": [
      0.75,
      22.444,
      95.75,
      26.778
     ]
    },
    {
     "id": "S07.03",
     "kind": "point",
     "label": "Bulk inserts",
     "text": "هايف بتدعم إضافة صفوف كتير مرة واحدة بأمر إنسيرت إنتو، وده بيضيف ملفات بيانات للجدول.",
     "audio": "audio/S07-03.mp3",
     "dur": 7.88,
     "off": 291.68,
     "rect": [
      0.75,
      51.778,
      94.833,
      12.111
     ]
    },
    {
     "id": "S07.04",
     "kind": "point",
     "label": "Row-level changes",
     "text": "من إصدار صفر نقطة أربعتاشر بقى ممكن نستخدم إنسيرت إنتو تيبل فاليوز لإضافة دفعات صغيرة محسوبة بإس كيو إل، ونعدّل صفوف أو نحذفها.",
     "audio": "audio/S07-04.mp3",
     "dur": 11.48,
     "off": 299.56,
     "rect": [
      4.25,
      66.333,
      91.75,
      19.556
     ]
    }
   ]
  },
  {
   "page": 9,
   "srcPage": 8,
   "title": "Delta Files and Indexes",
   "label": "Delta Files and Indexes",
   "note": "",
   "rail": "Delta Files and Indexes",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "Delta Files and Indexes",
     "text": "إزاي هايف بتطبّق التغييرات وتسرّع البحث؟",
     "audio": "audio/S08-00.mp3",
     "dur": 3.84,
     "off": 311.04,
     "rect": [
      8.0,
      5.667,
      75.583,
      6.889
     ]
    },
    {
     "id": "S08.01",
     "kind": "point",
     "label": "Three features",
     "text": "هنربط التحديثات بالمعاملات والفهارس.",
     "audio": "audio/S08-01.mp3",
     "dur": 3.6,
     "off": 314.88,
     "rect": [
      0.5,
      15.111,
      47.083,
      4.778
     ]
    },
    {
     "id": "S08.02",
     "kind": "point",
     "label": "Delta files",
     "text": "إتش دي إف إس مش بيعدّل الملف في مكانه. عشان كده الإضافات والتعديلات والحذف بيتسجّلوا في ملفات دلتا صغيرة، وبيتم دمجها دوريًا في الملفات الأساسية.",
     "audio": "audio/S08-02.mp3",
     "dur": 11.28,
     "off": 318.48,
     "rect": [
      0.75,
      22.444,
      93.083,
      19.445
     ]
    },
    {
     "id": "S08.03",
     "kind": "point",
     "label": "Background merges and locks",
     "text": "الدمج بيشتغل في الخلفية من خلال الميتاستور. الخصائص دي محتاجة معاملات مفعّلة على الجدول، وفيه كمان أقفال على مستوى الجدول أو الجزء.",
     "audio": "audio/S08-03.mp3",
     "dur": 10.12,
     "off": 329.76,
     "rect": [
      4.25,
      44.444,
      89.25,
      26.778
     ]
    },
    {
     "id": "S08.04",
     "kind": "example",
     "label": "Index on column x",
     "text": "الفهرس ممكن يسرّع استعلام زي اختيار الصفوف اللي فيها إكس بتساوي إيه. لو فيه فهرس على إكس نحتاج نفحص جزء صغير بس من ملفات الجدول.",
     "audio": "audio/S08-04.mp3",
     "dur": 11.52,
     "off": 339.88,
     "rect": [
      0.75,
      73.778,
      93.833,
      26.0
     ]
    }
   ]
  },
  {
   "page": 10,
   "srcPage": 9,
   "title": "Granularity of Changes",
   "label": "Granularity of Changes",
   "note": "",
   "rail": "Granularity of Changes",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "Granularity of Changes",
     "text": "يعني إيه تغيير دقيق وتغيير واسع؟",
     "audio": "audio/S09-00.mp3",
     "dur": 3.68,
     "off": 351.4,
     "rect": [
      18.25,
      5.111,
      62.75,
      6.889
     ]
    },
    {
     "id": "S09.01",
     "kind": "point",
     "label": "Scope of a change",
     "text": "التغيير الدقيق ممكن يستهدف سجل واحد، لكن التغيير الواسع بيطبّق عملية على مجموعة، زي ماب ريديوس وفلات ماب وجوين في سبارك.",
     "audio": "audio/S09-01.mp3",
     "dur": 11.8,
     "off": 355.08,
     "rect": [
      2.417,
      13.444,
      90.75,
      19.556
     ]
    },
    {
     "id": "S09.02",
     "kind": "point",
     "label": "Spark operation graph",
     "text": "سبارك بتحتفظ برسم صغير يوضّح ترتيب العمليات، وتقدر تعيد الحساب منه طالما البيانات الأصلية موجودة.",
     "audio": "audio/S09-02.mp3",
     "dur": 8.12,
     "off": 366.88,
     "rect": [
      5.917,
      35.556,
      86.416,
      19.444
     ]
    },
    {
     "id": "S09.03",
     "kind": "point",
     "label": "Tracking individual changes",
     "text": "لو عدّلنا مليارات السجلات كل واحد لوحده، حفظ تفاصيل التعديلات لإعادة الحساب ممكن يكلّف قد حفظ البيانات نفسها.",
     "audio": "audio/S09-03.mp3",
     "dur": 9.96,
     "off": 375.0,
     "rect": [
      2.333,
      57.556,
      93.334,
      19.444
     ]
    },
    {
     "id": "S09.04",
     "kind": "point",
     "label": "One function for many records",
     "text": "في التغيير الواسع ممكن نحتفظ بدالة واحدة تعدّل مليار سجل، بس المرونة بتكون أقل.",
     "audio": "audio/S09-04.mp3",
     "dur": 7.24,
     "off": 384.96,
     "rect": [
      5.917,
      79.667,
      91.583,
      19.333
     ]
    }
   ]
  },
  {
   "page": 11,
   "srcPage": 10,
   "title": "Coarse-Grained Updates",
   "label": "Coarse-Grained Updates",
   "note": "",
   "rail": "Coarse-Grained Updates",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "Coarse-Grained Updates",
     "text": "خلّينا نفهم التغيير واسع النطاق في هايف.",
     "audio": "audio/S10-00.mp3",
     "dur": 3.32,
     "off": 392.2,
     "rect": [
      18.25,
      5.111,
      62.75,
      6.889
     ]
    },
    {
     "id": "S10.01",
     "kind": "point",
     "label": "Coarse-grained approach",
     "text": "هنا التغيير ممكن يشمل صفوف كاملة.",
     "audio": "audio/S10-01.mp3",
     "dur": 3.36,
     "off": 395.52,
     "rect": [
      5.5,
      12.222,
      21.167,
      4.889
     ]
    },
    {
     "id": "S10.02",
     "kind": "point",
     "label": "Batch processing",
     "text": "هايف مصمّمة للمعالجة على دفعات وقراءة مجموعات كبيرة بالتوازي، زي المسح والتجميع. عشان كده تعديل خلية منفردة مش هو نمط الاستخدام الأساسي.",
     "audio": "audio/S10-02.mp3",
     "dur": 12.36,
     "off": 398.88,
     "rect": [
      0.667,
      18.444,
      98.083,
      29.223
     ]
    },
    {
     "id": "S10.03",
     "kind": "point",
     "label": "Key characteristics",
     "text": "إيه أهم خصائص الطريقة دي؟",
     "audio": "audio/S10-03.mp3",
     "dur": 2.0,
     "off": 411.24,
     "rect": [
      0.667,
      49.778,
      52.416,
      4.222
     ]
    },
    {
     "id": "S10.04",
     "kind": "point",
     "label": "Row rewrites",
     "text": "لما نعدّل قيمة، ممكن نعيد كتابة الصف كله، فكأننا شيلنا الصف القديم وحطينا صف جديد بالبيانات المتعدّلة.",
     "audio": "audio/S10-04.mp3",
     "dur": 9.08,
     "off": 413.24,
     "rect": [
      5.667,
      55.778,
      89.833,
      22.222
     ]
    },
    {
     "id": "S10.05",
     "kind": "point",
     "label": "Partition files",
     "text": "ومع تخزين البيانات في ملفات وأجزاء على إتش دي إف إس، غالبًا بننشئ نسخ جديدة من الملفات أو الأجزاء بدل تعديل الخلية في مكانها.",
     "audio": "audio/S10-05.mp3",
     "dur": 10.2,
     "off": 422.32,
     "rect": [
      5.667,
      79.778,
      93.75,
      20.222
     ]
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 11,
   "title": "Rewrite Limitations",
   "label": "Rewrite Limitations",
   "note": "",
   "rail": "Rewrite Limitations",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "Rewrite Limitations",
     "text": "نشوف تكلفة التغيير واسع النطاق.",
     "audio": "audio/S11-00.mp3",
     "dur": 3.64,
     "off": 432.52,
     "rect": [
      18.25,
      5.111,
      62.75,
      6.889
     ]
    },
    {
     "id": "S11.01",
     "kind": "point",
     "label": "Coarse-grained approach",
     "text": "هنطبّقه على تعديل مرتب موظف.",
     "audio": "audio/S11-01.mp3",
     "dur": 2.84,
     "off": 436.16,
     "rect": [
      5.5,
      12.222,
      21.167,
      4.889
     ]
    },
    {
     "id": "S11.02",
     "kind": "example",
     "label": "Salary update",
     "text": "الأمر بيغيّر مرتب الموظف رقم اتناشر ألف تلتمية خمسة وأربعين لتمانين ألف. ممكن هايف تكتب نسخة كاملة من الصف في ملف جديد، ولو الجدول مقسّم ممكن تعيد كتابة الجزء كله.",
     "audio": "audio/S11-02.mp3",
     "dur": 14.88,
     "off": 439.0,
     "rect": [
      0.667,
      18.444,
      96.75,
      27.556
     ]
    },
    {
     "id": "S11.03",
     "kind": "point",
     "label": "Two limitations",
     "text": "إيه حدود الأسلوب ده؟",
     "audio": "audio/S11-03.mp3",
     "dur": 1.96,
     "off": 453.88,
     "rect": [
      0.667,
      48.444,
      44.833,
      4.223
     ]
    },
    {
     "id": "S11.04",
     "kind": "point",
     "label": "Rewrite overhead",
     "text": "لو التغيير صغير والجدول كبير، إعادة كتابة الصفوف أو الأجزاء كاملة بتزود تكلفة التنفيذ.",
     "audio": "audio/S11-04.mp3",
     "dur": 7.24,
     "off": 455.84,
     "rect": [
      5.667,
      53.222,
      91.833,
      15.778
     ]
    },
    {
     "id": "S11.05",
     "kind": "point",
     "label": "Traditional transaction limits",
     "text": "والآلية التقليدية مش بتوفّر تلقائيًا ضمانات أسيد، زي التعامل مع التحديثات المتزامنة والتراجع وتتبع الإصدارات على مستوى دقيق.",
     "audio": "audio/S11-05.mp3",
     "dur": 10.12,
     "off": 463.08,
     "rect": [
      5.667,
      69.222,
      90.916,
      16.222
     ]
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 12,
   "title": "Fine-Grained Updates",
   "label": "Fine-Grained Updates",
   "note": "",
   "rail": "Fine-Grained Updates",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "Fine-Grained Updates",
     "text": "طيب لو عايزين نغيّر حتة صغيرة بس؟",
     "audio": "audio/S12-00.mp3",
     "dur": 3.48,
     "off": 473.2,
     "rect": [
      18.25,
      5.111,
      62.75,
      6.889
     ]
    },
    {
     "id": "S12.01",
     "kind": "point",
     "label": "Fine-grained approach",
     "text": "ده معنى التحديث الدقيق.",
     "audio": "audio/S12-01.mp3",
     "dur": 2.44,
     "off": 476.68,
     "rect": [
      5.5,
      12.222,
      17.833,
      4.889
     ]
    },
    {
     "id": "S12.02",
     "kind": "point",
     "label": "Cell-level changes",
     "text": "الفكرة إننا نغيّر خلية أو أعمدة محدّدة أو جزء صغير من غير إعادة كتابة الصفوف أو الأجزاء كاملة. التنفيذ التقليدي لهايف ما كانش بيدعم ده بشكل مباشر.",
     "audio": "audio/S12-02.mp3",
     "dur": 12.8,
     "off": 479.12,
     "rect": [
      0.667,
      18.444,
      97.25,
      22.223
     ]
    },
    {
     "id": "S12.03",
     "kind": "point",
     "label": "ACID transactions",
     "text": "إيه علاقة ده بمعاملات أسيد؟",
     "audio": "audio/S12-03.mp3",
     "dur": 2.92,
     "off": 491.92,
     "rect": [
      0.667,
      42.444,
      51.5,
      4.223
     ]
    },
    {
     "id": "S12.04",
     "kind": "point",
     "label": "Transactional operations",
     "text": "من إصدار صفر نقطة أربعتاشر والإصدارات اللي بعده، اتضاف دعم للمعاملات مع الإدخال والتعديل والحذف.",
     "audio": "audio/S12-04.mp3",
     "dur": 7.88,
     "off": 494.84,
     "rect": [
      5.667,
      48.444,
      93.666,
      16.223
     ]
    },
    {
     "id": "S12.05",
     "kind": "point",
     "label": "Relational database comparison",
     "text": "ده حسّن التعامل مع التغييرات، لكن التحكم الدقيق لسه محدود مقارنة بأنظمة علائقية زي ماي إس كيو إل وبوستجرس.",
     "audio": "audio/S12-05.mp3",
     "dur": 10.0,
     "off": 502.72,
     "rect": [
      9.25,
      66.444,
      89.583,
      10.223
     ]
    }
   ]
  },
  {
   "page": 14,
   "srcPage": 13,
   "title": "Transactional Tables and ORC",
   "label": "Transactional Tables and ORC",
   "note": "",
   "rail": "Transactional Tables and ORC",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "Transactional Tables and ORC",
     "text": "إزاي هايف بتدعم تغييرات أدق؟",
     "audio": "audio/S13-00.mp3",
     "dur": 3.2,
     "off": 512.72,
     "rect": [
      18.25,
      5.111,
      62.75,
      6.889
     ]
    },
    {
     "id": "S13.01",
     "kind": "point",
     "label": "Fine-grained approach",
     "text": "نركّز على التحديث الدقيق.",
     "audio": "audio/S13-01.mp3",
     "dur": 2.76,
     "off": 515.92,
     "rect": [
      5.5,
      12.222,
      17.833,
      4.778
     ]
    },
    {
     "id": "S13.02",
     "kind": "point",
     "label": "Two key components",
     "text": "فيه مكوّنين مهمين في الإصدارات الأحدث.",
     "audio": "audio/S13-02.mp3",
     "dur": 3.4,
     "off": 518.68,
     "rect": [
      0.667,
      17.222,
      62.75,
      4.222
     ]
    },
    {
     "id": "S13.03",
     "kind": "point",
     "label": "ACID tables",
     "text": "جداول أسيد بتسمح بالتعديل والحذف جوه معاملات، لكن التعامل لسه على مستوى الصف، فممكن صف كامل يتكتب تاني.",
     "audio": "audio/S13-03.mp3",
     "dur": 9.28,
     "off": 522.08,
     "rect": [
      5.667,
      23.222,
      92.333,
      22.222
     ]
    },
    {
     "id": "S13.04",
     "kind": "point",
     "label": "ORC storage",
     "text": "وصيغة أو آر سي بتنظّم التخزين حسب الأعمدة وده ممكن يحسّن الأداء، مع إن التغيير غالبًا على مستوى الصف وأحيانًا الجزء.",
     "audio": "audio/S13-04.mp3",
     "dur": 10.92,
     "off": 531.36,
     "rect": [
      5.667,
      47.222,
      90.916,
      22.222
     ]
    },
    {
     "id": "S13.05",
     "kind": "example",
     "label": "Atomic salary update",
     "text": "لو عدّلنا مرتب الموظف رقم اتناشر ألف تلتمية خمسة وأربعين لخمسة وتمانين ألف، ممكن الصف يتكتب كله. ضمان الذرّية معناه يا التغيير يتم بالكامل يا ما يتمّش حتى لو حصل عطل.",
     "audio": "audio/S13-05.mp3",
     "dur": 14.36,
     "off": 542.28,
     "rect": [
      5.667,
      71.222,
      93.75,
      28.0
     ]
    }
   ]
  },
  {
   "page": 15,
   "srcPage": 14,
   "title": "Update Strategies Compared",
   "label": "Update Strategies Compared",
   "note": "",
   "rail": "Update Strategies Compared",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "Update Strategies Compared",
     "text": "نلخّص الفرق بين التحديث الواسع والدقيق.",
     "audio": "audio/S14-00.mp3",
     "dur": 3.68,
     "off": 556.64,
     "rect": [
      13.75,
      5.111,
      67.25,
      9.222
     ]
    },
    {
     "id": "S14.01",
     "kind": "point",
     "label": "Comparison columns",
     "text": "هنقارن الطريقتين حسب سبع خصائص.",
     "audio": "audio/S14-01.mp3",
     "dur": 3.28,
     "off": 560.32,
     "rect": [
      4.5,
      16.0,
      90.25,
      7.333
     ]
    },
    {
     "id": "S14.02",
     "kind": "point",
     "label": "Level of update",
     "text": "التغيير الواسع بيشمل صفوف أو أجزاء كاملة، والدقيق هدفه خلايا أو أعمدة بعينها.",
     "audio": "audio/S14-02.mp3",
     "dur": 7.52,
     "off": 563.6,
     "rect": [
      4.5,
      23.333,
      90.25,
      7.0
     ]
    },
    {
     "id": "S14.03",
     "kind": "point",
     "label": "Performance",
     "text": "إعادة الكتابة ممكن تبطّأ الشغل على البيانات الكبيرة، والدقيق ممكن يبقى أسرع لتغييرات صغيرة بس دعمه المباشر محدود.",
     "audio": "audio/S14-03.mp3",
     "dur": 9.84,
     "off": 571.12,
     "rect": [
      4.5,
      30.333,
      90.25,
      11.667
     ]
    },
    {
     "id": "S14.04",
     "kind": "point",
     "label": "ACID support",
     "text": "دعم أسيد كان محدود قبل صفر نقطة أربعتاشر، واتوفّر للتحديثات مع معاملات هايف.",
     "audio": "audio/S14-04.mp3",
     "dur": 6.68,
     "off": 580.96,
     "rect": [
      4.5,
      42.0,
      90.25,
      7.333
     ]
    },
    {
     "id": "S14.05",
     "kind": "point",
     "label": "Row updates",
     "text": "الطريقتين بيقدروا يتعاملوا مع الصفوف، مرة بإعادة الكتابة ومرة في حدود نموذج المعاملات.",
     "audio": "audio/S14-05.mp3",
     "dur": 7.6,
     "off": 587.64,
     "rect": [
      4.5,
      49.333,
      90.25,
      7.0
     ]
    },
    {
     "id": "S14.06",
     "kind": "point",
     "label": "Column updates",
     "text": "تعديل العمود لوحده مش مباشر مع إعادة كتابة الصف، والتخزين العمودي زي أو آر سي بيساعد في الطريقة التانية.",
     "audio": "audio/S14-06.mp3",
     "dur": 8.84,
     "off": 595.24,
     "rect": [
      4.5,
      56.333,
      90.25,
      12.0
     ]
    },
    {
     "id": "S14.07",
     "kind": "point",
     "label": "Setup complexity",
     "text": "الإعداد أبسط للتغيير الواسع، والدقيق محتاج ضبط أسيد وتخزين يدعم المعاملات.",
     "audio": "audio/S14-07.mp3",
     "dur": 7.64,
     "off": 604.08,
     "rect": [
      4.5,
      68.333,
      90.25,
      11.667
     ]
    },
    {
     "id": "S14.08",
     "kind": "point",
     "label": "Use cases",
     "text": "الشغل الكبير على دفعات بيناسب الطريقة الأولى، والمعاملات بتغييرات محدّدة بتناسب التانية.",
     "audio": "audio/S14-08.mp3",
     "dur": 7.4,
     "off": 611.72,
     "rect": [
      4.5,
      80.0,
      90.25,
      12.333
     ]
    }
   ]
  },
  {
   "page": 16,
   "srcPage": 15,
   "title": "Why Updates Are Hard",
   "label": "Why Updates Are Hard",
   "note": "",
   "rail": "Why Updates Are Hard",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "Why Updates Are Hard",
     "text": "ليه التحديثات في هايف كانت صعبة؟",
     "audio": "audio/S15-00.mp3",
     "dur": 3.04,
     "off": 619.12,
     "rect": [
      17.75,
      19.222,
      64.583,
      6.334
     ]
    },
    {
     "id": "S15.01",
     "kind": "point",
     "label": "HDFS write behavior",
     "text": "إتش دي إف إس بيعتمد على إنشاء الملفات والإضافة في آخرها من غير تعديل في مكانها.",
     "audio": "audio/S15-01.mp3",
     "dur": 7.12,
     "off": 622.16,
     "rect": [
      4.75,
      31.556,
      90.167,
      4.333
     ]
    },
    {
     "id": "S15.02",
     "kind": "point",
     "label": "Batch analytics",
     "text": "وهايف هدفها تحليلات على دفعات بمسح واسع وتحميل عن طريق الإضافة.",
     "audio": "audio/S15-02.mp3",
     "dur": 6.24,
     "off": 629.28,
     "rect": [
      4.75,
      38.222,
      75.833,
      4.334
     ]
    },
    {
     "id": "S15.03",
     "kind": "point",
     "label": "Early Hive limitations",
     "text": "عشان كده هايف في البداية ما كانش فيها أبديت أو ديليت.",
     "audio": "audio/S15-03.mp3",
     "dur": 4.52,
     "off": 635.52,
     "rect": [
      4.75,
      44.889,
      56.833,
      4.333
     ]
    },
    {
     "id": "S15.04",
     "kind": "point",
     "label": "Two approaches",
     "text": "ظهر حلّين، نعيد كتابة البيانات أو نسجّل التغييرات لوحدها.",
     "audio": "audio/S15-04.mp3",
     "dur": 5.28,
     "off": 640.04,
     "rect": [
      4.75,
      51.556,
      84.167,
      8.777
     ]
    }
   ]
  },
  {
   "page": 17,
   "srcPage": 16,
   "title": "Two Update Strategies",
   "label": "Two Update Strategies",
   "note": "",
   "rail": "Two Update Strategies",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "Two Update Strategies",
     "text": "نقارن وحدات التغيير في الطريقتين.",
     "audio": "audio/S16-00.mp3",
     "dur": 3.0,
     "off": 645.32,
     "rect": [
      29.167,
      19.333,
      41.583,
      6.223
     ]
    },
    {
     "id": "S16.01",
     "kind": "point",
     "label": "Coarse-grained",
     "text": "على الشمال التغيير واسع النطاق.",
     "audio": "audio/S16-01.mp3",
     "dur": 3.48,
     "off": 648.32,
     "rect": [
      5.0,
      29.667,
      43.0,
      9.333
     ]
    },
    {
     "id": "S16.02",
     "kind": "point",
     "label": "Table or partition",
     "text": "الوحدة هنا جدول كامل أو جزء منه.",
     "audio": "audio/S16-02.mp3",
     "dur": 3.4,
     "off": 651.8,
     "rect": [
      5.0,
      39.0,
      43.0,
      16.0
     ]
    },
    {
     "id": "S16.03",
     "kind": "point",
     "label": "INSERT OVERWRITE",
     "text": "بنعيد كتابة البيانات بإنسيرت أوفررايت.",
     "audio": "audio/S16-03.mp3",
     "dur": 3.96,
     "off": 655.2,
     "rect": [
      5.0,
      55.333,
      43.0,
      21.334
     ]
    },
    {
     "id": "S16.04",
     "kind": "point",
     "label": "Fine-grained",
     "text": "على اليمين التغيير الدقيق.",
     "audio": "audio/S16-04.mp3",
     "dur": 2.96,
     "off": 659.16,
     "rect": [
      52.0,
      29.667,
      43.0,
      9.333
     ]
    },
    {
     "id": "S16.05",
     "kind": "point",
     "label": "One row",
     "text": "الوحدة هنا صف واحد.",
     "audio": "audio/S16-05.mp3",
     "dur": 2.48,
     "off": 662.12,
     "rect": [
      52.0,
      39.0,
      43.0,
      16.0
     ]
    },
    {
     "id": "S16.06",
     "kind": "point",
     "label": "Delta files",
     "text": "وبنسجّل التغييرات في ملفات دلتا باستخدام معاملات هايف.",
     "audio": "audio/S16-06.mp3",
     "dur": 4.88,
     "off": 664.6,
     "rect": [
      52.0,
      55.333,
      43.0,
      21.334
     ]
    }
   ]
  },
  {
   "page": 18,
   "srcPage": 17,
   "title": "Sales Data",
   "label": "Sales Data",
   "note": "",
   "rail": "Sales Data",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "Sales Data",
     "text": "نجرب الطريقتين على جدول مبيعات.",
     "audio": "audio/S17-00.mp3",
     "dur": 3.0,
     "off": 669.48,
     "rect": [
      33.833,
      19.222,
      32.5,
      6.334
     ]
    },
    {
     "id": "S17.01",
     "kind": "point",
     "label": "Sales columns",
     "text": "كل صف ليه رقم ومنتج ومبلغ.",
     "audio": "audio/S17-01.mp3",
     "dur": 4.32,
     "off": 672.48,
     "rect": [
      5.0,
      29.667,
      46.0,
      7.0
     ]
    },
    {
     "id": "S17.02",
     "kind": "example",
     "label": "Laptop · 1200",
     "text": "الأول لابتوب بألف ومتين.",
     "audio": "audio/S17-02.mp3",
     "dur": 2.52,
     "off": 676.8,
     "rect": [
      5.0,
      36.667,
      46.0,
      6.666
     ]
    },
    {
     "id": "S17.03",
     "kind": "example",
     "label": "Mouse · 25",
     "text": "التاني ماوس بخمسة وعشرين.",
     "audio": "audio/S17-03.mp3",
     "dur": 2.4,
     "off": 679.32,
     "rect": [
      5.0,
      43.333,
      46.0,
      6.667
     ]
    },
    {
     "id": "S17.04",
     "kind": "example",
     "label": "Monitor · 300",
     "text": "التالت شاشة بتلتمية.",
     "audio": "audio/S17-04.mp3",
     "dur": 2.4,
     "off": 681.72,
     "rect": [
      5.0,
      50.0,
      46.0,
      6.667
     ]
    },
    {
     "id": "S17.05",
     "kind": "example",
     "label": "Keyboard · 80",
     "text": "الرابع كيبورد بتمانين.",
     "audio": "audio/S17-05.mp3",
     "dur": 2.84,
     "off": 684.12,
     "rect": [
      5.0,
      56.667,
      46.0,
      6.666
     ]
    },
    {
     "id": "S17.06",
     "kind": "example",
     "label": "Cable · 10",
     "text": "الخامس كابل بعشرة.",
     "audio": "audio/S17-06.mp3",
     "dur": 2.08,
     "off": 686.96,
     "rect": [
      5.0,
      63.333,
      46.0,
      6.667
     ]
    },
    {
     "id": "S17.07",
     "kind": "example",
     "label": "Change the monitor amount",
     "text": "أول تغيير مطلوب نرفع مبلغ الشاشة رقم تلاتة لتلتمية وخمسين.",
     "audio": "audio/S17-07.mp3",
     "dur": 5.0,
     "off": 689.04,
     "rect": [
      55.0,
      29.667,
      40.0,
      19.0
     ]
    },
    {
     "id": "S17.08",
     "kind": "example",
     "label": "Remove the cable",
     "text": "وتاني تغيير نحذف الصف رقم خمسة.",
     "audio": "audio/S17-08.mp3",
     "dur": 3.52,
     "off": 694.04,
     "rect": [
      55.0,
      51.667,
      40.0,
      19.0
     ]
    },
    {
     "id": "S17.09",
     "kind": "note",
     "label": "Two affected rows",
     "text": "يعني هنغيّر صفّين بس من أصل خمسة.",
     "audio": "audio/S17-09.mp3",
     "dur": 3.52,
     "off": 697.56,
     "rect": [
      4.583,
      75.0,
      23.334,
      3.667
     ]
    }
   ]
  },
  {
   "page": 19,
   "srcPage": 18,
   "title": "INSERT OVERWRITE",
   "label": "INSERT OVERWRITE",
   "note": "",
   "rail": "INSERT OVERWRITE",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "INSERT OVERWRITE",
     "text": "نبدأ بإعادة كتابة البيانات.",
     "audio": "audio/S18-00.mp3",
     "dur": 3.04,
     "off": 701.08,
     "rect": [
      19.75,
      19.222,
      60.417,
      6.334
     ]
    },
    {
     "id": "S18.01",
     "kind": "example",
     "label": "CASE and WHERE",
     "text": "بنعيد كتابة جدول المبيعات بإنسيرت أوفررايت. شرط كيس يغيّر مبلغ رقم تلاتة لتلتمية وخمسين ويسيب الباقي، وشرط وير يستبعد رقم خمسة.",
     "audio": "audio/S18-01.mp3",
     "dur": 12.36,
     "off": 704.12,
     "rect": [
      5.0,
      29.0,
      90.0,
      17.667
     ]
    },
    {
     "id": "S18.02",
     "kind": "example",
     "label": "Original file 1",
     "text": "قبل التنفيذ، الملف الأول شايل أول تلات صفوف والشاشة بتلتمية.",
     "audio": "audio/S18-02.mp3",
     "dur": 6.24,
     "off": 716.48,
     "rect": [
      5.0,
      49.667,
      34.0,
      13.666
     ]
    },
    {
     "id": "S18.03",
     "kind": "example",
     "label": "Original file 2",
     "text": "والملف التاني شايل الرابع والخامس.",
     "audio": "audio/S18-03.mp3",
     "dur": 3.24,
     "off": 722.72,
     "rect": [
      5.0,
      65.0,
      34.0,
      10.333
     ]
    },
    {
     "id": "S18.04",
     "kind": "point",
     "label": "Rewrite",
     "text": "السهم بيمثّل إعادة كتابة الملفات.",
     "audio": "audio/S18-04.mp3",
     "dur": 3.76,
     "off": 725.96,
     "rect": [
      41.5,
      58.0,
      17.0,
      11.667
     ]
    },
    {
     "id": "S18.05",
     "kind": "example",
     "label": "New file 1",
     "text": "بعدها الملف الأول الجديد فيه أول تلات صفوف والشاشة بتلتمية وخمسين.",
     "audio": "audio/S18-05.mp3",
     "dur": 6.52,
     "off": 729.72,
     "rect": [
      61.0,
      49.667,
      34.0,
      13.666
     ]
    },
    {
     "id": "S18.06",
     "kind": "example",
     "label": "New file 2",
     "text": "والملف التاني الجديد مابقاش فيه غير الصف الرابع.",
     "audio": "audio/S18-06.mp3",
     "dur": 4.4,
     "off": 736.24,
     "rect": [
      61.0,
      65.0,
      34.0,
      10.333
     ]
    },
    {
     "id": "S18.07",
     "kind": "note",
     "label": "Partition size and cost",
     "text": "التكلفة بتزيد مع حجم الجزء حتى لو عدد الصفوف المتغيّرة صغير.",
     "audio": "audio/S18-07.mp3",
     "dur": 6.04,
     "off": 740.64,
     "rect": [
      4.583,
      77.333,
      47.167,
      3.334
     ]
    }
   ]
  },
  {
   "page": 20,
   "srcPage": 19,
   "title": "Rewrite Execution",
   "label": "Rewrite Execution",
   "note": "",
   "rail": "Rewrite Execution",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "Rewrite Execution",
     "text": "إيه اللي بيحصل جوه عملية إعادة الكتابة؟",
     "audio": "audio/S19-00.mp3",
     "dur": 3.48,
     "off": 746.68,
     "rect": [
      20.417,
      19.333,
      59.25,
      6.223
     ]
    },
    {
     "id": "S19.01",
     "kind": "point",
     "label": "Compile query",
     "text": "في الأول بنحوّل الاستعلام لجوب تيز أو ماب ريديوس على ملفات الجدول.",
     "audio": "audio/S19-01.mp3",
     "dur": 5.52,
     "off": 750.16,
     "rect": [
      4.5,
      29.222,
      66.25,
      7.222
     ]
    },
    {
     "id": "S19.02",
     "kind": "point",
     "label": "Scan all five rows",
     "text": "بنفحص كل ملف، فبنقرا الخمس صفوف.",
     "audio": "audio/S19-02.mp3",
     "dur": 4.0,
     "off": 755.68,
     "rect": [
      4.5,
      37.556,
      46.333,
      7.111
     ]
    },
    {
     "id": "S19.03",
     "kind": "point",
     "label": "Filter and evaluate CASE",
     "text": "بنطبّق الفلتر وشرط كيس على كل صف، فتتغيّر التالتة لتلتمية وخمسين وتتشال الخامسة.",
     "audio": "audio/S19-03.mp3",
     "dur": 7.6,
     "off": 759.68,
     "rect": [
      4.5,
      45.778,
      77.167,
      7.222
     ]
    },
    {
     "id": "S19.04",
     "kind": "point",
     "label": "Stage four rows",
     "text": "بنكتب الأربع صفوف الباقية في ملفات جديدة بمجلّد مؤقّت.",
     "audio": "audio/S19-04.mp3",
     "dur": 5.44,
     "off": 767.28,
     "rect": [
      4.5,
      54.111,
      57.917,
      7.111
     ]
    },
    {
     "id": "S19.05",
     "kind": "point",
     "label": "Replace old files",
     "text": "بنثبّت التغيير بتبديل الملفات القديمة بالجديدة.",
     "audio": "audio/S19-05.mp3",
     "dur": 4.12,
     "off": 772.72,
     "rect": [
      4.5,
      62.333,
      49.25,
      7.111
     ]
    },
    {
     "id": "S19.06",
     "kind": "point",
     "label": "Later reads",
     "text": "الملفات القديمة بتتمسح وأي استعلام بعد كده بيقرا الجديدة بس.",
     "audio": "audio/S19-06.mp3",
     "dur": 5.68,
     "off": 776.84,
     "rect": [
      4.5,
      70.556,
      55.833,
      6.777
     ]
    },
    {
     "id": "S19.07",
     "kind": "note",
     "label": "Concurrent query risk",
     "text": "الجدول العادي هنا مفيهوش معاملة، فاستعلام شغّال وقت التبديل ممكن يشوف بيانات مش متناسقة.",
     "audio": "audio/S19-07.mp3",
     "dur": 6.92,
     "off": 782.52,
     "rect": [
      4.417,
      79.778,
      63.166,
      3.111
     ]
    }
   ]
  },
  {
   "page": 21,
   "srcPage": 20,
   "title": "Rewritten Sales Table",
   "label": "Rewritten Sales Table",
   "note": "",
   "rail": "Rewritten Sales Table",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "Rewritten Sales Table",
     "text": "دي نتيجة إعادة كتابة جدول المبيعات.",
     "audio": "audio/S20-00.mp3",
     "dur": 3.36,
     "off": 789.44,
     "rect": [
      29.417,
      19.222,
      41.25,
      6.334
     ]
    },
    {
     "id": "S20.01",
     "kind": "point",
     "label": "Sales columns",
     "text": "الجدول بيربط رقم المنتج باسمه والمبلغ.",
     "audio": "audio/S20-01.mp3",
     "dur": 4.08,
     "off": 792.8,
     "rect": [
      5.0,
      29.667,
      46.0,
      7.0
     ]
    },
    {
     "id": "S20.02",
     "kind": "example",
     "label": "Laptop · 1200",
     "text": "المنتج الأول لابتوب بألف ومتين.",
     "audio": "audio/S20-02.mp3",
     "dur": 3.6,
     "off": 796.88,
     "rect": [
      5.0,
      36.667,
      46.0,
      6.666
     ]
    },
    {
     "id": "S20.03",
     "kind": "example",
     "label": "Mouse · 25",
     "text": "التاني ماوس بخمسة وعشرين.",
     "audio": "audio/S20-03.mp3",
     "dur": 2.44,
     "off": 800.48,
     "rect": [
      5.0,
      43.333,
      46.0,
      6.667
     ]
    },
    {
     "id": "S20.04",
     "kind": "example",
     "label": "Monitor · 350",
     "text": "التالت الشاشة بقيمتها الجديدة تلتمية وخمسين.",
     "audio": "audio/S20-04.mp3",
     "dur": 4.92,
     "off": 802.92,
     "rect": [
      5.0,
      50.0,
      46.0,
      6.667
     ]
    },
    {
     "id": "S20.05",
     "kind": "example",
     "label": "Keyboard · 80",
     "text": "والرابع كيبورد بتمانين.",
     "audio": "audio/S20-05.mp3",
     "dur": 2.64,
     "off": 807.84,
     "rect": [
      5.0,
      56.667,
      46.0,
      6.666
     ]
    },
    {
     "id": "S20.06",
     "kind": "point",
     "label": "Price change",
     "text": "التغيير في الصف التالت رفع المبلغ من تلتمية لتلتمية وخمسين.",
     "audio": "audio/S20-06.mp3",
     "dur": 5.52,
     "off": 810.48,
     "rect": [
      55.0,
      29.667,
      40.0,
      16.333
     ]
    },
    {
     "id": "S20.07",
     "kind": "point",
     "label": "Cable removed",
     "text": "والصف الخامس بتاع الكابل اتحذف.",
     "audio": "audio/S20-07.mp3",
     "dur": 3.32,
     "off": 816.0,
     "rect": [
      55.0,
      49.0,
      40.0,
      16.333
     ]
    },
    {
     "id": "S20.08",
     "kind": "note",
     "label": "Rewritten files",
     "text": "على القرص، كل الصفوف اتكتبت من جديد، حتى اللي قيمها فضلت زي ما هي.",
     "audio": "audio/S20-08.mp3",
     "dur": 5.84,
     "off": 819.32,
     "rect": [
      4.5,
      73.667,
      46.083,
      3.333
     ]
    }
   ]
  },
  {
   "page": 22,
   "srcPage": 21,
   "title": "Delta File Strategy",
   "label": "Delta File Strategy",
   "note": "",
   "rail": "Delta File Strategy",
   "image": "slides/slide-022.webp",
   "plate": "slides/plate-022.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "Delta File Strategy",
     "text": "التحديث الدقيق بيشتغل إزاي؟",
     "audio": "audio/S21-00.mp3",
     "dur": 3.16,
     "off": 825.16,
     "rect": [
      25.167,
      19.222,
      49.75,
      6.334
     ]
    },
    {
     "id": "S21.01",
     "kind": "point",
     "label": "Delta storage",
     "text": "بنحفظ التغييرات في ملفات دلتا صغيرة جنب الملفات الأساسية.",
     "audio": "audio/S21-01.mp3",
     "dur": 4.76,
     "off": 828.32,
     "rect": [
      4.75,
      31.444,
      47.667,
      7.556
     ]
    },
    {
     "id": "S21.02",
     "kind": "point",
     "label": "Delete and insert",
     "text": "التعديل عبارة عن علامة حذف للصف القديم وإضافة الصف الجديد.",
     "audio": "audio/S21-02.mp3",
     "dur": 5.56,
     "off": 833.08,
     "rect": [
      4.75,
      41.667,
      47.333,
      7.555
     ]
    },
    {
     "id": "S21.03",
     "kind": "point",
     "label": "Merging on read",
     "text": "وقت الاستعلام، القارئ بيدمج الأساسي مع ملفات دلتا.",
     "audio": "audio/S21-03.mp3",
     "dur": 4.96,
     "off": 838.64,
     "rect": [
      4.75,
      51.889,
      45.833,
      8.111
     ]
    },
    {
     "id": "S21.04",
     "kind": "point",
     "label": "Transactional requirement",
     "text": "وده محتاج جدول بيدعم المعاملات.",
     "audio": "audio/S21-04.mp3",
     "dur": 3.16,
     "off": 843.6,
     "rect": [
      4.75,
      62.111,
      34.5,
      4.111
     ]
    },
    {
     "id": "S21.05",
     "kind": "example",
     "label": "Creating an ORC table",
     "text": "الكود بينشئ جدول مبيعات برقم ومنتج ومبلغ، وبيختار تخزين أو آر سي ويفعّل خاصية المعاملات.",
     "audio": "audio/S21-05.mp3",
     "dur": 8.96,
     "off": 846.76,
     "rect": [
      56.0,
      31.0,
      39.0,
      32.333
     ]
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 22,
   "title": "UPDATE and DELETE",
   "label": "UPDATE and DELETE",
   "note": "",
   "rail": "UPDATE and DELETE",
   "image": "slides/slide-023.webp",
   "plate": "slides/plate-023.webp",
   "segments": [
    {
     "id": "S22.00",
     "kind": "title",
     "label": "UPDATE and DELETE",
     "text": "نطبّق التغيير الدقيق على مثال المبيعات.",
     "audio": "audio/S22-00.mp3",
     "dur": 3.6,
     "off": 855.72,
     "rect": [
      25.583,
      19.222,
      48.917,
      6.334
     ]
    },
    {
     "id": "S22.01",
     "kind": "example",
     "label": "UPDATE the monitor",
     "text": "أمر أبديت بيحدّد مبلغ رقم تلاتة بتلتمية وخمسين.",
     "audio": "audio/S22-01.mp3",
     "dur": 4.2,
     "off": 859.32,
     "rect": [
      7.083,
      31.222,
      46.834,
      3.0
     ]
    },
    {
     "id": "S22.02",
     "kind": "example",
     "label": "DELETE the cable",
     "text": "وأمر ديليت بيشيل الصف رقم خمسة.",
     "audio": "audio/S22-02.mp3",
     "dur": 3.08,
     "off": 863.52,
     "rect": [
      7.083,
      34.556,
      33.917,
      2.555
     ]
    },
    {
     "id": "S22.03",
     "kind": "example",
     "label": "Unchanged base files",
     "text": "الملفات الأصلية لسه فيها الخمس صفوف من غير تعديل.",
     "audio": "audio/S22-03.mp3",
     "dur": 4.44,
     "off": 866.6,
     "rect": [
      5.0,
      51.0,
      27.0,
      20.333
     ]
    },
    {
     "id": "S22.04",
     "kind": "example",
     "label": "Three changes",
     "text": "بنضيف ملفات صغيرة فيها الصف التالت بالمبلغ الجديد وعلامتين لحذف نسخته القديمة والصف الخامس.",
     "audio": "audio/S22-04.mp3",
     "dur": 8.52,
     "off": 871.04,
     "rect": [
      32.5,
      51.0,
      31.0,
      20.333
     ]
    },
    {
     "id": "S22.05",
     "kind": "example",
     "label": "Four visible rows",
     "text": "المحصّلة وقت القراءة أول أربع صفوف، والتالت بقيمته الجديدة.",
     "audio": "audio/S22-05.mp3",
     "dur": 5.72,
     "off": 879.56,
     "rect": [
      64.0,
      51.0,
      31.0,
      20.333
     ]
    },
    {
     "id": "S22.06",
     "kind": "note",
     "label": "Update semantics",
     "text": "يعني التعديل هنا حذف منطقي للنسخة القديمة وإضافة نسخة جديدة.",
     "audio": "audio/S22-06.mp3",
     "dur": 5.52,
     "off": 885.28,
     "rect": [
      4.417,
      75.667,
      43.083,
      3.333
     ]
    }
   ]
  },
  {
   "page": 24,
   "srcPage": 23,
   "title": "UPDATE Execution",
   "label": "UPDATE Execution",
   "note": "",
   "rail": "UPDATE Execution",
   "image": "slides/slide-024.webp",
   "plate": "slides/plate-024.webp",
   "segments": [
    {
     "id": "S23.00",
     "kind": "title",
     "label": "UPDATE Execution",
     "text": "نتابع تنفيذ أمر التعديل خطوة خطوة.",
     "audio": "audio/S23-00.mp3",
     "dur": 3.68,
     "off": 890.8,
     "rect": [
      14.333,
      19.222,
      71.417,
      6.334
     ]
    },
    {
     "id": "S23.01",
     "kind": "point",
     "label": "Open transaction",
     "text": "هايف سيرفر اتنين بيفتح معاملة في الميتاستور وبياخد معرّف للكتابة.",
     "audio": "audio/S23-01.mp3",
     "dur": 5.84,
     "off": 894.48,
     "rect": [
      4.5,
      29.222,
      69.0,
      7.222
     ]
    },
    {
     "id": "S23.02",
     "kind": "point",
     "label": "Lock conflicting writers",
     "text": "بياخد قفل يمنع عمليات الكتابة المتعارضة ويسمح للقراءة تكمّل.",
     "audio": "audio/S23-02.mp3",
     "dur": 5.24,
     "off": 900.32,
     "rect": [
      4.5,
      37.556,
      59.583,
      7.111
     ]
    },
    {
     "id": "S23.03",
     "kind": "point",
     "label": "Read ROW__ID",
     "text": "مهمة بتفحص الجدول وتلاقي الصف رقم تلاتة وتقرا معرّفه الداخلي المخفي.",
     "audio": "audio/S23-03.mp3",
     "dur": 6.36,
     "off": 905.56,
     "rect": [
      4.5,
      45.778,
      72.667,
      7.222
     ]
    },
    {
     "id": "S23.04",
     "kind": "point",
     "label": "Write ORC changes",
     "text": "بتكتب علامة حذف للصف القديم وصف جديد بتلتمية وخمسين في ملفات أو آر سي صغيرة.",
     "audio": "audio/S23-04.mp3",
     "dur": 7.68,
     "off": 911.92,
     "rect": [
      4.5,
      54.111,
      76.083,
      7.111
     ]
    },
    {
     "id": "S23.05",
     "kind": "point",
     "label": "Commit write ID",
     "text": "عند التثبيت، الميتاستور بيسجّل إن عملية الكتابة اتأكدت، والتغيير بيظهر.",
     "audio": "audio/S23-05.mp3",
     "dur": 6.92,
     "off": 919.6,
     "rect": [
      4.5,
      62.333,
      83.167,
      7.111
     ]
    },
    {
     "id": "S23.06",
     "kind": "point",
     "label": "Base file preservation",
     "text": "وكل ده من غير ما نلمس الملفات الأصلية.",
     "audio": "audio/S23-06.mp3",
     "dur": 3.44,
     "off": 926.52,
     "rect": [
      4.5,
      70.556,
      37.167,
      7.222
     ]
    }
   ]
  },
  {
   "page": 25,
   "srcPage": 24,
   "title": "ROW__ID",
   "label": "ROW__ID",
   "note": "",
   "rail": "ROW__ID",
   "image": "slides/slide-025.webp",
   "plate": "slides/plate-025.webp",
   "segments": [
    {
     "id": "S24.00",
     "kind": "title",
     "label": "ROW__ID",
     "text": "نقرا المعرّف الداخلي للصف إزاي؟",
     "audio": "audio/S24-00.mp3",
     "dur": 3.44,
     "off": 929.96,
     "rect": [
      31.333,
      19.333,
      37.5,
      6.223
     ]
    },
    {
     "id": "S24.01",
     "kind": "point",
     "label": "Write ID",
     "text": "أول رقم هو واحد، ده معرّف عملية الكتابة اللي أنشأت الصف.",
     "audio": "audio/S24-01.mp3",
     "dur": 5.64,
     "off": 933.4,
     "rect": [
      5.0,
      30.333,
      28.0,
      27.667
     ]
    },
    {
     "id": "S24.02",
     "kind": "point",
     "label": "Bucket",
     "text": "الرقم التاني صفر، ده رقم الباكت، يعني أول ملف.",
     "audio": "audio/S24-02.mp3",
     "dur": 4.84,
     "off": 939.04,
     "rect": [
      36.0,
      30.333,
      28.0,
      27.667
     ]
    },
    {
     "id": "S24.03",
     "kind": "point",
     "label": "Row position",
     "text": "الرقم التالت اتنين، ده موقع الصف جوه الملف والعدّ بيبدأ من صفر.",
     "audio": "audio/S24-03.mp3",
     "dur": 5.88,
     "off": 943.88,
     "rect": [
      67.0,
      30.333,
      28.0,
      27.667
     ]
    },
    {
     "id": "S24.04",
     "kind": "example",
     "label": "Original monitor row",
     "text": "واحد وصفر واتنين مع بعض بيحدّدوا صف الشاشة القديم. رقم الصف جوه الملف مختلف عن رقم المنتج في عمود آي دي.",
     "audio": "audio/S24-04.mp3",
     "dur": 10.24,
     "off": 949.76,
     "rect": [
      5.0,
      65.667,
      90.0,
      12.333
     ]
    }
   ]
  },
  {
   "page": 26,
   "srcPage": 25,
   "title": "Files on Disk",
   "label": "Files on Disk",
   "note": "",
   "rail": "Files on Disk",
   "image": "slides/slide-026.webp",
   "plate": "slides/plate-026.webp",
   "segments": [
    {
     "id": "S25.00",
     "kind": "title",
     "label": "Files on Disk",
     "text": "نشوف ترتيب الملفات على القرص بعد التعديل.",
     "audio": "audio/S25-00.mp3",
     "dur": 3.52,
     "off": 960.0,
     "rect": [
      26.25,
      19.222,
      47.667,
      6.334
     ]
    },
    {
     "id": "S25.01",
     "kind": "example",
     "label": "Base file",
     "text": "في الملف الأساسي الخمس منتجات لسه موجودة، من اللابتوب للكابل، ومواقعها من صفر لأربعة تحت أول عملية كتابة.",
     "audio": "audio/S25-01.mp3",
     "dur": 9.0,
     "off": 963.52,
     "rect": [
      3.75,
      28.333,
      92.5,
      19.0
     ]
    },
    {
     "id": "S25.02",
     "kind": "example",
     "label": "New monitor row",
     "text": "ملف دلتا الجديد فيه الشاشة بتلتمية وخمسين بمعرّف اتنين وصفر وصفر.",
     "audio": "audio/S25-02.mp3",
     "dur": 7.28,
     "off": 972.52,
     "rect": [
      3.75,
      47.333,
      31.0,
      17.0
     ]
    },
    {
     "id": "S25.03",
     "kind": "example",
     "label": "Old monitor marker",
     "text": "وعلامة الحذف الأولى بتلغي نسخة الشاشة القديمة في الموقع اتنين.",
     "audio": "audio/S25-03.mp3",
     "dur": 5.44,
     "off": 979.8,
     "rect": [
      34.75,
      47.333,
      32.5,
      17.0
     ]
    },
    {
     "id": "S25.04",
     "kind": "example",
     "label": "Cable marker",
     "text": "والتانية بتلغي الكابل اللي كان في الموقع أربعة.",
     "audio": "audio/S25-04.mp3",
     "dur": 3.96,
     "off": 985.24,
     "rect": [
      67.25,
      47.333,
      29.0,
      17.0
     ]
    },
    {
     "id": "S25.05",
     "kind": "example",
     "label": "Visible products",
     "text": "وقت القراءة بيظهر اللابتوب بألف ومتين، والماوس بخمسة وعشرين، والشاشة بتلتمية وخمسين، والكيبورد بتمانين.",
     "audio": "audio/S25-05.mp3",
     "dur": 9.52,
     "off": 989.2,
     "rect": [
      3.75,
      64.333,
      73.0,
      15.0
     ]
    },
    {
     "id": "S25.06",
     "kind": "note",
     "label": "Color key",
     "text": "اللون الوردي للصفوف الملغية، والأخضر للصف الجديد.",
     "audio": "audio/S25-06.mp3",
     "dur": 4.76,
     "off": 998.72,
     "rect": [
      77.25,
      67.0,
      21.75,
      12.667
     ]
    }
   ]
  },
  {
   "page": 27,
   "srcPage": 26,
   "title": "Reading and Compaction",
   "label": "Reading and Compaction",
   "note": "",
   "rail": "Reading and Compaction",
   "image": "slides/slide-027.webp",
   "plate": "slides/plate-027.webp",
   "segments": [
    {
     "id": "S26.00",
     "kind": "title",
     "label": "Reading and Compaction",
     "text": "نفرّق بين اللي بيحصل وقت القراءة واللي بيحصل في الخلفية.",
     "audio": "audio/S26-00.mp3",
     "dur": 4.72,
     "off": 1003.48,
     "rect": [
      14.833,
      19.333,
      70.334,
      6.223
     ]
    },
    {
     "id": "S26.01",
     "kind": "point",
     "label": "Query-time reading",
     "text": "على الشمال خطوات الاستعلام.",
     "audio": "audio/S26-01.mp3",
     "dur": 2.56,
     "off": 1008.2,
     "rect": [
      5.0,
      29.667,
      43.0,
      8.333
     ]
    },
    {
     "id": "S26.02",
     "kind": "point",
     "label": "Committed snapshot",
     "text": "بناخد لقطة بمعرّفات الكتابة اللي اتثبّتت.",
     "audio": "audio/S26-02.mp3",
     "dur": 3.68,
     "off": 1010.76,
     "rect": [
      5.0,
      38.0,
      43.0,
      5.333
     ]
    },
    {
     "id": "S26.03",
     "kind": "point",
     "label": "Base and delta reads",
     "text": "بنقرا الأساسي ودلتا ونتجاهل المعاملات المفتوحة أو الملغية.",
     "audio": "audio/S26-03.mp3",
     "dur": 5.6,
     "off": 1014.44,
     "rect": [
      5.0,
      43.333,
      43.0,
      8.0
     ]
    },
    {
     "id": "S26.04",
     "kind": "point",
     "label": "Applying delete markers",
     "text": "بنخفي الصفوف اللي معرّفاتها عليها علامة حذف، هنا الموقع اتنين وأربعة من الملف الأول.",
     "audio": "audio/S26-04.mp3",
     "dur": 8.28,
     "off": 1020.04,
     "rect": [
      5.0,
      51.333,
      43.0,
      8.0
     ]
    },
    {
     "id": "S26.05",
     "kind": "point",
     "label": "Visible IDs",
     "text": "النتيجة صفوف واحد واتنين وتلاتة بالمبلغ الجديد وأربعة.",
     "audio": "audio/S26-05.mp3",
     "dur": 5.08,
     "off": 1028.32,
     "rect": [
      5.0,
      59.333,
      43.0,
      6.667
     ]
    },
    {
     "id": "S26.06",
     "kind": "point",
     "label": "Background compaction",
     "text": "على اليمين دمج الملفات في الخلفية.",
     "audio": "audio/S26-06.mp3",
     "dur": 3.6,
     "off": 1033.4,
     "rect": [
      52.0,
      29.667,
      43.0,
      8.333
     ]
    },
    {
     "id": "S26.07",
     "kind": "point",
     "label": "Initiator",
     "text": "البادئ بيلاحظ إن ملفات دلتا كترت.",
     "audio": "audio/S26-07.mp3",
     "dur": 3.72,
     "off": 1037.0,
     "rect": [
      52.0,
      38.0,
      43.0,
      5.333
     ]
    },
    {
     "id": "S26.08",
     "kind": "point",
     "label": "Worker",
     "text": "العامل بينفّذ الدمج، الصغير بيجمع ملفات دلتا، والكبير بيعيد كتابة الأساسي ويطبّق الحذف.",
     "audio": "audio/S26-08.mp3",
     "dur": 7.96,
     "off": 1040.72,
     "rect": [
      52.0,
      43.333,
      43.0,
      12.0
     ]
    },
    {
     "id": "S26.09",
     "kind": "point",
     "label": "Cleaner",
     "text": "والمنظّف بيشيل الملفات القديمة لما ما يبقاش فيه استعلام محتاجها.",
     "audio": "audio/S26-09.mp3",
     "dur": 5.44,
     "off": 1048.68,
     "rect": [
      52.0,
      55.333,
      43.0,
      9.667
     ]
    }
   ]
  },
  {
   "page": 28,
   "srcPage": 27,
   "title": "Transactional Sales Result",
   "label": "Transactional Sales Result",
   "note": "",
   "rail": "Transactional Sales Result",
   "image": "slides/slide-028.webp",
   "plate": "slides/plate-028.webp",
   "segments": [
    {
     "id": "S27.00",
     "kind": "title",
     "label": "Transactional Sales Result",
     "text": "نشوف نتيجة التحديث الدقيق وقت القراءة.",
     "audio": "audio/S27-00.mp3",
     "dur": 3.84,
     "off": 1054.12,
     "rect": [
      31.833,
      19.222,
      36.417,
      6.334
     ]
    },
    {
     "id": "S27.01",
     "kind": "point",
     "label": "Sales columns",
     "text": "الجدول بيربط رقم المنتج باسمه والمبلغ.",
     "audio": "audio/S27-01.mp3",
     "dur": 3.6,
     "off": 1057.96,
     "rect": [
      5.0,
      29.667,
      46.0,
      7.0
     ]
    },
    {
     "id": "S27.02",
     "kind": "example",
     "label": "Laptop · 1200",
     "text": "المنتج الأول لابتوب بألف ومتين.",
     "audio": "audio/S27-02.mp3",
     "dur": 3.88,
     "off": 1061.56,
     "rect": [
      5.0,
      36.667,
      46.0,
      6.666
     ]
    },
    {
     "id": "S27.03",
     "kind": "example",
     "label": "Mouse · 25",
     "text": "التاني ماوس بخمسة وعشرين.",
     "audio": "audio/S27-03.mp3",
     "dur": 2.4,
     "off": 1065.44,
     "rect": [
      5.0,
      43.333,
      46.0,
      6.667
     ]
    },
    {
     "id": "S27.04",
     "kind": "example",
     "label": "Monitor · 350",
     "text": "التالت الشاشة بقيمتها الجديدة تلتمية وخمسين.",
     "audio": "audio/S27-04.mp3",
     "dur": 3.88,
     "off": 1067.84,
     "rect": [
      5.0,
      50.0,
      46.0,
      6.667
     ]
    },
    {
     "id": "S27.05",
     "kind": "example",
     "label": "Keyboard · 80",
     "text": "والرابع كيبورد بتمانين.",
     "audio": "audio/S27-05.mp3",
     "dur": 2.44,
     "off": 1071.72,
     "rect": [
      5.0,
      56.667,
      46.0,
      6.666
     ]
    },
    {
     "id": "S27.06",
     "kind": "point",
     "label": "Price change",
     "text": "التغيير في الصف التالت رفع المبلغ من تلتمية لتلتمية وخمسين.",
     "audio": "audio/S27-06.mp3",
     "dur": 5.52,
     "off": 1074.16,
     "rect": [
      55.0,
      29.667,
      40.0,
      16.333
     ]
    },
    {
     "id": "S27.07",
     "kind": "point",
     "label": "Cable removed",
     "text": "والصف الخامس بتاع الكابل اتحذف.",
     "audio": "audio/S27-07.mp3",
     "dur": 3.08,
     "off": 1079.68,
     "rect": [
      55.0,
      49.0,
      40.0,
      16.333
     ]
    },
    {
     "id": "S27.08",
     "kind": "note",
     "label": "Files before compaction",
     "text": "النتيجة المقروءة هي نفسها، بس على القرص الملفات الأصلية والتغييرات بيفضلوا منفصلين لحد الدمج.",
     "audio": "audio/S27-08.mp3",
     "dur": 8.6,
     "off": 1082.76,
     "rect": [
      4.5,
      73.667,
      63.417,
      3.333
     ]
    }
   ]
  },
  {
   "page": 29,
   "srcPage": 28,
   "title": "Compaction and Locking",
   "label": "Compaction and Locking",
   "note": "",
   "rail": "Compaction and Locking",
   "image": "slides/slide-029.webp",
   "plate": "slides/plate-029.webp",
   "segments": [
    {
     "id": "S28.00",
     "kind": "title",
     "label": "Compaction and Locking",
     "text": "إزاي بننظّم الملفات ونحمي العمليات المتزامنة؟",
     "audio": "audio/S28-00.mp3",
     "dur": 4.28,
     "off": 1091.36,
     "rect": [
      27.5,
      19.222,
      45.083,
      6.334
     ]
    },
    {
     "id": "S28.01",
     "kind": "point",
     "label": "Compaction",
     "text": "نبدأ بدمج الملفات.",
     "audio": "audio/S28-01.mp3",
     "dur": 2.16,
     "off": 1095.64,
     "rect": [
      5.0,
      29.667,
      43.0,
      8.666
     ]
    },
    {
     "id": "S28.02",
     "kind": "point",
     "label": "Periodic merging",
     "text": "بنضم تغييرات دلتا للملفات الأساسية بشكل دوري.",
     "audio": "audio/S28-02.mp3",
     "dur": 4.48,
     "off": 1097.8,
     "rect": [
      5.0,
      38.333,
      43.0,
      8.334
     ]
    },
    {
     "id": "S28.03",
     "kind": "point",
     "label": "Metastore jobs",
     "text": "ده بيتم بمهام في الخلفية بيبدأها الميتاستور.",
     "audio": "audio/S28-03.mp3",
     "dur": 4.36,
     "off": 1102.28,
     "rect": [
      5.0,
      46.667,
      43.0,
      8.0
     ]
    },
    {
     "id": "S28.04",
     "kind": "point",
     "label": "Minor compaction",
     "text": "الدمج الصغير بيجمع ملفات دلتا بس.",
     "audio": "audio/S28-04.mp3",
     "dur": 3.6,
     "off": 1106.64,
     "rect": [
      5.0,
      54.667,
      43.0,
      4.666
     ]
    },
    {
     "id": "S28.05",
     "kind": "point",
     "label": "Major compaction",
     "text": "والدمج الكبير بيعيد كتابة الأساسي ويطبّق الحذف.",
     "audio": "audio/S28-05.mp3",
     "dur": 4.48,
     "off": 1110.24,
     "rect": [
      5.0,
      59.333,
      43.0,
      11.667
     ]
    },
    {
     "id": "S28.06",
     "kind": "point",
     "label": "Locking",
     "text": "على اليمين الأقفال.",
     "audio": "audio/S28-06.mp3",
     "dur": 2.44,
     "off": 1114.72,
     "rect": [
      52.0,
      29.667,
      43.0,
      8.666
     ]
    },
    {
     "id": "S28.07",
     "kind": "point",
     "label": "Table and partition locks",
     "text": "هايف بتدعم قفل الجدول أو الجزء.",
     "audio": "audio/S28-07.mp3",
     "dur": 3.2,
     "off": 1117.16,
     "rect": [
      52.0,
      38.333,
      43.0,
      8.334
     ]
    },
    {
     "id": "S28.08",
     "kind": "point",
     "label": "Row lock limitation",
     "text": "مفيش قفل على مستوى الصف في النموذج ده.",
     "audio": "audio/S28-08.mp3",
     "dur": 3.16,
     "off": 1120.36,
     "rect": [
      52.0,
      46.667,
      43.0,
      5.0
     ]
    },
    {
     "id": "S28.09",
     "kind": "point",
     "label": "Reader snapshots",
     "text": "والقرّاء اللي بيشتغلوا في نفس الوقت بيشوفوا لقطة من البيانات المثبّتة.",
     "audio": "audio/S28-09.mp3",
     "dur": 5.04,
     "off": 1123.52,
     "rect": [
      52.0,
      51.667,
      43.0,
      13.0
     ]
    }
   ]
  },
  {
   "page": 30,
   "srcPage": 29,
   "title": "Strategy Comparison",
   "label": "Strategy Comparison",
   "note": "",
   "rail": "Strategy Comparison",
   "image": "slides/slide-030.webp",
   "plate": "slides/plate-030.webp",
   "segments": [
    {
     "id": "S29.00",
     "kind": "title",
     "label": "Strategy Comparison",
     "text": "إيه اللي يخلّينا نختار طريقة من الاتنين؟",
     "audio": "audio/S29-00.mp3",
     "dur": 3.6,
     "off": 1128.56,
     "rect": [
      38.583,
      19.333,
      22.834,
      6.223
     ]
    },
    {
     "id": "S29.01",
     "kind": "point",
     "label": "Two strategies",
     "text": "بنقارن التغيير الواسع بالتغيير الدقيق.",
     "audio": "audio/S29-01.mp3",
     "dur": 4.12,
     "off": 1132.16,
     "rect": [
      5.0,
      29.667,
      90.0,
      7.0
     ]
    },
    {
     "id": "S29.02",
     "kind": "point",
     "label": "Unit of change",
     "text": "الوحدة في الأول جدول أو جزء، وفي التاني صف.",
     "audio": "audio/S29-02.mp3",
     "dur": 5.08,
     "off": 1136.28,
     "rect": [
      5.0,
      36.667,
      90.0,
      6.666
     ]
    },
    {
     "id": "S29.03",
     "kind": "point",
     "label": "Data written",
     "text": "الأول بيكتب الجزء كله، والتاني الصفوف المتغيّرة بس.",
     "audio": "audio/S29-03.mp3",
     "dur": 4.56,
     "off": 1141.36,
     "rect": [
      5.0,
      43.333,
      90.0,
      6.667
     ]
    },
    {
     "id": "S29.04",
     "kind": "point",
     "label": "Existing files",
     "text": "الملفات القديمة بتتبدّل في الأول وبتفضل لحد الدمج في التاني.",
     "audio": "audio/S29-04.mp3",
     "dur": 5.28,
     "off": 1145.92,
     "rect": [
      5.0,
      50.0,
      90.0,
      6.667
     ]
    },
    {
     "id": "S29.05",
     "kind": "point",
     "label": "Read cost",
     "text": "القراءة مسح مباشر في الأول، ودمج الأساسي مع دلتا في التاني.",
     "audio": "audio/S29-05.mp3",
     "dur": 5.6,
     "off": 1151.2,
     "rect": [
      5.0,
      56.667,
      90.0,
      6.666
     ]
    },
    {
     "id": "S29.06",
     "kind": "point",
     "label": "Maintenance",
     "text": "الطريقة التانية محتاجة صيانة بالدمج الدوري.",
     "audio": "audio/S29-06.mp3",
     "dur": 3.6,
     "off": 1156.8,
     "rect": [
      5.0,
      63.333,
      90.0,
      6.667
     ]
    },
    {
     "id": "S29.07",
     "kind": "point",
     "label": "Table requirement",
     "text": "الأولى تشتغل مع أي جدول، والتانية محتاجة جدول بيدعم المعاملات.",
     "audio": "audio/S29-07.mp3",
     "dur": 5.96,
     "off": 1160.4,
     "rect": [
      5.0,
      70.0,
      90.0,
      7.0
     ]
    }
   ]
  },
  {
   "page": 31,
   "srcPage": 30,
   "title": "Cloudera Impala",
   "label": "Cloudera Impala",
   "note": "",
   "rail": "Cloudera Impala",
   "image": "slides/slide-031.webp",
   "plate": "slides/plate-031.webp",
   "segments": [
    {
     "id": "S30.00",
     "kind": "title",
     "label": "Cloudera Impala",
     "text": "إيه البدائل المتاحة لأباتشي هايف؟",
     "audio": "audio/S30-00.mp3",
     "dur": 3.4,
     "off": 1166.36,
     "rect": [
      19.667,
      5.667,
      52.25,
      6.889
     ]
    },
    {
     "id": "S30.01",
     "kind": "point",
     "label": "Interactive SQL",
     "text": "إمبالا من كلاوديرا محرك إس كيو إل تفاعلي مفتوح المصدر. المقارنة هنا بتشير لتحسّن في الأداء في حدود عشر أضعاف هايف على ماب ريديوس.",
     "audio": "audio/S30-01.mp3",
     "dur": 10.6,
     "off": 1169.76,
     "rect": [
      0.75,
      15.0,
      94.917,
      19.556
     ]
    },
    {
     "id": "S30.02",
     "kind": "point",
     "label": "Daemon per DataNode",
     "text": "على كل داتا نود فيه خدمة إمبالا، والعميل بيتّصل بواحدة منهم عشان تبقى المنسق للاستعلام.",
     "audio": "audio/S30-02.mp3",
     "dur": 7.32,
     "off": 1180.36,
     "rect": [
      0.75,
      37.111,
      95.333,
      19.445
     ]
    },
    {
     "id": "S30.03",
     "kind": "point",
     "label": "Query coordination",
     "text": "المنسق بيوزّع الشغل على باقي الخدمات وبيجمع ردودها في نتيجة واحدة.",
     "audio": "audio/S30-03.mp3",
     "dur": 5.92,
     "off": 1187.68,
     "rect": [
      4.25,
      59.111,
      95.0,
      12.111
     ]
    },
    {
     "id": "S30.04",
     "kind": "point",
     "label": "Hive compatibility",
     "text": "إمبالا بتستخدم هايف ميتاستور وبتدعم صيغ هايف ومعظم أوامر هايف كيو إل وإس كيو إل اتنين وتسعين، فممكن ننقل الشغل بينهم أو نشغّلهم مع بعض.",
     "audio": "audio/S30-04.mp3",
     "dur": 12.76,
     "off": 1193.6,
     "rect": [
      0.75,
      73.778,
      98.5,
      19.444
     ]
    }
   ]
  },
  {
   "page": 32,
   "srcPage": 31,
   "title": "Presto, Drill, Spark SQL and Phoenix",
   "label": "Presto, Drill, Spark SQL and Phoenix",
   "note": "",
   "rail": "Presto, Drill, Spark SQL and Phoenix",
   "image": "slides/slide-032.webp",
   "plate": "slides/plate-032.webp",
   "segments": [
    {
     "id": "S31.00",
     "kind": "title",
     "label": "Presto, Drill, Spark SQL and Phoenix",
     "text": "نكمّل بدائل هايف المفتوحة المصدر.",
     "audio": "audio/S31-00.mp3",
     "dur": 3.12,
     "off": 1206.36,
     "rect": [
      19.667,
      5.667,
      52.25,
      6.889
     ]
    },
    {
     "id": "S31.01",
     "kind": "note",
     "label": "Impala comparison link",
     "text": "الرابط هنا فيه تفاصيل أكتر عن المقارنة بين إمبالا وهايف.",
     "audio": "audio/S31-01.mp3",
     "dur": 5.32,
     "off": 1209.48,
     "rect": [
      0.75,
      15.111,
      97.5,
      12.0
     ]
    },
    {
     "id": "S31.02",
     "kind": "point",
     "label": "Open-source alternatives",
     "text": "من البدائل بريستو من فيسبوك وأباتشي دريل وسبارك إس كيو إل.",
     "audio": "audio/S31-02.mp3",
     "dur": 6.12,
     "off": 1214.8,
     "rect": [
      0.75,
      29.778,
      87.25,
      12.111
     ]
    },
    {
     "id": "S31.03",
     "kind": "point",
     "label": "Presto and Drill",
     "text": "بريستو ودريل قريبين من معمارية إمبالا، ودريل بيستهدف معيار إس كيو إل ألفين وحداشر.",
     "audio": "audio/S31-03.mp3",
     "dur": 7.76,
     "off": 1220.92,
     "rect": [
      0.75,
      44.333,
      98.167,
      12.111
     ]
    },
    {
     "id": "S31.04",
     "kind": "point",
     "label": "Spark SQL",
     "text": "سبارك إس كيو إل بتستخدم سبارك كمحرّك وبتسمح نكتب استعلامات إس كيو إل جوه برامج سبارك.",
     "audio": "audio/S31-04.mp3",
     "dur": 7.16,
     "off": 1228.68,
     "rect": [
      0.75,
      59.0,
      94.583,
      12.222
     ]
    },
    {
     "id": "S31.05",
     "kind": "point",
     "label": "Phoenix and HBase",
     "text": "أباتشي فينيكس بتوفّر إس كيو إل فوق إتش بيس. درايفر جي دي بي سي بيحوّل الاستعلامات لعمليات مسح، وبيستفيد من المعالجات المساعدة عشان يجمّع البيانات على السيرفر.",
     "audio": "audio/S31-05.mp3",
     "dur": 13.04,
     "off": 1235.84,
     "rect": [
      0.75,
      73.667,
      96.0,
      26.333
     ]
    }
   ]
  },
  {
   "page": 33,
   "srcPage": 32,
   "title": "Hive on Spark vs Spark SQL",
   "label": "Hive on Spark vs Spark SQL",
   "note": "",
   "rail": "Hive on Spark vs Spark SQL",
   "image": "slides/slide-033.webp",
   "plate": "slides/plate-033.webp",
   "segments": [
    {
     "id": "S32.00",
     "kind": "title",
     "label": "Hive on Spark vs Spark SQL",
     "text": "فيه فرق مهم بين طريقتين لاستخدام سبارك.",
     "audio": "audio/S32-00.mp3",
     "dur": 4.16,
     "off": 1248.88,
     "rect": [
      19.667,
      5.667,
      52.25,
      6.889
     ]
    },
    {
     "id": "S32.01",
     "kind": "note",
     "label": "Two ways to use Spark",
     "text": "سبارك إس كيو إل حاجة، واختيار سبارك كمحرك تنفيذ من جوه هايف حاجة تانية.",
     "audio": "audio/S32-01.mp3",
     "dur": 6.32,
     "off": 1253.04,
     "rect": [
      0.75,
      15.111,
      96.667,
      12.111
     ]
    },
    {
     "id": "S32.02",
     "kind": "point",
     "label": "Hive features",
     "text": "هايف على سبارك جزء من مشروع هايف، فبيدّينا خصائص هايف كاملة.",
     "audio": "audio/S32-02.mp3",
     "dur": 5.92,
     "off": 1259.36,
     "rect": [
      0.75,
      29.778,
      98.083,
      12.111
     ]
    },
    {
     "id": "S32.03",
     "kind": "point",
     "label": "Spark SQL compatibility",
     "text": "إنما سبارك إس كيو إل محرك استعلام مستقل عنده درجة من التوافق مع هايف.",
     "audio": "audio/S32-03.mp3",
     "dur": 6.72,
     "off": 1265.28,
     "rect": [
      0.75,
      44.444,
      98.417,
      12.112
     ]
    }
   ]
  },
  {
   "page": 34,
   "srcPage": 33,
   "title": "Hive Architecture",
   "label": "Hive Architecture",
   "note": "",
   "rail": "Hive Architecture",
   "image": "slides/slide-034.webp",
   "plate": "slides/plate-034.webp",
   "segments": [
    {
     "id": "S33.00",
     "kind": "title",
     "label": "Hive Architecture",
     "text": "نتتبّع مكوّنات أباتشي هايف من العميل لحد التخزين.",
     "audio": "audio/S33-00.mp3",
     "dur": 5.44,
     "off": 1272.0,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.889
     ]
    },
    {
     "id": "S33.01",
     "kind": "point",
     "label": "Thrift client",
     "text": "على الشمال تطبيق ثريفت بيتّصل عن طريق عميل هايف ثريفت.",
     "audio": "audio/S33-01.mp3",
     "dur": 6.16,
     "off": 1277.44,
     "rect": [
      0.25,
      26.667,
      30.75,
      23.666
     ]
    },
    {
     "id": "S33.02",
     "kind": "point",
     "label": "JDBC application",
     "text": "وتطبيق جي دي بي سي زي بي لاين بيستخدم الدرايفر بتاعه.",
     "audio": "audio/S33-02.mp3",
     "dur": 5.44,
     "off": 1283.6,
     "rect": [
      0.25,
      50.667,
      30.75,
      18.0
     ]
    },
    {
     "id": "S33.03",
     "kind": "point",
     "label": "ODBC application",
     "text": "وتطبيق أو دي بي سي له درايفر مخصوص برضه.",
     "audio": "audio/S33-03.mp3",
     "dur": 3.88,
     "off": 1289.04,
     "rect": [
      0.25,
      69.0,
      30.75,
      18.333
     ]
    },
    {
     "id": "S33.04",
     "kind": "point",
     "label": "Hive services",
     "text": "في خدمات هايف، العملاء بيوصلوا للسيرفر، وفيه كمان سطر أوامر وواجهة ويب.",
     "audio": "audio/S33-04.mp3",
     "dur": 6.52,
     "off": 1292.92,
     "rect": [
      31.25,
      26.667,
      21.75,
      60.333
     ]
    },
    {
     "id": "S33.05",
     "kind": "point",
     "label": "Driver",
     "text": "الدرايفر في النص بيربط طرق الدخول دي بخدمات التنفيذ والتخزين.",
     "audio": "audio/S33-05.mp3",
     "dur": 5.12,
     "off": 1299.44,
     "rect": [
      53.0,
      26.667,
      14.0,
      60.333
     ]
    },
    {
     "id": "S33.06",
     "kind": "point",
     "label": "Backend services",
     "text": "الخدمات على اليمين هي الميتاستور ونظام الملفات ومحرك التنفيذ.",
     "audio": "audio/S33-06.mp3",
     "dur": 6.84,
     "off": 1304.56,
     "rect": [
      67.0,
      32.667,
      17.5,
      56.333
     ]
    },
    {
     "id": "S33.07",
     "kind": "point",
     "label": "Metastore database",
     "text": "الميتاستور له قاعدة بيانات بتحفظ البيانات الوصفية.",
     "audio": "audio/S33-07.mp3",
     "dur": 5.16,
     "off": 1311.4,
     "rect": [
      84.75,
      23.333,
      15.25,
      28.334
     ]
    },
    {
     "id": "S33.08",
     "kind": "point",
     "label": "Hadoop cluster",
     "text": "ونظام الملفات ومحرك التنفيذ بيتعاملوا مع مجموعة هادوب.",
     "audio": "audio/S33-08.mp3",
     "dur": 5.28,
     "off": 1316.56,
     "rect": [
      84.75,
      52.0,
      15.25,
      30.667
     ]
    }
   ]
  },
  {
   "page": 35,
   "srcPage": 34,
   "title": "Thrift and JDBC Clients",
   "label": "Thrift and JDBC Clients",
   "note": "",
   "rail": "Thrift and JDBC Clients",
   "image": "slides/slide-035.webp",
   "plate": "slides/plate-035.webp",
   "segments": [
    {
     "id": "S34.00",
     "kind": "title",
     "label": "Thrift and JDBC Clients",
     "text": "هنركّز على جزء العملاء في معمارية هايف.",
     "audio": "audio/S34-00.mp3",
     "dur": 3.88,
     "off": 1321.84,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S34.01",
     "kind": "point",
     "label": "Hive clients",
     "text": "إزاي التطبيقات بتتّصل بهايف؟",
     "audio": "audio/S34-01.mp3",
     "dur": 2.92,
     "off": 1325.72,
     "rect": [
      5.5,
      15.667,
      21.75,
      5.777
     ]
    },
    {
     "id": "S34.02",
     "kind": "point",
     "label": "Connection layer",
     "text": "العملاء والدرايفرز وسطاء بيوصلوا التطبيقات بهايف سيرفر.",
     "audio": "audio/S34-02.mp3",
     "dur": 5.04,
     "off": 1328.64,
     "rect": [
      0.75,
      22.889,
      98.5,
      11.333
     ]
    },
    {
     "id": "S34.03",
     "kind": "point",
     "label": "Thrift languages",
     "text": "السيرفر بيقدّم خدمة ثريفت، فأي لغة بتدعمها تقدر تتّصل بيه. وفيه مشاريع بتوفّر عملاء لبايثون وروبي.",
     "audio": "audio/S34-03.mp3",
     "dur": 7.72,
     "off": 1333.68,
     "rect": [
      0.75,
      39.222,
      98.583,
      19.556
     ]
    },
    {
     "id": "S34.04",
     "kind": "point",
     "label": "JDBC for Java",
     "text": "درايفر جي دي بي سي بيسهّل دمج تطبيقات جافا، فالتطبيق بيتّصل بسيرفر شغّال في عملية منفصلة عن طريق اسم الجهاز ورقم المنفذ.",
     "audio": "audio/S34-04.mp3",
     "dur": 10.4,
     "off": 1341.4,
     "rect": [
      0.75,
      63.111,
      98.667,
      19.556
     ]
    }
   ]
  },
  {
   "page": 36,
   "srcPage": 35,
   "title": "ODBC Clients",
   "label": "ODBC Clients",
   "note": "",
   "rail": "ODBC Clients",
   "image": "slides/slide-036.webp",
   "plate": "slides/plate-036.webp",
   "segments": [
    {
     "id": "S35.00",
     "kind": "title",
     "label": "ODBC Clients",
     "text": "نكمّل جانب الاتصال في معمارية هايف.",
     "audio": "audio/S35-00.mp3",
     "dur": 3.04,
     "off": 1351.8,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S35.01",
     "kind": "point",
     "label": "ODBC clients",
     "text": "هنا عميل بيدعم أو دي بي سي.",
     "audio": "audio/S35-01.mp3",
     "dur": 2.44,
     "off": 1354.84,
     "rect": [
      5.5,
      16.0,
      21.75,
      6.222
     ]
    },
    {
     "id": "S35.02",
     "kind": "point",
     "label": "BI connections",
     "text": "الدرايفر ده بيوصل التطبيقات اللي بتدعم البروتوكول، زي برامج ذكاء الأعمال، بهايف.",
     "audio": "audio/S35-02.mp3",
     "dur": 6.52,
     "off": 1357.28,
     "rect": [
      0.75,
      29.444,
      98.583,
      12.223
     ]
    },
    {
     "id": "S35.03",
     "kind": "point",
     "label": "Driver availability",
     "text": "توزيعة أباتشي هايف ما بيجيش معاها الدرايفر ده، لكن فيه مورّدين بيوفّروه مجانًا.",
     "audio": "audio/S35-03.mp3",
     "dur": 6.2,
     "off": 1363.8,
     "rect": [
      4.25,
      44.222,
      95.167,
      12.111
     ]
    },
    {
     "id": "S35.04",
     "kind": "note",
     "label": "Thrift communication",
     "text": "وزي جي دي بي سي، الدرايفر بيستخدم ثريفت في التواصل مع هايف سيرفر.",
     "audio": "audio/S35-04.mp3",
     "dur": 5.8,
     "off": 1370.0,
     "rect": [
      4.333,
      58.889,
      69.584,
      4.667
     ]
    }
   ]
  },
  {
   "page": 37,
   "srcPage": 36,
   "title": "Hive Service Interfaces",
   "label": "Hive Service Interfaces",
   "note": "",
   "rail": "Hive Service Interfaces",
   "image": "slides/slide-037.webp",
   "plate": "slides/plate-037.webp",
   "segments": [
    {
     "id": "S36.00",
     "kind": "title",
     "label": "Hive Service Interfaces",
     "text": "هنشوف طرق التعامل مع هايف.",
     "audio": "audio/S36-00.mp3",
     "dur": 2.56,
     "off": 1375.8,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S36.01",
     "kind": "point",
     "label": "Hive services",
     "text": "خدمات هايف هي نقطة التواصل.",
     "audio": "audio/S36-01.mp3",
     "dur": 3.0,
     "off": 1378.36,
     "rect": [
      3.333,
      15.889,
      25.667,
      6.111
     ]
    },
    {
     "id": "S36.02",
     "kind": "point",
     "label": "Client interactions",
     "text": "الخدمات دي بتتوسّط بين العميل والنظام.",
     "audio": "audio/S36-02.mp3",
     "dur": 3.88,
     "off": 1381.36,
     "rect": [
      0.75,
      25.778,
      92.333,
      4.0
     ]
    },
    {
     "id": "S36.03",
     "kind": "point",
     "label": "CLI",
     "text": "واجهة سطر الأوامر التقليدية هي الافتراضية هنا، وبتحتاج نسخة محلية من كل المكونات والإعدادات.",
     "audio": "audio/S36-03.mp3",
     "dur": 8.08,
     "off": 1385.24,
     "rect": [
      0.75,
      34.778,
      98.667,
      12.222
     ]
    },
    {
     "id": "S36.04",
     "kind": "point",
     "label": "Beeline",
     "text": "بي لاين واجهة أوامر ممكن تشتغل بشكل مدمج، أو تتّصل بهايف سيرفر اتنين عن طريق جي دي بي سي.",
     "audio": "audio/S36-04.mp3",
     "dur": 7.48,
     "off": 1393.32,
     "rect": [
      0.75,
      51.444,
      98.583,
      18.667
     ]
    },
    {
     "id": "S36.05",
     "kind": "point",
     "label": "Web interfaces",
     "text": "واجهة هايف على الويب بديل بسيط لسطر الأوامر من غير تثبيت عميل. ومن واجهات هادوب هيو، لتشغيل الاستعلامات وتصفّح الميتاستور.",
     "audio": "audio/S36-05.mp3",
     "dur": 11.64,
     "off": 1400.8,
     "rect": [
      0.75,
      75.333,
      98.583,
      24.667
     ]
    }
   ]
  },
  {
   "page": 38,
   "srcPage": 37,
   "title": "HiveServer2",
   "label": "HiveServer2",
   "note": "",
   "rail": "HiveServer2",
   "image": "slides/slide-038.webp",
   "plate": "slides/plate-038.webp",
   "segments": [
    {
     "id": "S37.00",
     "kind": "title",
     "label": "HiveServer2",
     "text": "إزاي الخدمات بتدعم أكتر من تطبيق؟",
     "audio": "audio/S37-00.mp3",
     "dur": 3.56,
     "off": 1412.44,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S37.01",
     "kind": "point",
     "label": "Server service",
     "text": "نركّز على خدمة السيرفر.",
     "audio": "audio/S37-01.mp3",
     "dur": 2.36,
     "off": 1416.0,
     "rect": [
      3.333,
      15.889,
      25.667,
      6.111
     ]
    },
    {
     "id": "S37.02",
     "kind": "point",
     "label": "Thrift access",
     "text": "هايف سيرفر اتنين بيشغّل هايف كسيرفر بيقدّم خدمة ثريفت لعملاء مكتوبين بلغات مختلفة.",
     "audio": "audio/S37-02.mp3",
     "dur": 7.88,
     "off": 1418.36,
     "rect": [
      0.75,
      26.111,
      98.583,
      12.445
     ]
    },
    {
     "id": "S37.03",
     "kind": "point",
     "label": "Remote queries and sessions",
     "text": "العملاء بيقدروا يبعتوا هايف كيو إل من جوه البرامج ويديروا الجلسات وينفّذوا الاستعلامات عن بُعد.",
     "audio": "audio/S37-03.mp3",
     "dur": 7.6,
     "off": 1426.24,
     "rect": [
      5.75,
      42.889,
      93.5,
      12.111
     ]
    },
    {
     "id": "S37.04",
     "kind": "point",
     "label": "Authentication and concurrency",
     "text": "الإصدار التاني زوّد دعم التحقّق من الهوية وشغل أكتر من مستخدم في نفس الوقت.",
     "audio": "audio/S37-04.mp3",
     "dur": 6.8,
     "off": 1433.84,
     "rect": [
      5.75,
      59.333,
      93.5,
      12.223
     ]
    },
    {
     "id": "S37.05",
     "kind": "point",
     "label": "Supported connectors",
     "text": "والتطبيقات اللي بتستخدم ثريفت أو جي دي بي سي أو أو دي بي سي بتتّصل بالخدمة عشان تشغّل استعلاماتها.",
     "audio": "audio/S37-05.mp3",
     "dur": 8.44,
     "off": 1440.64,
     "rect": [
      5.75,
      76.0,
      93.583,
      12.111
     ]
    }
   ]
  },
  {
   "page": 39,
   "srcPage": 38,
   "title": "Execution Engines",
   "label": "Execution Engines",
   "note": "",
   "rail": "Execution Engines",
   "image": "slides/slide-039.webp",
   "plate": "slides/plate-039.webp",
   "segments": [
    {
     "id": "S38.00",
     "kind": "title",
     "label": "Execution Engines",
     "text": "مين بينفّذ شغل هايف؟",
     "audio": "audio/S38-00.mp3",
     "dur": 2.84,
     "off": 1449.08,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S38.01",
     "kind": "point",
     "label": "Execution layer",
     "text": "نركّز على محرك التنفيذ.",
     "audio": "audio/S38-01.mp3",
     "dur": 2.8,
     "off": 1451.92,
     "rect": [
      3.333,
      15.889,
      42.417,
      6.222
     ]
    },
    {
     "id": "S38.02",
     "kind": "point",
     "label": "MapReduce, Tez and Spark",
     "text": "هايف اتكتبت في الأصل لماب ريديوس، وهو الاختيار الافتراضي في الوصف هنا. فيه كمان أباتشي تيز، والشريحة بتشير لتطوير دعم سبارك.",
     "audio": "audio/S38-02.mp3",
     "dur": 10.56,
     "off": 1454.72,
     "rect": [
      0.75,
      25.778,
      98.667,
      19.444
     ]
    },
    {
     "id": "S38.03",
     "kind": "point",
     "label": "DAG engines",
     "text": "تيز وسبارك بيشغّلوا العمليات في رسم موجّه من غير دورات، وده بيدي مرونة وأداء أعلى من ماب ريديوس.",
     "audio": "audio/S38-03.mp3",
     "dur": 8.56,
     "off": 1465.28,
     "rect": [
      0.75,
      49.556,
      98.667,
      12.111
     ]
    },
    {
     "id": "S38.04",
     "kind": "example",
     "label": "Selecting Spark",
     "text": "عشان نختار سبارك، بنستخدم أمر سِت ونضبط خاصية هايف إكسيكيوشن إنجن على سبارك.",
     "audio": "audio/S38-04.mp3",
     "dur": 7.88,
     "off": 1473.84,
     "rect": [
      0.75,
      66.111,
      94.333,
      4.778
     ]
    }
   ]
  },
  {
   "page": 40,
   "srcPage": 39,
   "title": "Execution Engine Tasks",
   "label": "Execution Engine Tasks",
   "note": "",
   "rail": "Execution Engine Tasks",
   "image": "slides/slide-040.webp",
   "plate": "slides/plate-040.webp",
   "segments": [
    {
     "id": "S39.00",
     "kind": "title",
     "label": "Execution Engine Tasks",
     "text": "وظائف التنفيذ في هايف بتتوزّع إزاي؟",
     "audio": "audio/S39-00.mp3",
     "dur": 3.24,
     "off": 1481.72,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S39.01",
     "kind": "point",
     "label": "Execution layer",
     "text": "خلّينا نمشي مع محرك التنفيذ.",
     "audio": "audio/S39-01.mp3",
     "dur": 2.6,
     "off": 1484.96,
     "rect": [
      3.333,
      15.889,
      42.417,
      6.222
     ]
    },
    {
     "id": "S39.02",
     "kind": "point",
     "label": "Four responsibilities",
     "text": "عندنا أربع مهام رئيسية.",
     "audio": "audio/S39-02.mp3",
     "dur": 2.36,
     "off": 1487.56,
     "rect": [
      0.75,
      25.778,
      77.667,
      4.778
     ]
    },
    {
     "id": "S39.03",
     "kind": "point",
     "label": "Running the plan",
     "text": "أولًا بينفّذ الخطة اللي ولّدها مترجم الاستعلام.",
     "audio": "audio/S39-03.mp3",
     "dur": 4.04,
     "off": 1489.92,
     "rect": [
      0.75,
      34.889,
      98.5,
      12.111
     ]
    },
    {
     "id": "S39.04",
     "kind": "point",
     "label": "Generating jobs",
     "text": "تانيًا بيولّد المهام اللازمة للمعالجة المتوازية حسب المحرك المختار، زي ماب ريديوس.",
     "audio": "audio/S39-04.mp3",
     "dur": 7.28,
     "off": 1493.96,
     "rect": [
      0.75,
      51.333,
      98.5,
      12.223
     ]
    },
    {
     "id": "S39.05",
     "kind": "point",
     "label": "Submitting jobs",
     "text": "تالتًا بيبعت الشغل لمجموعة هادوب أو بيئة حوسبة متوافقة.",
     "audio": "audio/S39-05.mp3",
     "dur": 6.28,
     "off": 1501.24,
     "rect": [
      0.75,
      67.889,
      98.667,
      12.222
     ]
    },
    {
     "id": "S39.06",
     "kind": "point",
     "label": "Monitoring progress",
     "text": "وأخيرًا بيراقب التقدّم باستمرار عشان نعرف الشغل خلص منه قد إيه والأداء عامل إزاي.",
     "audio": "audio/S39-06.mp3",
     "dur": 7.16,
     "off": 1507.52,
     "rect": [
      0.75,
      84.333,
      98.583,
      12.223
     ]
    }
   ]
  },
  {
   "page": 41,
   "srcPage": 40,
   "title": "Driver, Compiler and Optimizer",
   "label": "Driver, Compiler and Optimizer",
   "note": "",
   "rail": "Driver, Compiler and Optimizer",
   "image": "slides/slide-041.webp",
   "plate": "slides/plate-041.webp",
   "segments": [
    {
     "id": "S40.00",
     "kind": "title",
     "label": "Driver, Compiler and Optimizer",
     "text": "إزاي الاستعلام بيتحوّل لخطة؟",
     "audio": "audio/S40-00.mp3",
     "dur": 2.88,
     "off": 1514.68,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S40.01",
     "kind": "point",
     "label": "Driver",
     "text": "البداية عند هايف درايفر.",
     "audio": "audio/S40-01.mp3",
     "dur": 2.36,
     "off": 1517.56,
     "rect": [
      3.333,
      15.889,
      23.667,
      6.111
     ]
    },
    {
     "id": "S40.02",
     "kind": "point",
     "label": "Query entry points",
     "text": "الدرايفر بيستقبل الطلب من الويب أو سطر الأوامر أو ثريفت أو الدرايفرز، وبيبعته للمترجم وبيشرف على التخطيط المنطقي والفعلي.",
     "audio": "audio/S40-02.mp3",
     "dur": 10.44,
     "off": 1519.92,
     "rect": [
      0.75,
      22.778,
      98.5,
      19.555
     ]
    },
    {
     "id": "S40.03",
     "kind": "point",
     "label": "Compiler",
     "text": "المترجم بيفكّ تركيب الاستعلام ويفحص معنى أجزائه والتعبيرات اللي فيه، وبيحوّل أوامر هايف كيو إل لشغل ماب ريديوس.",
     "audio": "audio/S40-03.mp3",
     "dur": 9.92,
     "off": 1530.36,
     "rect": [
      0.75,
      46.556,
      98.667,
      19.555
     ]
    },
    {
     "id": "S40.04",
     "kind": "point",
     "label": "Optimizer",
     "text": "المُحسِّن بيبني خطة من مهام ماب ريديوس وإتش دي إف إس في رسم موجّه من غير دورات، وبيحسّن الأداء بتطبيق شروط التصفية بدري وتحسين الربط.",
     "audio": "audio/S40-04.mp3",
     "dur": 12.0,
     "off": 1540.28,
     "rect": [
      0.75,
      70.444,
      98.833,
      26.889
     ]
    }
   ]
  },
  {
   "page": 42,
   "srcPage": 41,
   "title": "Hive Metastore",
   "label": "Hive Metastore",
   "note": "",
   "rail": "Hive Metastore",
   "image": "slides/slide-042.webp",
   "plate": "slides/plate-042.webp",
   "segments": [
    {
     "id": "S41.00",
     "kind": "title",
     "label": "Hive Metastore",
     "text": "فين هايف بتحتفظ بمعلومات البيانات؟",
     "audio": "audio/S41-00.mp3",
     "dur": 3.56,
     "off": 1552.28,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S41.01",
     "kind": "point",
     "label": "Metastore",
     "text": "عندنا مكوّن اسمه هايف ميتاستور.",
     "audio": "audio/S41-01.mp3",
     "dur": 3.64,
     "off": 1555.84,
     "rect": [
      3.333,
      15.889,
      30.834,
      6.111
     ]
    },
    {
     "id": "S41.02",
     "kind": "point",
     "label": "Metadata repository",
     "text": "ده المخزن المركزي للبيانات الوصفية.",
     "audio": "audio/S41-02.mp3",
     "dur": 3.24,
     "off": 1559.48,
     "rect": [
      0.75,
      25.778,
      74.083,
      4.778
     ]
    },
    {
     "id": "S41.03",
     "kind": "point",
     "label": "Service and storage",
     "text": "بيتكوّن من جزئين، خدمة بنتعامل معاها ومخزن فعلي للبيانات.",
     "audio": "audio/S41-03.mp3",
     "dur": 5.68,
     "off": 1562.72,
     "rect": [
      5.75,
      34.889,
      93.583,
      11.333
     ]
    },
    {
     "id": "S41.04",
     "kind": "point",
     "label": "Embedded Derby",
     "text": "في الإعداد المدمج المعروض، الخدمة بتشتغل جوه نفس آلة جافا الافتراضية بتاعة هايف، ومعاها قاعدة ديربي مدمجة بتخزّن على القرص المحلي.",
     "audio": "audio/S41-04.mp3",
     "dur": 10.0,
     "off": 1568.4,
     "rect": [
      5.75,
      51.444,
      93.583,
      19.445
     ]
    }
   ]
  },
  {
   "page": 43,
   "srcPage": 42,
   "title": "Embedded Metastore",
   "label": "Embedded Metastore",
   "note": "",
   "rail": "Embedded Metastore",
   "image": "slides/slide-043.webp",
   "plate": "slides/plate-043.webp",
   "segments": [
    {
     "id": "S42.00",
     "kind": "title",
     "label": "Embedded Metastore",
     "text": "نبدأ بأبسط إعداد للبيانات الوصفية.",
     "audio": "audio/S42-00.mp3",
     "dur": 3.56,
     "off": 1578.4,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S42.01",
     "kind": "point",
     "label": "Embedded mode",
     "text": "هنا الميتاستور مدمج.",
     "audio": "audio/S42-01.mp3",
     "dur": 2.64,
     "off": 1581.96,
     "rect": [
      3.333,
      15.889,
      30.834,
      6.111
     ]
    },
    {
     "id": "S42.02",
     "kind": "point",
     "label": "Single-session restriction",
     "text": "الإعداد ده سهل كبداية، لكن نسخة ديربي مدمجة واحدة بس تقدر تفتح ملفات القاعدة في نفس الوقت. عشان كده جلسة هايف واحدة بس تقدر تستخدم نفس الميتاستور.",
     "audio": "audio/S42-02.mp3",
     "dur": 10.84,
     "off": 1584.6,
     "rect": [
      0.75,
      25.667,
      98.583,
      26.889
     ]
    },
    {
     "id": "S42.03",
     "kind": "point",
     "label": "Second connection error",
     "text": "لو حاولنا نشغّل جلسة تانية، هيظهر خطأ وقت فتح الاتصال.",
     "audio": "audio/S42-03.mp3",
     "dur": 4.88,
     "off": 1595.44,
     "rect": [
      0.75,
      56.889,
      98.667,
      11.333
     ]
    },
    {
     "id": "S42.04",
     "kind": "example",
     "label": "One JVM",
     "text": "الرسم بيجمع الدرايفر والميتاستور وقاعدة ديربي جوه نفس بيئة تشغيل جافا.",
     "audio": "audio/S42-04.mp3",
     "dur": 6.08,
     "off": 1600.32,
     "rect": [
      9.583,
      71.667,
      61.0,
      23.889
     ]
    }
   ]
  },
  {
   "page": 44,
   "srcPage": 43,
   "title": "Local Metastore",
   "label": "Local Metastore",
   "note": "",
   "rail": "Local Metastore",
   "image": "slides/slide-044.webp",
   "plate": "slides/plate-044.webp",
   "segments": [
    {
     "id": "S43.00",
     "kind": "title",
     "label": "Local Metastore",
     "text": "إيه اللي اتغيّر في الإعداد المحلي؟",
     "audio": "audio/S43-00.mp3",
     "dur": 2.8,
     "off": 1606.4,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S43.01",
     "kind": "point",
     "label": "Local mode",
     "text": "نتتبّع مكان الميتاستور وقاعدة البيانات.",
     "audio": "audio/S43-01.mp3",
     "dur": 3.84,
     "off": 1609.2,
     "rect": [
      3.333,
      15.889,
      30.834,
      6.111
     ]
    },
    {
     "id": "S43.02",
     "kind": "point",
     "label": "Separate database process",
     "text": "خدمة الميتاستور لسه جوه نفس عملية هايف، لكن قاعدة البيانات بقت شغّالة في عملية منفصلة.",
     "audio": "audio/S43-02.mp3",
     "dur": 7.44,
     "off": 1613.04,
     "rect": [
      0.5,
      29.0,
      97.917,
      18.778
     ]
    },
    {
     "id": "S43.03",
     "kind": "example",
     "label": "MySQL",
     "text": "ماي إس كيو إل اختيار منتشر لقاعدة البيانات المستقلة.",
     "audio": "audio/S43-03.mp3",
     "dur": 4.96,
     "off": 1620.48,
     "rect": [
      0.75,
      52.889,
      76.667,
      4.778
     ]
    },
    {
     "id": "S43.04",
     "kind": "point",
     "label": "Shared database diagram",
     "text": "الرسم فيه خدمتين لهايف، كل واحدة معاها درايفر وميتاستور، والاتنين بيتّصلوا بنفس قاعدة ماي إس كيو إل.",
     "audio": "audio/S43-04.mp3",
     "dur": 8.32,
     "off": 1625.44,
     "rect": [
      7.083,
      60.556,
      61.834,
      37.555
     ]
    }
   ]
  },
  {
   "page": 45,
   "srcPage": 44,
   "title": "Remote Metastore",
   "label": "Remote Metastore",
   "note": "",
   "rail": "Remote Metastore",
   "image": "slides/slide-045.webp",
   "plate": "slides/plate-045.webp",
   "segments": [
    {
     "id": "S44.00",
     "kind": "title",
     "label": "Remote Metastore",
     "text": "نقدر نفصل الخدمة نفسها كمان؟",
     "audio": "audio/S44-00.mp3",
     "dur": 2.44,
     "off": 1633.76,
     "rect": [
      19.083,
      9.333,
      53.417,
      6.334
     ]
    },
    {
     "id": "S44.01",
     "kind": "point",
     "label": "Remote mode",
     "text": "ده إعداد الميتاستور البعيد.",
     "audio": "audio/S44-01.mp3",
     "dur": 3.48,
     "off": 1636.2,
     "rect": [
      3.333,
      15.889,
      30.834,
      6.111
     ]
    },
    {
     "id": "S44.02",
     "kind": "point",
     "label": "Independent servers",
     "text": "سيرفر ميتاستور واحد أو أكتر بيشتغل في عمليات منفصلة عن خدمة هايف، وده بيسهّل الإدارة ويحسّن الأمان.",
     "audio": "audio/S44-02.mp3",
     "dur": 7.88,
     "off": 1639.68,
     "rect": [
      0.5,
      29.0,
      98.75,
      19.556
     ]
    },
    {
     "id": "S44.03",
     "kind": "point",
     "label": "Remote connections",
     "text": "الرسم بيوضّح إن الدرايفرز في خدمتين لهايف يقدروا يتّصلوا بسيرفرات ميتاستور مستقلة، والسيرفرات بترجع لنفس قاعدة ماي إس كيو إل.",
     "audio": "audio/S44-03.mp3",
     "dur": 10.44,
     "off": 1647.56,
     "rect": [
      1.25,
      52.889,
      98.083,
      44.667
     ]
    }
   ]
  },
  {
   "page": 46,
   "srcPage": 45,
   "title": "Managed and External Tables",
   "label": "Managed and External Tables",
   "note": "",
   "rail": "Managed and External Tables",
   "image": "slides/slide-046.webp",
   "plate": "slides/plate-046.webp",
   "segments": [
    {
     "id": "S45.00",
     "kind": "title",
     "label": "Managed and External Tables",
     "text": "جدول هايف بيتكوّن من إيه؟",
     "audio": "audio/S45-00.mp3",
     "dur": 2.8,
     "off": 1658.0,
     "rect": [
      25.583,
      9.333,
      40.334,
      6.889
     ]
    },
    {
     "id": "S45.01",
     "kind": "point",
     "label": "Data and metadata",
     "text": "منطقيًا فيه البيانات نفسها والبيانات الوصفية اللي بتشرح ترتيبها جوه الجدول.",
     "audio": "audio/S45-01.mp3",
     "dur": 6.84,
     "off": 1660.8,
     "rect": [
      0,
      20.667,
      98.583,
      12.111
     ]
    },
    {
     "id": "S45.02",
     "kind": "point",
     "label": "Storage options",
     "text": "البيانات غالبًا على إتش دي إف إس، وممكن على نظام محلي أو إس تري، لكن هايف بتحفظ البيانات الوصفية في قاعدة علائقية.",
     "audio": "audio/S45-02.mp3",
     "dur": 11.52,
     "off": 1667.64,
     "rect": [
      0,
      37.111,
      98.5,
      19.445
     ]
    },
    {
     "id": "S45.03",
     "kind": "point",
     "label": "Managed tables",
     "text": "في الوضع الافتراضي هايف بتدير البيانات وبتنقلها لمجلّد المستودع بتاعها.",
     "audio": "audio/S45-03.mp3",
     "dur": 5.88,
     "off": 1679.16,
     "rect": [
      0,
      61.0,
      98.417,
      12.111
     ]
    },
    {
     "id": "S45.04",
     "kind": "point",
     "label": "External tables",
     "text": "وفي الجدول الخارجي هايف بتشاور على البيانات في مكانها الموجود أصلًا برّه مجلّد المستودع.",
     "audio": "audio/S45-04.mp3",
     "dur": 6.76,
     "off": 1685.04,
     "rect": [
      0,
      77.444,
      98.417,
      12.223
     ]
    }
   ]
  },
  {
   "page": 47,
   "srcPage": 46,
   "title": "Loading a Managed Table",
   "label": "Loading a Managed Table",
   "note": "",
   "rail": "Loading a Managed Table",
   "image": "slides/slide-047.webp",
   "plate": "slides/plate-047.webp",
   "segments": [
    {
     "id": "S46.00",
     "kind": "title",
     "label": "Loading a Managed Table",
     "text": "نختم بمثال لتحميل جدول بتديره هايف.",
     "audio": "audio/S46-00.mp3",
     "dur": 3.76,
     "off": 1691.8,
     "rect": [
      25.583,
      9.333,
      40.334,
      6.889
     ]
    },
    {
     "id": "S46.01",
     "kind": "point",
     "label": "Warehouse directory",
     "text": "وقت التحميل في جدول مُدار، ملف البيانات بيتنقل لمجلّد مستودع هايف.",
     "audio": "audio/S46-01.mp3",
     "dur": 5.96,
     "off": 1695.56,
     "rect": [
      0,
      20.667,
      98.5,
      12.111
     ]
    },
    {
     "id": "S46.02",
     "kind": "example",
     "label": "CREATE TABLE",
     "text": "بنعمل جدول مُدار اسمه مانجد تيبل، فيه عمود نصي واحد اسمه دامي.",
     "audio": "audio/S46-02.mp3",
     "dur": 6.0,
     "off": 1701.52,
     "rect": [
      0,
      37.111,
      98.417,
      4.778
     ]
    },
    {
     "id": "S46.03",
     "kind": "example",
     "label": "LOAD DATA INPATH",
     "text": "بأمر لود داتا إن باث بنختار ملف داتا تكست من مجلّد المستخدم توم ونحمّله في الجدول.",
     "audio": "audio/S46-03.mp3",
     "dur": 7.2,
     "off": 1707.52,
     "rect": [
      3.417,
      44.444,
      95.083,
      4.778
     ]
    },
    {
     "id": "S46.04",
     "kind": "example",
     "label": "New HDFS location",
     "text": "فالملف بيتنقل على إتش دي إف إس لمجلّد الجدول جوه هايف ويرهاوس، وده مكانه الجديد تحت إدارة هايف.",
     "audio": "audio/S46-04.mp3",
     "dur": 8.44,
     "off": 1714.72,
     "rect": [
      3.417,
      51.778,
      95.083,
      12.111
     ]
    }
   ]
  },
  {
   "page": 48,
   "srcPage": 48,
   "title": "هايف: إس كيو إل فوق الملفات",
   "label": "هايف: إس كيو إل فوق الملفات",
   "note": "",
   "rail": "هايف: إس كيو إل فوق الملفات",
   "image": "slides/slide-048.webp",
   "plate": "slides/slide-048.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "هايف: إس كيو إل فوق الملفات",
     "text": "خلاصة المحاضرة دي في تلات حاجات. الأولى إن هايف مش قاعدة بيانات بالمعنى التقليدي: هي واجهة إس كيو إل فوق ملفات على إتش دي إف إس، بتحوّل الاستعلام لمهام ماب ريديوس أو تيز. والتانية إن أهم فرق عن القواعد التقليدية هو توقيت فحص البيانات: التقليدي بيفحص وقت الكتابة، وهايف بتأجّل الفحص لوقت القراءة، فبيكسب تحميل أسرع ومرونة في تعريف الجداول، وبيخسر الفهرسة والضغط اللي بيسرّعوا الاستعلام. والتالتة إن المعاملات والإدخال والتعديل والحذف اتضافوا من صفر نقطة أربعتاشر، بس التحكم لسه أخشن من قاعدة علائقية.",
     "audio": "audio/R1.mp3",
     "dur": 38.36,
     "off": 1723.16,
     "rect": null
    }
   ]
  },
  {
   "page": 49,
   "srcPage": 49,
   "title": "التحديثات: واسع ولا دقيق؟",
   "label": "التحديثات: واسع ولا دقيق؟",
   "note": "",
   "rail": "التحديثات: واسع ولا دقيق؟",
   "image": "slides/slide-049.webp",
   "plate": "slides/slide-049.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "التحديثات: واسع ولا دقيق؟",
     "text": "وعلى ناحية التحديثات، هايف اتبنت على نظام ملفات بيضيف في الآخر ومابيعدّلش في مكانه، فالتعديل كان صعب. الطريقة الواسعة بتعيد كتابة الملف أو الجزء كله بإنسيرت أوفررايت، والتكلفة بتزيد مع حجم الجزء حتى لو الصفوف المتغيّرة قليلة. والطريقة الدقيقة بتسجّل التغيير في ملفات دلتا صغيرة جنب الأساسي: علامة حذف للصف القديم وصف جديد، والقراءة بتدمجهم، والكومباكشن بينضّف في الخلفية، والأقفال على مستوى الجدول أو الجزء.",
     "audio": "audio/R2.mp3",
     "dur": 31.6,
     "off": 1761.52,
     "rect": null
    }
   ]
  },
  {
   "page": 50,
   "srcPage": 50,
   "title": "خريطة Tom White",
   "label": "خريطة Tom White",
   "note": "",
   "rail": "خريطة Tom White",
   "image": "slides/slide-050.webp",
   "plate": "slides/slide-050.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "خريطة Tom White",
     "text": "وعلى خريطة الكتاب، المحاضرة دي جوه Part IV، جزء Related Projects، عند فصل هايف اللي بيشرح إزاي إس كيو إل بيشتغل فوق هادوب، وجنبه Pig وSpark وHBase. وكل اللي جاي بعد كده أدوات بتشتغل فوق نفس الطبقة. وخلاصة المحاضرة في سطر: هايف بتخلي البيانات على إتش دي إف إس تتقرا زي الجداول، والميتاستور هو اللي بيحفظ شكلها.",
     "audio": "audio/R3.mp3",
     "dur": 25.12,
     "off": 1793.12,
     "rect": null
    }
   ]
  }
 ],
 "totalDur": 1818.24
}
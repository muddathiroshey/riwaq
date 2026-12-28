window.CH1_MANIFEST = {
 "version": 3,
 "title": "Big Data Technologies (IS 365) - Lecture 3",
 "slideW": 1920,
 "slideH": 1440,
 "sections": [],
 "slides": [
  {
   "page": 1,
   "srcPage": 1,
   "title": "Big Data Technologies (IS 365) — Lecture 3: MapReduce",
   "label": "Big Data Technologies (IS 365) — Lecture 3: MapReduce",
   "note": "",
   "image": "slides/slide-001.webp",
   "plate": "slides/plate-001.webp",
   "segments": [
    {
     "id": "S01.00",
     "kind": "cover",
     "label": "Cover — Lecture 3: MapReduce",
     "text": "أهلًا بيكم في المحاضرة التالتة من Big Data Technologies (IS 365). بعد ما قارنا المحاضرة اللي فاتت بين Hadoop وقواعد البيانات والـ Grid، النهارده بندخل عملي في قلب Hadoop: تعريفه ومميزاته، مراحل MapReduce كاملة (Map و Shuffle و Reduce و Combiner) بأمثلة Word Count، وبعدين إزاي البيانات بتتدفق وتتحقق الـ Data Locality.",
     "audio": "audio/S01.00.mp3",
     "dur": 21.8,
     "off": 0.0,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 0,
   "srcPage": 0,
   "title": "مقدمة",
   "label": "مقدمة",
   "note": "",
   "rail": "مقدمة",
   "image": "slides/ours-intro-bd3.webp",
   "plate": "slides/ours-intro-bd3.webp",
   "segments": [
    {
     "id": "I1",
     "kind": "narration",
     "label": "مقدمة",
     "text": "المحاضرة دي بتاخدنا لأول مرة جوه المطبخ الفعلي لـ Hadoop و MapReduce. هنبدأ بتعريف سريع لـ Hadoop وتلات أعمدة في Hadoop 2 مع المميزات التسع اللي بتخليه شغال على أجهزة عادية من غير ما يقع. وبعد ما نطمن للأساس ده، هنفكك دورة حياة MapReduce مرحلة مرحلة: Map و Shuffle و Reduce و Combiner، ونشوف الفرق بعينينا في مثال Word Count. وفي الجزء الأخير هنربط الكود بالتخزين عشان نفهم إزاي البيانات بتتقطع لـ Splits وليه الـ Data Locality هي السر الحقيقي في سرعة المعالجة. افتكر طول الوقت إن الشطارة في الأنظمة الموزعة هي إنك تعالج الداتا بالتوازي وبأقل نقل ممكن عبر الشبكة.",
     "audio": "audio/intro-bd3.mp3",
     "dur": 41.56,
     "off": 21.8,
     "rect": null
    }
   ]
  },
  {
   "page": 2,
   "srcPage": 2,
   "title": "Definition of Hadoop",
   "label": "Definition of Hadoop",
   "note": "",
   "image": "slides/slide-002.webp",
   "plate": "slides/plate-002.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "title",
     "text": "نبدأ بتعريف رسمي ومبسّط لـ Apache Hadoop.",
     "audio": "audio/S02.00.mp3",
     "dur": 3.24,
     "off": 63.36,
     "rect": [
      0.0,
      16.0,
      100.0,
      12.5
     ]
    },
    {
     "id": "S02.01",
     "kind": "bullet",
     "label": "Distributed processing on commodity hardware",
     "text": "Hadoop إطار برمجي مجاني ومفتوح المصدر (free software framework) معمول لمعالجة البيانات الضخمة بشكل موزع على مجموعة أجهزة عادية رخيصة (commodity hardware)، باستخدام نماذج برمجة بسيطة.",
     "audio": "audio/S02.01.mp3",
     "dur": 14.44,
     "off": 66.6,
     "rect": [
      0.0,
      28.5,
      100.0,
      29.0
     ]
    },
    {
     "id": "S02.02",
     "kind": "bullet",
     "label": "Middleware written in Java",
     "text": "هو عبارة عن طبقة middleware بتدير cluster من الكمبيوترات واتكتب أصلًا بلغة Java.",
     "audio": "audio/S02.02.mp3",
     "dur": 6.32,
     "off": 81.04,
     "rect": [
      0.0,
      57.5,
      100.0,
      15.0
     ]
    },
    {
     "id": "S02.03",
     "kind": "bullet",
     "label": "Other supported languages",
     "text": "ورغم إن Java هي لغته الأساسية، تقدر تبرمج معاه بلغات تانية زي Python و R و Ruby.",
     "audio": "audio/S02.03.mp3",
     "dur": 6.6,
     "off": 87.36,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 3,
   "srcPage": 3,
   "title": "Hadoop 2 framework",
   "label": "Hadoop 2 framework",
   "note": "",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "title",
     "text": "معمارية Hadoop 2 بتقف على تلات أعمدة رئيسية جنب بعض.",
     "audio": "audio/S03.00.mp3",
     "dur": 4.0,
     "off": 93.96,
     "rect": [
      0.0,
      14.0,
      100.0,
      14.0
     ]
    },
    {
     "id": "S03.01",
     "kind": "image",
     "label": "Column 1: MapReduce",
     "text": "أول عمود: MapReduce — نظام المعالجة المتوازية للبيانات الضخمة اللي بيطبق نموذج Map و Reduce للبرمجة الموزعة.",
     "audio": "audio/S03.01.mp3",
     "dur": 8.64,
     "off": 97.96,
     "rect": [
      7.0,
      28.0,
      31.0,
      72.0
     ]
    },
    {
     "id": "S03.02",
     "kind": "image",
     "label": "Column 2: YARN",
     "text": "تاني عمود: YARN — إطار جدولة المهام (job scheduling) وإدارة موارد الـ cluster كلها.",
     "audio": "audio/S03.02.mp3",
     "dur": 7.52,
     "off": 106.6,
     "rect": [
      38.0,
      28.0,
      28.8,
      72.0
     ]
    },
    {
     "id": "S03.03",
     "kind": "image",
     "label": "Column 3: HDFS",
     "text": "تالت عمود: HDFS — نظام الملفات الموزع عالي الأداء (Hadoop Distributed File System) اللي بيخزن الملفات الضخمة متقطعة ومتكررة عبر الأجهزة.",
     "audio": "audio/S03.03.mp3",
     "dur": 11.68,
     "off": 114.12,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 4,
   "srcPage": 4,
   "title": "Features of Hadoop (Visual Overview)",
   "label": "Features of Hadoop (Visual Overview)",
   "note": "",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "title",
     "text": "الرسمة دي بتجمعلك أهم مميزات Hadoop في نظرة واحدة قبل ما نفصل التسع مميزات واحدة واحدة.",
     "audio": "audio/S04.00.mp3",
     "dur": 7.24,
     "off": 125.8,
     "rect": [
      0.0,
      12.0,
      100.0,
      16.0
     ]
    },
    {
     "id": "S04.01",
     "kind": "image",
     "label": "Hadoop features infographic",
     "text": "عندك: Economic (اقتصادي)، Fault Tolerance (تحمّل الأعطال)، Reliability (موثوقية)، Replication (نسخ متكرر)، High Availability (توافر عالي)، Easy to use (سهل الاستخدام)، Scalability (قابلية للتوسع)، Distributed Storage (تخزين موزع)، و Data Locality.",
     "audio": "audio/S04.01.mp3",
     "dur": 16.16,
     "off": 133.04,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 5,
   "srcPage": 5,
   "title": "Features of Hadoop (1–3)",
   "label": "Features of Hadoop (1–3)",
   "note": "",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "title",
     "text": "نشرح أول تلات مميزات بالتفصيل:",
     "audio": "audio/S05.00.mp3",
     "dur": 2.76,
     "off": 149.2,
     "rect": [
      0.0,
      12.0,
      100.0,
      11.0
     ]
    },
    {
     "id": "S05.01",
     "kind": "bullet",
     "label": "1- Open Source",
     "text": "1. Open Source: مشروع مفتوح المصدر، يعني تقدر تعدّل في الكود بتاعه حسب احتياجات شغلك.",
     "audio": "audio/S05.01.mp3",
     "dur": 7.2,
     "off": 151.96,
     "rect": [
      0.0,
      23.0,
      100.0,
      21.0
     ]
    },
    {
     "id": "S05.02",
     "kind": "bullet",
     "label": "2- Distributed Processing",
     "text": "2. Distributed Processing: بما إن الداتا متوزعة في HDFS على أجهزة كتير، فالمعالجة كمان بتمشي بالتوازي (in parallel) على كل الأجهزة.",
     "audio": "audio/S05.02.mp3",
     "dur": 10.56,
     "off": 159.16,
     "rect": [
      0.0,
      44.0,
      100.0,
      20.5
     ]
    },
    {
     "id": "S05.03",
     "kind": "bullet",
     "label": "3- Fault Tolerance",
     "text": "3. Fault Tolerance: لو أي جهاز وقع فجأة، الداتا بتاعته بترجع بسهولة من الأجهزة التانية، وأي مهمة فشلت بيتم استعادتها تلقائيًا عن طريق الـ framework.",
     "audio": "audio/S05.03.mp3",
     "dur": 11.56,
     "off": 169.72,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 6,
   "srcPage": 6,
   "title": "Features of Hadoop (4–6)",
   "label": "Features of Hadoop (4–6)",
   "note": "",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "title",
     "text": "نكمّل المميزات من 4 لـ 6:",
     "audio": "audio/S06.00.mp3",
     "dur": 3.04,
     "off": 181.28,
     "rect": [
      0.0,
      8.5,
      100.0,
      13.5
     ]
    },
    {
     "id": "S06.01",
     "kind": "bullet",
     "label": "4- Reliability",
     "text": "4. Reliability (الموثوقية): بسبب نسخ البيانات أكتر من مرة (replication)، الداتا بتفضل محفوظة بأمان حتى لو أجهزة عطلت.",
     "audio": "audio/S06.01.mp3",
     "dur": 10.04,
     "off": 184.32,
     "rect": [
      0.0,
      22.0,
      100.0,
      17.5
     ]
    },
    {
     "id": "S06.02",
     "kind": "bullet",
     "label": "5- High Availability",
     "text": "5. High Availability (التوافر العالي): طول ما فيه نسخ متعددة للبيانات، لو جهاز أو اتنين وقعوا، لسه تقدر توصل لنفس الداتا من مسار تاني من غير ما الخدمة تقف.",
     "audio": "audio/S06.02.mp3",
     "dur": 11.68,
     "off": 194.36,
     "rect": [
      0.0,
      39.5,
      100.0,
      24.8
     ]
    },
    {
     "id": "S06.03",
     "kind": "bullet",
     "label": "6- Scalability",
     "text": "6. Scalability (قابلية التوسع): بيدعم التوسع الأفقي (horizontal scalability) — يعني ضيف سيرفرات جديدة في أي وقت أثناء الشغل (on the fly) من غير أي توقف (downtime)!",
     "audio": "audio/S06.03.mp3",
     "dur": 13.48,
     "off": 206.04,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 7,
   "title": "Features of Hadoop (7–9)",
   "label": "Features of Hadoop (7–9)",
   "note": "",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "title",
     "text": "وآخر تلات مميزات من 7 لـ 9:",
     "audio": "audio/S07.00.mp3",
     "dur": 3.2,
     "off": 219.52,
     "rect": [
      0.0,
      8.5,
      100.0,
      13.5
     ]
    },
    {
     "id": "S07.01",
     "kind": "bullet",
     "label": "7- Economic",
     "text": "7. Economic (اقتصادي): بيشتغل على أجهزة عادية (commodity hardware) مش سيرفرات خارقة غالية، وتقدر تزود أجهزة لما شغلك يكبر من غير تخطيط معقد مسبق ولا downtime.",
     "audio": "audio/S07.01.mp3",
     "dur": 13.12,
     "off": 222.72,
     "rect": [
      0.0,
      22.0,
      100.0,
      34.0
     ]
    },
    {
     "id": "S07.02",
     "kind": "bullet",
     "label": "8- Easy to use",
     "text": "8. Easy to use: المبرمج مش بيتعذب في تعقيدات الأنظمة الموزعة؛ الـ framework بيشيل عنك التنسيق والأعطال.",
     "audio": "audio/S07.02.mp3",
     "dur": 9.0,
     "off": 235.84,
     "rect": [
      0.0,
      56.0,
      100.0,
      16.0
     ]
    },
    {
     "id": "S07.03",
     "kind": "bullet",
     "label": "9- Data Locality",
     "text": "9. Data Locality: بدل ما ننقل التيرابايتات لمكان البرنامج، بننقل كود الـ MapReduce الصغير لمكان الداتا على الـ cluster!",
     "audio": "audio/S07.03.mp3",
     "dur": 9.04,
     "off": 244.84,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 8,
   "srcPage": 8,
   "title": "MapReduce framework",
   "label": "MapReduce framework",
   "note": "",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "title",
     "text": "ندخل بقى في تفاصيل برمجة ونموذج MapReduce نفسه.",
     "audio": "audio/S08.00.mp3",
     "dur": 4.0,
     "off": 253.88,
     "rect": [
      0.0,
      6.5,
      100.0,
      17.0
     ]
    },
    {
     "id": "S08.01",
     "kind": "bullet",
     "label": "Two phases: Map & Reduce with key-value pairs",
     "text": "MapReduce بيقسم المعالجة لمرحلتين أساسيتين: Map phase و Reduce phase. الاتنين بياخدوا ويطلعوا أزواج مفتاح وقيمة ⁦<key, value>⁩ بيختار المبرمج أنواعها.",
     "audio": "audio/S08.01.mp3",
     "dur": 11.84,
     "off": 257.88,
     "rect": [
      0.0,
      23.5,
      100.0,
      23.5
     ]
    },
    {
     "id": "S08.02",
     "kind": "bullet",
     "label": "map and reduce functions",
     "text": "المبرمج بيكتب دالتين أساسيتين بس: دالة ⁦map⁩ ودالة ⁦reduce⁩.",
     "audio": "audio/S08.02.mp3",
     "dur": 5.04,
     "off": 269.72,
     "rect": [
      0.0,
      47.0,
      100.0,
      16.0
     ]
    },
    {
     "id": "S08.03",
     "kind": "bullet",
     "label": "Mapper generic type parameters",
     "text": "وكلاس الـ Mapper في Java هو generic type بياخد 4 أنواع بيانات (type parameters): نوع المفتاح والقيمة اللي داخلين (input key, input value)، ونوع المفتاح والقيمة اللي طالعين (output key, output value).",
     "audio": "audio/S08.03.mp3",
     "dur": 14.24,
     "off": 274.76,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 9,
   "srcPage": 9,
   "title": "MapReduce : Mappers (Diagram)",
   "label": "MapReduce : Mappers (Diagram)",
   "note": "",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "title",
     "text": "نمسك أول مرحلة بالتفصيل: الـ Mappers.",
     "audio": "audio/S09.00.mp3",
     "dur": 3.4,
     "off": 289.0,
     "rect": [
      0.0,
      6.5,
      100.0,
      12.0
     ]
    },
    {
     "id": "S09.01",
     "kind": "image",
     "label": "Mappers bullets & Map Phase diagram",
     "text": "الـ Mapper برنامج صغير بيتوزع على الـ cluster جنب الداتا. كل Mapper بياخد جزء من ملف الإدخال (split)، يقراه ويفلتره أو يحوّله، ويطلّع أزواج ⁦<key, value>⁩. لاحظ الجزء المحوط في الرسمة: 4 ملفات split داخلة على 4 mappers بالتوازي (Map Phase)!",
     "audio": "audio/S09.01.mp3",
     "dur": 17.64,
     "off": 292.4,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 10,
   "srcPage": 10,
   "title": "MapReduce : Mappers (Details)",
   "label": "MapReduce : Mappers (Details)",
   "note": "",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "title",
     "text": "نثبت دور الـ Mapper وأهم ميزة في التوازي.",
     "audio": "audio/S10.00.mp3",
     "dur": 3.4,
     "off": 310.04,
     "rect": [
      0.0,
      6.5,
      100.0,
      17.0
     ]
    },
    {
     "id": "S10.01",
     "kind": "bullet",
     "label": "Mapper job: read, filter, emit <k,v>",
     "text": "وظيفة الـ Mapper بسيطة ومركّزة: يقرا حتة الداتا بتاعته، يفسرها أو يفلترها أو يحوّلها، ويطلّع stream من أزواج ⁦<key, value>⁩.",
     "audio": "audio/S10.01.mp3",
     "dur": 10.04,
     "off": 313.44,
     "rect": [
      0.0,
      23.5,
      100.0,
      28.5
     ]
    },
    {
     "id": "S10.02",
     "kind": "bullet",
     "label": "Automatic distribution to block nodes",
     "text": "بيئة MapReduce بتاخد برنامج الـ map الصغير بتاعك تلقائيًا وتبعته يتنفذ على كل جهاز عنده block من الملف اللي بتعالجه.",
     "audio": "audio/S10.02.mp3",
     "dur": 8.24,
     "off": 323.48,
     "rect": [
      0.0,
      52.0,
      100.0,
      21.5
     ]
    },
    {
     "id": "S10.03",
     "kind": "bullet",
     "label": "Scales with file & cluster size",
     "text": "كل ما الملف يكبر والـ cluster يكبر، عدد الـ mappers اللي بيشتغلوا مع بعض بيزيد تلقائيًا — وده اللي بيدينا قوة التوازي الهائلة.",
     "audio": "audio/S10.03.mp3",
     "dur": 9.12,
     "off": 331.72,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 11,
   "srcPage": 11,
   "title": "MapReduce : Shuffle",
   "label": "MapReduce : Shuffle",
   "note": "",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "title",
     "text": "بعد ما الـ Mappers خلصت شغلها، إيه اللي بيربطها بالـ Reducers؟ مرحلة الـ Shuffle (والـ Sort)!",
     "audio": "audio/S11.00.mp3",
     "dur": 6.44,
     "off": 340.84,
     "rect": [
      0.0,
      6.5,
      100.0,
      14.5
     ]
    },
    {
     "id": "S11.01",
     "kind": "image",
     "label": "Shuffle phase bullets & diagram",
     "text": "مخرجات كل Mapper بتترتب وتُجمّع محليًا حسب الـ key. بعدين بيتحدد جهاز/Reducer واحد مسؤول عن كل key فريد — بحيث كل القيم اللي ليها نفس الـ key تروح لنفس الـ Reducer! وأجمل حاجة إن كل حركة نقل البيانات والفرز دي (shuffle) بيديرها MapReduce تلقائيًا من غير ما تكتب فيها سطر كود واحد.",
     "audio": "audio/S11.01.mp3",
     "dur": 20.88,
     "off": 347.28,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 12,
   "title": "MapReduce : Reducers (Diagram)",
   "label": "MapReduce : Reducers (Diagram)",
   "note": "",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "title",
     "text": "نوصل دلوقتي لمرحلة الـ Reduce Phase.",
     "audio": "audio/S12.00.mp3",
     "dur": 2.92,
     "off": 368.16,
     "rect": [
      0.0,
      6.5,
      100.0,
      15.5
     ]
    },
    {
     "id": "S12.01",
     "kind": "image",
     "label": "Reducers bullets & Reduce Phase diagram",
     "text": "الـ Reducers برامج صغيرة بتستقبل كل القيم المتجمّعة لنفس الـ key وتعمل لها تجميع (aggregate) زي الجمع أو العد أو المتوسط، وبعدين كل Reducer بيكتب الناتج النهائي في ملف مستقل على HDFS.",
     "audio": "audio/S12.01.mp3",
     "dur": 15.76,
     "off": 371.08,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 13,
   "title": "MapReduce : Reducers (Details)",
   "label": "MapReduce : Reducers (Details)",
   "note": "",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "title",
     "text": "أربع نقاط أساسية عن مرحلة الـ Reduce:",
     "audio": "audio/S13.00.mp3",
     "dur": 3.32,
     "off": 386.84,
     "rect": [
      0.0,
      6.5,
      100.0,
      14.5
     ]
    },
    {
     "id": "S13.01",
     "kind": "bullet",
     "label": "Last part & aggregation role",
     "text": "الـ Reducers هي آخر مرحلة في MapReduce، ومسؤولة عن فرز وتجميع كل القيم اللي بتحمل نفس المفتاح (key) اللي اتخصص لها.",
     "audio": "audio/S13.01.mp3",
     "dur": 9.8,
     "off": 390.16,
     "rect": [
      0.0,
      21.0,
      100.0,
      32.0
     ]
    },
    {
     "id": "S13.02",
     "kind": "bullet",
     "label": "More unique keys = more parallelism",
     "text": "قاعدة مهمة: كل ما عدد المفاتيح الفريدة (unique keys) يزيد، كل ما تقدر تشغّل Reducers أكتر وتكسب توازي (parallelism) أعلى!",
     "audio": "audio/S13.02.mp3",
     "dur": 9.48,
     "off": 399.96,
     "rect": [
      0.0,
      53.0,
      100.0,
      8.5
     ]
    },
    {
     "id": "S13.03",
     "kind": "bullet",
     "label": "Writes output for storage / chaining jobs",
     "text": "لما كل Reducer يخلّص شغله (زي جمع مبيعات كل محافظة)، بيطلّع أزواج ⁦<key, value>⁩ تتخزن على HDFS — وتنفع كمان كمدخل لـ MapReduce job تانية بعدها (chaining).",
     "audio": "audio/S13.03.mp3",
     "dur": 11.76,
     "off": 409.44,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 14,
   "srcPage": 14,
   "title": "MapReduce : Combiners (Diagram)",
   "label": "MapReduce : Combiners (Diagram)",
   "note": "",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "title",
     "text": "دلوقتي نسأل: لو مرحلة الـ Shuffle بتنقل بيانات ضخمة عبر الشبكة، ينفع نقلّل الكمية دي؟ هنا بيظهر الـ Combiner!",
     "audio": "audio/S14.00.mp3",
     "dur": 8.32,
     "off": 421.2,
     "rect": [
      0.0,
      6.5,
      100.0,
      14.5
     ]
    },
    {
     "id": "S14.01",
     "kind": "image",
     "label": "Combiner role & diagram (map & combine)",
     "text": "الـ Combiner عامل زي «Mini-Reducer» بيشتغل محليًا على جهاز كل Mapper قبل ما البيانات تتبعت عبر الشبكة! فبيفرز ويدمج النتائج الأولية جوه نفس الجهاز، وده بيقلل حجم البيانات اللي ماشية في الشبكة ناحية الـ Reducers بشكل ضخم جدًا.",
     "audio": "audio/S14.01.mp3",
     "dur": 16.56,
     "off": 429.52,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 15,
   "srcPage": 15,
   "title": "MapReduce : Combiners (Why Needed)",
   "label": "MapReduce : Combiners (Why Needed)",
   "note": "",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "title",
     "text": "ثلاث أسباب بتلخّص ليه الـ Combiner مفيد جدًا:",
     "audio": "audio/S15.00.mp3",
     "dur": 4.4,
     "off": 446.08,
     "rect": [
      0.0,
      6.5,
      100.0,
      21.5
     ]
    },
    {
     "id": "S15.01",
     "kind": "bullet",
     "label": "Bandwidth is the bottleneck",
     "text": "تطبيقات MapReduce غالبًا مقيدة بسرعة الشبكة (bandwidth) المتاحة في الـ cluster.",
     "audio": "audio/S15.01.mp3",
     "dur": 5.6,
     "off": 450.48,
     "rect": [
      0.0,
      28.0,
      100.0,
      16.0
     ]
    },
    {
     "id": "S15.02",
     "kind": "bullet",
     "label": "Minimize shuffled data",
     "text": "فأي توفير في حجم البيانات اللي بتتنقل في الـ Shuffle بين الـ Map والـ Reduce بيفرق جدًا في السرعة.",
     "audio": "audio/S15.02.mp3",
     "dur": 6.92,
     "off": 456.08,
     "rect": [
      0.0,
      44.0,
      100.0,
      8.5
     ]
    },
    {
     "id": "S15.03",
     "kind": "bullet",
     "label": "User-defined combiner (like reducer)",
     "text": "عشان كده Hadoop بيسمحلك تعرّف دالة combiner (نفس منطق دالة reduce غالبًا في الجمع والعد) تتنفذ على ناتج كل Mapper محليًا.",
     "audio": "audio/S15.03.mp3",
     "dur": 9.08,
     "off": 463.0,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 16,
   "srcPage": 16,
   "title": "MapReduce : word count example with combiner",
   "label": "MapReduce : word count example with combiner",
   "note": "",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "title",
     "text": "تعال نشوف مثال عدّ الكلمات (Word Count) مرتين: المرة دي بوجود Combiner، والمرة الجاية بدونه، عشان تشوف الفرق بعينك!",
     "audio": "audio/S16.00.mp3",
     "dur": 9.64,
     "off": 472.08,
     "rect": [
      0.0,
      2.5,
      100.0,
      22.0
     ]
    },
    {
     "id": "S16.01",
     "kind": "image",
     "label": "Input & Map phase",
     "text": "عندنا تلات سطور إدخال: ⁦foo car bar⁩، و ⁦foo aar foo⁩، و ⁦car bar bar⁩. (ملحوظة: الكلمة aar غالبًا غلطة مطبعية لـ bar أو car، بس هنتبع الحساب المرسوم بالظبط.) الـ Map بيطلّع ⁦(word, 1)⁩ لكل كلمة.",
     "audio": "audio/S16.01.mp3",
     "dur": 15.28,
     "off": 481.72,
     "rect": [
      3.0,
      24.5,
      33.0,
      75.5
     ]
    },
    {
     "id": "S16.02",
     "kind": "image",
     "label": "Combine / Output (local aggregation)",
     "text": "هنا سحر الـ Combiner: محليًا قبل الشبكة، السطر التاني جمع الاتنين foo فبعت ⁦(foo, 2)⁩ بدل زوجين! والسطر التالت جمع الاتنين bar فبعت ⁦(bar, 2)⁩ بدل زوجين — قلّصنا عدد الأزواج اللي رايحة في الشبكة.",
     "audio": "audio/S16.02.mp3",
     "dur": 15.56,
     "off": 497.0,
     "rect": [
      36.0,
      24.5,
      18.5,
      75.5
     ]
    },
    {
     "id": "S16.03",
     "kind": "image",
     "label": "Shuffle & final Reduce output",
     "text": "في الـ Shuffle كل كلمة اتجمعت مع بعضها، والـ Reduce طلّع الناتج النهائي: ⁦aar: 1, bar: 3, car: 2, foo: 3⁩ — نفس النتيجة الصحيحة بالظبط لكن بنقل شبكة أقل!",
     "audio": "audio/S16.03.mp3",
     "dur": 13.52,
     "off": 512.56,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 17,
   "srcPage": 17,
   "title": "MapReduce : word count example without combiner",
   "label": "MapReduce : word count example without combiner",
   "note": "",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "title",
     "text": "قارن ده بمثال Word Count من غير Combiner خالص.",
     "audio": "audio/S17.00.mp3",
     "dur": 3.4,
     "off": 526.08,
     "rect": [
      0.0,
      3.0,
      100.0,
      22.5
     ]
    },
    {
     "id": "S17.01",
     "kind": "image",
     "label": "Input, Split & Map Phase",
     "text": "المدخل 3 سطور: ⁦A B R⁩، و ⁦C C R⁩، و ⁦A C B⁩. كل سطر اتبعت لـ Mapper، وطلعنا 9 أزواج ⁦(letter, 1)⁩ كاملة زي ما هي — لاحظ ⁦(C, 1)⁩ اتكررت مرتين في السطر التاني.",
     "audio": "audio/S17.01.mp3",
     "dur": 15.72,
     "off": 529.48,
     "rect": [
      5.5,
      25.5,
      43.5,
      74.5
     ]
    },
    {
     "id": "S17.02",
     "kind": "image",
     "label": "Shuffle/Sort & Reduce Phase",
     "text": "كل الـ 9 أزواج سافرت في الشبكة لمرحلة Shuffle and Sort (اتجمعت كل حرف لوحده)، والـ Reduce جمعهم في الآخر: ⁦A: 2, B: 2, C: 3, R: 2⁩ (مجموعهم 9 بالظبط). مع الداتا الضخمة، غياب الـ Combiner بيبقى مكلف جدًا على الشبكة!",
     "audio": "audio/S17.02.mp3",
     "dur": 17.96,
     "off": 545.2,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 18,
   "srcPage": 18,
   "title": "Data Flow in MapReduce (Jobs & Tasks)",
   "label": "Data Flow in MapReduce (Jobs & Tasks)",
   "note": "",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "title",
     "text": "بعد ما شفنا كل مرحلة لوحدها، نربط الصورة كلها: إزاي البيانات والمهام بتتدفق جوه Hadoop؟",
     "audio": "audio/S18.00.mp3",
     "dur": 7.08,
     "off": 563.16,
     "rect": [
      0.0,
      6.5,
      100.0,
      14.0
     ]
    },
    {
     "id": "S18.01",
     "kind": "bullet",
     "label": "Definition of MapReduce job",
     "text": "الـ MapReduce job هو وحدة الشغل الكاملة اللي العميل عايزها: بيتكوّن من بيانات الإدخال (input data)، برنامج الـ MapReduce، وإعدادات التشغيل (configuration).",
     "audio": "audio/S18.01.mp3",
     "dur": 10.36,
     "off": 570.24,
     "rect": [
      0.0,
      20.5,
      100.0,
      23.0
     ]
    },
    {
     "id": "S18.02",
     "kind": "bullet",
     "label": "Two task types: map & reduce",
     "text": "Hadoop بيقسّم الـ job لمهام (tasks) من نوعين: map tasks و reduce tasks.",
     "audio": "audio/S18.02.mp3",
     "dur": 5.92,
     "off": 580.6,
     "rect": [
      0.0,
      43.5,
      100.0,
      16.0
     ]
    },
    {
     "id": "S18.03",
     "kind": "bullet",
     "label": "Scheduled by YARN & fault recovery",
     "text": "المهام دي بتتجدول عن طريق YARN وتشتغل على أجهزة الـ cluster، ولو أي task فشلت بتتعاد جدولتها تلقائيًا على جهاز تاني!",
     "audio": "audio/S18.03.mp3",
     "dur": 9.6,
     "off": 586.52,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 19,
   "srcPage": 19,
   "title": "Data Flow in MapReduce (Input Splits)",
   "label": "Data Flow in MapReduce (Input Splits)",
   "note": "",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "title",
     "text": "إزاي Hadoop بيقرر كام Map task يشتغل؟ عن طريق مفهوم الـ Input Splits!",
     "audio": "audio/S19.00.mp3",
     "dur": 6.92,
     "off": 596.12,
     "rect": [
      0.0,
      6.5,
      100.0,
      14.0
     ]
    },
    {
     "id": "S19.01",
     "kind": "bullet",
     "label": "Fixed-size input splits -> 1 map per split",
     "text": "Hadoop بيقسم الإدخال لقطع ثابتة اسمها input splits (أو splits). وبيعمل Map task واحدة لكل split تشغّل دالة map على كل سجل جوه الـ split ده.",
     "audio": "audio/S19.01.mp3",
     "dur": 12.2,
     "off": 603.04,
     "rect": [
      0.0,
      20.5,
      100.0,
      23.5
     ]
    },
    {
     "id": "S19.02",
     "kind": "bullet",
     "label": "Small splits improve load balancing",
     "text": "كل ما يكون عندك splits أكتر وأصغر، توزيع الحمل (load balancing) بيكون أحسن! ليه؟ لأن الجهاز الأسرع بيخلص split ويسحب غيره، فيعالج عدد أكبر بالتناسب مع سرعته مقارنة بالجهاز الأبطأ.",
     "audio": "audio/S19.02.mp3",
     "dur": 14.52,
     "off": 615.24,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 20,
   "srcPage": 20,
   "title": "Data Flow in MapReduce (Optimal Split Size)",
   "label": "Data Flow in MapReduce (Optimal Split Size)",
   "note": "",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "title",
     "text": "طب لو الصغير أحسن، هل نخلي الـ split بحجم كيلو بايت مثلًا؟ لأ طبعًا!",
     "audio": "audio/S20.00.mp3",
     "dur": 5.84,
     "off": 629.76,
     "rect": [
      0.0,
      6.5,
      100.0,
      14.0
     ]
    },
    {
     "id": "S20.01",
     "kind": "bullet",
     "label": "Load balancing even on identical machines",
     "text": "حتى لو الأجهزة متماثلة تمامًا، وجود مهام تانية شغالة أو أعطال بيخلّي توزيع الحمل ضروري، وبيتحسن كل ما الـ splits تبقى أدق (fine-grained).",
     "audio": "audio/S20.01.mp3",
     "dur": 11.28,
     "off": 635.6,
     "rect": [
      0.0,
      20.5,
      100.0,
      23.0
     ]
    },
    {
     "id": "S20.02",
     "kind": "bullet",
     "label": "Too-small splits create overhead",
     "text": "لكن لو صغّرت الـ split زيادة عن اللزوم، وقت إدارة الـ splits وإنشاء آلاف الـ map tasks بياكل وقت الشغلانة كلها (overhead)!",
     "audio": "audio/S20.02.mp3",
     "dur": 8.64,
     "off": 646.88,
     "rect": [
      0.0,
      43.5,
      100.0,
      16.0
     ]
    },
    {
     "id": "S20.03",
     "kind": "bullet",
     "label": "Default optimal size = 128 MB HDFS block",
     "text": "فالحل الذهبي في أغلب المهام: نخلي حجم الـ split يساوي حجم الـ HDFS block، واللي بيكون ⁦128 MB⁩ افتراضيًا (وتقدر تغيّره حسب الحاجة).",
     "audio": "audio/S20.03.mp3",
     "dur": 11.32,
     "off": 655.52,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 21,
   "srcPage": 21,
   "title": "Data locality (3 Levels)",
   "label": "Data locality (3 Levels)",
   "note": "",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "title",
     "text": "وليه بالظبط حجم الـ HDFS block هو الأحسن؟ عشان نحقق أعلى Data Locality!",
     "audio": "audio/S21.00.mp3",
     "dur": 6.56,
     "off": 666.84,
     "rect": [
      0.0,
      4.0,
      100.0,
      14.5
     ]
    },
    {
     "id": "S21.01",
     "kind": "bullet",
     "label": "Best case: Data-local execution",
     "text": "أفضل حالة: Hadoop بيشغّل الـ map task على نفس الجهاز اللي متخزن فيه الـ block بتاع الداتا، فمبنستهلكش أي bandwidth من الشبكة.",
     "audio": "audio/S21.01.mp3",
     "dur": 9.0,
     "off": 673.4,
     "rect": [
      0.0,
      18.5,
      100.0,
      15.0
     ]
    },
    {
     "id": "S21.02",
     "kind": "bullet",
     "label": "Fallback: Rack-local and Off-rack",
     "text": "لو كل الأجهزة اللي فيها نسخ الـ block مشغولة بمهام تانية، المجدول بيدوّر على جهاز فاضي في نفس الـ Rack (rack-local). ولو حتى ده مش متاح، بيضطر يستخدم جهاز في Rack تانية (off-rack)، وده بيحتاج نقل بيانات بين الـ racks (أبطأ حالة).",
     "audio": "audio/S21.02.mp3",
     "dur": 16.16,
     "off": 682.4,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 22,
   "srcPage": 22,
   "title": "Data locality (Split = Block & Local Map Output)",
   "label": "Data locality (Split = Block & Local Map Output)",
   "note": "",
   "image": "slides/slide-022.webp",
   "plate": "slides/plate-022.webp",
   "segments": [
    {
     "id": "S22.00",
     "kind": "title",
     "label": "title",
     "text": "سؤالين مهمين جدًا في الامتحانات بييجوا هنا!",
     "audio": "audio/S22.00.mp3",
     "dur": 2.76,
     "off": 698.56,
     "rect": [
      0.0,
      4.0,
      100.0,
      14.5
     ]
    },
    {
     "id": "S22.01",
     "kind": "bullet",
     "label": "Why optimal split = block size",
     "text": "السؤال الأول: ليه حجم الـ split المثالي بيساوي حجم الـ block؟ لأنه أكبر حجم إدخال نقدر نضمن إنه متخزن كامل على جهاز واحد! لو الـ split كبر وعدّى على اتنين blocks، صعب تلاقي جهاز واحد شايل الاتنين، فتضطر تنقل نص الداتا عبر الشبكة.",
     "audio": "audio/S22.01.mp3",
     "dur": 16.52,
     "off": 701.32,
     "rect": [
      0.0,
      18.5,
      100.0,
      51.5
     ]
    },
    {
     "id": "S22.02",
     "kind": "bullet",
     "label": "Why map output goes to local disk",
     "text": "السؤال التاني: ليه الـ Map tasks بتكتب ناتجها على القرص المحلي (local disk) مش على HDFS؟ لأن ناتج الـ Map هو ناتج وسيط (intermediate output) هيتعالج بالـ Reduce (والجملة مقطوعة في آخر السلايد وتكملتها: وبمجرد ما المهمة تخلص بيتم مسحه، فمفيش داعي لتكلفة النسخ والـ replication في HDFS!).",
     "audio": "audio/S22.02.mp3",
     "dur": 21.32,
     "off": 717.84,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 23,
   "title": "Data locality (Diagram)",
   "label": "Data locality (Diagram)",
   "note": "",
   "image": "slides/slide-023.webp",
   "plate": "slides/plate-023.webp",
   "segments": [
    {
     "id": "S23.00",
     "kind": "title",
     "label": "title",
     "text": "الرسمة دي بتلخّص التلات مستويات للـ Data Locality بالترتيب من الأسرع للأبطأ.",
     "audio": "audio/S23.00.mp3",
     "dur": 6.52,
     "off": 739.16,
     "rect": [
      0.0,
      4.0,
      100.0,
      10.0
     ]
    },
    {
     "id": "S23.01",
     "kind": "image",
     "label": "(a) Data-local rack",
     "text": "الحالة (a) — Data-local: المربع البرتقالي (Map task) شغّال على نفس الجهاز اللي فيه المربع الأزرق (HDFS block). أسرع ما يمكن!",
     "audio": "audio/S23.01.mp3",
     "dur": 10.48,
     "off": 745.68,
     "rect": [
      3.5,
      14.0,
      31.5,
      75.0
     ]
    },
    {
     "id": "S23.02",
     "kind": "image",
     "label": "(b) Rack-local rack",
     "text": "الحالة (b) — Rack-local: المهمة والداتا على جهازين مختلفين لكن جوه نفس الـ Rack (سويتش سريع).",
     "audio": "audio/S23.02.mp3",
     "dur": 7.08,
     "off": 756.16,
     "rect": [
      35,
      14.0,
      29,
      75.0
     ]
    },
    {
     "id": "S23.03",
     "kind": "image",
     "label": "(c) Off-rack + caption",
     "text": "الحالة (c) — Off-rack: المهمة في Rack والداتا في Rack تانية خالص عبر الداتا سنتر (أبطأ حالة، بنحاول نتفاداها).",
     "audio": "audio/S23.03.mp3",
     "dur": 8.92,
     "off": 763.24,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 24,
   "srcPage": 24,
   "title": "Data locality (Reducers)",
   "label": "Data locality (Reducers)",
   "note": "",
   "image": "slides/slide-024.webp",
   "plate": "slides/plate-024.webp",
   "segments": [
    {
     "id": "S24.00",
     "kind": "title",
     "label": "title",
     "text": "وآخر معلومة مهمة في المحاضرة: هل الـ Reduce tasks بتتمتع بنفس ميزة الـ Data Locality؟",
     "audio": "audio/S24.00.mp3",
     "dur": 6.2,
     "off": 772.16,
     "rect": [
      0.0,
      4.0,
      100.0,
      14.5
     ]
    },
    {
     "id": "S24.01",
     "kind": "bullet",
     "label": "Reducers lack data locality",
     "text": "لأ! الـ Reduce tasks معندهاش ميزة الـ data locality — لأن مدخل أي Reduce task واحدة بيكون عادةً جاي من مخرجات كل الـ Mappers المتوزعين على الـ cluster كله عبر الشبكة.",
     "audio": "audio/S24.01.mp3",
     "dur": 11.96,
     "off": 778.36,
     "rect": [
      0,
      0,
      100,
      100
     ]
    }
   ]
  },
  {
   "page": 25,
   "srcPage": 25,
   "title": "Hadoop إيه؟",
   "label": "Hadoop إيه؟",
   "note": "",
   "rail": "R1",
   "image": "slides/ours-summary-bd3-1.webp",
   "plate": "slides/ours-summary-bd3-1.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "Hadoop إيه؟",
     "text": "نلخص الرحلة كلها من فوق لتحت. بدأنا بتعريف Apache Hadoop كإطار مجاني ومفتوح المصدر عبارة عن middleware اتكتب بـ Java لإدارة كلاستر من أجهزة commodity رخيصة، وإن كان بيسمح بالبرمجة بلغات تانية زي Python و R و Ruby. شوفنا أعمدة Hadoop 2 التلاتة: MapReduce للمعالجة، و YARN لإدارة الموارد والجدولة، و HDFS للتخزين الموزع.",
     "audio": "audio/summary-bd3-1.mp3",
     "dur": 23.87,
     "off": 790.32,
     "rect": null
    }
   ]
  },
  {
   "page": 26,
   "srcPage": 26,
   "title": "المميزات التسع",
   "label": "المميزات التسع",
   "note": "",
   "rail": "R2",
   "image": "slides/ours-summary-bd3-2.webp",
   "plate": "slides/ours-summary-bd3-2.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "المميزات التسع",
     "text": "واستعرضنا التسع مميزات: Open Source، المعالجة الموزعة المتوازية، Fault Tolerance لاستعادة المهام، Reliability بالنسخ المتكرر، High Availability عشان الخدمة متقفش، التوسع الأفقي Scalability من غير downtime، الاقتصادية Economic، سهولة الاستخدام Easy to use، وأخيرًا Data Locality.",
     "audio": "audio/summary-bd3-2.mp3",
     "dur": 19.34,
     "off": 814.19,
     "rect": null
    }
   ]
  },
  {
   "page": 27,
   "srcPage": 27,
   "title": "مراحل MapReduce",
   "label": "مراحل MapReduce",
   "note": "",
   "rail": "R3",
   "image": "slides/ours-summary-bd3-3.webp",
   "plate": "slides/ours-summary-bd3-3.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "مراحل MapReduce",
     "text": "بعدها غصنا في مراحل MapReduce: كل حاجة ماشية بأزواج key و value؛ المبرمج بيكتب map و reduce وكلاس Mapper في Java بياخد أربع أنواع بيانات للدخل والخرج. الـ Mappers بتشتغل بالتوازي على الـ splits، وبعدها مرحلة Shuffle و Sort بتتم تلقائيًا من غير ما تكتب سطر كود عشان تجمع كل القيم بتاعة نفس الـ key عند Reducer واحد، وكل ما المفاتيح الفريدة تزيد نقدر نزود عدد الـ Reducers ونربط الناتج كمدخل لشغلانة تانية.",
     "audio": "audio/summary-bd3-3.mp3",
     "dur": 28.79,
     "off": 833.53,
     "rect": null
    }
   ]
  },
  {
   "page": 28,
   "srcPage": 28,
   "title": "Combiner = Mini-Reducer",
   "label": "Combiner = Mini-Reducer",
   "note": "",
   "rail": "R4",
   "image": "slides/ours-summary-bd3-4.webp",
   "plate": "slides/ours-summary-bd3-4.webp",
   "segments": [
    {
     "id": "R4",
     "kind": "narration",
     "label": "Combiner = Mini-Reducer",
     "text": "وقبل الشبكة شوفنا دور الـ Combiner كـ mini-reducer محلي بيوفر الـ bandwidth،",
     "audio": "audio/summary-bd3-4.mp3",
     "dur": 5.39,
     "off": 862.32,
     "rect": null
    }
   ]
  },
  {
   "page": 29,
   "srcPage": 29,
   "title": "Word Count بـ Combiner",
   "label": "Word Count بـ Combiner",
   "note": "",
   "rail": "R5",
   "image": "slides/ours-summary-bd3-5.webp",
   "plate": "slides/ours-summary-bd3-5.webp",
   "segments": [
    {
     "id": "R5",
     "kind": "narration",
     "label": "Word Count بـ Combiner",
     "text": "وطبقنا ده في مثال Word Count: مع Combiner دمجنا foo و bar محليًا قبل ما يسافروا في الشبكة وطلعنا aar: 1 و bar: 3 و car: 2 و foo: 3 - وكلمة aar دي زي ما هي مرسومة في السلايد، وغالبًا غلطة مطبعية لـ bar أو car، بس الحساب كده بالظبط -",
     "audio": "audio/summary-bd3-5.mp3",
     "dur": 18.85,
     "off": 867.71,
     "rect": null
    }
   ]
  },
  {
   "page": 30,
   "srcPage": 30,
   "title": "Word Count بدون Combiner",
   "label": "Word Count بدون Combiner",
   "note": "",
   "rail": "R6",
   "image": "slides/ours-summary-bd3-6.webp",
   "plate": "slides/ours-summary-bd3-6.webp",
   "segments": [
    {
     "id": "R6",
     "kind": "narration",
     "label": "Word Count بدون Combiner",
     "text": "بينما بدون Combiner اضطرينا نبعت كل الـ 9 أزواج عبر الشبكة في مثال الحروف التاني عشان نوصل لـ A: 2 و B: 2 و C: 3 و R: 2.",
     "audio": "audio/summary-bd3-6.mp3",
     "dur": 8.96,
     "off": 886.56,
     "rect": null
    }
   ]
  },
  {
   "page": 31,
   "srcPage": 31,
   "title": "تدفق البيانات",
   "label": "تدفق البيانات",
   "note": "",
   "rail": "R7",
   "image": "slides/ours-summary-bd3-7.webp",
   "plate": "slides/ours-summary-bd3-7.webp",
   "segments": [
    {
     "id": "R7",
     "kind": "narration",
     "label": "تدفق البيانات",
     "text": "وختمنا بتدفق البيانات: الـ Job بيتقسم لمهام map و reduce بيجدولها YARN، وعدد الـ mappers بيتحدد بالـ Input Splits، والحجم المثالي للـ split هو حجم الـ HDFS block يعني 128 MB افتراضيًا عشان نوازن بين توزيع الحمل وتقليل الـ overhead ونحافظ على أعلى Data Locality.",
     "audio": "audio/summary-bd3-7.mp3",
     "dur": 19.09,
     "off": 895.52,
     "rect": null
    }
   ]
  },
  {
   "page": 32,
   "srcPage": 32,
   "title": "Data Locality",
   "label": "Data Locality",
   "note": "",
   "rail": "R8",
   "image": "slides/ours-summary-bd3-8.webp",
   "plate": "slides/ours-summary-bd3-8.webp",
   "segments": [
    {
     "id": "R8",
     "kind": "narration",
     "label": "Data Locality",
     "text": "وعرفنا مستوياتها التلاتة بالترتيب من الأسرع للأبطأ: Data-local على نفس الجهاز، Rack-local جوه نفس الراك، و Off-rack عبر راك تانية. ورسخنا تلات قواعد مهمة: إن الـ split بيساوي البلوك عشان يبقى مضمون كامل على جهاز واحد، وإن ناتج الـ Map بيتكتب على local disk مش HDFS لأنه وسيط ومش محتاج تكلفة replication، وإن الـ Reducers معندهاش Data Locality لأن مدخلاتها جاية من كل الـ mappers.",
     "audio": "audio/summary-bd3-8.mp3",
     "dur": 26.01,
     "off": 914.61,
     "rect": null
    }
   ]
  },
  {
   "page": 33,
   "srcPage": 33,
   "title": "موقع المحاضرة على الخريطة",
   "label": "موقع المحاضرة على الخريطة",
   "note": "",
   "rail": "R9",
   "image": "slides/ours-summary-bd3-9b.webp",
   "plate": "slides/ours-summary-bd3-9b.webp",
   "segments": [
    {
     "id": "R9",
     "kind": "narration",
     "label": "موقع المحاضرة على الخريطة",
     "text": "على خريطة Tom White إحنا هنا بنعدّي من Part I في مقدمة MapReduce إلى عمق Part II، وتحديدًا باب How MapReduce Works.",
     "audio": "audio/summary-bd3-9.mp3",
     "dur": 8.34,
     "off": 940.62,
     "rect": null
    }
   ]
  }
 ],
 "totalDur": 948.96
};

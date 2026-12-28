window.CH1_MANIFEST = {
 "version": 3,
 "title": "Big Data Technologies (IS 365) - Lecture 2",
 "slideW": 1920,
 "slideH": 1440,
 "sections": [],
 "slides": [
  {
   "page": 1,
   "srcPage": 1,
   "title": "Big Data Technologies (IS 365) — Lecture 2: Introduction to big data",
   "label": "Big Data Technologies (IS 365) — Lecture 2: Introduction to big data",
   "note": "",
   "image": "slides/slide-001.webp",
   "plate": "slides/plate-001.webp",
   "segments": [
    {
     "id": "S01.00",
     "kind": "cover",
     "label": "Cover — Lecture 2",
     "text": "أهلًا بيكم في المحاضرة التانية من Big Data Technologies (IS 365). المرة اللي فاتت عرفنا خريطة الكورس وفكرة الـ 3 Vs، والنهارده هنقارن بين محركات المعالجة (MapReduce و Spark و Flink)، ونتعرف على أنماط المعالجة مع Hadoop ودور YARN، وبعدين نقارن Hadoop بقواعد البيانات العلائقية وبالـ Grid Computing.",
     "audio": "audio/S01.00.mp3",
     "dur": 21.52,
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
   "image": "slides/ours-intro-bd2.webp",
   "plate": "slides/ours-intro-bd2.webp",
   "segments": [
    {
     "id": "I1",
     "kind": "narration",
     "label": "مقدمة",
     "text": "بعد المراجعة السريعة للـ 3 Vs وتعريف McKinsey، المحاضرة دي هي البوصلة المعمارية للكورس كله. هنبدأ بمقارنة أشهر تلات محركات معالجة وهما MapReduce و Spark و Flink، وبعدين نستعرض أنماط المعالجة الحديثة اللي بتشتغل فوق Hadoop ونفهم ليه YARN هو اللي سمح لهم يعيشوا مع بعض على نفس الكلاستر. بعد كده هنحط MapReduce قصاد قواعد البيانات العلائقية RDBMS عشان نعرف إمتى كل واحد بيكسب وإزاي بنية البيانات بتفرق، ونختم بمقارنته مع الـ Grid Computing والـ HPC. ركّز طول المحاضرة على فكرة واحدة هتسهل عليك كل المقارنات: Hadoop مش جاي يمحو اللي قبله، هو معمول مخصوص لما تبقى الداتا أضخم من إنك تحركها أو تفرض عليها شكل صارم قبل التخزين.",
     "audio": "audio/intro-bd2.mp3",
     "dur": 48.36,
     "off": 21.52,
     "rect": null
    }
   ]
  },
  {
   "page": 2,
   "srcPage": 2,
   "title": "Introduction (3Vs Recap)",
   "label": "Introduction (3Vs Recap)",
   "note": "",
   "image": "slides/slide-002.webp",
   "plate": "slides/plate-002.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "title",
     "text": "نبدأ بمراجعة سريعة للـ 3 Vs اللي ختمنا بيها المحاضرة الأولى عشان نربط عليها.",
     "audio": "audio/S02.00.mp3",
     "dur": 5.08,
     "off": 69.88,
     "rect": [
      0.0,
      5.0,
      100.0,
      18.0
     ]
    },
    {
     "id": "S02.01",
     "kind": "image",
     "label": "3Vs Evolution Wheel",
     "text": "نفس الدايرة: الـ Variety اتطور من بيانات منظمة لبيانات منظمة وغير منظمة، الـ Velocity من دفعات Batch لبث لحظي Streaming، والـ Volume من Terabytes لـ Zettabytes.",
     "audio": "audio/S02.01.mp3",
     "dur": 13.64,
     "off": 74.96,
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
   "title": "Introduction (McKinsey Definition Recap)",
   "label": "Introduction (McKinsey Definition Recap)",
   "note": "",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "title",
     "text": "وتذكير سريع بتعريف McKinsey الرسمي.",
     "audio": "audio/S03.00.mp3",
     "dur": 3.0,
     "off": 88.6,
     "rect": [
      0.0,
      5.0,
      100.0,
      12.5
     ]
    },
    {
     "id": "S03.01",
     "kind": "bullet",
     "label": "McKinsey definition",
     "text": "البيانات الضخمة حجمها وتوزيعها وتنوعها وسرعة توقيتها بتفرض معماريات تقنية وطرق تحليل جديدة عشان نطلع قيمة حقيقية للبزنس.",
     "audio": "audio/S03.01.mp3",
     "dur": 10.92,
     "off": 91.6,
     "rect": [
      0.0,
      17.5,
      100.0,
      22.5
     ]
    },
    {
     "id": "S03.02",
     "kind": "bullet",
     "label": "New architectures & tools",
     "text": "فعشان كده بنحتاج معماريات بيانات وأدوات حديثة — وتعال نشوف أشهر تلات أدوات معالجة دلوقتي.",
     "audio": "audio/S03.02.mp3",
     "dur": 6.32,
     "off": 102.52,
     "rect": [
      0.0,
      40.0,
      100.0,
      42.0
     ]
    },
    {
     "id": "S03.03",
     "kind": "note",
     "label": "Citation [1]",
     "text": "المرجع: تقرير McKinsey Global Institute سنة 2011.",
     "audio": "audio/S03.03.mp3",
     "dur": 4.56,
     "off": 108.84,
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
   "title": "MapReduce vs Spark vs Flink",
   "label": "MapReduce vs Spark vs Flink",
   "note": "",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "title",
     "text": "الجدول ده بيديك مقارنة سريعة جدًا بين أشهر تلات محركات معالجة في عالم الـ Big Data.",
     "audio": "audio/S04.00.mp3",
     "dur": 5.92,
     "off": 113.4,
     "rect": [
      0.0,
      3.0,
      100.0,
      11.4
     ]
    },
    {
     "id": "S04.01",
     "kind": "table",
     "label": "Table header (3 engines)",
     "text": "التلات أبطال اللي بنقارن بينهم: MapReduce (الكلاسيكي على القرص)، Apache Spark (السريع في الذاكرة)، و Apache Flink (الأقوى في البث اللحظي).",
     "audio": "audio/S04.01.mp3",
     "dur": 9.6,
     "off": 119.32,
     "rect": [
      0.0,
      14.4,
      100.0,
      9.1
     ]
    },
    {
     "id": "S04.02",
     "kind": "table",
     "label": "Row 1: Execution models",
     "text": "أول فرق — نموذج التنفيذ (Execution models): التلاتة بيدعموا Batch processing. لكن في المعالجة السريعة، Spark بيشتغل Near real-time (micro-batches)، أما Flink فمعمول أصلًا للـ Real-time streaming الحقيقي!",
     "audio": "audio/S04.02.mp3",
     "dur": 13.68,
     "off": 128.92,
     "rect": [
      0.0,
      23.5,
      100.0,
      21.5
     ]
    },
    {
     "id": "S04.03",
     "kind": "table",
     "label": "Row 2: Interactive analysis",
     "text": "تاني فرق — التحليل التفاعلي (Interactive analysis): MapReduce مفيش فيه دعم تفاعلي لأن كل شغلانة بتاخد دقايق؛ أما Spark و Flink فبيدعموا الاستعلامات التفاعلية السريعة.",
     "audio": "audio/S04.03.mp3",
     "dur": 12.52,
     "off": 142.6,
     "rect": [
      0.0,
      45.0,
      100.0,
      22.0
     ]
    },
    {
     "id": "S04.04",
     "kind": "table",
     "label": "Row 3: Iterative processing",
     "text": "تالت فرق — المعالجة التكرارية (Iterative، زي خوارزميات الـ Machine Learning): MapReduce مش مناسب لأنه بيكتب ويقرأ من القرص كل لفة؛ Spark مناسب جدًا لأنه بيخزن في الـ RAM؛ و Flink بيدعمها بشكل أصيل (native).",
     "audio": "audio/S04.04.mp3",
     "dur": 15.52,
     "off": 155.12,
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
   "title": "Processing patterns with Hadoop (Interactive SQL)",
   "label": "Processing patterns with Hadoop (Interactive SQL)",
   "note": "",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "title",
     "text": "فوق نفس تخزين Hadoop (HDFS) ظهرت أنماط معالجة مختلفة غير الـ MapReduce التقليدي. نشوف أول نمط!",
     "audio": "audio/S05.00.mp3",
     "dur": 7.8,
     "off": 170.64,
     "rect": [
      0.0,
      5.0,
      100.0,
      13.0
     ]
    },
    {
     "id": "S05.01",
     "kind": "bullet",
     "label": "Intro line",
     "text": "في السنين الأخيرة اتولدت أنماط معالجة متنوعة كلها شغالة فوق منظومة Hadoop.",
     "audio": "audio/S05.01.mp3",
     "dur": 5.76,
     "off": 178.44,
     "rect": [
      0.0,
      18.0,
      100.0,
      17.0
     ]
    },
    {
     "id": "S05.02",
     "kind": "bullet",
     "label": "Interactive SQL pattern",
     "text": "أول نمط: Interactive SQL. بدل ما تشغّل MapReduce بطيء على كل استعلام، بنستخدم محركات استعلام موزعة: إما بخوادم شغالة دايمًا (always-on daemons) زي Impala، أو إعادة استخدام الحاويات زي Hive on Tez. ده بيخليك تعمل استعلامات SQL بزمن استجابة قليل جدًا على بيانات ضخمة. (ملحوظة: آخر كام كلمة «new tools, and new analytical methods» دي بقايا نسخ من سلايد التعريف.)",
     "audio": "audio/S05.02.mp3",
     "dur": 26.52,
     "off": 184.2,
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
   "title": "Processing patterns with Hadoop (Iterative)",
   "label": "Processing patterns with Hadoop (Iterative)",
   "note": "",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "title",
     "text": "تاني نمط معالجة فوق Hadoop هو الـ Iterative processing.",
     "audio": "audio/S06.00.mp3",
     "dur": 3.88,
     "off": 210.72,
     "rect": [
      0.0,
      5.0,
      100.0,
      13.0
     ]
    },
    {
     "id": "S06.01",
     "kind": "bullet",
     "label": "Iterative processing (Spark vs MapReduce)",
     "text": "خوارزميات كتير — وبالذات الـ Machine Learning — بتلف عشرات أو مئات اللفات على نفس البيانات. فالأكفأ بكتير إنها تحتفظ بالنتائج الوسطية في الذاكرة (memory) بدل ما تقرا وتكتب على القرص في كل لفة! معمارية MapReduce مابتسمحش بكده، لكن في Apache Spark الموضوع طبيعي وسهل وبيخلي استكشاف البيانات سريع جدًا.",
     "audio": "audio/S06.01.mp3",
     "dur": 20.96,
     "off": 214.6,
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
   "title": "Processing patterns with Hadoop (Stream & Search)",
   "label": "Processing patterns with Hadoop (Stream & Search)",
   "note": "",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "title",
     "text": "ونختم أنماط المعالجة بنمطين مهمين جدًا: الـ Stream processing والـ Search.",
     "audio": "audio/S07.00.mp3",
     "dur": 5.44,
     "off": 235.56,
     "rect": [
      0.0,
      2.5,
      100.0,
      11.5
     ]
    },
    {
     "id": "S07.01",
     "kind": "bullet",
     "label": "Stream processing",
     "text": "تالت نمط: Stream processing — أنظمة زي Storm و Spark Streaming و Samza بتخليك تعالج تدفقات غير محدودة من البيانات (unbounded streams) في الوقت الحقيقي، وتبعت النتايج لتخزين Hadoop أو أنظمة خارجية.",
     "audio": "audio/S07.01.mp3",
     "dur": 14.0,
     "off": 241.0,
     "rect": [
      0.0,
      14.0,
      100.0,
      30.0
     ]
    },
    {
     "id": "S07.02",
     "kind": "bullet",
     "label": "Search (Solr & ElasticSearch)",
     "text": "رابع نمط: Search (البحث) — منصة Solr تقدر تشتغل على Hadoop cluster وتفهرس الملفات أول ما تتضاف على HDFS عشان ترد على استعلامات البحث بسرعة. وكمان ElasticSearch مشهورة جدًا في استرجاع المعلومات.",
     "audio": "audio/S07.02.mp3",
     "dur": 15.56,
     "off": 255.0,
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
   "title": "Why do we still study MapReduce ?",
   "label": "Why do we still study MapReduce ?",
   "note": "",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "title",
     "text": "طب ما دام Spark و Flink أسرع، ليه لسه بندرس MapReduce أصلًا؟",
     "audio": "audio/S08.00.mp3",
     "dur": 4.44,
     "off": 270.56,
     "rect": [
      0.0,
      3.0,
      100.0,
      13.0
     ]
    },
    {
     "id": "S08.01",
     "kind": "bullet",
     "label": "Batch value & foundational concepts",
     "text": "لسببين مهمين جدًا: الأول إنه لسه ليه مكانه في معالجة الدفعات الضخمة (batch processing)، والتاني إنه بيعلّمك مفاهيم أساسية بتتكرر في كل الأنظمة اللي بعده — زي فكرة الـ Input Formats وإزاي تقسم الداتا الكبيرة لحتت صغيرة (splits) تتعالج بالتوازي!",
     "audio": "audio/S08.01.mp3",
     "dur": 17.28,
     "off": 275.0,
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
   "title": "MapReduce Engine",
   "label": "MapReduce Engine",
   "note": "",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "title",
     "text": "نوضح طبيعة محرك MapReduce ومعنى كلمة Hadoop في الصناعة.",
     "audio": "audio/S09.00.mp3",
     "dur": 6.12,
     "off": 292.28,
     "rect": [
      0.0,
      3.0,
      100.0,
      13.5
     ]
    },
    {
     "id": "S09.01",
     "kind": "bullet",
     "label": "Batch processing nature",
     "text": "MapReduce في أساسه نظام batch processing مش معمول للتحليل التفاعلي. متتوقعش تسأل سؤال وترد عليك في ثانيتين؛ المهام هنا بتاخد دقايق أو أكتر، فمناسب للشغل الـ offline اللي مفيش مستخدم قاعد يستنى الشاشة لحظة بلحظة.",
     "audio": "audio/S09.01.mp3",
     "dur": 15.56,
     "off": 298.4,
     "rect": [
      0.0,
      16.5,
      100.0,
      38.0
     ]
    },
    {
     "id": "S09.02",
     "kind": "bullet",
     "label": "Hadoop as an ecosystem",
     "text": "وخلي بالك: كلمة «Hadoop» النهارده بتتقال غالبًا على المنظومة الكبيرة كلها (ecosystem) — مش بس HDFS و MapReduce — أي مجموعة مشاريع للحوسبة الموزعة ومعالجة البيانات الضخمة.",
     "audio": "audio/S09.02.mp3",
     "dur": 12.8,
     "off": 313.96,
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
   "title": "Stream processing",
   "label": "Stream processing",
   "note": "",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "title",
     "text": "قبل ما نعدّي على YARN، نفصّل أكتر في مفهوم الـ Stream processing اللي بيفرق عن الـ Batch.",
     "audio": "audio/S10.00.mp3",
     "dur": 5.48,
     "off": 326.76,
     "rect": [
      0.0,
      1.0,
      100.0,
      10.0
     ]
    },
    {
     "id": "S10.01",
     "kind": "bullet",
     "label": "Definition & examples",
     "text": "الـ Stream processing معناه إنك تدخّل البيانات الجديدة أول بأول باستمرار عشان تحسب النتيجة — المدخلات هنا غير محدودة (unbounded)، سلسلة أحداث مابتخلصش: زي عمليات بطاقات الائتمان، نقرات المستخدمين على موقع، أو قراءات حساسات الـ IoT.",
     "audio": "audio/S10.01.mp3",
     "dur": 17.32,
     "off": 332.24,
     "rect": [
      0.0,
      11.0,
      100.0,
      36.2
     ]
    },
    {
     "id": "S10.02",
     "kind": "bullet",
     "label": "Reason 1: Lower latency",
     "text": "أول سبب نحتاجه فيه: زمن استجابة أقل (lower latency). لما تطبيقك محتاج يرد في دقايق أو ثواني أو مللي ثواني (زي كشف الاحتيال في الكروت)، لازم نظام streaming يحتفظ بالحالة (state) في الذاكرة.",
     "audio": "audio/S10.02.mp3",
     "dur": 15.88,
     "off": 349.56,
     "rect": [
      0.0,
      47.2,
      100.0,
      29.3
     ]
    },
    {
     "id": "S10.03",
     "kind": "bullet",
     "label": "Reason 2: Incremental efficiency",
     "text": "تاني سبب: الكفاءة في التحديث! بدل ما تعيد تشغيل شغلانة Batch كاملة على مليون صف عشان صف واحد جديد اتضاف، الـ streaming بيحدّث النتيجة بشكل تزايدي (incremental) تلقائيًا.",
     "audio": "audio/S10.03.mp3",
     "dur": 12.88,
     "off": 365.44,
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
   "title": "YARN",
   "label": "YARN",
   "note": "",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "title",
     "text": "طيب إيه الاختراع اللي خلى Spark و Hive و Tez و Flink كلهم يشتغلوا مع بعض على نفس الـ Cluster؟ هو YARN!",
     "audio": "audio/S11.00.mp3",
     "dur": 10.04,
     "off": 378.32,
     "rect": [
      0.0,
      3.0,
      100.0,
      13.5
     ]
    },
    {
     "id": "S11.01",
     "kind": "bullet",
     "label": "YARN role in Hadoop 2",
     "text": "اختصار Yet Another Resource Negotiator — اتقدّم في Hadoop 2 كمدير موارد للـ Cluster. وظيفته ببساطة يوزّع المعالج والذاكرة ويسمح لأي برنامج موزع (مش بس MapReduce!) إنه يشتغل على نفس البيانات اللي في Hadoop Cluster.",
     "audio": "audio/S11.01.mp3",
     "dur": 15.72,
     "off": 388.36,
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
   "title": "YARN Architecture Stack",
   "label": "YARN Architecture Stack",
   "note": "",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "title",
     "text": "الرسمة دي بتورّيك معمارية Hadoop الحديثة في تلات طبقات فوق بعض.",
     "audio": "audio/S12.00.mp3",
     "dur": 5.0,
     "off": 404.08,
     "rect": [
      0.0,
      3.5,
      100.0,
      21.5
     ]
    },
    {
     "id": "S12.01",
     "kind": "image",
     "label": "Storage layer (HDFS & HBase)",
     "text": "الطبقة اللي تحت — Storage (التخزين): ملفات HDFS الضخمة وقاعدة بيانات HBase.",
     "audio": "audio/S12.01.mp3",
     "dur": 7.28,
     "off": 409.08,
     "rect": [
      0.0,
      57.0,
      100.0,
      43.0
     ]
    },
    {
     "id": "S12.02",
     "kind": "image",
     "label": "Compute layer (YARN)",
     "text": "الطبقة اللي في النص — Compute (إدارة الموارد): YARN بياخد الموارد من الأجهزة ويوزعها بعدل على التطبيقات.",
     "audio": "audio/S12.02.mp3",
     "dur": 8.6,
     "off": 416.36,
     "rect": [
      0.0,
      41.0,
      100.0,
      16.0
     ]
    },
    {
     "id": "S12.03",
     "kind": "image",
     "label": "Application layer (MapReduce, Spark, Tez, ...)",
     "text": "والطبقة اللي فوق — Application: أي محرك معالجة عايزه يشتغل فوق YARN مباشرة — سواء MapReduce أو Spark أو Tez أو غيرهم — كلهم بيشتركوا في نفس الداتا ونفس الموارد!",
     "audio": "audio/S12.03.mp3",
     "dur": 13.84,
     "off": 424.96,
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
   "title": "MapReduce vs traditional database (Comparison Table)",
   "label": "MapReduce vs traditional database (Comparison Table)",
   "note": "",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "title",
     "text": "ننتقل لمقارنة كلاسيكية ومهمة جدًا في الامتحانات: قواعد البيانات العلائقية التقليدية (RDBMS) قصاد MapReduce.",
     "audio": "audio/S13.00.mp3",
     "dur": 8.48,
     "off": 438.8,
     "rect": [
      0.0,
      3.0,
      100.0,
      14.5
     ]
    },
    {
     "id": "S13.01",
     "kind": "table",
     "label": "Header + Data size",
     "text": "حجم البيانات (Data size): الـ RDBMS مصمم عادةً لمستوى الـ Gigabytes، أما MapReduce فبيشيل Petabytes وأكتر.",
     "audio": "audio/S13.01.mp3",
     "dur": 9.76,
     "off": 447.28,
     "rect": [
      0.0,
      18.0,
      100.0,
      18.5
     ]
    },
    {
     "id": "S13.02",
     "kind": "table",
     "label": "Row: Access",
     "text": "الوصول (Access): RDBMS تفاعلي ودفعات (Interactive & batch)، أما MapReduce فـ Batch بس.",
     "audio": "audio/S13.02.mp3",
     "dur": 9.36,
     "off": 457.04,
     "rect": [
      0.0,
      36.5,
      100.0,
      10.5
     ]
    },
    {
     "id": "S13.03",
     "kind": "table",
     "label": "Row: Updates",
     "text": "التحديث (Updates): RDBMS قراءة وكتابة وتعديل مرات كتير؛ أما MapReduce فمبدأه اكتب مرة واقرا مرات كتير (Write once, read many times).",
     "audio": "audio/S13.03.mp3",
     "dur": 12.4,
     "off": 466.4,
     "rect": [
      0.0,
      43.5,
      100.0,
      10.5
     ]
    },
    {
     "id": "S13.04",
     "kind": "table",
     "label": "Row: Transactions",
     "text": "المعاملات (Transactions): RDBMS بيدعم ACID كاملة، بينما MapReduce مفيش فيه ACID.",
     "audio": "audio/S13.04.mp3",
     "dur": 9.2,
     "off": 478.8,
     "rect": [
      0.0,
      54.0,
      100.0,
      10.5
     ]
    },
    {
     "id": "S13.05",
     "kind": "table",
     "label": "Row: Structure (Schema-on-write vs read)",
     "text": "البنية (Structure): RDBMS يفرض schema-on-write (لازم الجدول يتظبط قبل ما تدخل الداتا)، أما MapReduce فـ schema-on-read (انسخ الملف الأول وفهمه وقت القراءة!).",
     "audio": "audio/S13.05.mp3",
     "dur": 11.76,
     "off": 488.0,
     "rect": [
      0.0,
      64.5,
      100.0,
      10.5
     ]
    },
    {
     "id": "S13.06",
     "kind": "table",
     "label": "Rows: Integrity & Scaling",
     "text": "السلامة والتوسع: RDBMS سلامة بيانات عالية (Integrity High) لكن التوسع غير خطي (Nonlinear)؛ أما MapReduce فسلامته أقل (Low) لكنه بيتوسع خطيًا (Linear) ببساطة لما تزود سيرفرات!",
     "audio": "audio/S13.06.mp3",
     "dur": 15.92,
     "off": 499.76,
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
   "title": "MapReduce vs traditional database (Complement)",
   "label": "MapReduce vs traditional database (Complement)",
   "note": "",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "title",
     "text": "يعني هل MapReduce جه عشان يلغي قواعد البيانات التقليدية؟ لأ خالص!",
     "audio": "audio/S14.00.mp3",
     "dur": 5.84,
     "off": 515.68,
     "rect": [
      0.0,
      3.0,
      100.0,
      13.5
     ]
    },
    {
     "id": "S14.01",
     "kind": "bullet",
     "label": "Complement to RDBMS",
     "text": "في حاجات كتير MapReduce يعتبر مكمّل (complement) للـ RDBMS مش بديل ليه.",
     "audio": "audio/S14.01.mp3",
     "dur": 6.72,
     "off": 521.52,
     "rect": [
      0.0,
      16.5,
      100.0,
      16.5
     ]
    },
    {
     "id": "S14.02",
     "kind": "bullet",
     "label": "MapReduce: full dataset batch",
     "text": "MapReduce ممتاز لما تحتاج تحلل الداتا سيت كلها من أولها لآخرها كدفعة واحدة (batch).",
     "audio": "audio/S14.02.mp3",
     "dur": 7.44,
     "off": 528.24,
     "rect": [
      0.0,
      33.0,
      100.0,
      15.5
     ]
    },
    {
     "id": "S14.03",
     "kind": "bullet",
     "label": "RDBMS: indexed point queries",
     "text": "الـ RDBMS ممتاز في الاستعلامات السريعة على صف معين أو تحديث صغير (point queries)، لأن البيانات متفهرسة (indexed) فبيرجع النتيجة في مللي ثواني.",
     "audio": "audio/S14.03.mp3",
     "dur": 11.28,
     "off": 535.68,
     "rect": [
      0.0,
      48.5,
      100.0,
      23.0
     ]
    },
    {
     "id": "S14.04",
     "kind": "bullet",
     "label": "Write-once vs continual updates",
     "text": "باختصار: MapReduce للتطبيقات اللي بتكتب الداتا مرة وتقراها كتير (زي اللوجز والأرشيف)، والـ RDBMS للبيانات اللي بتتحدث باستمرار (زي حسابات البنك والمبيعات اللحظية).",
     "audio": "audio/S14.04.mp3",
     "dur": 12.04,
     "off": 546.96,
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
   "title": "MapReduce vs traditional database (Convergence & Structured/Semi)",
   "label": "MapReduce vs traditional database (Convergence & Structured/Semi)",
   "note": "",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "title",
     "text": "وكمان الحدود بين العالمين بدأت تتقارب مع الوقت، وتعال نفرّق بين أنواع بنية البيانات.",
     "audio": "audio/S15.00.mp3",
     "dur": 5.64,
     "off": 559.0,
     "rect": [
      0.0,
      3.0,
      100.0,
      10.5
     ]
    },
    {
     "id": "S15.01",
     "kind": "bullet",
     "label": "Convergence of RDBMS and Hadoop",
     "text": "قواعد البيانات العلائقية بدأت تاخد أفكار من Hadoop، وفي نفس الوقت أنظمة Hadoop زي Hive بقت أكتر تفاعلية (بالبعد عن MapReduce) وضفت فهارس (indexes) ومعاملات (transactions) فبقت تشبه الـ RDBMS أكتر.",
     "audio": "audio/S15.01.mp3",
     "dur": 16.24,
     "off": 564.64,
     "rect": [
      0.0,
      13.5,
      100.0,
      36.5
     ]
    },
    {
     "id": "S15.02",
     "kind": "bullet",
     "label": "Structured vs Semi-structured data",
     "text": "البيانات المنظمة (Structured) ليها شكل ومخطط (schema) محدد مسبقًا زي جداول الداتابيز أو XML — ده ملعب الـ RDBMS. أما شبه المنظمة (Semi-structured) فمرنة أكتر، ممكن يكون فيها إطار عام زي جدول الإكسيل أو JSON لكن مش شرط كل خلية تلتزم بنفس الشكل الصارم.",
     "audio": "audio/S15.02.mp3",
     "dur": 19.96,
     "off": 580.88,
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
   "title": "MapReduce vs traditional database (Unstructured & Normalization)",
   "label": "MapReduce vs traditional database (Unstructured & Normalization)",
   "note": "",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "title",
     "text": "نكمّل بالنوع التالت — البيانات غير المنظمة — ومشكلة الـ Normalization جوه Hadoop.",
     "audio": "audio/S16.00.mp3",
     "dur": 6.12,
     "off": 600.84,
     "rect": [
      0.0,
      3.0,
      100.0,
      10.5
     ]
    },
    {
     "id": "S16.01",
     "kind": "bullet",
     "label": "Unstructured data & schema-on-read",
     "text": "البيانات غير المنظمة (Unstructured) ملهاش أي هيكل داخلي ثابت — زي نصوص عادية أو صور. Hadoop بيبدع فيها وفي شبه المنظمة بفضل مبدأ schema-on-read: انسخ الملفات وبس (file copy) من غير مرحلة تحميل تقيلة، وفسّرها وقت المعالجة!",
     "audio": "audio/S16.01.mp3",
     "dur": 18.52,
     "off": 606.96,
     "rect": [
      0.0,
      13.5,
      100.0,
      44.0
     ]
    },
    {
     "id": "S16.02",
     "kind": "bullet",
     "label": "Why normalization hurts Hadoop",
     "text": "في قواعد البيانات العلائقية بنعمل Normalization عشان نمنع التكرار. بس في Hadoop ده بيعمل مشكلة لأن قراءة سجل واحد بتضطر تنط بين ملفات وجداول كتير (nonlocal operation)، وده ضد الافتراض الأساسي لـ Hadoop وهو القراءة والكتابة المتدفقة السريعة (streaming reads/writes) من مكان واحد!",
     "audio": "audio/S16.02.mp3",
     "dur": 19.6,
     "off": 625.48,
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
   "title": "MapReduce vs traditional database (Logs & Linear Scaling)",
   "label": "MapReduce vs traditional database (Logs & Linear Scaling)",
   "note": "",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "title",
     "text": "شوف مثال عملي يوضّح الكلام ده + ميزة التوسع الخطي (linear scaling).",
     "audio": "audio/S17.00.mp3",
     "dur": 5.56,
     "off": 645.08,
     "rect": [
      0.0,
      3.0,
      100.0,
      10.5
     ]
    },
    {
     "id": "S17.01",
     "kind": "bullet",
     "label": "Web server log example",
     "text": "ملف لوج السيرفر (web server log) مثال مثالي على بيانات غير مكررة/غير مطبعة (not normalized): اسم الجهاز أو الـ IP بيتكتب كامل في كل سطر حتى لو تكرر مليون مرة — فعشان كده تحليل اللوجز ممتاز على Hadoop. (وHadoop يقدر يعمل joins، بس مش شائعة زي عالم الـ SQL.)",
     "audio": "audio/S17.01.mp3",
     "dur": 20.48,
     "off": 650.64,
     "rect": [
      0.0,
      13.5,
      100.0,
      44.0
     ]
    },
    {
     "id": "S17.02",
     "kind": "bullet",
     "label": "Linear scaling property",
     "text": "والأجمل: MapReduce بيتوسع خطيًا (scales linearly) مع حجم البيانات! الداتا بتتقطع أجزاء والعمليات بتشتغل بالتوازي. فلو ضاعفت الداتا، الوقت بيتضاعف — لكن لو ضاعفت عدد السيرفرات في الـ cluster كمان، الشغلانة تخلص في نفس الوقت الأصلي! وده غالبًا مش بيتحقق في استعلامات SQL العادية.",
     "audio": "audio/S17.02.mp3",
     "dur": 20.28,
     "off": 671.12,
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
   "title": "Hadoop vs Grid computing (HPC & SAN)",
   "label": "Hadoop vs Grid computing (HPC & SAN)",
   "note": "",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "title",
     "text": "آخر مقارنة في المحاضرة: إزاي Hadoop بيفرق عن الحوسبة عالية الأداء (HPC) والـ Grid Computing التقليدية؟",
     "audio": "audio/S18.00.mp3",
     "dur": 8.2,
     "off": 691.4,
     "rect": [
      0.0,
      6.0,
      100.0,
      15.0
     ]
    },
    {
     "id": "S18.01",
     "kind": "bullet",
     "label": "HPC & MPI background",
     "text": "مجتمعات الـ HPC والـ Grid بتعمل حوسبة كبيرة من سنين باستخدام واجهات برمجة منخفضة المستوى زي MPI (Message Passing Interface).",
     "audio": "audio/S18.01.mp3",
     "dur": 10.0,
     "off": 699.6,
     "rect": [
      0.0,
      21.0,
      100.0,
      21.0
     ]
    },
    {
     "id": "S18.02",
     "kind": "bullet",
     "label": "SAN bottleneck in HPC",
     "text": "الفكرة التقليدية في HPC إن أجهزة المعالجة كلها بتسحب الداتا من مخزن مركزي مشترك (SAN) عبر الشبكة. ده ممتاز لما المهمة حسابية ثقيلة ببيانات صغيرة، لكن لما الداتا توصل لمئات الجيجابايت، الشبكة بتختنق (bottleneck) والمعالجات بتقف مستنية الداتا توصل!",
     "audio": "audio/S18.02.mp3",
     "dur": 18.96,
     "off": 709.6,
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
   "title": "Hadoop vs Grid computing (Data Locality)",
   "label": "Hadoop vs Grid computing (Data Locality)",
   "note": "",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "title",
     "text": "أربع فروقات جوهرية بتخلي Hadoop أسهل وأرخص وأسرع على البيانات الضخمة.",
     "audio": "audio/S19.00.mp3",
     "dur": 5.72,
     "off": 728.56,
     "rect": [
      0.0,
      6.0,
      100.0,
      15.0
     ]
    },
    {
     "id": "S19.01",
     "kind": "bullet",
     "label": "High-level vs low-level programming",
     "text": "في الـ Grid المبرمج بيتعامل مع تدفق البيانات يدويًا (low-level)، أما في Hadoop فالشغل كله بمستوى عالي مريح (high-level).",
     "audio": "audio/S19.01.mp3",
     "dur": 9.44,
     "off": 734.28,
     "rect": [
      0.0,
      21.0,
      100.0,
      15.0
     ]
    },
    {
     "id": "S19.02",
     "kind": "bullet",
     "label": "Recovery & cost",
     "text": "في الـ Grid أنت مسؤول عن الـ checkpointing واستعادة المهام يدويًا وأجهزته غالية جدًا؛ أما في Hadoop محرك MapReduce بيتولى ده تلقائيًا وعلى أجهزة عادية رخيصة (commodity hardware).",
     "audio": "audio/S19.02.mp3",
     "dur": 13.28,
     "off": 743.72,
     "rect": [
      0.0,
      36.0,
      100.0,
      22.5
     ]
    },
    {
     "id": "S19.03",
     "kind": "bullet",
     "label": "Data locality principle",
     "text": "وأهم سر في الدنيا اسمه Data Locality: بدل ما تنقل البيانات الضخمة عبر الشبكة لمكان الكود، Hadoop بيبعت الكود نفسه يتنفذ على نفس الجهاز اللي متخزنة فيه البيانات! قراءة محلية سريعة جدًا.",
     "audio": "audio/S19.03.mp3",
     "dur": 14.36,
     "off": 757.0,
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
   "title": "Hadoop vs Grid computing (Topology & Partial Failure)",
   "label": "Hadoop vs Grid computing (Topology & Partial Failure)",
   "note": "",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "title",
     "text": "وازاي Hadoop بيحافظ على الشبكة وبيتعامل مع أعطال الأجهزة تلقائيًا؟",
     "audio": "audio/S20.00.mp3",
     "dur": 4.52,
     "off": 771.36,
     "rect": [
      0.0,
      6.0,
      100.0,
      12.0
     ]
    },
    {
     "id": "S20.01",
     "kind": "bullet",
     "label": "Conserving network bandwidth",
     "text": "الشبكة (network bandwidth) هي أغلى مورد في الداتا سنتر؛ سهل جدًا تخنقها لو قعدت تنسخ بيانات رايح جاي. فـ Hadoop بيمثّل هيكل الشبكة (network topology) عشان ينقل أقل بيانات ممكنة عبر الروابط البعيدة.",
     "audio": "audio/S20.01.mp3",
     "dur": 16.32,
     "off": 775.88,
     "rect": [
      0.0,
      18.0,
      100.0,
      33.0
     ]
    },
    {
     "id": "S20.02",
     "kind": "bullet",
     "label": "Graceful handling of partial failure",
     "text": "أصعب مشكلة في الأنظمة الموزعة هي الفشل الجزئي (partial failure): جهاز يعطل أو يقطع فجأة ومش عارف هو مات ولا بطيء — وبرضه لازم الشغل كله يكمل!",
     "audio": "audio/S20.02.mp3",
     "dur": 11.68,
     "off": 792.2,
     "rect": [
      0.0,
      51.0,
      100.0,
      28.0
     ]
    },
    {
     "id": "S20.03",
     "kind": "bullet",
     "label": "Automatic rescheduling",
     "text": "وهنا جمال MapReduce: بيريح المبرمج تمامًا؛ لو مهمة فشلت، النظام بيكتشف ده ويعيد جدولتها (reschedule) على جهاز تاني سليم تلقائيًا!",
     "audio": "audio/S20.03.mp3",
     "dur": 11.32,
     "off": 803.88,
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
   "title": "Hadoop vs Grid computing (Shared-Nothing Architecture)",
   "label": "Hadoop vs Grid computing (Shared-Nothing Architecture)",
   "note": "",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "title",
     "text": "وإيه اللي بيخلي إعادة الجدولة التلقائية دي ممكنة أصلًا؟ معمارية Shared-Nothing.",
     "audio": "audio/S21.00.mp3",
     "dur": 6.56,
     "off": 815.2,
     "rect": [
      0.0,
      6.0,
      100.0,
      12.5
     ]
    },
    {
     "id": "S21.01",
     "kind": "bullet",
     "label": "Shared-nothing architecture & reruns",
     "text": "MapReduce بيعتمد على معمارية shared-nothing — يعني المهام مستقلة ومابتشاركش ذاكرة أو قرص واحد. (صحيح إن ناتج الـ Mappers بيتبعت للـ Reducers، بس النظام هو اللي بيدير ده: لو Reducer وقع، بيحاول يسحب مخرجات الـ Map المحفوظة، ولو ملقاهاش بيعيد تشغيل الـ Maps المطلوبة تاني.)",
     "audio": "audio/S21.01.mp3",
     "dur": 19.24,
     "off": 821.76,
     "rect": [
      0.0,
      18.5,
      100.0,
      52.0
     ]
    },
    {
     "id": "S21.02",
     "kind": "bullet",
     "label": "Task order independence vs MPI",
     "text": "فمن وجهة نظر المبرمج، ترتيب تشغيل المهام مش مهم خالص. بعكس برامج MPI اللي بتجبرك تدير الـ checkpointing والـ recovery بنفسك: بتديك تحكم أكبر، لكن كتابتها أصعب بكتير! وبكده نكون جاهزين المحاضرة الجاية نغوص في أول أداة برمجية حقيقية: MapReduce.",
     "audio": "audio/S21.02.mp3",
     "dur": 18.84,
     "off": 841.0,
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
   "title": "المحركات",
   "label": "المحركات",
   "note": "",
   "rail": "R1",
   "image": "slides/ours-summary-bd2-1.webp",
   "plate": "slides/ours-summary-bd2-1.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "المحركات",
     "text": "تعال نجمع كل خيوط المحاضرة التانية بالترتيب. بدأنا بمراجعة سريعة للـ 3 Vs وتعريف McKinsey سنة 2011، ودخلنا فورًا على مقارنة تلات محركات معالجة: MapReduce اللي بيشتغل Batch بس ومش مناسب للتحليل التفاعلي ولا التكراري، و Apache Spark اللي بيضيف Near real-time ودعم قوي للـ Interactive والـ Iterative لأنه بيشتغل في الذاكرة، و Apache Flink المبني للـ Real-time streaming ودعم تكراري native.",
     "audio": "audio/summary-bd2-1.mp3",
     "dur": 26.57,
     "off": 859.84,
     "rect": null
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 23,
   "title": "أنماط المعالجة",
   "label": "أنماط المعالجة",
   "note": "",
   "rail": "R2",
   "image": "slides/ours-summary-bd2-2.webp",
   "plate": "slides/ours-summary-bd2-2.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "أنماط المعالجة",
     "text": "ومن هنا استعرضنا أربع أنماط معالجة شغالة فوق Hadoop: الأول Interactive SQL بأدوات زي Impala أو Hive on Tez، التاني Iterative زي خوارزميات الـ Machine Learning على Spark، التالت Stream processing بتدفقات غير محدودة عبر Storm و Spark Streaming و Samza عشان نقلل الـ latency ونحدث النتايج بشكل incremental بدل إعادة تشغيل الـ Batch، والرابع Search بـ Solr و ElasticSearch.",
     "audio": "audio/summary-bd2-2.mp3",
     "dur": 22.98,
     "off": 886.41,
     "rect": null
    }
   ]
  },
  {
   "page": 24,
   "srcPage": 24,
   "title": "ليه لسه بندرس MapReduce",
   "label": "ليه لسه بندرس MapReduce",
   "note": "",
   "rail": "R3",
   "image": "slides/ours-summary-bd2-3.webp",
   "plate": "slides/ours-summary-bd2-3.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "ليه لسه بندرس MapReduce",
     "text": "ووضحنا ليه لسه بندرس MapReduce رغم إنه أبطأ: لأنه لسه أساسي للـ Batch processing وبيعلمنا مفاهيم زي Input Formats والـ splits، وفوق كل ده شوفنا دور YARN اللي اتقدّم في Hadoop 2 كطبقة Compute بتدير موارد الكلاستر بين Storage تحت زي HDFS و HBase وبين أي Application فوق زي MapReduce أو Spark أو Tez.",
     "audio": "audio/summary-bd2-3.mp3",
     "dur": 24.45,
     "off": 909.39,
     "rect": null
    }
   ]
  },
  {
   "page": 25,
   "srcPage": 25,
   "title": "RDBMS مقابل MapReduce",
   "label": "RDBMS مقابل MapReduce",
   "note": "",
   "rail": "R4",
   "image": "slides/ours-summary-bd2-4b.webp",
   "plate": "slides/ours-summary-bd2-4b.webp",
   "segments": [
    {
     "id": "R4",
     "kind": "narration",
     "label": "RDBMS مقابل MapReduce",
     "text": "بعد كده قارنا MapReduce مع RDBMS: قواعد البيانات العلائقية للـ GB، تفاعلية ودفعات، قراءة وكتابة متكررة، فيها ACID، بتطبق schema-on-write وتوسعها nonlinear؛ بينما MapReduce للـ PB، Batch، write-once read-many، بدون ACID، بيطبق schema-on-read وتوسعه linear لما تزود أجهزة. ووضحنا إنهم مكمّلين لبعض وحدودهم بتتقارب مع تطور Hive والـ RDBMS،",
     "audio": "audio/summary-bd2-4.mp3",
     "dur": 17.6,
     "off": 933.84,
     "rect": null
    }
   ]
  },
  {
   "page": 26,
   "srcPage": 26,
   "title": "بنية البيانات",
   "label": "بنية البيانات",
   "note": "",
   "rail": "R5",
   "image": "slides/ours-summary-bd2-5.webp",
   "plate": "slides/ours-summary-bd2-5.webp",
   "segments": [
    {
     "id": "R5",
     "kind": "narration",
     "label": "بنية البيانات",
     "text": "وفرقنا بين البيانات الـ Structured و Semi-structured و Unstructured، وشرحنا ليه الـ Normalization بيضر Hadoop لأنه بيفرض nonlocal reads عكس طبيعة الـ streaming، عشان كده web server logs مثال مثالي ليه.",
     "audio": "audio/summary-bd2-5.mp3",
     "dur": 19.61,
     "off": 951.44,
     "rect": null
    }
   ]
  },
  {
   "page": 27,
   "srcPage": 27,
   "title": "Hadoop مقابل Grid / HPC",
   "label": "Hadoop مقابل Grid / HPC",
   "note": "",
   "rail": "R6",
   "image": "slides/ours-summary-bd2-6.webp",
   "plate": "slides/ours-summary-bd2-6.webp",
   "segments": [
    {
     "id": "R6",
     "kind": "narration",
     "label": "Hadoop مقابل Grid / HPC",
     "text": "وختمنا بمقارنة Hadoop مع الـ Grid Computing والـ HPC: هناك الشغل low-level بـ MPI وسحب الداتا من SAN مركزي بيخنق الشبكة، لكن Hadoop بيشتغل بمستوى high-level، ويطبق Data Locality يعني يبعت الكود لمكان الداتا، وبيراعي network topology، وبيتعامل مع partial failure وإعادة الجدولة تلقائيًا بفضل معمارية Shared-Nothing على أجهزة commodity رخيصة.",
     "audio": "audio/summary-bd2-6.mp3",
     "dur": 24.99,
     "off": 971.05,
     "rect": null
    }
   ]
  },
  {
   "page": 28,
   "srcPage": 28,
   "title": "موقع المحاضرة على الخريطة",
   "label": "موقع المحاضرة على الخريطة",
   "note": "",
   "rail": "R7",
   "image": "slides/ours-summary-bd2-7b.webp",
   "plate": "slides/ours-summary-bd2-7b.webp",
   "segments": [
    {
     "id": "R7",
     "kind": "narration",
     "label": "موقع المحاضرة على الخريطة",
     "text": "على خريطة Tom White إحنا لسه جوه Part I: Hadoop Fundamentals، وتحديدًا باب Meet Hadoop اللي بيفرش الأرضية قبل ما ندخل في التنفيذ الفعلي لـ MapReduce المحاضرة الجاية.",
     "audio": "audio/summary-bd2-7.mp3",
     "dur": 11.64,
     "off": 996.04,
     "rect": null
    }
   ]
  }
 ],
 "totalDur": 1007.68
};

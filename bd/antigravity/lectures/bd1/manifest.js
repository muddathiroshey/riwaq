window.CH1_MANIFEST ={
 "version": 3,
 "title": "Big Data Technologies (IS 365) - Lecture 1",
 "slideW": 1920,
 "slideH": 1440,
 "sections": [],
 "slides": [
  {
   "page": 1,
   "srcPage": 1,
   "title": "Big Data Technologies (IS 365) — Lecture 1: Introduction to the Course",
   "label": "Big Data Technologies (IS 365) — Lecture 1: Introduction to the Course",
   "note": "",
   "image": "slides/slide-001.webp",
   "plate": "slides/plate-001.webp",
   "segments": [
    {
     "id": "S01.00",
     "kind": "cover",
     "label": "Cover — Big Data Technologies (IS 365), Lecture 1",
     "text": "أهلًا بيكم في كورس Big Data Technologies — تكنولوجيات البيانات الضخمة (IS 365)، مع د. وائل عباس. دي المحاضرة الأولى: مقدمة شاملة عن الكورس، هنشوف فيها نظام الدراسة والتقييم، الخطة الأسبوعية، المراجع الأساسية، وبعدها ندخل فورًا في أول تعريف حقيقي: إيه هي البيانات الضخمة (Big Data) وليه الأدوات التقليدية مابقتش تكفي؟",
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
   "image": "slides/ours-intro.webp?v=3",
   "plate": "slides/ours-intro.webp?v=3",
   "segments": [
    {
     "id": "I1",
     "kind": "narration",
     "label": "مقدمة",
     "text": "النهارده بنحط أول حجر في كورس Big Data Technologies. هنمشي بالترتيب من أبسط تعريف عالمي للبيانات الضخمة عبر الـ 3 Vs، وبعدها نشوف إزاي كل خاصية منهم كبرت واتغيرت عن عالم قواعد البيانات القديم، ونقرا التعريف الأشمل من تقرير McKinsey سنة 2011، ونختم بخريطة منظومة Hadoop الكاملة من كتاب Tom White عشان تبقى شايف الطريق كله من فوق. خليك فاكر الفكرة اللي هتربط كل ده ببعض: المشكلة مش بس إن الداتا كبيرة، المشكلة إن حجمها وتنوعها وسرعتها بيجبرونا نغيّر المعمارية والأدوات من جذورها.",
     "audio": "audio/intro-1.mp3",
     "dur": 34.52,
     "off": 21.8
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 7,
   "title": "Introduction",
   "label": "Introduction",
   "note": "",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "title",
     "text": "بعد ما خلصنا تنظيم الكورس، ندخل بقى في صلب الموضوع: يعني إيه أصلًا Big Data؟",
     "audio": "audio/S07.00.mp3",
     "dur": 6.32,
     "off": 56.32,
     "rect": [
      0.0,
      4.5,
      100.0,
      14.0
     ]
    },
    {
     "id": "S07.01",
     "kind": "bullet",
     "label": "Accepted 3Vs definition",
     "text": "أكتر تعريف متفق عليه عالميًا للبيانات الضخمة بيوصفها بتلات خصائص بتبدأ بحرف V (الـ 3 Vs): Volume (الحجم)، Variety (التنوع)، و Velocity (السرعة).",
     "audio": "audio/S07.01.mp3",
     "dur": 11.84,
     "off": 62.64,
     "rect": [
      0.0,
      18.5,
      100.0,
      15.5
     ]
    },
    {
     "id": "S07.02",
     "kind": "bullet",
     "label": "Meaning of Volume, Variety, Velocity",
     "text": "تعال نفرّق بينهم بوضوح: الـ Volume مقصود بيه ضخامة حجم البيانات نفسها (مئات التيرابايت أو البيتابايت وأكتر). الـ Variety يعني البيانات جاية من مصادر وأنواع كتير مختلفة (نصوص، صور، فيديو، جداول، لوجز). والـ Velocity يعني سرعة توليد وتدفق البيانات في الوقت الحقيقي (real-time streaming) زي بيانات السوشيال ميديا أو السنسورات.",
     "audio": "audio/S07.02.mp3",
     "dur": 23.32,
     "off": 74.48,
     "rect": [
      0.0,
      34.0,
      100.0,
      22.5
     ]
    },
    {
     "id": "S07.03",
     "kind": "image",
     "label": "3Vs Venn diagram illustration",
     "text": "بص على الرسمة التوضيحية: الـ Big Data بتظهر في منطقة التلاقي والتداخل بين الدواير التلاتة مع بعض — Volume و Variety و Velocity. لما التحدي يكون في التلاتة سوا، الأدوات العادية بتنهار!",
     "audio": "audio/S07.03.mp3",
     "dur": 14.0,
     "off": 97.8,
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
   "title": "Introduction",
   "label": "Introduction",
   "note": "",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "title",
     "text": "الرسمة دي بتعمّق فهمك للـ 3 Vs بإنها بتوريك إزاي كل خاصية منهم بتتطور من الشكل التقليدي للشكل الضخم.",
     "audio": "audio/S08.00.mp3",
     "dur": 8.76,
     "off": 111.8,
     "rect": [
      0.0,
      4.5,
      100.0,
      18.5
     ]
    },
    {
     "id": "S08.01",
     "kind": "image",
     "label": "Center & Variety wedge (Structured -> Unstructured)",
     "text": "أول جزء على الشمال — Variety (التنوع): زمان أغلب شغلنا كان على بيانات منظمة جوه جداول (Structured) زي relational databases. النهارده في الـ Big Data بقينا بنتعامل مع بيانات منظمة وغير منظمة (Structured & Unstructured) مع بعض — زي إيميلات، صوت، فيديو، ومستندات.",
     "audio": "audio/S08.01-v2.mp3",
     "dur": 22.96,
     "off": 120.56,
     "rect": [
      12.5,
      23.0,
      37.5,
      42.0
     ]
    },
    {
     "id": "S08.02",
     "kind": "image",
     "label": "Velocity wedge (Batch -> Streaming)",
     "text": "تاني جزء على اليمين — Velocity (السرعة): زمان كنا بنجمع الداتا ونعالجها على دفعات كل ليلة أو كل شهر (Batch processing). دلوقتي التحدي الحقيقي هو المعالجة اللحظية لتدفق مستمر من البيانات (Streaming Data) — وده اللي هيساعدنا فيه أدوات زي Kafka و Spark.",
     "audio": "audio/S08.02.mp3",
     "dur": 17.52,
     "off": 143.52,
     "rect": [
      50,
      23.0,
      38.5,
      42.0
     ]
    },
    {
     "id": "S08.03",
     "kind": "image",
     "label": "Volume wedge (Terabytes -> Zettabytes)",
     "text": "تالت جزء تحت — Volume (الحجم): المقياس نفسه اتفجر! من مستوى الـ Terabytes (آلاف الجيجا) طلعنا لمستوى الـ Zettabytes (يعني مليار تيرابايت تقريبًا — ⁦1 ZB ≈ 10^9 TB⁩)، وده مستحيل يتخزن على سيرفر واحد.",
     "audio": "audio/S08.03.mp3",
     "dur": 14.24,
     "off": 161.04,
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
   "title": "Introduction",
   "label": "Introduction",
   "note": "",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "title",
     "text": "بعد ما فهمنا الـ 3 Vs عمليًا، تعال نقرا تعريف تاني رسمي وأشمل للـ Big Data من تقرير McKinsey المشهور.",
     "audio": "audio/S09.00.mp3",
     "dur": 8.88,
     "off": 175.28,
     "rect": [
      0.0,
      4.5,
      100.0,
      13.0
     ]
    },
    {
     "id": "S09.01",
     "kind": "bullet",
     "label": "McKinsey definition of Big Data",
     "text": "التعريف بيقول إن الـ Big Data هي بيانات حجمها (scale)، وتوزيعها (distribution)، وتنوعها (diversity)، وسرعة توقيتها (timeliness) بتفرض علينا نستخدم معماريات تقنية جديدة وطرق تحليل جديدة — عشان نطلع منها رؤى (insights) تخلق قيمة حقيقية للبزنس.",
     "audio": "audio/S09.01.mp3",
     "dur": 20.76,
     "off": 184.16,
     "rect": [
      0.0,
      17.5,
      100.0,
      22.0
     ]
    },
    {
     "id": "S09.02",
     "kind": "bullet",
     "label": "Need for new architectures & tools",
     "text": "بالتالي المؤسسات مابقتش تقدر تشتغل بنظام السيرفر الواحد التقليدي: هي محتاجة معماريات بيانات جديدة (data architectures)، وبيئات تحليل مرنة (analytic sandboxes)، وأدوات وأساليب تحليل حديثة — وده بالظبط سبب وجود كل الأدوات اللي في خطة الكورس.",
     "audio": "audio/S09.02.mp3",
     "dur": 17.04,
     "off": 204.92,
     "rect": [
      0.0,
      39.5,
      100.0,
      42.5
     ]
    },
    {
     "id": "S09.03",
     "kind": "note",
     "label": "Citation [1]: McKinsey Global Institute, 2011",
     "text": "وده المرجع الأساسي للتعريف: تقرير McKinsey Global Institute الشهير سنة 2011.",
     "audio": "audio/S09.03.mp3",
     "dur": 6.0,
     "off": 221.96,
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
   "title": "Hadoop Ecosystem Roadmap",
   "label": "Hadoop Ecosystem Roadmap",
   "note": "",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "image",
     "label": "Part I: Hadoop Fundamentals",
     "text": "وختامًا، دي الخريطة الكبيرة لمنظومة Hadoop من كتاب Tom White اللي هنمشي عليها طول الترم (الأسهم بتوريك إزاي كل جزء بيخدم اللي بعده). فوق خالص — Part I: Hadoop Fundamentals — دي الأساسيات: Meet Hadoop، مقدمة MapReduce، نظام الملفات الموزع HDFS، مدير الموارد YARN، و Hadoop I/O.",
     "audio": "audio/S10.00.mp3",
     "dur": 22.96,
     "off": 227.96,
     "rect": [
      0.0,
      4.0,
      100.0,
      17.0
     ]
    },
    {
     "id": "S10.01",
     "kind": "image",
     "label": "Part II: MapReduce",
     "text": "الجزء التاني — Part II: MapReduce — بيتعمق في برمجة وفهم محرك المعالجة الموزعة: إزاي تبني تطبيق MapReduce، إزاي بيشتغل من جوه، الأنواع والصيغ (Types & Formats)، وميزاته المتقدمة.",
     "audio": "audio/S10.01.mp3",
     "dur": 15.2,
     "off": 250.92,
     "rect": [
      0.0,
      21.0,
      100.0,
      24.0
     ]
    },
    {
     "id": "S10.02",
     "kind": "image",
     "label": "Part III: Hadoop Operations",
     "text": "الجزء التالت — Part III: Hadoop Operations — للجانب التشغيلي: إزاي تظبط Hadoop Cluster حقيقي وتديره (Administering Hadoop).",
     "audio": "audio/S10.02.mp3",
     "dur": 9.8,
     "off": 266.12,
     "rect": [
      0.0,
      45.0,
      100.0,
      16.0
     ]
    },
    {
     "id": "S10.03",
     "kind": "image",
     "label": "Part IV: Related Projects (Ecosystem)",
     "text": "الجزء الرابع — Part IV: Related Projects — وده القلب الغني بتاع الـ Ecosystem! متقسم لخمس طبقات واضحة: صيغ البيانات Data Formats (Avro و Parquet)، سحب البيانات Data Ingestion (Flume و Sqoop)، المعالجة Data Processing (Pig و Hive و Crunch و Spark)، التخزين Storage (HBase)، والتنسيق Coordination (ZooKeeper).",
     "audio": "audio/S10.03.mp3",
     "dur": 25.12,
     "off": 275.92,
     "rect": [
      28,
      61.0,
      72.0,
      39.0
     ]
    },
    {
     "id": "S10.04",
     "kind": "image",
     "label": "Part V: Case Studies",
     "text": "وعلى الشمال — Part V: Case Studies — أمثلة وتطبيقات حقيقية من الصناعة، زي Composable Data at Cerner وعلوم البيانات الحيوية و Cascading. كده بقى عندك الصورة الكاملة للكورس ومن المحاضرة الجاية هنبدأ نغوص في أول أداة حقيقية: MapReduce!",
     "audio": "audio/S10.04.mp3",
     "dur": 21.6,
     "off": 301.04,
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
   "title": "الـ 3 Vs والتحول",
   "label": "الـ 3 Vs والتحول",
   "note": "",
   "rail": "R1",
   "image": "slides/ours-summary-1c.webp",
   "plate": "slides/ours-summary-1c.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "الـ 3 Vs والتحول",
     "text": "نلم الصورة اللي بنيناها النهارده بسرعة وبوضوح. أول حاجة اتعلمناها هي الـ 3 Vs اللي بتوصف الـ Big Data في منطقة تقاطعهم سوا: Volume يعني ضخامة الحجم، و Variety يعني تعدد المصادر والأنواع، و Velocity يعني سرعة توليد وتدفق البيانات في الوقت الحقيقي. بعد كده شوفنا إزاي التلاتة اتطوروا عن زمان: في Variety انتقلنا من بيانات Structured بس في جداول لخليط من Structured و Unstructured زي الصور والفيديو والإيميلات، وفي Velocity انتقلنا من Batch processing بالليل أو كل شهر لتدفق مستمر Streaming data، وفي Volume المقياس نط من Terabytes لمستوى الـ Zettabytes يعني حوالي مليار تيرابايت.",
     "audio": "audio/summary-1.mp3",
     "dur": 41.09,
     "rect": null,
     "off": 322.64
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 12,
   "title": "تعريف McKinsey",
   "label": "تعريف McKinsey",
   "note": "",
   "rail": "R2",
   "image": "slides/ours-summary-2c.webp",
   "plate": "slides/ours-summary-2c.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "تعريف McKinsey",
     "text": "وبعدين رسخنا المعنى بتعريف McKinsey Global Institute سنة 2011، واللي ركّز على إن scale و distribution و diversity و timeliness بتفرض على المؤسسات تبني data architectures جديدة و analytic sandboxes وأدوات تحليل جديدة عشان تطلع insights وقيمة حقيقية للبزنس.",
     "audio": "audio/summary-2.mp3",
     "dur": 18.38,
     "rect": null,
     "off": 363.73
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 13,
   "title": "خريطة Tom White",
   "label": "خريطة Tom White",
   "note": "",
   "rail": "R3",
   "image": "slides/ours-summary-3c.webp",
   "plate": "slides/ours-summary-3c.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "خريطة Tom White",
     "text": "وختمنا بالخريطة الكبيرة لمنظومة Hadoop من كتاب Tom White الطبعة الرابعة سنة 2015: Part I للأساسيات Hadoop Fundamentals، و Part II لـ MapReduce بالتفصيل، و Part III لإدارة الكلاستر Hadoop Operations، و Part IV للمشاريع المرتبطة متقسمة خمس طبقات هما Data Formats زي Avro و Parquet، و Data Ingestion زي Flume و Sqoop، و Data Processing زي Pig و Hive و Crunch و Spark، و Storage زي HBase، و Coordination زي ZooKeeper، وأخيرًا Part V لحالات عملية حقيقية. إحنا بالمحاضرة دي واقفين عند مدخل الخريطة، ولسه عند Part I، ومن المحاضرة الجاية هنبدأ ندخل في الأجزاء ونفهم إزاي المحركات بتتعامل مع البيانات دي مقارنة بالعالم التقليدي.",
     "audio": "audio/summary-3.mp3",
     "dur": 44.89,
     "rect": null,
     "off": 382.11
    }
   ]
  }
 ],
 "totalDur": 427.0
}

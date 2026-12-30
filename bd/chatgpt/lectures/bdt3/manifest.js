window.CH1_MANIFEST ={
 "version": 4,
 "title": "Big Data Technologies (IS 365) - Lecture 3",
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
   "title": "Hadoop Framework"
  },
  {
   "page": 9,
   "title": "Map, Shuffle and Reduce"
  },
  {
   "page": 17,
   "title": "Word Count Examples"
  },
  {
   "page": 19,
   "title": "Data Flow and Locality"
  },
  {
   "page": 26,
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
     "text": "موضوعنا في تكنولوجيا البيانات الضخمة، آي إس تلتمية خمسة وستين، هو المعالجة الموزّعة.",
     "audio": "audio/S01-00.mp3",
     "dur": 6.52,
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
     "label": "Lecture 3",
     "text": "دي المحاضرة التالتة.",
     "audio": "audio/S01-01.mp3",
     "dur": 2.12,
     "off": 6.52,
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
     "label": "MapReduce",
     "text": "هنتتبع البيانات جوه MapReduce من أول تقسيمها لحد النتيجة.",
     "audio": "audio/S01-02.mp3",
     "dur": 5.44,
     "off": 8.64,
     "rect": [
      39.08,
      66.89,
      22.0,
      6.22
     ]
    },
    {
     "id": "S01.03",
     "kind": "note",
     "label": "Dr. Wael Abbas and academic year",
     "text": "المحاضرة للعام الدراسي ألفين ستة وعشرين، ألفين سبعة وعشرين.",
     "audio": "audio/S01-03.mp3",
     "dur": 5.12,
     "off": 14.08,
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
     "text": "النهاردة هنمشي في MapReduce خطوة بخطوة، في أربع محطات. المحطة الأولى إطار Hadoop نفسه: إيه هو، وإيه أجزاؤه التلاتة، MapReduce اللي بيوزع المعالجة، ثم YARN اللي بيدير الموارد، ثم HDFS اللي بيخزّن البيانات. المحطة التانية مراحل الشغل جوه الإطار: mappers بتاخد الـsplits وتطلع أزواج key/value، وبعدها shuffle اللي بيجمّع كل key في مكان واحد، ثم reducers اللي بتجمع وتكتب الناتج، وفيه كمان combiner بيقلّل اللي بيتنقل على الشبكة. المحطة التالتة مثال word count، وهنشوفه مرتين، مرة مع combiner ومرة بدونه، ونقارن اللي بيعدّي على الشبكة في الحالتين. والمحطة الرابعة والأخيرة مكان تشغيل الشغل: data locality، يعني الـtask تشتغل على نفس الجهاز اللي فيه الـblock، وإيه اللي يحصل لو ده مش متاح ونزلنا لنفس الـrack أو لـrack مختلف. وهدفنا في الآخر إنك تتبع البيانات من أول تقسيمها لحد النتيجة.",
     "audio": "audio/I01.mp3",
     "dur": 64.36,
     "off": 19.2,
     "rect": null
    }
   ],
   "auth": "intro"
  },
  {
   "page": 3,
   "srcPage": 2,
   "title": "Definition of Hadoop",
   "label": "Definition of Hadoop",
   "note": "",
   "rail": "2",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "Definition of Hadoop",
     "text": "إيه هو Hadoop؟",
     "audio": "audio/S02-00.mp3",
     "dur": 1.56,
     "off": 83.56,
     "rect": [
      12.75,
      18.89,
      53.67,
      8.11
     ]
    },
    {
     "id": "S02.01",
     "kind": "point",
     "label": "Distributed data processing",
     "text": "Hadoop إطار برمجي مجاني بنستخدم فيه نماذج برمجة بسيطة لتوزيع معالجة بيانات كبيرة على مجموعة أجهزة عادية.",
     "audio": "audio/S02-01.mp3",
     "dur": 10.04,
     "off": 85.12,
     "rect": [
      3.83,
      30.67,
      94.17,
      19.44
     ]
    },
    {
     "id": "S02.02",
     "kind": "point",
     "label": "Java middleware",
     "text": "هو طبقة وسيطة مكتوبة بـJava بتدير مجموعة الأجهزة دي.",
     "audio": "audio/S02-02.mp3",
     "dur": 4.12,
     "off": 95.16,
     "rect": [
      3.92,
      60.0,
      93.92,
      12.11
     ]
    },
    {
     "id": "S02.03",
     "kind": "note",
     "label": "Supported languages",
     "text": "وJava هي اللغة الأساسية، لكن ينفع كمان نستخدم لغات زي R وPython وRuby.",
     "audio": "audio/S02-03.mp3",
     "dur": 6.68,
     "off": 99.28,
     "rect": [
      3.92,
      74.67,
      93.92,
      12.11
     ]
    }
   ]
  },
  {
   "page": 4,
   "srcPage": 3,
   "title": "Hadoop 2 Framework",
   "label": "Hadoop 2 Framework",
   "note": "",
   "rail": "3",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "Hadoop 2 Framework",
     "text": "Hadoop 2 فيه تلات أجزاء أساسية، كل واحد مسؤول عن إيه؟",
     "audio": "audio/S03-00.mp3",
     "dur": 4.52,
     "off": 105.96,
     "rect": [
      22.25,
      16.67,
      54.25,
      8.11
     ]
    },
    {
     "id": "S03.01",
     "kind": "point",
     "label": "MapReduce",
     "text": "MapReduce بيوزع معالجة البيانات الكبيرة عشان أجزاء منها تشتغل بالتوازي.",
     "audio": "audio/S03-01.mp3",
     "dur": 5.88,
     "off": 110.48,
     "rect": [
      9.5,
      29.33,
      27.75,
      60.67
     ]
    },
    {
     "id": "S03.02",
     "kind": "point",
     "label": "YARN",
     "text": "YARN بينظّم مواعيد تشغيل الشغل ويدير موارد الأجهزة.",
     "audio": "audio/S03-02.mp3",
     "dur": 4.76,
     "off": 116.36,
     "rect": [
      38.5,
      29.33,
      27.75,
      60.67
     ]
    },
    {
     "id": "S03.03",
     "kind": "point",
     "label": "HDFS",
     "text": "أما HDFS فهو نظام الملفات الموزّع اللي بيوفّر تخزين بأداء عالي.",
     "audio": "audio/S03-03.mp3",
     "dur": 6.08,
     "off": 121.12,
     "rect": [
      67.5,
      29.33,
      27.75,
      60.67
     ]
    }
   ]
  },
  {
   "page": 5,
   "srcPage": 4,
   "title": "Hadoop Features",
   "label": "Hadoop Features",
   "note": "",
   "rail": "4",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "Hadoop Features",
     "text": "إيه المميزات اللي بتخلّي Hadoop مناسب للشغل ده؟",
     "audio": "audio/S04-00.mp3",
     "dur": 3.52,
     "off": 127.2,
     "rect": [
      23.92,
      14.44,
      50.17,
      8.11
     ]
    },
    {
     "id": "S04.01",
     "kind": "point",
     "label": "Cost",
     "text": "أول ميزة إنه اقتصادي في استخدام الأجهزة.",
     "audio": "audio/S04-01.mp3",
     "dur": 3.28,
     "off": 130.72,
     "rect": [
      8.0,
      30.0,
      28.25,
      17.67
     ]
    },
    {
     "id": "S04.02",
     "kind": "point",
     "label": "Fault tolerance",
     "text": "وكمان يقدر يتحمل الأعطال.",
     "audio": "audio/S04-02.mp3",
     "dur": 2.96,
     "off": 134.0,
     "rect": [
      8.0,
      47.67,
      28.25,
      12.67
     ]
    },
    {
     "id": "S04.03",
     "kind": "point",
     "label": "Reliability",
     "text": "ونقدر نعتمد عليه في حفظ البيانات.",
     "audio": "audio/S04-03.mp3",
     "dur": 3.2,
     "off": 136.96,
     "rect": [
      8.0,
      60.33,
      28.25,
      12.67
     ]
    },
    {
     "id": "S04.04",
     "kind": "point",
     "label": "Replication",
     "text": "ومن أدواته إنه بيحتفظ بنسخ مكررة.",
     "audio": "audio/S04-04.mp3",
     "dur": 3.64,
     "off": 140.16,
     "rect": [
      8.0,
      73.0,
      28.25,
      17.0
     ]
    },
    {
     "id": "S04.05",
     "kind": "point",
     "label": "High availability",
     "text": "وفي النص الإتاحة العالية، يعني نقدر نوصل للبيانات حتى لو حصل عطل.",
     "audio": "audio/S04-05.mp3",
     "dur": 5.68,
     "off": 143.8,
     "rect": [
      36.25,
      30.0,
      30.5,
      60.0
     ]
    },
    {
     "id": "S04.06",
     "kind": "point",
     "label": "Data locality",
     "text": "وعلى اليمين تشغيل المعالجة قريب من البيانات.",
     "audio": "audio/S04-06.mp3",
     "dur": 4.04,
     "off": 149.48,
     "rect": [
      66.75,
      30.0,
      28.25,
      17.67
     ]
    },
    {
     "id": "S04.07",
     "kind": "point",
     "label": "Ease of use",
     "text": "وسهولة استخدام الإطار.",
     "audio": "audio/S04-07.mp3",
     "dur": 2.12,
     "off": 153.52,
     "rect": [
      66.75,
      47.67,
      28.25,
      12.67
     ]
    },
    {
     "id": "S04.08",
     "kind": "point",
     "label": "Scalability",
     "text": "وإمكانية التوسع مع زيادة الشغل.",
     "audio": "audio/S04-08.mp3",
     "dur": 3.28,
     "off": 155.64,
     "rect": [
      66.75,
      60.33,
      28.25,
      12.67
     ]
    },
    {
     "id": "S04.09",
     "kind": "point",
     "label": "Distributed storage",
     "text": "والتخزين نفسه موزع على الأجهزة.",
     "audio": "audio/S04-09.mp3",
     "dur": 2.8,
     "off": 158.92,
     "rect": [
      66.75,
      73.0,
      28.25,
      17.0
     ]
    }
   ]
  },
  {
   "page": 6,
   "srcPage": 5,
   "title": "Open Source and Fault Tolerance",
   "label": "Open Source and Fault Tolerance",
   "note": "",
   "rail": "5",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "Open Source and Fault Tolerance",
     "text": "نبدأ بتلات مميزات في طريقة بناء Hadoop.",
     "audio": "audio/S05-00.mp3",
     "dur": 3.4,
     "off": 161.72,
     "rect": [
      23.92,
      14.44,
      50.17,
      8.11
     ]
    },
    {
     "id": "S05.01",
     "kind": "point",
     "label": "Open source",
     "text": "Apache Hadoop مفتوح المصدر، فنقدر نعدّل الكود حسب احتياج الشغل.",
     "audio": "audio/S05-01.mp3",
     "dur": 5.6,
     "off": 165.12,
     "rect": [
      8.83,
      24.67,
      89.0,
      18.33
     ]
    },
    {
     "id": "S05.02",
     "kind": "point",
     "label": "Distributed processing",
     "text": "وبما إن HDFS بيوزع التخزين على الأجهزة، نقدر نعالج أجزاء البيانات بالتوازي على مجموعة عُقد.",
     "audio": "audio/S05-02.mp3",
     "dur": 8.0,
     "off": 170.72,
     "rect": [
      6.33,
      45.78,
      91.5,
      19.22
     ]
    },
    {
     "id": "S05.03",
     "kind": "point",
     "label": "Fault tolerance",
     "text": "لو عُقدة وقعت، نقدر نرجع البيانات من عُقد تانية، والإطار بيتعامل تلقائيًا مع فشل العُقد أو المهام.",
     "audio": "audio/S05-03.mp3",
     "dur": 8.0,
     "off": 178.72,
     "rect": [
      6.0,
      65.89,
      92.0,
      26.44
     ]
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 6,
   "title": "Reliability, Availability and Scale",
   "label": "Reliability, Availability and Scale",
   "note": "",
   "rail": "6",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "Reliability, Availability and Scale",
     "text": "خلّينا نفرّق بين حفظ البيانات وإتاحتها وتوسيع النظام.",
     "audio": "audio/S06-00.mp3",
     "dur": 4.4,
     "off": 186.72,
     "rect": [
      22.83,
      11.11,
      50.17,
      8.11
     ]
    },
    {
     "id": "S06.01",
     "kind": "point",
     "label": "Reliable storage",
     "text": "الاعتمادية بتيجي من تكرار البيانات على المجموعة، فتعطل جهاز ما يضيّعش البيانات اللي ليها نسخ.",
     "audio": "audio/S06-01.mp3",
     "dur": 7.64,
     "off": 191.12,
     "rect": [
      4.08,
      24.0,
      79.58,
      15.44
     ]
    },
    {
     "id": "S06.02",
     "kind": "point",
     "label": "High availability",
     "text": "الإتاحة معناها إننا لسه نقدر نوصل للبيانات، ولو جهاز أو أكتر وقع بنستخدم مسار تاني لنسخة تانية.",
     "audio": "audio/S06-02.mp3",
     "dur": 8.24,
     "off": 198.76,
     "rect": [
      3.5,
      41.0,
      80.25,
      24.78
     ]
    },
    {
     "id": "S06.03",
     "kind": "point",
     "label": "Horizontal scaling",
     "text": "والتوسع الأفقي معناه نقدر نضيف عُقد جديدة وإحنا شغالين من غير ما نضطر نوقف النظام.",
     "audio": "audio/S06-03.mp3",
     "dur": 7.24,
     "off": 207.0,
     "rect": [
      4.08,
      65.78,
      77.25,
      26.11
     ]
    }
   ]
  },
  {
   "page": 8,
   "srcPage": 7,
   "title": "Cost, Simplicity and Locality",
   "label": "Cost, Simplicity and Locality",
   "note": "",
   "rail": "7",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "Cost, Simplicity and Locality",
     "text": "إيه تأثير تصميم Hadoop على التكلفة والاستخدام؟",
     "audio": "audio/S07-00.mp3",
     "dur": 4.16,
     "off": 214.24,
     "rect": [
      22.83,
      11.11,
      50.17,
      8.11
     ]
    },
    {
     "id": "S07.01",
     "kind": "point",
     "label": "Commodity hardware",
     "text": "بيشتغل على أجهزة عادية من غير معدات متخصصة، ولو الاحتياج زاد نضيف عُقد وقت التشغيل، فمش لازم نشتري كل السعة من البداية.",
     "audio": "audio/S07-01.mp3",
     "dur": 9.44,
     "off": 218.4,
     "rect": [
      5.42,
      23.78,
      92.58,
      33.33
     ]
    },
    {
     "id": "S07.02",
     "kind": "point",
     "label": "Simplified programming",
     "text": "الاستخدام أسهل لأن الإطار بيدير تفاصيل الحوسبة الموزعة بالنيابة عن العميل.",
     "audio": "audio/S07-02.mp3",
     "dur": 6.92,
     "off": 227.84,
     "rect": [
      5.25,
      57.67,
      88.5,
      15.22
     ]
    },
    {
     "id": "S07.03",
     "kind": "point",
     "label": "Data locality",
     "text": "ولما العميل يبعت خوارزمية MapReduce، بنحاول ننقل الحساب لمكان البيانات بدل ما ننقل البيانات كلها لمكان إرسال الطلب.",
     "audio": "audio/S07-03.mp3",
     "dur": 9.84,
     "off": 234.76,
     "rect": [
      4.83,
      73.78,
      91.25,
      20.67
     ]
    }
   ]
  },
  {
   "page": 9,
   "srcPage": 8,
   "title": "MapReduce Framework",
   "label": "MapReduce Framework",
   "note": "",
   "rail": "8",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "MapReduce Framework",
     "text": "MapReduce بيقسم المعالجة لمرحلتين.",
     "audio": "audio/S08-00.mp3",
     "dur": 3.28,
     "off": 244.6,
     "rect": [
      20.17,
      9.0,
      60.0,
      8.11
     ]
    },
    {
     "id": "S08.01",
     "kind": "point",
     "label": "Key–value pairs",
     "text": "عندنا map وبعدها reduce، وكل مرحلة بتستقبل وتنتج أزواج من key وvalue، والمبرمج بيختار الأنواع المناسبة.",
     "audio": "audio/S08-01.mp3",
     "dur": 9.68,
     "off": 247.88,
     "rect": [
      2.33,
      26.22,
      93.5,
      19.45
     ]
    },
    {
     "id": "S08.02",
     "kind": "point",
     "label": "Map and reduce functions",
     "text": "المبرمج بيحدد دالتين، map هتعمل إيه بكل مدخل، وreduce هتتعامل إزاي مع النتايج.",
     "audio": "audio/S08-02.mp3",
     "dur": 7.16,
     "off": 257.56,
     "rect": [
      2.33,
      49.11,
      92.5,
      11.45
     ]
    },
    {
     "id": "S08.03",
     "kind": "point",
     "label": "Four mapper types",
     "text": "كلاس الـMapper عام، وبنحدد له أربع أنواع: input key، ثم input value، ثم output key، ثم output value.",
     "audio": "audio/S08-03.mp3",
     "dur": 9.64,
     "off": 264.72,
     "rect": [
      2.33,
      65.11,
      94.75,
      20.45
     ]
    }
   ]
  },
  {
   "page": 10,
   "srcPage": 9,
   "title": "Mappers",
   "label": "Mappers",
   "note": "",
   "rail": "9",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "Mappers",
     "text": "خلينا نبدأ بأول مرحلة في الرسم.",
     "audio": "audio/S09-00.mp3",
     "dur": 2.76,
     "off": 274.36,
     "rect": [
      22.0,
      9.0,
      56.25,
      8.11
     ]
    },
    {
     "id": "S09.01",
     "kind": "point",
     "label": "Map phase",
     "text": "اسمها مرحلة الـmappers.",
     "audio": "audio/S09-01.mp3",
     "dur": 2.24,
     "off": 277.12,
     "rect": [
      4.5,
      21.44,
      14.33,
      3.89
     ]
    },
    {
     "id": "S09.02",
     "kind": "point",
     "label": "Distributed programs",
     "text": "الـmapper غالبًا برنامج صغير بيتوزع على الأجهزة قريب من البيانات.",
     "audio": "audio/S09-02.mp3",
     "dur": 5.52,
     "off": 279.36,
     "rect": [
      7.5,
      27.0,
      80.33,
      4.22
     ]
    },
    {
     "id": "S09.03",
     "kind": "point",
     "label": "Input split",
     "text": "وبياخد جزء من المدخلات بنسمّيه split.",
     "audio": "audio/S09-03.mp3",
     "dur": 3.8,
     "off": 284.88,
     "rect": [
      7.5,
      32.0,
      58.17,
      4.22
     ]
    },
    {
     "id": "S09.04",
     "kind": "point",
     "label": "Parsing and transformation",
     "text": "بيحلل المدخل أو يفلتره أو يغيّر شكله.",
     "audio": "audio/S09-04.mp3",
     "dur": 3.96,
     "off": 288.68,
     "rect": [
      7.5,
      37.11,
      60.17,
      4.22
     ]
    },
    {
     "id": "S09.05",
     "kind": "point",
     "label": "Intermediate pairs",
     "text": "وبيطلع أزواج key/value نقدر نجمعها حسب الـkey.",
     "audio": "audio/S09-05.mp3",
     "dur": 3.84,
     "off": 292.64,
     "rect": [
      7.5,
      42.0,
      47.58,
      4.22
     ]
    },
    {
     "id": "S09.06",
     "kind": "example",
     "label": "Four input splits",
     "text": "على الشمال ملف واحد اتقسم لأربع أجزاء.",
     "audio": "audio/S09-06.mp3",
     "dur": 4.32,
     "off": 296.48,
     "rect": [
      9.5,
      48.0,
      13.0,
      46.0
     ]
    },
    {
     "id": "S09.07",
     "kind": "example",
     "label": "Local mapping and sorting",
     "text": "كل جزء رايح لـmapper يشتغل عليه ويرتّب نتايجه.",
     "audio": "audio/S09-07.mp3",
     "dur": 4.08,
     "off": 300.8,
     "rect": [
      22.5,
      48.0,
      24.0,
      46.0
     ]
    },
    {
     "id": "S09.08",
     "kind": "example",
     "label": "Data paths to reducers",
     "text": "والأسهم بتبيّن إن خرج كل mapper ممكن يتوزع على أكتر من reducer قبل كتابة الملفات النهائية.",
     "audio": "audio/S09-08.mp3",
     "dur": 6.8,
     "off": 304.88,
     "rect": [
      46.5,
      48.0,
      46.0,
      46.0
     ]
    }
   ]
  },
  {
   "page": 11,
   "srcPage": 10,
   "title": "Mapper Responsibilities",
   "label": "Mapper Responsibilities",
   "note": "",
   "rail": "10",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "Mapper Responsibilities",
     "text": "إيه شغل الـmapper وإيه اللي الإطار بيتولاه؟",
     "audio": "audio/S10-00.mp3",
     "dur": 3.36,
     "off": 311.68,
     "rect": [
      22.0,
      9.0,
      56.25,
      8.11
     ]
    },
    {
     "id": "S10.01",
     "kind": "point",
     "label": "Reading and transforming input",
     "text": "الـmapper بيقرا حصة من البيانات ويفسرها ويختار منها أو يحوّلها حسب المطلوب، وفي الآخر بيطلع سلسلة من أزواج key/value.",
     "audio": "audio/S10-01.mp3",
     "dur": 9.68,
     "off": 315.04,
     "rect": [
      2.33,
      25.78,
      87.58,
      25.33
     ]
    },
    {
     "id": "S10.02",
     "kind": "point",
     "label": "Sending code to data",
     "text": "البيئة بتاخد برنامج الـmap الصغير وتبعته تلقائي للأجهزة اللي عليها blocks من الملف المطلوب.",
     "audio": "audio/S10-02.mp3",
     "dur": 7.6,
     "off": 324.72,
     "rect": [
      2.33,
      54.22,
      89.83,
      18.45
     ]
    },
    {
     "id": "S10.03",
     "kind": "point",
     "label": "More parallel mappers",
     "text": "كل ما الملف يكبر والمجموعة تكبر، نقدر نشرك mappers أكتر في معالجة البيانات.",
     "audio": "audio/S10-03.mp3",
     "dur": 6.12,
     "off": 332.32,
     "rect": [
      2.33,
      75.67,
      93.67,
      11.67
     ]
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 11,
   "title": "Shuffle",
   "label": "Shuffle",
   "note": "",
   "rail": "11",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "Shuffle",
     "text": "إزاي نوصّل القيم اللي ليها نفس الـkey لمكان واحد؟",
     "audio": "audio/S11-00.mp3",
     "dur": 4.64,
     "off": 338.44,
     "rect": [
      23.58,
      9.0,
      53.0,
      8.11
     ]
    },
    {
     "id": "S11.01",
     "kind": "point",
     "label": "Local grouping",
     "text": "خرج كل mapper بيتجمّع محليًا حسب الـkey.",
     "audio": "audio/S11-01.mp3",
     "dur": 4.24,
     "off": 343.08,
     "rect": [
      3.75,
      24.67,
      81.0,
      4.11
     ]
    },
    {
     "id": "S11.02",
     "kind": "point",
     "label": "Assigning keys",
     "text": "وبنحدد عُقدة تتولى القيم الخاصة بكل key مميز.",
     "audio": "audio/S11-02.mp3",
     "dur": 5.08,
     "off": 347.32,
     "rect": [
      3.75,
      29.78,
      75.08,
      4.11
     ]
    },
    {
     "id": "S11.03",
     "kind": "point",
     "label": "Automatic shuffle",
     "text": "حركة البيانات دي اسمها shuffle، وMapReduce بينظمها تلقائي.",
     "audio": "audio/S11-03.mp3",
     "dur": 5.12,
     "off": 352.4,
     "rect": [
      3.75,
      35.11,
      89.75,
      8.0
     ]
    },
    {
     "id": "S11.04",
     "kind": "example",
     "label": "Sorted mapper outputs",
     "text": "بص للنتايج المرتبة عند كل واحد من الـmappers الأربعة.",
     "audio": "audio/S11-04.mp3",
     "dur": 4.0,
     "off": 357.52,
     "rect": [
      10.25,
      47.67,
      34.75,
      41.33
     ]
    },
    {
     "id": "S11.05",
     "kind": "example",
     "label": "Transferring partitions",
     "text": "الخطوط المتقاطعة بتنسخ الجزء المطلوب من كل mapper للناحية المسؤولة عنه.",
     "audio": "audio/S11-05.mp3",
     "dur": 5.96,
     "off": 361.52,
     "rect": [
      45.0,
      47.67,
      16.25,
      41.33
     ]
    },
    {
     "id": "S11.06",
     "kind": "example",
     "label": "Merging reducer inputs",
     "text": "بعد الدمج كل reducer بيستقبل مجموعته ويطلع ناتج مستقل.",
     "audio": "audio/S11-06.mp3",
     "dur": 5.28,
     "off": 367.48,
     "rect": [
      61.25,
      47.67,
      27.5,
      41.33
     ]
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 12,
   "title": "Reducers",
   "label": "Reducers",
   "note": "",
   "rail": "12",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "Reducers",
     "text": "بعد توزيع المفاتيح بيبدأ دور الـreducers.",
     "audio": "audio/S12-00.mp3",
     "dur": 3.4,
     "off": 372.76,
     "rect": [
      20.92,
      9.0,
      58.42,
      8.11
     ]
    },
    {
     "id": "S12.01",
     "kind": "point",
     "label": "Reduce phase",
     "text": "هنا بنركز على المرحلة الأخيرة في الرسم.",
     "audio": "audio/S12-01.mp3",
     "dur": 3.36,
     "off": 376.16,
     "rect": [
      3.67,
      27.0,
      16.25,
      3.44
     ]
    },
    {
     "id": "S12.02",
     "kind": "point",
     "label": "Combining values",
     "text": "كل reducer بياخد كل القيم للـkey المسؤول عنه ويجمعها بالطريقة المطلوبة.",
     "audio": "audio/S12-02.mp3",
     "dur": 6.6,
     "off": 379.52,
     "rect": [
      6.92,
      31.56,
      87.5,
      7.55
     ]
    },
    {
     "id": "S12.03",
     "kind": "point",
     "label": "Output per reducer",
     "text": "وكل reducer بيكتب الناتج في ملف خاص بيه.",
     "audio": "audio/S12-03.mp3",
     "dur": 3.76,
     "off": 386.12,
     "rect": [
      6.92,
      39.67,
      51.25,
      3.89
     ]
    },
    {
     "id": "S12.04",
     "kind": "example",
     "label": "Incoming map outputs",
     "text": "الـmappers على الشمال بتبعت أجزاء من خرجها لليمين.",
     "audio": "audio/S12-04.mp3",
     "dur": 4.2,
     "off": 389.88,
     "rect": [
      10.0,
      48.33,
      47.0,
      41.67
     ]
    },
    {
     "id": "S12.05",
     "kind": "example",
     "label": "Two reducers",
     "text": "النتايج بتندمج وبتدخل على اتنين reducers في المثال.",
     "audio": "audio/S12-05.mp3",
     "dur": 3.92,
     "off": 394.08,
     "rect": [
      57.0,
      48.33,
      18.75,
      41.67
     ]
    },
    {
     "id": "S12.06",
     "kind": "example",
     "label": "Files in HDFS",
     "text": "وعشان كده عندنا ملفين خارجين لنظام الملفات الموزع.",
     "audio": "audio/S12-06.mp3",
     "dur": 4.88,
     "off": 398.0,
     "rect": [
      75.75,
      48.33,
      17.5,
      41.67
     ]
    }
   ]
  },
  {
   "page": 14,
   "srcPage": 13,
   "title": "Reducer Output",
   "label": "Reducer Output",
   "note": "",
   "rail": "13",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "Reducer Output",
     "text": "الـreducer بيخلص الشغل إزاي؟",
     "audio": "audio/S13-00.mp3",
     "dur": 2.64,
     "off": 402.88,
     "rect": [
      20.92,
      9.0,
      58.42,
      8.11
     ]
    },
    {
     "id": "S13.01",
     "kind": "point",
     "label": "Final processing stage",
     "text": "ده آخر جزء في إطار MapReduce.",
     "audio": "audio/S13-01.mp3",
     "dur": 2.8,
     "off": 405.52,
     "rect": [
      5.67,
      23.22,
      75.17,
      5.22
     ]
    },
    {
     "id": "S13.02",
     "kind": "point",
     "label": "Values by key",
     "text": "برنامج صغير مهمته ترتيب أو تجميع كل القيم المرتبطة بالـkey اللي اتسند له.",
     "audio": "audio/S13-02.mp3",
     "dur": 6.28,
     "off": 408.32,
     "rect": [
      5.67,
      31.78,
      89.25,
      20.22
     ]
    },
    {
     "id": "S13.03",
     "kind": "point",
     "label": "Parallelism",
     "text": "كل ما عدد المفاتيح المختلفة يزيد بيبقى عندنا فرصة أكبر للتوازي.",
     "audio": "audio/S13-03.mp3",
     "dur": 5.6,
     "off": 414.6,
     "rect": [
      5.67,
      55.33,
      86.75,
      5.22
     ]
    },
    {
     "id": "S13.04",
     "kind": "example",
     "label": "State sales totals",
     "text": "مثلًا لو مطلوب إجمالي المبيعات لولاية، الـreducer بيجمع مبيعاتها ويطلع أزواج key/value تتحفظ، وينفع تبقى مدخل لـjob تانية من MapReduce.",
     "audio": "audio/S13-04.mp3",
     "dur": 10.88,
     "off": 420.2,
     "rect": [
      5.67,
      63.78,
      89.75,
      27.67
     ]
    }
   ]
  },
  {
   "page": 15,
   "srcPage": 14,
   "title": "Combiners",
   "label": "Combiners",
   "note": "",
   "rail": "14",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "Combiners",
     "text": "إزاي نقلّل كمية البيانات اللي بتتنقل في الشبكة؟",
     "audio": "audio/S14-00.mp3",
     "dur": 3.44,
     "off": 431.08,
     "rect": [
      19.0,
      9.0,
      62.25,
      8.11
     ]
    },
    {
     "id": "S14.01",
     "kind": "point",
     "label": "Local aggregation",
     "text": "بنرتّب وندمج البيانات المتجهة لكل reducer قبل إرسالها، فكده بنعمل جزء من شغله بدري ونخفف النقل بين المرحلتين.",
     "audio": "audio/S14-01.mp3",
     "dur": 9.12,
     "off": 434.52,
     "rect": [
      4.33,
      25.44,
      92.83,
      17.11
     ]
    },
    {
     "id": "S14.02",
     "kind": "example",
     "label": "Combiner placement",
     "text": "في الرسم كل mapper معاه خطوة ترتيب وتجميع محلي اسمها combiner.",
     "audio": "audio/S14-02.mp3",
     "dur": 5.88,
     "off": 443.64,
     "rect": [
      10.5,
      48.33,
      35.5,
      49.33
     ]
    },
    {
     "id": "S14.03",
     "kind": "example",
     "label": "Smaller transfers",
     "text": "اللي بيعدّي على الشبكة هو الناتج بعد التجميع ده.",
     "audio": "audio/S14-03.mp3",
     "dur": 4.0,
     "off": 449.52,
     "rect": [
      46.0,
      48.33,
      17.25,
      49.33
     ]
    },
    {
     "id": "S14.04",
     "kind": "example",
     "label": "Final reduction",
     "text": "وعلى اليمين الـreducers بتكمّل التجميع وتكتب النتيجة النهائية.",
     "audio": "audio/S14-04.mp3",
     "dur": 4.28,
     "off": 453.52,
     "rect": [
      63.25,
      48.33,
      29.25,
      49.33
     ]
    }
   ]
  },
  {
   "page": 16,
   "srcPage": 15,
   "title": "Why Combine Locally?",
   "label": "Why Combine Locally?",
   "note": "",
   "rail": "15",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "Why Combine Locally",
     "text": "إيه اللي يخلّينا نضيف دالة تجميع محلية؟",
     "audio": "audio/S15-00.mp3",
     "dur": 3.4,
     "off": 457.8,
     "rect": [
      19.0,
      9.0,
      62.25,
      8.11
     ]
    },
    {
     "id": "S15.01",
     "kind": "point",
     "label": "Bandwidth limit",
     "text": "سعة الشبكة المتاحة بين الأجهزة بتحط حد لأداء تطبيق MapReduce.",
     "audio": "audio/S15-01.mp3",
     "dur": 5.64,
     "off": 461.2,
     "rect": [
      4.42,
      30.56,
      93.33,
      11.44
     ]
    },
    {
     "id": "S15.02",
     "kind": "point",
     "label": "Reducing shuffle traffic",
     "text": "عشان كده فيه مكسب لو قللنا كمية البيانات اللي بتتحرك بين الـmap والـreduce.",
     "audio": "audio/S15-02.mp3",
     "dur": 5.6,
     "off": 466.84,
     "rect": [
      4.42,
      46.22,
      87.75,
      4.78
     ]
    },
    {
     "id": "S15.03",
     "kind": "point",
     "label": "User-defined combiner",
     "text": "Hadoop بيسمح للمبرمج يحدد دالة combiner شبه دالة الـreduce تشتغل على مخرجات الـmap.",
     "audio": "audio/S15-03.mp3",
     "dur": 7.6,
     "off": 472.44,
     "rect": [
      4.42,
      54.56,
      93.33,
      12.11
     ]
    }
   ]
  },
  {
   "page": 17,
   "srcPage": 16,
   "title": "Word Count with a Combiner",
   "label": "Word Count with a Combiner",
   "note": "",
   "rail": "16",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "Word Count with a Combiner",
     "text": "هنعدّ تكرار الكلمات باستخدام التجميع المحلي.",
     "audio": "audio/S16-00.mp3",
     "dur": 4.48,
     "off": 480.04,
     "rect": [
      10.5,
      4.67,
      79.08,
      15.22
     ]
    },
    {
     "id": "S16.01",
     "kind": "example",
     "label": "Input lines",
     "text": "على الشمال تلات سطور فيهم كلمات متكررة زي foo، ثم car، ثم bar.",
     "audio": "audio/S16-01.mp3",
     "dur": 6.48,
     "off": 484.52,
     "rect": [
      4.75,
      26.33,
      19.0,
      64.0
     ]
    },
    {
     "id": "S16.02",
     "kind": "example",
     "label": "Mapper pairs",
     "text": "كل mapper بيطلع الكلمة ومعاها واحد لكل مرة ظهرت فيها.",
     "audio": "audio/S16-02.mp3",
     "dur": 4.88,
     "off": 491.0,
     "rect": [
      23.75,
      26.33,
      15.5,
      64.0
     ]
    },
    {
     "id": "S16.03",
     "kind": "example",
     "label": "Partial counts",
     "text": "الـcombiner جمع foo مرتين في الجزء التاني، وbar مرتين في التالت، فكل واحدة بقت زوج واحد قيمته اتنين.",
     "audio": "audio/S16-03.mp3",
     "dur": 7.84,
     "off": 495.88,
     "rect": [
      39.25,
      26.33,
      12.25,
      64.0
     ]
    },
    {
     "id": "S16.04",
     "kind": "example",
     "label": "Grouping by word",
     "text": "الـshuffle جمع العدّادات حسب الكلمة، فـbar مثلًا وصلها واحد واتنين من جزأين مختلفين.",
     "audio": "audio/S16-04.mp3",
     "dur": 6.88,
     "off": 503.72,
     "rect": [
      51.5,
      26.33,
      27.75,
      64.0
     ]
    },
    {
     "id": "S16.05",
     "kind": "example",
     "label": "Final word counts",
     "text": "بعد الجمع aar ظهرت مرة، وbar تلات مرات، وcar مرتين، وfoo تلات مرات.",
     "audio": "audio/S16-05.mp3",
     "dur": 7.68,
     "off": 510.6,
     "rect": [
      79.25,
      26.33,
      13.5,
      64.0
     ]
    }
   ]
  },
  {
   "page": 18,
   "srcPage": 17,
   "title": "Word Count without a Combiner",
   "label": "Word Count without a Combiner",
   "note": "",
   "rail": "17",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "Word Count without a Combiner",
     "text": "نشوف العد من غير تجميع محلي.",
     "audio": "audio/S17-00.mp3",
     "dur": 3.0,
     "off": 518.28,
     "rect": [
      7.83,
      5.56,
      87.0,
      16.55
     ]
    },
    {
     "id": "S17.01",
     "kind": "example",
     "label": "Input letters",
     "text": "المدخل تلات سطور حروف، وفيه حروف متكررة.",
     "audio": "audio/S17-01.mp3",
     "dur": 4.24,
     "off": 521.28,
     "rect": [
      7.75,
      26.67,
      16.5,
      66.0
     ]
    },
    {
     "id": "S17.02",
     "kind": "example",
     "label": "Splitting the input",
     "text": "الملف اتقسم لتلات أجزاء، كل جزء فيه سطر.",
     "audio": "audio/S17-02.mp3",
     "dur": 4.12,
     "off": 525.52,
     "rect": [
      24.25,
      26.67,
      16.75,
      66.0
     ]
    },
    {
     "id": "S17.03",
     "kind": "example",
     "label": "One count per occurrence",
     "text": "كل حرف طلع معاه واحد، حتى c المكررة في الجزء التاني خرجت مرتين.",
     "audio": "audio/S17-03.mp3",
     "dur": 5.92,
     "off": 529.64,
     "rect": [
      41.0,
      26.67,
      13.75,
      66.0
     ]
    },
    {
     "id": "S17.04",
     "kind": "example",
     "label": "Shuffle and sort",
     "text": "بعد النقل والترتيب بقى لكل حرف مجموعة من الواحدات، ولسه ما جمعناهاش.",
     "audio": "audio/S17-04.mp3",
     "dur": 6.6,
     "off": 535.56,
     "rect": [
      54.75,
      26.67,
      23.0,
      66.0
     ]
    },
    {
     "id": "S17.05",
     "kind": "example",
     "label": "Final letter counts",
     "text": "الـreducer جمعهم: a اتنين، وb اتنين، وc تلاتة، وr اتنين.",
     "audio": "audio/S17-05.mp3",
     "dur": 6.24,
     "off": 542.16,
     "rect": [
      77.75,
      26.67,
      12.0,
      66.0
     ]
    }
   ]
  },
  {
   "page": 19,
   "srcPage": 18,
   "title": "Jobs and Tasks",
   "label": "Jobs and Tasks",
   "note": "",
   "rail": "18",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "Jobs and Tasks",
     "text": "إيه الفرق بين الـjob والـtask في MapReduce؟",
     "audio": "audio/S18-00.mp3",
     "dur": 3.84,
     "off": 548.4,
     "rect": [
      18.25,
      9.0,
      63.58,
      8.11
     ]
    },
    {
     "id": "S18.01",
     "kind": "point",
     "label": "Job contents",
     "text": "الـjob هو الشغل اللي العميل عايز ينفّذه، وبيشمل البيانات الداخلة والبرنامج وإعدادات التشغيل.",
     "audio": "audio/S18-01.mp3",
     "dur": 7.6,
     "off": 552.24,
     "rect": [
      1.5,
      22.78,
      93.67,
      18.78
     ]
    },
    {
     "id": "S18.02",
     "kind": "point",
     "label": "Map and reduce tasks",
     "text": "Hadoop بيقسّمه لـtasks أصغر من نوعين: map tasks، ثم reduce tasks.",
     "audio": "audio/S18-02.mp3",
     "dur": 6.44,
     "off": 559.84,
     "rect": [
      1.5,
      45.78,
      95.92,
      12.22
     ]
    },
    {
     "id": "S18.03",
     "kind": "point",
     "label": "YARN scheduling and retries",
     "text": "YARN بينظم تشغيل الـtasks على عُقد المجموعة، ولو task فشلت بيتحدد لها تشغيل جديد تلقائي على عُقدة تانية.",
     "audio": "audio/S18-03.mp3",
     "dur": 7.68,
     "off": 566.28,
     "rect": [
      1.5,
      61.44,
      94.17,
      12.11
     ]
    }
   ]
  },
  {
   "page": 20,
   "srcPage": 19,
   "title": "Input Splits",
   "label": "Input Splits",
   "note": "",
   "rail": "19",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "Input Splits",
     "text": "كل mapper بيستلم قد إيه من الملف؟",
     "audio": "audio/S19-00.mp3",
     "dur": 3.12,
     "off": 573.96,
     "rect": [
      18.25,
      9.0,
      63.58,
      8.11
     ]
    },
    {
     "id": "S19.01",
     "kind": "point",
     "label": "One task per split",
     "text": "Hadoop بيقسم المدخل لأجزاء بحجم محدد، ولكل split بينشئ map task بتطبّق الدالة اللي كتبها المستخدم على كل record جواه.",
     "audio": "audio/S19-01.mp3",
     "dur": 10.16,
     "off": 577.08,
     "rect": [
      0.67,
      22.89,
      97.5,
      19.44
     ]
    },
    {
     "id": "S19.02",
     "kind": "point",
     "label": "Processing smaller splits",
     "text": "لما الأجزاء تبقى كتير وصغيرة وقت معالجة الجزء الواحد بيبقى قليل مقارنة بمعالجة الملف كله.",
     "audio": "audio/S19-02.mp3",
     "dur": 8.12,
     "off": 587.24,
     "rect": [
      0.67,
      45.67,
      97.83,
      16.0
     ]
    },
    {
     "id": "S19.03",
     "kind": "point",
     "label": "Load balancing",
     "text": "ومع التوازي ده بيساعدنا نوازن الحمل، الجهاز الأسرع يخلص أجزاء أكتر خلال وقت الـtask من الجهاز الأبطأ.",
     "audio": "audio/S19-03.mp3",
     "dur": 8.24,
     "off": 595.36,
     "rect": [
      4.25,
      61.67,
      91.33,
      18.78
     ]
    }
   ]
  },
  {
   "page": 21,
   "srcPage": 20,
   "title": "Choosing Split Size",
   "label": "Choosing Split Size",
   "note": "",
   "rail": "20",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "Choosing Split Size",
     "text": "لو الأجزاء الصغيرة مفيدة، نصغّرها لحد فين؟",
     "audio": "audio/S20-00.mp3",
     "dur": 4.68,
     "off": 603.6,
     "rect": [
      18.25,
      9.0,
      63.58,
      8.11
     ]
    },
    {
     "id": "S20.01",
     "kind": "point",
     "label": "Uneven workloads",
     "text": "حتى لو الأجهزة متطابقة ممكن task تفشل أو شغل تاني يشاركها الموارد، والأجزاء الأصغر بتخلّي توزيع الحمل أدق.",
     "audio": "audio/S20-01.mp3",
     "dur": 9.6,
     "off": 608.28,
     "rect": [
      0.67,
      22.89,
      93.42,
      19.44
     ]
    },
    {
     "id": "S20.02",
     "kind": "point",
     "label": "Task creation overhead",
     "text": "لكن لو صغّرناها زيادة، وقت إدارة الأجزاء وإنشاء map tasks ممكن ياخد أغلب وقت التشغيل.",
     "audio": "audio/S20-02.mp3",
     "dur": 7.08,
     "off": 617.88,
     "rect": [
      0.67,
      45.78,
      92.08,
      12.22
     ]
    },
    {
     "id": "S20.03",
     "kind": "point",
     "label": "HDFS block size",
     "text": "في أغلب الشغل بنختار حجم block الـHDFS، وافتراضيًا هنا مية تمانية وعشرين ميجابايت، وممكن نغيّره للملفات الجديدة في المجموعة أو وقت إنشاء ملف معين.",
     "audio": "audio/S20-03.mp3",
     "dur": 11.52,
     "off": 624.96,
     "rect": [
      0.67,
      61.44,
      93.42,
      19.45
     ]
    }
   ]
  },
  {
   "page": 22,
   "srcPage": 21,
   "title": "Local Map Scheduling",
   "label": "Local Map Scheduling",
   "note": "",
   "rail": "21",
   "image": "slides/slide-022.webp",
   "plate": "slides/plate-022.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "Local Map Scheduling",
     "text": "إزاي Hadoop بيختار مكان تشغيل الـmap؟",
     "audio": "audio/S21-00.mp3",
     "dur": 3.72,
     "off": 636.48,
     "rect": [
      34.08,
      6.22,
      32.17,
      8.11
     ]
    },
    {
     "id": "S21.01",
     "kind": "point",
     "label": "Data-local tasks",
     "text": "بيفضل عُقدة عليها البيانات في HDFS، عشان ما يستهلكش الشبكة في نقلها.",
     "audio": "audio/S21-01.mp3",
     "dur": 5.92,
     "off": 640.2,
     "rect": [
      4.0,
      20.67,
      92.33,
      11.78
     ]
    },
    {
     "id": "S21.02",
     "kind": "point",
     "label": "Rack-local tasks",
     "text": "لو كل الأجهزة اللي عليها نسخ الـblock مشغولة، الـscheduler بيدوّر على مكان فاضي في جهاز على نفس الـrack.",
     "audio": "audio/S21-02.mp3",
     "dur": 7.44,
     "off": 646.12,
     "rect": [
      4.0,
      35.22,
      93.25,
      19.56
     ]
    },
    {
     "id": "S21.03",
     "kind": "point",
     "label": "Off-rack tasks",
     "text": "ولو ده كمان ما نفعش، ممكن يضطر يختار جهاز على rack تاني، وساعتها البيانات بتعدّي بين الـracks.",
     "audio": "audio/S21-03.mp3",
     "dur": 6.8,
     "off": 653.56,
     "rect": [
      7.58,
      57.33,
      90.0,
      11.78
     ]
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 22,
   "title": "Blocks and Local Disks",
   "label": "Blocks and Local Disks",
   "note": "",
   "rail": "22",
   "image": "slides/slide-023.webp",
   "plate": "slides/plate-023.webp",
   "segments": [
    {
     "id": "S22.00",
     "kind": "title",
     "label": "Blocks and Local Disks",
     "text": "إيه علاقة حدود الـblock بمكان المعالجة؟",
     "audio": "audio/S22-00.mp3",
     "dur": 3.52,
     "off": 660.36,
     "rect": [
      34.08,
      6.22,
      32.17,
      8.11
     ]
    },
    {
     "id": "S22.01",
     "kind": "point",
     "label": "Optimal split size",
     "text": "حجم الـblock هو أكبر كمية مدخلات نقدر نضمن إنها متخزنة مع بعض على عُقدة واحدة لما الجزء يطابق الـblock.",
     "audio": "audio/S22-01.mp3",
     "dur": 8.8,
     "off": 663.88,
     "rect": [
      0.67,
      20.67,
      93.75,
      19.44
     ]
    },
    {
     "id": "S22.02",
     "kind": "point",
     "label": "Splits crossing blocks",
     "text": "لو الجزء ممتد على blockين مش مضمون يبقوا على نفس العُقدة، فممكن ننقل جزء على الشبكة، وده أقل كفاءة من تشغيل الـmap كله محليًا.",
     "audio": "audio/S22-02.mp3",
     "dur": 10.28,
     "off": 672.68,
     "rect": [
      0.67,
      42.67,
      97.0,
      26.78
     ]
    },
    {
     "id": "S22.03",
     "kind": "point",
     "label": "Local map output",
     "text": "طيب ليه الـmap بيكتب خرجه على القرص المحلي بدل HDFS؟",
     "audio": "audio/S22-03.mp3",
     "dur": 5.72,
     "off": 682.96,
     "rect": [
      0.67,
      72.0,
      93.0,
      4.78
     ]
    },
    {
     "id": "S22.04",
     "kind": "point",
     "label": "Intermediate results",
     "text": "لأن الناتج هنا وسيط، وreduce tasks لسه هتعالجه عشان تنتج الخرج النهائي.",
     "audio": "audio/S22-04.mp3",
     "dur": 5.96,
     "off": 688.68,
     "rect": [
      4.25,
      79.33,
      83.33,
      12.11
     ]
    }
   ]
  },
  {
   "page": 24,
   "srcPage": 23,
   "title": "Three Locality Levels",
   "label": "Three Locality Levels",
   "note": "",
   "rail": "23",
   "image": "slides/slide-024.webp",
   "plate": "slides/plate-024.webp",
   "segments": [
    {
     "id": "S23.00",
     "kind": "title",
     "label": "Three Locality Levels",
     "text": "نتبع التلات أسهم حسب مكان الـtask ومكان الـblock.",
     "audio": "audio/S23-00.mp3",
     "dur": 4.08,
     "off": 694.64,
     "rect": [
      34.08,
      6.22,
      32.17,
      8.11
     ]
    },
    {
     "id": "S23.01",
     "kind": "point",
     "label": "Data center layout",
     "text": "ده data center فيه تلات racks، وكل مستطيل أبيض بيمثل عُقدة.",
     "audio": "audio/S23-01.mp3",
     "dur": 5.52,
     "off": 698.72,
     "rect": [
      6.5,
      16.5,
      84,
      23.5
     ]
    },
    {
     "id": "S23.02",
     "kind": "example",
     "label": "A · Data-local",
     "text": "السهم A قصير، الـblock والـtask على نفس العُقدة، فالقراية محلية.",
     "audio": "audio/S23-02.mp3",
     "dur": 5.96,
     "off": 704.24,
     "rect": [
      6.5,
      40.0,
      84,
      7.5
     ]
    },
    {
     "id": "S23.03",
     "kind": "example",
     "label": "B · Rack-local",
     "text": "السهم B بين عُقدتين مختلفتين لكن جوه نفس الـrack.",
     "audio": "audio/S23-03.mp3",
     "dur": 4.84,
     "off": 710.2,
     "rect": [
      6.5,
      47.5,
      84,
      8.5
     ]
    },
    {
     "id": "S23.04",
     "kind": "example",
     "label": "C · Off-rack",
     "text": "السهم C بينقل البيانات من rack لـrack تاني عشان يوصل للـtask.",
     "audio": "audio/S23-04.mp3",
     "dur": 5.28,
     "off": 715.04,
     "rect": [
      6.5,
      56.0,
      84,
      17.5
     ]
    },
    {
     "id": "S23.05",
     "kind": "point",
     "label": "Task and block symbols",
     "text": "المفتاح تحت بيوضح إن البرتقالي map task، والأزرق block من HDFS.",
     "audio": "audio/S23-05.mp3",
     "dur": 6.76,
     "off": 720.32,
     "rect": [
      6.5,
      73.5,
      84,
      11.7
     ]
    },
    {
     "id": "S23.06",
     "kind": "note",
     "label": "Locality levels",
     "text": "كده الحالات بالترتيب: محلي على نفس الجهاز، ثم محلي على نفس الـrack، ثم بعيد على rack مختلف.",
     "audio": "audio/S23-06.mp3",
     "dur": 8.0,
     "off": 727.08,
     "rect": [
      14.0,
      89.5,
      67.0,
      6.0
     ]
    }
   ]
  },
  {
   "page": 25,
   "srcPage": 24,
   "title": "Reducer Locality",
   "label": "Reducer Locality",
   "note": "",
   "rail": "24",
   "image": "slides/slide-025.webp",
   "plate": "slides/plate-025.webp",
   "segments": [
    {
     "id": "S24.00",
     "kind": "title",
     "label": "Reducer Locality",
     "text": "هل الـreduce بيستفيد من قرب البيانات بنفس الشكل؟",
     "audio": "audio/S24-00.mp3",
     "dur": 4.04,
     "off": 735.08,
     "rect": [
      34.08,
      6.22,
      32.17,
      8.11
     ]
    },
    {
     "id": "S24.01",
     "kind": "point",
     "label": "Inputs from all mappers",
     "text": "لأ، لأن مدخل الـreducer الواحد عادة جاي من مخرجات كل الـmappers، فمش موجود كله جنب الـtask على جهاز واحد.",
     "audio": "audio/S24-01.mp3",
     "dur": 7.84,
     "off": 739.12,
     "rect": [
      0.5,
      20.67,
      94.67,
      12.55
     ]
    }
   ]
  },
  {
   "page": 26,
   "srcPage": 26,
   "title": "Hadoop: الإطار وأجزاؤه",
   "label": "الخلاصة",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-026.webp",
   "plate": "slides/slide-026.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "Hadoop: الإطار وأجزاؤه",
     "text": "المحطة الأولى في الخلاصة: إطار Hadoop. Hadoop إطار برمجي مجاني بنستخدم فيه نماذج برمجة بسيطة عشان نوزّع معالجة بيانات كبيرة على مجموعة أجهزة عادية، وهو طبقة وسيطة مكتوبة بـJava بتدير المجموعة دي، وينفع نكتب بـR وPython وRuby كمان. وHadoop 2 فيه تلات أجزاء: MapReduce بيوزع المعالجة، وYARN بيدير الموارد وينظّم تشغيل الشغل، وHDFS بيخزّن البيانات موزّعة. والمميزات اللي بتخلّيه مناسب: اقتصادي، وبيتحمل الأعطال، واعتمادية عن طريق النسخ المكررة، وإتاحة عالية، وdata locality، وسهولة استخدام، وتوسع، وتخزين موزّع. وفيه تلات حاجات بنلخبط بينهم: الاعتمادية معناها إن البيانات ليها نسخ فتعطل جهاز ما يضيّعش حاجة، والإتاحة معناها إننا لسه نقدر نوصل للبيانات من مسار تاني، والتوسع الأفقي معناه نضيف عُقد وإحنا شغالين. والتكلفة بتنزل لأننا بنشتري السعة وقت ما نحتاجها مش كلها من الأول.",
     "audio": "audio/R1.mp3",
     "dur": 63.08,
     "off": 746.96,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 27,
   "srcPage": 27,
   "title": "Map، ثم shuffle، ثم reduce",
   "label": "الخلاصة",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-027.webp",
   "plate": "slides/slide-027.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "Map، ثم shuffle، ثم reduce",
     "text": "المحطة التانية: مراحل الشغل. MapReduce بيقسم المعالجة لمرحلتين، map وبعدها reduce، وكل مرحلة بتستقبل وتنتج أزواج key/value. الـmapper بياخد split، يفسّره أو يفلتره أو يغيّر شكله، ويطلع أزواج key/value. وبعد كده الـshuffle بيجمّع مخرجات كل الـmappers حسب الـkey، وكل reducer بيستقبل المفاتيح المسؤولة عنه، ويجمع القيم لكل key، ويكتب ملف خرج خاص بيه. وفيه خطوة اختيارية اسمها combiner، شبه الـreducer، بتشتغل محليًا على مخرجات الـmap قبل النقل. وليه بنعمل كده؟ لأن سعة الشبكة بين الأجهزة بتحط حد لأداء التطبيق، فأي تجميع نعمله على نفس الجهاز قبل النقل بيقلل اللي بيعدّي على الشبكة. وكمان عدد المفاتيح المختلفة لما يزيد بتزيد فرصة التوازي.",
     "audio": "audio/R2.mp3",
     "dur": 47.28,
     "off": 810.04,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 28,
   "srcPage": 28,
   "title": "word count: مع combiner وبدونه",
   "label": "الخلاصة",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-028.webp",
   "plate": "slides/slide-028.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "word count: مع combiner وبدونه",
     "text": "المحطة التالتة: مثال word count. المدخل تلات سطور: foo car bar، وfoo aar foo، وcar bar bar. في النسخة اللي فيها combiner، كل mapper بيطلع الكلمة ومعاها واحد، والـcombiner بيجمع على نفس الجهاز: foo بقت 2 في الجزء التاني، وbar بقت 2 في الجزء التالت. وبعد كده الـshuffle بينقل الأزواج المجمّعة، والـreducer بيجمع الباقي ويكتب النتيجة: aar مرة، وbar تلات مرات، وcar مرتين، وfoo تلات مرات. وفي النسخة اللي من غير combiner، كل كلمة بتخرج معاها 1 لكل مرة ظهرت، والـshuffle هو اللي بينقل كل الواحدات دي الأول، وبعدين الـreducer بيجمعها. النتيجة النهائية واحدة في الحالتين، والفرق كله في كمية البيانات اللي عدّت على الشبكة، وده اللي بيوفّر وقت.",
     "audio": "audio/R3.mp3",
     "dur": 52.92,
     "off": 857.32,
     "rect": null
    }
   ],
   "auth": "summary"
  },
  {
   "page": 29,
   "srcPage": 29,
   "title": "مكان الشغل: data locality",
   "label": "الخلاصة",
   "note": "",
   "rail": "ملخص",
   "image": "slides/slide-029.webp",
   "plate": "slides/slide-029.webp",
   "segments": [
    {
     "id": "R4",
     "kind": "narration",
     "label": "مكان الشغل: data locality",
     "text": "المحطة الرابعة والأخيرة: مكان تشغيل الشغل. العميل بيبعت job، وYARN بيقسّمه tasks من نوعين، map tasks وreduce tasks، وينظم تشغيلها على العُقد، ولو task فشلت بيتحدد لها تشغيل جديد على عُقدة تانية. والمدخل بيتقسم لـsplits، ولكل split map task، والأجزاء الأصغر بتوازن الحمل أدق بس مش للآخر، لأن إدارة الأجزاء نفسها بتاكل وقت. والـscheduler بيفضل عُقدة عليها الـblock نفسه، وده الـdata locality: نفس الجهاز، ولو مش متاح نفس الـrack، ولو مش متاح rack مختلف. والـmap بيكتب خرجه على القرص المحلي مش على HDFS، لأن الناتج وسيط ولسه رايح للـreducers. والـreducer مش بيستفيد من قرب البيانات بنفس الشكل، لأن مدخله جاي من كل الـmappers.",
     "audio": "audio/R4.mp3",
     "dur": 48.16,
     "off": 910.24,
     "rect": null
    }
   ],
   "auth": "summary"
  }
 ],
 "totalDur": 958.4
}
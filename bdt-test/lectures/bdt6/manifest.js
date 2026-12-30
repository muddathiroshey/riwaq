window.CH1_MANIFEST ={
 "version": 4,
 "title": "Big Data Technologies (IS 365) - Lecture 6",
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
   "title": "Hadoop Distributed File System"
  },
  {
   "page": 9,
   "title": "YARN and Cluster Resources"
  },
  {
   "page": 12,
   "title": "YARN Architecture"
  },
  {
   "page": 17,
   "title": "Scheduling Policies"
  },
  {
   "page": 19,
   "title": "Node Manager and Application Master"
  },
  {
   "page": 24,
   "title": "Running an Application in YARN"
  },
  {
   "page": 28,
   "title": "YARN Benefits and MapReduce 1"
  },
  {
   "page": 33,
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
     "dur": 5.16,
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
     "label": "Lecture 6",
     "text": "دي المحاضرة السادسة.",
     "audio": "audio/S01-01.mp3",
     "dur": 2.16,
     "off": 5.16,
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
     "label": "HDFS and YARN",
     "text": "هنتكلم عن إتش دي إف إس ويارن.",
     "audio": "audio/S01-02.mp3",
     "dur": 3.16,
     "off": 7.32,
     "rect": [
      35.833,
      63.556,
      28.334,
      5.222
     ]
    },
    {
     "id": "S01.03",
     "kind": "note",
     "label": "Dr. Wael Abbas and academic year",
     "text": "المحاضرة للعام الدراسي ألفين ستة وعشرين، ألفين سبعة وعشرين.",
     "audio": "audio/S01-03.mp3",
     "dur": 4.76,
     "off": 10.48,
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
     "dur": 7.32,
     "off": 15.24,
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
     "text": "المحاضرة دي عن الطبقة اللي تحت ماب ريديوس: إتش دي إف إس ويارن. هنمشي على سبع محطات. الأولى: إتش دي إف إس، نظام الملفات الموزّع، وإيه اللي اتصمّم عشانه: ملفات كبيرة، قراءة متتابعة، وأجهزة عادية. التانية: حدود النظام، وإمتى يبقى اختيار مش مناسب. التالتة: يارن وإدارة الموارد، وفين مكانها وسط طبقات النظام. الرابعة: معمارية يارن، الريسورس مانجر والنود مانجر والكونتينرز. الخامسة: سياسات الجدولة التلاتة: فايفو وكاباسيتي وفير. السادسة: تشغيل تطبيق على يارن خطوة خطوة، من التقديم لحد الإكسيكيوتورز. والسابعة: إيه اللي بنكسبه، ومقارنة مع ماب ريديوس واحد. الفكرة اللي بتجمع السبع محطات إن يارن فصلت إدارة الموارد عن المعالجة، وده اللي خلّى هادوب تشغّل أُطر مختلفة على نفس الأجهزة.",
     "audio": "audio/I01.mp3",
     "dur": 54.24,
     "off": 22.56,
     "rect": null
    }
   ]
  },
  {
   "page": 3,
   "srcPage": 2,
   "title": "Hadoop Components",
   "label": "Hadoop Components",
   "note": "",
   "rail": "Hadoop Components",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "Hadoop Components",
     "text": "فين مكان إتش دي إف إس في هادوب؟",
     "audio": "audio/S02-00.mp3",
     "dur": 3.24,
     "off": 76.8,
     "rect": [
      40.167,
      9.556,
      11.5,
      5.555
     ]
    },
    {
     "id": "S02.01",
     "kind": "point",
     "label": "Three components",
     "text": "هادوب فيه تلات مكونات أساسية.",
     "audio": "audio/S02-01.mp3",
     "dur": 3.08,
     "off": 80.04,
     "rect": [
      4.083,
      23.556,
      60.167,
      4.777
     ]
    },
    {
     "id": "S02.02",
     "kind": "point",
     "label": "HDFS",
     "text": "أولها إتش دي إف إس، نظام الملفات الموزّع.",
     "audio": "audio/S02-02.mp3",
     "dur": 4.4,
     "off": 83.12,
     "rect": [
      9.0,
      32.556,
      13.917,
      4.111
     ]
    },
    {
     "id": "S02.03",
     "kind": "point",
     "label": "YARN",
     "text": "بعدها يارن لإدارة الموارد.",
     "audio": "audio/S02-03.mp3",
     "dur": 3.08,
     "off": 87.52,
     "rect": [
      8.833,
      41.778,
      14.5,
      4.111
     ]
    },
    {
     "id": "S02.04",
     "kind": "point",
     "label": "MapReduce",
     "text": "وماب ريديوس للمعالجة.",
     "audio": "audio/S02-04.mp3",
     "dur": 1.96,
     "off": 90.6,
     "rect": [
      8.833,
      51.111,
      21.75,
      4.778
     ]
    }
   ]
  },
  {
   "page": 4,
   "srcPage": 3,
   "title": "Large Files and Streaming",
   "label": "Large Files and Streaming",
   "note": "",
   "rail": "Large Files and Streaming",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "Large Files and Streaming",
     "text": "إيه اللي اتصمّم عشانه إتش دي إف إس؟",
     "audio": "audio/S03-00.mp3",
     "dur": 3.64,
     "off": 92.56,
     "rect": [
      40.167,
      9.556,
      11.5,
      5.555
     ]
    },
    {
     "id": "S03.01",
     "kind": "point",
     "label": "Design goals",
     "text": "ده نظام ملفات لتخزين ملفات كبيرة جدًا وقراءة البيانات بشكل متتابع على مجموعة أجهزة عادية.",
     "audio": "audio/S03-01.mp3",
     "dur": 8.56,
     "off": 96.2,
     "rect": [
      0.5,
      19.444,
      97.25,
      12.223
     ]
    },
    {
     "id": "S03.02",
     "kind": "point",
     "label": "Large file sizes",
     "text": "حجم الملف ممكن يبقى مئات الميجابايت أو جيجابايت أو تيرابايت، وفيه مجموعات هادوب بتخزّن بيتابايتات.",
     "audio": "audio/S03-02.mp3",
     "dur": 8.88,
     "off": 104.76,
     "rect": [
      0.667,
      34.111,
      97.583,
      19.556
     ]
    },
    {
     "id": "S03.03",
     "kind": "point",
     "label": "Write once, read many",
     "text": "طريقة الاستخدام المناسبة هنا إننا نكتب البيانات مرة ونقراها مرات كتير.",
     "audio": "audio/S03-03.mp3",
     "dur": 5.92,
     "off": 113.64,
     "rect": [
      0.5,
      56.111,
      98.583,
      12.222
     ]
    },
    {
     "id": "S03.04",
     "kind": "point",
     "label": "Repeated analyses",
     "text": "بننشئ البيانات أو ننسخها من المصدر وبعد كده نعمل عليها تحليلات مختلفة مع الوقت.",
     "audio": "audio/S03-04.mp3",
     "dur": 6.32,
     "off": 119.56,
     "rect": [
      5.583,
      70.889,
      93.667,
      12.111
     ]
    },
    {
     "id": "S03.05",
     "kind": "point",
     "label": "Throughput vs latency",
     "text": "ولأن التحليل ممكن يقرا معظم البيانات أو كلها، وقت قراءة المجموعة بالكامل أهم من وقت الوصول لأول سجل.",
     "audio": "audio/S03-05.mp3",
     "dur": 8.88,
     "off": 125.88,
     "rect": [
      5.583,
      85.556,
      89.167,
      12.555
     ]
    }
   ]
  },
  {
   "page": 5,
   "srcPage": 4,
   "title": "Commodity Hardware",
   "label": "Commodity Hardware",
   "note": "",
   "rail": "Commodity Hardware",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "Commodity Hardware",
     "text": "إتش دي إف إس بيتعامل إزاي مع نوع الأجهزة؟",
     "audio": "audio/S04-00.mp3",
     "dur": 3.52,
     "off": 134.76,
     "rect": [
      40.167,
      9.556,
      11.5,
      5.555
     ]
    },
    {
     "id": "S04.01",
     "kind": "point",
     "label": "Commodity servers",
     "text": "المبدأ التالت هو استخدام أجهزة عادية متاحة في السوق.",
     "audio": "audio/S04-01.mp3",
     "dur": 4.6,
     "off": 138.28,
     "rect": [
      0.5,
      26.222,
      33.583,
      4.889
     ]
    },
    {
     "id": "S04.02",
     "kind": "point",
     "label": "Hardware choices",
     "text": "نقدر نشغّل النظام على أجهزة من مورّدين مختلفين من غير ما نحتاج معدات غالية باعتمادية استثنائية.",
     "audio": "audio/S04-02.mp3",
     "dur": 7.52,
     "off": 142.88,
     "rect": [
      0.5,
      32.667,
      98.167,
      19.666
     ]
    },
    {
     "id": "S04.03",
     "kind": "point",
     "label": "Handling failures",
     "text": "في المجموعات الكبيرة احتمال تعطّل عُقدة بيزيد، فالنظام متصمّم يكمّل شغله من غير انقطاع ملحوظ للمستخدم.",
     "audio": "audio/S04-03.mp3",
     "dur": 8.6,
     "off": 150.4,
     "rect": [
      0.5,
      54.889,
      97.833,
      12.111
     ]
    }
   ]
  },
  {
   "page": 6,
   "srcPage": 5,
   "title": "HDFS Limitations",
   "label": "HDFS Limitations",
   "note": "",
   "rail": "HDFS Limitations",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "HDFS Limitations",
     "text": "إمتى إتش دي إف إس يبقى اختيار مش مناسب؟",
     "audio": "audio/S05-00.mp3",
     "dur": 3.72,
     "off": 159.0,
     "rect": [
      40.167,
      9.556,
      11.5,
      5.555
     ]
    },
    {
     "id": "S05.01",
     "kind": "point",
     "label": "Two limitations",
     "text": "خلّينا نراجع حالتين.",
     "audio": "audio/S05-01.mp3",
     "dur": 2.04,
     "off": 162.72,
     "rect": [
      0.5,
      21.667,
      34.333,
      4.777
     ]
    },
    {
     "id": "S05.02",
     "kind": "point",
     "label": "Low-latency reads",
     "text": "لو التطبيق محتاج الرد خلال عشرات المللي ثانية، إتش دي إف إس بيركّز على نقل كمية كبيرة وده ممكن يزوّد الانتظار، وإتش بيس أنسب للحالة دي.",
     "audio": "audio/S05-02.mp3",
     "dur": 11.6,
     "off": 164.76,
     "rect": [
      0.667,
      27.556,
      97.5,
      26.111
     ]
    },
    {
     "id": "S05.03",
     "kind": "point",
     "label": "Small file metadata",
     "text": "كمان الملفات الصغيرة الكتير بتضغط على النيم نود، لأن بيانات كل ملف ومجلّد وبلوك بتتحفظ في الذاكرة، بحوالي مية وخمسين بايت للكائن.",
     "audio": "audio/S05-03.mp3",
     "dur": 10.96,
     "off": 176.36,
     "rect": [
      0.5,
      54.222,
      97.5,
      19.778
     ]
    },
    {
     "id": "S05.04",
     "kind": "example",
     "label": "A million files",
     "text": "مليون ملف كل واحد بلوك واحد يحتاجوا على الأقل تلتمية ميجابايت. المثال بيوضّح ليه الانتقال من ملايين لمليارات الملفات صعب بالإمكانيات المذكورة.",
     "audio": "audio/S05-04.mp3",
     "dur": 13.08,
     "off": 187.32,
     "rect": [
      5.5,
      74.222,
      89.583,
      14.556
     ]
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 6,
   "title": "NameNodes and DataNodes",
   "label": "NameNodes and DataNodes",
   "note": "",
   "rail": "NameNodes and DataNodes",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "NameNodes and DataNodes",
     "text": "إيه العُقد اللي موجودة في نظام الملفات؟",
     "audio": "audio/S06-00.mp3",
     "dur": 3.56,
     "off": 200.4,
     "rect": [
      40.167,
      9.556,
      11.5,
      5.555
     ]
    },
    {
     "id": "S06.01",
     "kind": "point",
     "label": "Node types",
     "text": "مجموعة هادوب هنا فيها نوعين.",
     "audio": "audio/S06-01.mp3",
     "dur": 2.76,
     "off": 203.96,
     "rect": [
      0.75,
      21.778,
      35.167,
      4.778
     ]
    },
    {
     "id": "S06.02",
     "kind": "point",
     "label": "NameNodes",
     "text": "نيم نودز لإدارة معلومات الملفات.",
     "audio": "audio/S06-02.mp3",
     "dur": 3.48,
     "off": 206.72,
     "rect": [
      5.833,
      29.111,
      21.417,
      4.0
     ]
    },
    {
     "id": "S06.03",
     "kind": "point",
     "label": "DataNodes",
     "text": "وداتا نودز لتخزين البيانات.",
     "audio": "audio/S06-03.mp3",
     "dur": 3.12,
     "off": 210.2,
     "rect": [
      5.583,
      36.444,
      20.0,
      4.0
     ]
    },
    {
     "id": "S06.04",
     "kind": "point",
     "label": "Continuous service",
     "text": "لازم خدمة النيم نود تفضل شغّالة طول الوقت، والخدمة دي برنامج بيشتغل على عُقدة.",
     "audio": "audio/S06-04.mp3",
     "dur": 6.88,
     "off": 213.32,
     "rect": [
      0.75,
      43.778,
      93.917,
      12.111
     ]
    },
    {
     "id": "S06.05",
     "kind": "point",
     "label": "Active and standby",
     "text": "في التكوين المعروض فيه على الأقل اتنين نيم نود، واحدة نشطة والتانية احتياطي.",
     "audio": "audio/S06-05.mp3",
     "dur": 6.96,
     "off": 220.2,
     "rect": [
      0.75,
      58.444,
      93.833,
      4.778
     ]
    },
    {
     "id": "S06.06",
     "kind": "point",
     "label": "Write-once files",
     "text": "وملفات إتش دي إف إس بتتكتب مرة، فمش بنغيّر أماكن عشوائية جوه الملف.",
     "audio": "audio/S06-06.mp3",
     "dur": 5.88,
     "off": 227.16,
     "rect": [
      0.75,
      66.222,
      79.583,
      4.334
     ]
    }
   ]
  },
  {
   "page": 8,
   "srcPage": 7,
   "title": "Blocks and Replicas",
   "label": "Blocks and Replicas",
   "note": "",
   "rail": "Blocks and Replicas",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "Blocks and Replicas",
     "text": "إزاي البيانات بتتوزّع جوه إتش دي إف إس؟",
     "audio": "audio/S07-00.mp3",
     "dur": 3.8,
     "off": 233.04,
     "rect": [
      40.167,
      9.556,
      11.5,
      5.555
     ]
    },
    {
     "id": "S07.01",
     "kind": "point",
     "label": "Configuring blocks",
     "text": "بنقسّم البيانات لبلوكات حجمها قابل للضبط، زي أربعة وستين أو مية تمانية وعشرين أو خمسمية واتناشر ميجابايت.",
     "audio": "audio/S07-01.mp3",
     "dur": 9.6,
     "off": 236.84,
     "rect": [
      0.75,
      22.667,
      87.583,
      16.777
     ]
    },
    {
     "id": "S07.02",
     "kind": "point",
     "label": "Replica count",
     "text": "كل بلوك بيتنسخ ويتوزّع على الداتا نودز، وعدد النسخ قابل للتغيير والافتراضي تلاتة.",
     "audio": "audio/S07-02.mp3",
     "dur": 6.92,
     "off": 246.44,
     "rect": [
      2.417,
      42.333,
      93.583,
      12.223
     ]
    },
    {
     "id": "S07.03",
     "kind": "point",
     "label": "Rack placement",
     "text": "التلات نسخ على تلات عُقد مختلفة، والتوزيع المقترح عُقدتين في نفس الراك والتالتة في راك مختلف.",
     "audio": "audio/S07-03.mp3",
     "dur": 8.24,
     "off": 253.36,
     "rect": [
      2.417,
      57.111,
      92.166,
      11.333
     ]
    }
   ]
  },
  {
   "page": 9,
   "srcPage": 8,
   "title": "YARN",
   "label": "YARN",
   "note": "",
   "rail": "YARN",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "YARN",
     "text": "يارن بتعمل إيه في هادوب؟",
     "audio": "audio/S08-00.mp3",
     "dur": 2.2,
     "off": 261.6,
     "rect": [
      39.667,
      9.667,
      12.0,
      5.333
     ]
    },
    {
     "id": "S08.01",
     "kind": "point",
     "label": "Resource management",
     "text": "أباتشي يارن هي نظام إدارة موارد مجموعة الأجهزة، واسمها اختصار لفكرة التفاوض على الموارد.",
     "audio": "audio/S08-01.mp3",
     "dur": 7.8,
     "off": 263.8,
     "rect": [
      0.75,
      19.444,
      92.833,
      12.223
     ]
    },
    {
     "id": "S08.02",
     "kind": "point",
     "label": "Origins in Hadoop 2",
     "text": "ظهرت مع هادوب اتنين لتحسين تنفيذ ماب ريديوس، وتصميمها عام فبتدعم طرق تانية للحوسبة الموزّعة.",
     "audio": "audio/S08-02.mp3",
     "dur": 8.88,
     "off": 271.6,
     "rect": [
      2.417,
      34.222,
      87.833,
      19.445
     ]
    },
    {
     "id": "S08.03",
     "kind": "point",
     "label": "Framework APIs",
     "text": "يارن بتوفّر واجهات لطلب الموارد واستخدامها. غالبًا بنكتب الكود بواجهات أعلى في أُطر مبنية فوق يارن، وهي اللي بتخفي عنّا تفاصيل إدارة الموارد.",
     "audio": "audio/S08-03.mp3",
     "dur": 11.0,
     "off": 280.48,
     "rect": [
      2.417,
      56.222,
      94.5,
      33.334
     ]
    }
   ]
  },
  {
   "page": 10,
   "srcPage": 9,
   "title": "Cluster Layers",
   "label": "Cluster Layers",
   "note": "",
   "rail": "Cluster Layers",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "Cluster Layers",
     "text": "يارن موجودة فين وسط طبقات النظام؟",
     "audio": "audio/S09-00.mp3",
     "dur": 2.96,
     "off": 291.48,
     "rect": [
      39.667,
      9.667,
      12.0,
      5.333
     ]
    },
    {
     "id": "S09.01",
     "kind": "point",
     "label": "Application layer",
     "text": "طبقة التطبيقات فوق فيها ماب ريديوس وسبارك وتيز وأُطر تانية.",
     "audio": "audio/S09-01.mp3",
     "dur": 5.88,
     "off": 294.44,
     "rect": [
      0,
      22.667,
      98.25,
      24.889
     ]
    },
    {
     "id": "S09.02",
     "kind": "point",
     "label": "Compute layer",
     "text": "طبقة الحوسبة في النص فيها يارن لإدارة الموارد.",
     "audio": "audio/S09-02.mp3",
     "dur": 4.2,
     "off": 300.32,
     "rect": [
      1.917,
      48.333,
      96.333,
      22.334
     ]
    },
    {
     "id": "S09.03",
     "kind": "point",
     "label": "Storage layer",
     "text": "وتحتها طبقة التخزين اللي فيها إتش دي إف إس وإتش بيس.",
     "audio": "audio/S09-03.mp3",
     "dur": 5.24,
     "off": 304.52,
     "rect": [
      3.333,
      71.333,
      94.917,
      23.0
     ]
    }
   ]
  },
  {
   "page": 11,
   "srcPage": 10,
   "title": "YARN Applications",
   "label": "YARN Applications",
   "note": "",
   "rail": "YARN Applications",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "YARN Applications",
     "text": "إزاي أُطر الحوسبة الموزّعة بتشتغل مع يارن؟",
     "audio": "audio/S10-00.mp3",
     "dur": 4.08,
     "off": 309.76,
     "rect": [
      39.667,
      9.667,
      12.0,
      5.333
     ]
    },
    {
     "id": "S10.01",
     "kind": "point",
     "label": "Distributed processing frameworks",
     "text": "ماب ريديوس وسبارك وغيرهم بيشتغلوا كتطبيقات على طبقة الحوسبة اللي بتديرها يارن، وبيتعامَلوا مع طبقة التخزين اللي فيها إتش دي إف إس وإتش بيس.",
     "audio": "audio/S10-01.mp3",
     "dur": 11.48,
     "off": 313.84,
     "rect": [
      0.75,
      22.667,
      94.0,
      24.444
     ]
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 11,
   "title": "YARN Architecture",
   "label": "YARN Architecture",
   "note": "",
   "rail": "YARN Architecture",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "YARN Architecture",
     "text": "هنفكّك الرسم عشان نعرف مين بيدير كل حاجة.",
     "audio": "audio/S11-00.mp3",
     "dur": 3.72,
     "off": 325.32,
     "rect": [
      30.667,
      4.667,
      38.416,
      5.777
     ]
    },
    {
     "id": "S11.01",
     "kind": "point",
     "label": "YARN overview",
     "text": "في أعلى الرسم يارن، ومنها بنتابع فرعين.",
     "audio": "audio/S11-01.mp3",
     "dur": 3.6,
     "off": 329.04,
     "rect": [
      31.5,
      16.333,
      41.75,
      20.334
     ]
    },
    {
     "id": "S11.02",
     "kind": "point",
     "label": "NameNode branch",
     "text": "الفرع الشمال ظاهر عند النيم نود.",
     "audio": "audio/S11-02.mp3",
     "dur": 3.44,
     "off": 332.64,
     "rect": [
      22.0,
      36.667,
      24.75,
      18.333
     ]
    },
    {
     "id": "S11.03",
     "kind": "point",
     "label": "ResourceManager",
     "text": "وفيه الريسورس مانجر اللي بيدير الموارد.",
     "audio": "audio/S11-03.mp3",
     "dur": 3.48,
     "off": 336.08,
     "rect": [
      21.75,
      55.0,
      25.0,
      19.667
     ]
    },
    {
     "id": "S11.04",
     "kind": "point",
     "label": "Scheduler",
     "text": "من مكوّناته المجدوِل.",
     "audio": "audio/S11-04.mp3",
     "dur": 3.2,
     "off": 339.56,
     "rect": [
      12.25,
      74.667,
      21.5,
      21.0
     ]
    },
    {
     "id": "S11.05",
     "kind": "point",
     "label": "Application manager",
     "text": "وكمان الأبليكيشن مانجر.",
     "audio": "audio/S11-05.mp3",
     "dur": 2.36,
     "off": 342.76,
     "rect": [
      34.0,
      74.667,
      19.5,
      21.0
     ]
    },
    {
     "id": "S11.06",
     "kind": "point",
     "label": "DataNode branch",
     "text": "على اليمين فرع الداتا نود.",
     "audio": "audio/S11-06.mp3",
     "dur": 2.84,
     "off": 345.12,
     "rect": [
      62.25,
      36.667,
      22.75,
      18.333
     ]
    },
    {
     "id": "S11.07",
     "kind": "point",
     "label": "NodeManager",
     "text": "عليه النود مانجر، المسؤول عن الجهاز.",
     "audio": "audio/S11-07.mp3",
     "dur": 3.72,
     "off": 347.96,
     "rect": [
      62.25,
      55.0,
      22.75,
      19.667
     ]
    },
    {
     "id": "S11.08",
     "kind": "point",
     "label": "Container",
     "text": "وتحت إدارته بنلاقي الكونتينر.",
     "audio": "audio/S11-08.mp3",
     "dur": 2.84,
     "off": 351.68,
     "rect": [
      53.75,
      74.667,
      20.0,
      21.0
     ]
    },
    {
     "id": "S11.09",
     "kind": "point",
     "label": "Application master",
     "text": "والأبليكيشن ماستر اللي بينسّق تنفيذ التطبيق.",
     "audio": "audio/S11-09.mp3",
     "dur": 4.16,
     "off": 354.52,
     "rect": [
      73.75,
      74.667,
      20.0,
      21.0
     ]
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 12,
   "title": "Resource Manager",
   "label": "Resource Manager",
   "note": "",
   "rail": "Resource Manager",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "Resource Manager",
     "text": "أول دور أساسي في معمارية يارن هو إدارة الموارد.",
     "audio": "audio/S12-00.mp3",
     "dur": 4.4,
     "off": 358.68,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S12.01",
     "kind": "point",
     "label": "Resource allocation",
     "text": "الريسورس مانجر خدمة رئيسية شغّالة باستمرار، بتوزّع الموارد بين التطبيقات. لما يوصل طلب معالجة، بتخصّص له الموارد وبتوجّهه للنود مانجر المناسب.",
     "audio": "audio/S12-01.mp3",
     "dur": 11.8,
     "off": 363.08,
     "rect": [
      0.5,
      19.444,
      96.667,
      33.889
     ]
    },
    {
     "id": "S12.02",
     "kind": "point",
     "label": "Cluster-wide management",
     "text": "فيه مدير موارد واحد مسؤول عن استخدام الموارد على مستوى المجموعة.",
     "audio": "audio/S12-02.mp3",
     "dur": 5.2,
     "off": 374.88,
     "rect": [
      0.75,
      56.222,
      88.417,
      4.778
     ]
    },
    {
     "id": "S12.03",
     "kind": "point",
     "label": "Two main components",
     "text": "وعنده مكوّنين رئيسيين.",
     "audio": "audio/S12-03.mp3",
     "dur": 2.56,
     "off": 380.08,
     "rect": [
      0.75,
      63.556,
      41.5,
      4.777
     ]
    },
    {
     "id": "S12.04",
     "kind": "point",
     "label": "Application manager",
     "text": "الأول الأبليكيشن مانجر.",
     "audio": "audio/S12-04.mp3",
     "dur": 2.6,
     "off": 382.64,
     "rect": [
      5.833,
      70.889,
      30.084,
      4.778
     ]
    },
    {
     "id": "S12.05",
     "kind": "point",
     "label": "Scheduler",
     "text": "والتاني المجدوِل.",
     "audio": "audio/S12-05.mp3",
     "dur": 2.24,
     "off": 385.24,
     "rect": [
      5.583,
      78.222,
      16.917,
      4.0
     ]
    }
   ]
  },
  {
   "page": 14,
   "srcPage": 13,
   "title": "Resource Manager Duties",
   "label": "Resource Manager Duties",
   "note": "",
   "rail": "Resource Manager Duties",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "Resource Manager Duties",
     "text": "إيه مسؤوليات إدارة الموارد في يارن؟",
     "audio": "audio/S13-00.mp3",
     "dur": 3.32,
     "off": 387.48,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S13.01",
     "kind": "point",
     "label": "Long-running daemon",
     "text": "نركّز على الريسورس مانجر كخدمة مستمرة.",
     "audio": "audio/S13-01.mp3",
     "dur": 3.44,
     "off": 390.8,
     "rect": [
      0.583,
      19.444,
      56.584,
      4.889
     ]
    },
    {
     "id": "S13.02",
     "kind": "point",
     "label": "Master node",
     "text": "بيشتغل على العُقدة الرئيسية.",
     "audio": "audio/S13-02.mp3",
     "dur": 2.68,
     "off": 394.24,
     "rect": [
      0.75,
      26.889,
      31.417,
      4.0
     ]
    },
    {
     "id": "S13.03",
     "kind": "point",
     "label": "Tracking resources",
     "text": "بيتابع الموارد المتاحة على كل عُقدة، فبيبقى عنده صورة عن المجموعة كلها.",
     "audio": "audio/S13-03.mp3",
     "dur": 5.96,
     "off": 396.92,
     "rect": [
      0.75,
      34.111,
      93.167,
      11.445
     ]
    },
    {
     "id": "S13.04",
     "kind": "point",
     "label": "Health monitoring",
     "text": "بيراقب حالة العُقد وبيتولّى نقل الشغل لو عُقدة تعطّلت.",
     "audio": "audio/S13-04.mp3",
     "dur": 4.52,
     "off": 402.88,
     "rect": [
      0.75,
      48.778,
      94.167,
      12.222
     ]
    },
    {
     "id": "S13.05",
     "kind": "point",
     "label": "Allocating resources",
     "text": "بيستقبل طلبات من الأبليكيشن ماستر وبيخصّص الموارد اللازمة لتشغيل التطبيق.",
     "audio": "audio/S13-05.mp3",
     "dur": 6.0,
     "off": 407.4,
     "rect": [
      0.75,
      63.444,
      96.75,
      12.223
     ]
    },
    {
     "id": "S13.06",
     "kind": "point",
     "label": "Scheduling jobs",
     "text": "ومن مهامه جدولة الشغل.",
     "audio": "audio/S13-06.mp3",
     "dur": 2.68,
     "off": 413.4,
     "rect": [
      0.75,
      78.222,
      22.667,
      4.778
     ]
    },
    {
     "id": "S13.07",
     "kind": "point",
     "label": "Managing application masters",
     "text": "وإدارة الأبليكيشن ماستر.",
     "audio": "audio/S13-07.mp3",
     "dur": 2.56,
     "off": 416.08,
     "rect": [
      0.75,
      85.556,
      44.167,
      4.777
     ]
    }
   ]
  },
  {
   "page": 15,
   "srcPage": 14,
   "title": "Application Manager",
   "label": "Application Manager",
   "note": "",
   "rail": "Application Manager",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "Application Manager",
     "text": "نشوف مين بيستقبل التطبيقات في يارن.",
     "audio": "audio/S14-00.mp3",
     "dur": 2.72,
     "off": 418.64,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S14.01",
     "kind": "point",
     "label": "Application manager",
     "text": "ده دور الأبليكيشن مانجر جوه الريسورس مانجر.",
     "audio": "audio/S14-01.mp3",
     "dur": 3.72,
     "off": 421.36,
     "rect": [
      0.583,
      15.0,
      57.0,
      4.889
     ]
    },
    {
     "id": "S14.02",
     "kind": "point",
     "label": "First container",
     "text": "بيقبل التطبيق وبيتفاوض على أول كونتينر لتشغيل الأبليكيشن ماستر، وبيعيد تشغيل الكونتينر لو حصل فشل.",
     "audio": "audio/S14-02.mp3",
     "dur": 8.28,
     "off": 425.08,
     "rect": [
      0.75,
      22.444,
      98.5,
      18.889
     ]
    },
    {
     "id": "S14.03",
     "kind": "point",
     "label": "Admission checks",
     "text": "إيه الفحوص اللي بيعملها؟",
     "audio": "audio/S14-03.mp3",
     "dur": 2.04,
     "off": 433.36,
     "rect": [
      0.75,
      44.444,
      38.417,
      3.445
     ]
    },
    {
     "id": "S14.04",
     "kind": "point",
     "label": "Validating specifications",
     "text": "أولًا بيتأكد إن مواصفات التطبيق سليمة.",
     "audio": "audio/S14-04.mp3",
     "dur": 4.04,
     "off": 435.4,
     "rect": [
      5.833,
      47.889,
      78.167,
      8.111
     ]
    },
    {
     "id": "S14.05",
     "kind": "point",
     "label": "Checking resources",
     "text": "تانيًا بيرفض الطلب لو مفيش عُقدة عندها موارد كفاية تشغّل الأبليكيشن ماستر نفسه.",
     "audio": "audio/S14-05.mp3",
     "dur": 6.84,
     "off": 439.44,
     "rect": [
      5.583,
      59.111,
      93.0,
      19.445
     ]
    },
    {
     "id": "S14.06",
     "kind": "point",
     "label": "Duplicate IDs",
     "text": "تالتًا بيتأكد إن مفيش تطبيق اتقدّم قبل كده بنفس المعرّف.",
     "audio": "audio/S14-06.mp3",
     "dur": 5.28,
     "off": 446.28,
     "rect": [
      5.583,
      81.111,
      87.0,
      12.111
     ]
    },
    {
     "id": "S14.07",
     "kind": "point",
     "label": "Forwarding to scheduler",
     "text": "ورابعًا بيبعت التطبيق للمجدوِل.",
     "audio": "audio/S14-07.mp3",
     "dur": 3.64,
     "off": 451.56,
     "rect": [
      5.5,
      95.778,
      55.333,
      4.222
     ]
    }
   ]
  },
  {
   "page": 16,
   "srcPage": 15,
   "title": "Completed Applications",
   "label": "Completed Applications",
   "note": "",
   "rail": "Completed Applications",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "Completed Applications",
     "text": "إيه اللي بيحصل بعد ما التطبيق يخلص؟",
     "audio": "audio/S15-00.mp3",
     "dur": 2.8,
     "off": 455.2,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S15.01",
     "kind": "point",
     "label": "Application manager",
     "text": "لسه بنتكلم عن الأبليكيشن مانجر في يارن.",
     "audio": "audio/S15-01.mp3",
     "dur": 3.44,
     "off": 458.0,
     "rect": [
      0.583,
      15.0,
      57.0,
      4.889
     ]
    },
    {
     "id": "S15.02",
     "kind": "point",
     "label": "Completion tasks",
     "text": "فيه مهمتين كمان ضمن مسؤولياته.",
     "audio": "audio/S15-02.mp3",
     "dur": 2.84,
     "off": 461.44,
     "rect": [
      0.75,
      22.444,
      38.417,
      4.778
     ]
    },
    {
     "id": "S15.03",
     "kind": "point",
     "label": "Logging a summary",
     "text": "خامسًا بيكتب ملخّص للتطبيق في سجل الخدمة بعد انتهاء التشغيل.",
     "audio": "audio/S15-03.mp3",
     "dur": 5.52,
     "off": 464.28,
     "rect": [
      5.583,
      29.778,
      88.0,
      11.555
     ]
    },
    {
     "id": "S15.04",
     "kind": "point",
     "label": "Keeping application history",
     "text": "وسادسًا بيحتفظ بمعلومات التطبيقات المنتهية في الكاش لفترة عشان يقدر يرد على طلبات المستخدمين بخصوصها.",
     "audio": "audio/S15-04.mp3",
     "dur": 8.6,
     "off": 469.8,
     "rect": [
      5.583,
      44.444,
      93.417,
      12.112
     ]
    }
   ]
  },
  {
   "page": 17,
   "srcPage": 16,
   "title": "YARN Scheduler",
   "label": "YARN Scheduler",
   "note": "",
   "rail": "YARN Scheduler",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "YARN Scheduler",
     "text": "مين بيقرّر الموارد تروح لمين؟",
     "audio": "audio/S16-00.mp3",
     "dur": 2.68,
     "off": 478.4,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S16.01",
     "kind": "point",
     "label": "Scheduler",
     "text": "ده دور المجدوِل في الريسورس مانجر.",
     "audio": "audio/S16-01.mp3",
     "dur": 2.92,
     "off": 481.08,
     "rect": [
      0.583,
      15.111,
      42.084,
      4.778
     ]
    },
    {
     "id": "S16.02",
     "kind": "point",
     "label": "Scheduling policies",
     "text": "بيوزّع الموارد المتاحة بين التطبيقات المقدّمة حسب سياسة محدّدة، وبيقدر يراعي السعة والعدالة واتفاقيات مستوى الخدمة.",
     "audio": "audio/S16-02.mp3",
     "dur": 9.56,
     "off": 484.0,
     "rect": [
      0.75,
      22.444,
      96.167,
      26.778
     ]
    },
    {
     "id": "S16.03",
     "kind": "point",
     "label": "Resource requirements",
     "text": "وبيعتمد في قراراته على احتياجات كل تطبيق من الموارد.",
     "audio": "audio/S16-03.mp3",
     "dur": 4.76,
     "off": 493.56,
     "rect": [
      0.75,
      51.778,
      98.417,
      12.111
     ]
    },
    {
     "id": "S16.04",
     "kind": "point",
     "label": "Three choices",
     "text": "يارن بتعرض تلات سياسات للجدولة.",
     "audio": "audio/S16-04.mp3",
     "dur": 3.36,
     "off": 498.32,
     "rect": [
      0.75,
      66.333,
      82.583,
      4.889
     ]
    },
    {
     "id": "S16.05",
     "kind": "point",
     "label": "FIFO",
     "text": "الأولى فايفو، اللي يوصل الأول يتخدم الأول.",
     "audio": "audio/S16-05.mp3",
     "dur": 4.76,
     "off": 501.68,
     "rect": [
      5.833,
      73.778,
      25.334,
      4.0
     ]
    },
    {
     "id": "S16.06",
     "kind": "point",
     "label": "Capacity",
     "text": "التانية الجدولة حسب السعة.",
     "audio": "audio/S16-06.mp3",
     "dur": 3.0,
     "off": 506.44,
     "rect": [
      5.583,
      81.111,
      29.75,
      4.778
     ]
    },
    {
     "id": "S16.07",
     "kind": "point",
     "label": "Fair",
     "text": "والتالتة الجدولة العادلة.",
     "audio": "audio/S16-07.mp3",
     "dur": 2.76,
     "off": 509.44,
     "rect": [
      5.583,
      88.444,
      23.834,
      4.0
     ]
    }
   ]
  },
  {
   "page": 18,
   "srcPage": 17,
   "title": "FIFO, Capacity and Fair",
   "label": "FIFO, Capacity and Fair",
   "note": "",
   "rail": "FIFO, Capacity and Fair",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "FIFO, Capacity and Fair",
     "text": "إيه الفرق بين سياسات جدولة يارن؟",
     "audio": "audio/S17-00.mp3",
     "dur": 3.0,
     "off": 512.2,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S17.01",
     "kind": "point",
     "label": "Scheduler",
     "text": "خلّينا نقارن اختيارات المجدوِل.",
     "audio": "audio/S17-01.mp3",
     "dur": 2.72,
     "off": 515.2,
     "rect": [
      0.583,
      15.111,
      42.084,
      4.778
     ]
    },
    {
     "id": "S17.02",
     "kind": "point",
     "label": "FIFO queue",
     "text": "فايفو بتخدم الطلبات بترتيب وصولها. دي طريقة بسيطة تناسب المجموعات الصغيرة والشغل البسيط.",
     "audio": "audio/S17-02.mp3",
     "dur": 7.64,
     "off": 517.92,
     "rect": [
      5.75,
      22.333,
      93.5,
      18.778
     ]
    },
    {
     "id": "S17.03",
     "kind": "point",
     "label": "Reserved queue capacity",
     "text": "كاباسيتي بتقسّم الموارد على طوابير، لكل طابور حصة محجوزة، ويقدر يستخدم الفائض من غيره. ده مناسب لبيئات كبيرة فيها مستخدمين كتير.",
     "audio": "audio/S17-03.mp3",
     "dur": 11.84,
     "off": 525.56,
     "rect": [
      5.75,
      44.333,
      93.5,
      26.889
     ]
    },
    {
     "id": "S17.04",
     "kind": "point",
     "label": "Fair distribution",
     "text": "فير بتحاول توازن توزيع الموارد بين الشغل المقبول من غير حصة ثابتة محجوزة. بتنفع لما الأحجام والاحتياجات تختلف.",
     "audio": "audio/S17-04.mp3",
     "dur": 9.76,
     "off": 537.4,
     "rect": [
      5.75,
      73.667,
      91.5,
      26.333
     ]
    }
   ]
  },
  {
   "page": 19,
   "srcPage": 18,
   "title": "Node Manager",
   "label": "Node Manager",
   "note": "",
   "rail": "Node Manager",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "Node Manager",
     "text": "ننقل تركيزنا في معمارية يارن للعُقدة نفسها.",
     "audio": "audio/S18-00.mp3",
     "dur": 4.2,
     "off": 547.16,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S18.01",
     "kind": "point",
     "label": "NodeManager components",
     "text": "الرسم بيربط النود مانجر بحاجتين.",
     "audio": "audio/S18-01.mp3",
     "dur": 3.12,
     "off": 551.36,
     "rect": [
      0.5,
      15.111,
      46.333,
      4.778
     ]
    },
    {
     "id": "S18.02",
     "kind": "point",
     "label": "Containers",
     "text": "الكونتينرز اللي بتشغّل العمليات.",
     "audio": "audio/S18-02.mp3",
     "dur": 2.8,
     "off": 554.48,
     "rect": [
      5.667,
      22.333,
      20.25,
      4.778
     ]
    },
    {
     "id": "S18.03",
     "kind": "point",
     "label": "Application master",
     "text": "والأبليكيشن ماستر المسؤول عن التطبيق.",
     "audio": "audio/S18-03.mp3",
     "dur": 3.48,
     "off": 557.28,
     "rect": [
      5.5,
      29.667,
      31.0,
      4.889
     ]
    },
    {
     "id": "S18.04",
     "kind": "point",
     "label": "Location",
     "text": "النود مانجر بيشتغل على الداتا نود.",
     "audio": "audio/S18-04.mp3",
     "dur": 2.96,
     "off": 560.76,
     "rect": [
      5.75,
      37.111,
      33.833,
      4.0
     ]
    },
    {
     "id": "S18.05",
     "kind": "point",
     "label": "Worker agent",
     "text": "وهو وكيل يارن على كل عُقدة حوسبة، بيتابع الجهاز ده تحديدًا.",
     "audio": "audio/S18-05.mp3",
     "dur": 4.6,
     "off": 563.72,
     "rect": [
      5.75,
      44.444,
      87.25,
      12.112
     ]
    },
    {
     "id": "S18.06",
     "kind": "point",
     "label": "Registration and heartbeats",
     "text": "أول ما يبدأ بيسجّل عند الريسورس مانجر، وبعدها بيبعت إشارات دورية بحالته وبيستنى التعليمات.",
     "audio": "audio/S18-06.mp3",
     "dur": 7.28,
     "off": 568.32,
     "rect": [
      5.75,
      59.111,
      91.5,
      11.333
     ]
    },
    {
     "id": "S18.07",
     "kind": "point",
     "label": "Container management",
     "text": "مهمته الرئيسية إنه يدير الكونتينرز اللي الريسورس مانجر خصّصها للتطبيقات على الجهاز ده.",
     "audio": "audio/S18-07.mp3",
     "dur": 6.6,
     "off": 575.6,
     "rect": [
      5.75,
      73.778,
      93.083,
      12.111
     ]
    }
   ]
  },
  {
   "page": 20,
   "srcPage": 19,
   "title": "Node Manager Duties",
   "label": "Node Manager Duties",
   "note": "",
   "rail": "Node Manager Duties",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "Node Manager Duties",
     "text": "إزاي يارن بتتابع التنفيذ على كل عُقدة؟",
     "audio": "audio/S19-00.mp3",
     "dur": 3.52,
     "off": 582.2,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S19.01",
     "kind": "point",
     "label": "NodeManager duties",
     "text": "هنراجع مسؤوليات النود مانجر.",
     "audio": "audio/S19-01.mp3",
     "dur": 2.84,
     "off": 585.72,
     "rect": [
      0.5,
      14.0,
      41.417,
      4.778
     ]
    },
    {
     "id": "S19.02",
     "kind": "point",
     "label": "Node health reports",
     "text": "بيعرّف نفسه لمدير الموارد وبيبعت إشارات دورية بحالة العُقدة والذاكرة والأنوية الافتراضية. ولو فيه عطل بيبلّغ عنه عشان الموارد تتخصّص على عُقد سليمة.",
     "audio": "audio/S19-02.mp3",
     "dur": 12.56,
     "off": 588.56,
     "rect": [
      0.75,
      21.333,
      97.167,
      34.111
     ]
    },
    {
     "id": "S19.03",
     "kind": "point",
     "label": "Launching containers",
     "text": "بينفّذ تعليمات مدير الموارد، فيشغّل الكونتينرز ويجهّز بيئة كل واحدة بحدود الموارد المطلوبة.",
     "audio": "audio/S19-03.mp3",
     "dur": 8.12,
     "off": 601.12,
     "rect": [
      0.75,
      57.889,
      86.833,
      19.555
     ]
    },
    {
     "id": "S19.04",
     "kind": "point",
     "label": "Container lifecycle",
     "text": "بيدير دورة حياة الكونتينر واعتماداته وفترات حجز الموارد واستهلاكه والسجلات.",
     "audio": "audio/S19-04.mp3",
     "dur": 7.28,
     "off": 609.24,
     "rect": [
      0.75,
      79.889,
      91.667,
      12.222
     ]
    },
    {
     "id": "S19.05",
     "kind": "point",
     "label": "Container logs",
     "text": "وكمان بيحتفظ بسجلات الكونتينرز وبيرفعها.",
     "audio": "audio/S19-05.mp3",
     "dur": 4.04,
     "off": 616.52,
     "rect": [
      0.75,
      94.667,
      91.0,
      4.777
     ]
    }
   ]
  },
  {
   "page": 21,
   "srcPage": 20,
   "title": "Containers",
   "label": "Containers",
   "note": "",
   "rail": "Containers",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "Containers",
     "text": "إيه أصغر وحدة بنخصّص لها موارد للتنفيذ هنا؟",
     "audio": "audio/S20-00.mp3",
     "dur": 4.28,
     "off": 620.56,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S20.01",
     "kind": "point",
     "label": "NodeManager and containers",
     "text": "هنشوف الكونتينر اللي بيديره النود مانجر.",
     "audio": "audio/S20-01.mp3",
     "dur": 3.16,
     "off": 624.84,
     "rect": [
      0.5,
      14.0,
      37.167,
      4.778
     ]
    },
    {
     "id": "S20.02",
     "kind": "point",
     "label": "Resources on one node",
     "text": "الكونتينر مجموعة موارد على جهاز واحد، زي الرام وأنوية المعالج ومساحة القرص.",
     "audio": "audio/S20-02.mp3",
     "dur": 7.4,
     "off": 628.0,
     "rect": [
      0.75,
      21.222,
      96.583,
      12.222
     ]
    },
    {
     "id": "S20.03",
     "kind": "point",
     "label": "Multiple containers",
     "text": "عُقدة واحدة ممكن تشغّل أكتر من كونتينر.",
     "audio": "audio/S20-03.mp3",
     "dur": 3.92,
     "off": 635.4,
     "rect": [
      0.75,
      36.0,
      65.833,
      4.778
     ]
    },
    {
     "id": "S20.04",
     "kind": "point",
     "label": "Minimum capacity",
     "text": "بنعتبر العُقدة مجموعة كونتينرز، لكل واحدة حد أدنى من المعالج والذاكرة، زي خمسمية واتناشر ميجابايت أو جيجابايت.",
     "audio": "audio/S20-04.mp3",
     "dur": 10.36,
     "off": 639.32,
     "rect": [
      0.75,
      43.333,
      94.667,
      12.111
     ]
    },
    {
     "id": "S20.05",
     "kind": "point",
     "label": "Process limits",
     "text": "الكونتينر بيشغّل عملية تخص تطبيق معيّن جوه الحدود دي.",
     "audio": "audio/S20-05.mp3",
     "dur": 4.8,
     "off": 649.68,
     "rect": [
      0.75,
      58.0,
      95.667,
      12.111
     ]
    },
    {
     "id": "S20.06",
     "kind": "example",
     "label": "Example tasks",
     "text": "ممكن ننفّذ فيها شغل ماب ريديوس أو مهام سبارك.",
     "audio": "audio/S20-06.mp3",
     "dur": 4.64,
     "off": 654.48,
     "rect": [
      0.75,
      72.667,
      86.167,
      12.111
     ]
    },
    {
     "id": "S20.07",
     "kind": "point",
     "label": "Allocation by requirements",
     "text": "مدير الموارد بيخصّص الكونتينرز حسب احتياجات التطبيق.",
     "audio": "audio/S20-07.mp3",
     "dur": 4.48,
     "off": 659.12,
     "rect": [
      0.75,
      87.333,
      83.0,
      4.778
     ]
    },
    {
     "id": "S20.08",
     "kind": "point",
     "label": "Containers per application",
     "text": "والتطبيق ممكن يشتغل في واحدة أو أكتر.",
     "audio": "audio/S20-08.mp3",
     "dur": 3.4,
     "off": 663.6,
     "rect": [
      0.75,
      94.667,
      59.167,
      4.777
     ]
    }
   ]
  },
  {
   "page": 22,
   "srcPage": 21,
   "title": "Application Master Requests",
   "label": "Application Master Requests",
   "note": "",
   "rail": "Application Master Requests",
   "image": "slides/slide-022.webp",
   "plate": "slides/plate-022.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "Application Master Requests",
     "text": "مين بينظّم مهام التطبيق في يارن؟",
     "audio": "audio/S21-00.mp3",
     "dur": 3.4,
     "off": 667.0,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S21.01",
     "kind": "point",
     "label": "Application master",
     "text": "هنا دور الأبليكيشن ماستر مع النود مانجر.",
     "audio": "audio/S21-01.mp3",
     "dur": 3.32,
     "off": 670.4,
     "rect": [
      0.5,
      15.0,
      49.0,
      4.889
     ]
    },
    {
     "id": "S21.02",
     "kind": "point",
     "label": "Monitoring execution",
     "text": "بيدير تنفيذ المهام جوه الكونتينرز، ويراقب تقدّمها ويتعامل مع فشل مهمة أو إعادة توزيعها.",
     "audio": "audio/S21-02.mp3",
     "dur": 7.8,
     "off": 673.72,
     "rect": [
      0.75,
      22.444,
      95.583,
      19.445
     ]
    },
    {
     "id": "S21.03",
     "kind": "point",
     "label": "Container zero",
     "text": "التطبيق بيبدأ بالأبليكيشن ماستر في أول كونتينر، اللي غالبًا بنسمّيها كونتينر صفر.",
     "audio": "audio/S21-03.mp3",
     "dur": 6.92,
     "off": 681.52,
     "rect": [
      0.75,
      44.444,
      88.667,
      11.889
     ]
    },
    {
     "id": "S21.04",
     "kind": "point",
     "label": "Negotiating via RPC",
     "text": "بعد التشغيل بيتفاوض مع مدير الموارد على كونتينرز إضافية من خلال استدعاءات آر بي سي على الشبكة.",
     "audio": "audio/S21-04.mp3",
     "dur": 7.08,
     "off": 688.44,
     "rect": [
      0.75,
      59.111,
      95.417,
      19.333
     ]
    },
    {
     "id": "S21.05",
     "kind": "example",
     "label": "Dynamic requests and releases",
     "text": "الطلب والتسليم بيحصلوا وقت التشغيل، فمثلًا جوب ماب ريديوس ممكن تطلب كونتينرز للمابر وتحرّرها لما المهام تخلص.",
     "audio": "audio/S21-05.mp3",
     "dur": 9.68,
     "off": 695.52,
     "rect": [
      0.75,
      81.111,
      98.083,
      18.889
     ]
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 22,
   "title": "Application Coordination",
   "label": "Application Coordination",
   "note": "",
   "rail": "Application Coordination",
   "image": "slides/slide-023.webp",
   "plate": "slides/plate-023.webp",
   "segments": [
    {
     "id": "S22.00",
     "kind": "title",
     "label": "Application Coordination",
     "text": "إزاي بيتم التنسيق جوه المجموعة؟",
     "audio": "audio/S22-00.mp3",
     "dur": 2.88,
     "off": 705.2,
     "rect": [
      30.667,
      6.222,
      38.416,
      5.778
     ]
    },
    {
     "id": "S22.01",
     "kind": "point",
     "label": "Application master",
     "text": "نركّز على الأبليكيشن ماستر.",
     "audio": "audio/S22-01.mp3",
     "dur": 2.96,
     "off": 708.08,
     "rect": [
      0.5,
      17.0,
      49.0,
      4.667
     ]
    },
    {
     "id": "S22.02",
     "kind": "point",
     "label": "Coordinating execution",
     "text": "ده عملية بتشتغل في كونتينر صفر وبتنسّق تنفيذ التطبيق كله.",
     "audio": "audio/S22-02.mp3",
     "dur": 5.44,
     "off": 711.04,
     "rect": [
      0.75,
      24.333,
      90.833,
      12.111
     ]
    },
    {
     "id": "S22.03",
     "kind": "point",
     "label": "One per application",
     "text": "كل تطبيق ليه أبليكيشن ماستر خاص بيه. بيتفاوض مع مدير الموارد على الكونتينرز، وبيتعاون مع مديري العُقد لتشغيل المهام ومتابعتها.",
     "audio": "audio/S22-03.mp3",
     "dur": 10.64,
     "off": 716.48,
     "rect": [
      0.75,
      39.111,
      94.583,
      26.0
     ]
    },
    {
     "id": "S22.04",
     "kind": "point",
     "label": "Health and demand updates",
     "text": "وبيبعت إشارات دورية لمدير الموارد عشان يؤكّد إنه شغّال ويحدّث طلباته للموارد.",
     "audio": "audio/S22-04.mp3",
     "dur": 6.72,
     "off": 727.12,
     "rect": [
      0.75,
      68.444,
      93.167,
      12.112
     ]
    }
   ]
  },
  {
   "page": 24,
   "srcPage": 23,
   "title": "Application Lifecycle",
   "label": "Application Lifecycle",
   "note": "",
   "rail": "Application Lifecycle",
   "image": "slides/slide-024.webp",
   "plate": "slides/plate-024.webp",
   "segments": [
    {
     "id": "S23.00",
     "kind": "title",
     "label": "Application Lifecycle",
     "text": "نمشي مع الأسهم ونتابع تشغيل تطبيق في يارن.",
     "audio": "audio/S23-00.mp3",
     "dur": 4.16,
     "off": 733.84,
     "rect": [
      20.333,
      4.667,
      59.334,
      6.666
     ]
    },
    {
     "id": "S23.01",
     "kind": "point",
     "label": "Submitting the application",
     "text": "أول خطوة إن العميل بيقدّم التطبيق للريسورس مانجر على العُقدة المسؤولة.",
     "audio": "audio/S23-01.mp3",
     "dur": 5.76,
     "off": 738.0,
     "rect": [
      6.25,
      11.667,
      61.5,
      18.333
     ]
    },
    {
     "id": "S23.02",
     "kind": "point",
     "label": "Starting a container",
     "text": "مدير الموارد بيطلب من نود مانجر يبدأ أول كونتينر.",
     "audio": "audio/S23-02.mp3",
     "dur": 4.32,
     "off": 743.76,
     "rect": [
      26.5,
      30.0,
      28.0,
      22.333
     ]
    },
    {
     "id": "S23.03",
     "kind": "point",
     "label": "Launching the application",
     "text": "النود مانجر بيشغّل عملية التطبيق جوه الكونتينر.",
     "audio": "audio/S23-03.mp3",
     "dur": 4.36,
     "off": 748.08,
     "rect": [
      26.5,
      52.333,
      28.0,
      25.667
     ]
    },
    {
     "id": "S23.04",
     "kind": "point",
     "label": "Resource negotiation",
     "text": "الإشارات الدورية بتسمح بالتواصل مع مدير الموارد لتخصيص موارد إضافية.",
     "audio": "audio/S23-04.mp3",
     "dur": 6.6,
     "off": 752.44,
     "rect": [
      54.5,
      30.0,
      39.5,
      25.667
     ]
    },
    {
     "id": "S23.05",
     "kind": "point",
     "label": "Additional container",
     "text": "بيتوجّه طلب لعُقدة تانية عشان تبدأ كونتينر.",
     "audio": "audio/S23-05.mp3",
     "dur": 3.96,
     "off": 759.04,
     "rect": [
      54.5,
      56.0,
      40.25,
      14.667
     ]
    },
    {
     "id": "S23.06",
     "kind": "point",
     "label": "Second node launch",
     "text": "والنود مانجر هناك بيشغّل عملية التطبيق جوه الكونتينر الجديدة.",
     "audio": "audio/S23-06.mp3",
     "dur": 4.84,
     "off": 763.0,
     "rect": [
      66.75,
      70.667,
      28.0,
      28.333
     ]
    }
   ]
  },
  {
   "page": 25,
   "srcPage": 24,
   "title": "Cluster Mode",
   "label": "Cluster Mode",
   "note": "",
   "rail": "Cluster Mode",
   "image": "slides/slide-025.webp",
   "plate": "slides/plate-025.webp",
   "segments": [
    {
     "id": "S24.00",
     "kind": "title",
     "label": "Cluster Mode",
     "text": "نشوف تقديم الجوب في وضع التشغيل على المجموعة.",
     "audio": "audio/S24-00.mp3",
     "dur": 4.04,
     "off": 767.84,
     "rect": [
      20.333,
      4.667,
      59.334,
      6.889
     ]
    },
    {
     "id": "S24.01",
     "kind": "point",
     "label": "Cluster submission",
     "text": "الخطوة الأولى إن العميل يقدّم الجوب لمدير موارد يارن.",
     "audio": "audio/S24-01.mp3",
     "dur": 4.48,
     "off": 771.88,
     "rect": [
      0.25,
      12.0,
      28.75,
      26.0
     ]
    },
    {
     "id": "S24.02",
     "kind": "point",
     "label": "Client request",
     "text": "الكمبيوتر على الشمال هو العميل، والسهم بيوضّح اتجاه إرسال الطلب.",
     "audio": "audio/S24-02.mp3",
     "dur": 5.72,
     "off": 776.36,
     "rect": [
      0.75,
      39.0,
      28.25,
      29.0
     ]
    },
    {
     "id": "S24.03",
     "kind": "point",
     "label": "Master nodes",
     "text": "في النص عندنا النيم نود، وتحتها الريسورس مانجر ومعاه المجدوِل.",
     "audio": "audio/S24-03.mp3",
     "dur": 5.56,
     "off": 782.08,
     "rect": [
      29.0,
      23.0,
      23.0,
      50.667
     ]
    },
    {
     "id": "S24.04",
     "kind": "point",
     "label": "Three worker nodes",
     "text": "على اليمين تلات عُقد عاملة متوصلة بالمجموعة، على كل واحدة نود مانجر وداتا نود.",
     "audio": "audio/S24-04.mp3",
     "dur": 7.0,
     "off": 787.64,
     "rect": [
      52.0,
      17.667,
      45.0,
      70.333
     ]
    },
    {
     "id": "S24.05",
     "kind": "note",
     "label": "Diagram legend",
     "text": "المفتاح تحت بيميّز شكل العُقدة العاملة والرئيسية وجهاز العميل.",
     "audio": "audio/S24-05.mp3",
     "dur": 5.68,
     "off": 794.64,
     "rect": [
      0,
      74.0,
      41.5,
      14.0
     ]
    }
   ]
  },
  {
   "page": 26,
   "srcPage": 25,
   "title": "Spark Submission",
   "label": "Spark Submission",
   "note": "",
   "rail": "Spark Submission",
   "image": "slides/slide-026.webp",
   "plate": "slides/plate-026.webp",
   "segments": [
    {
     "id": "S25.00",
     "kind": "title",
     "label": "Spark Submission",
     "text": "نتابع بداية تشغيل سبارك على يارن.",
     "audio": "audio/S25-00.mp3",
     "dur": 3.12,
     "off": 800.32,
     "rect": [
      20.333,
      4.667,
      59.334,
      6.889
     ]
    },
    {
     "id": "S25.01",
     "kind": "point",
     "label": "Submitting with spark-submit",
     "text": "أول خطوة، العميل بيقدّم الجوب بأمر سبارك سابميت لمدير الموارد.",
     "audio": "audio/S25-01.mp3",
     "dur": 6.28,
     "off": 803.44,
     "rect": [
      0.75,
      21.778,
      96.5,
      12.222
     ]
    },
    {
     "id": "S25.02",
     "kind": "point",
     "label": "Scheduler queue",
     "text": "تاني خطوة، الجوب بتدخل طابور المجدوِل عند مدير الموارد وبتستنى دورها.",
     "audio": "audio/S25-02.mp3",
     "dur": 6.0,
     "off": 809.72,
     "rect": [
      0.75,
      36.889,
      96.333,
      11.0
     ]
    },
    {
     "id": "S25.03",
     "kind": "point",
     "label": "Finding a NodeManager",
     "text": "تالت خطوة، لما ييجي دورها بيدوّر على نود مانجر يقدر يشغّل كونتينر للأبليكيشن ماستر.",
     "audio": "audio/S25-03.mp3",
     "dur": 7.84,
     "off": 815.72,
     "rect": [
      0.75,
      51.111,
      94.0,
      19.556
     ]
    },
    {
     "id": "S25.04",
     "kind": "point",
     "label": "Starting the driver",
     "text": "رابع خطوة، الأبليكيشن ماستر بيشغّل الدرايفر، نقطة البداية اللي بتنشئ سبارك سيشن أو سبارك كونتكست.",
     "audio": "audio/S25-04.mp3",
     "dur": 8.52,
     "off": 823.56,
     "rect": [
      0.75,
      73.111,
      91.833,
      12.222
     ]
    }
   ]
  },
  {
   "page": 27,
   "srcPage": 26,
   "title": "Executors and Results",
   "label": "Executors and Results",
   "note": "",
   "rail": "Executors and Results",
   "image": "slides/slide-027.webp",
   "plate": "slides/plate-027.webp",
   "segments": [
    {
     "id": "S26.00",
     "kind": "title",
     "label": "Executors and Results",
     "text": "بعد تشغيل التطبيق، إزاي بنوزّع الشغل ونرجّع النتايج؟",
     "audio": "audio/S26-00.mp3",
     "dur": 5.0,
     "off": 832.08,
     "rect": [
      20.333,
      4.667,
      59.334,
      6.889
     ]
    },
    {
     "id": "S26.01",
     "kind": "point",
     "label": "Executor requirements",
     "text": "في الخطوة الخامسة، سبارك بيحسب احتياجات المعالج والذاكرة وعدد الإكسيكيوتورز، والأبليكيشن ماستر بيطلب تشغيلهم من مدير الموارد.",
     "audio": "audio/S26-01.mp3",
     "dur": 9.64,
     "off": 837.08,
     "rect": [
      0.75,
      21.778,
      93.083,
      19.555
     ]
    },
    {
     "id": "S26.02",
     "kind": "point",
     "label": "Finding HDFS blocks",
     "text": "وكمان بيتواصل مع النيم نود ببروتوكول إتش دي إف إس عشان يعرف أماكن بلوكات الملف.",
     "audio": "audio/S26-02.mp3",
     "dur": 7.44,
     "off": 846.72,
     "rect": [
      5.5,
      43.889,
      89.833,
      12.111
     ]
    },
    {
     "id": "S26.03",
     "kind": "point",
     "label": "Assigning tasks",
     "text": "في الخطوة السادسة، الدرايفر بيوزّع المهام على كونتينرز التنفيذ وبيتابع حالتها.",
     "audio": "audio/S26-03.mp3",
     "dur": 6.08,
     "off": 854.16,
     "rect": [
      0.75,
      58.444,
      93.0,
      12.223
     ]
    },
    {
     "id": "S26.04",
     "kind": "point",
     "label": "Returning the results",
     "text": "وفي السابعة الكونتينرز بتنفّذ المهام وترجّع النتايج للدرايفر، وهو بيجمّعها ويطلّع النتيجة النهائية.",
     "audio": "audio/S26-04.mp3",
     "dur": 8.36,
     "off": 860.24,
     "rect": [
      0.75,
      73.111,
      98.417,
      19.556
     ]
    }
   ]
  },
  {
   "page": 28,
   "srcPage": 27,
   "title": "YARN Benefits",
   "label": "YARN Benefits",
   "note": "",
   "rail": "YARN Benefits",
   "image": "slides/slide-028.webp",
   "plate": "slides/plate-028.webp",
   "segments": [
    {
     "id": "S27.00",
     "kind": "title",
     "label": "YARN Benefits",
     "text": "إيه اللي بنكسبه من يارن؟",
     "audio": "audio/S27-00.mp3",
     "dur": 2.44,
     "off": 868.6,
     "rect": [
      34.833,
      4.667,
      30.167,
      5.777
     ]
    },
    {
     "id": "S27.01",
     "kind": "point",
     "label": "Centralized management",
     "text": "إدارة مركزية بتخصّص الموارد بشكل متغيّر لتطبيقات وأُطر مختلفة شغّالة على نفس مجموعة هادوب.",
     "audio": "audio/S27-01.mp3",
     "dur": 8.88,
     "off": 871.04,
     "rect": [
      0.75,
      17.222,
      92.25,
      26.111
     ]
    },
    {
     "id": "S27.02",
     "kind": "point",
     "label": "Flexibility",
     "text": "فصل الجدولة وإدارة الموارد عن معالجة البيانات بيدّينا مرونة نشغّل أنواع مختلفة من التطبيقات مع بعض.",
     "audio": "audio/S27-02.mp3",
     "dur": 7.56,
     "off": 879.92,
     "rect": [
      0.75,
      46.556,
      91.417,
      19.555
     ]
    },
    {
     "id": "S27.03",
     "kind": "point",
     "label": "Cluster utilization",
     "text": "وكمان بنستغل الأجهزة أحسن، لأن كل تطبيق بياخد اللي محتاجه، والموارد اللي تطبيق سايبها ممكن يستفيد بيها تطبيق تاني.",
     "audio": "audio/S27-03.mp3",
     "dur": 8.76,
     "off": 887.48,
     "rect": [
      0.75,
      68.556,
      94.333,
      26.888
     ]
    }
   ]
  },
  {
   "page": 29,
   "srcPage": 28,
   "title": "Utilization and Cost",
   "label": "Utilization and Cost",
   "note": "",
   "rail": "Utilization and Cost",
   "image": "slides/slide-029.webp",
   "plate": "slides/plate-029.webp",
   "segments": [
    {
     "id": "S28.00",
     "kind": "title",
     "label": "Utilization and Cost",
     "text": "نشوف أثر يارن على الاستغلال والتكلفة ونقل البيانات.",
     "audio": "audio/S28-00.mp3",
     "dur": 4.8,
     "off": 896.24,
     "rect": [
      34.833,
      4.667,
      30.167,
      5.777
     ]
    },
    {
     "id": "S28.01",
     "kind": "point",
     "label": "Containers vs fixed slots",
     "text": "النود مانجر أعمّ من التاسك تراكر. بيعمل كونتينرز وقت الطلب، وحجم كل واحدة بيتحدّد بالذاكرة والمعالج والقرص وحركة الشبكة بدل عدد ثابت من أماكن الماب والريديُوس.",
     "audio": "audio/S28-01.mp3",
     "dur": 14.08,
     "off": 901.04,
     "rect": [
      0.75,
      17.222,
      98.333,
      34.222
     ]
    },
    {
     "id": "S28.02",
     "kind": "point",
     "label": "Cost efficiency",
     "text": "تشغيل أعباء وتطبيقات مختلفة على مجموعة هادوب واحدة بيحسّن الكفاءة ويقلّل التكلفة.",
     "audio": "audio/S28-02.mp3",
     "dur": 7.44,
     "off": 915.12,
     "rect": [
      0.75,
      53.889,
      94.833,
      19.555
     ]
    },
    {
     "id": "S28.03",
     "kind": "point",
     "label": "Less data movement",
     "text": "وكمان بيقلّل حركة البيانات لأننا مش مضطرين ننقلها بين أنظمة شغّالة على مجموعات أجهزة مختلفة.",
     "audio": "audio/S28-03.mp3",
     "dur": 7.16,
     "off": 922.56,
     "rect": [
      0.75,
      76.0,
      93.0,
      18.667
     ]
    }
   ]
  },
  {
   "page": 30,
   "srcPage": 29,
   "title": "JobTracker and TaskTracker",
   "label": "JobTracker and TaskTracker",
   "note": "",
   "rail": "JobTracker and TaskTracker",
   "image": "slides/slide-030.webp",
   "plate": "slides/plate-030.webp",
   "segments": [
    {
     "id": "S29.00",
     "kind": "title",
     "label": "JobTracker and TaskTracker",
     "text": "نقارن يارن بطريقة التنفيذ في ماب ريديوس واحد.",
     "audio": "audio/S29-00.mp3",
     "dur": 3.88,
     "off": 929.72,
     "rect": [
      22.167,
      2.889,
      47.166,
      6.889
     ]
    },
    {
     "id": "S29.01",
     "kind": "point",
     "label": "Two daemon types",
     "text": "في الإصدار الأول كان فيه خدمتين، جوب تراكر واحد، وتاسك تراكر واحد أو أكتر.",
     "audio": "audio/S29-01.mp3",
     "dur": 6.88,
     "off": 933.6,
     "rect": [
      0.75,
      13.778,
      87.083,
      12.111
     ]
    },
    {
     "id": "S29.02",
     "kind": "point",
     "label": "JobTracker",
     "text": "الجوب تراكر بينسّق كل الشغل ويجدول المهام على التاسك تراكرز.",
     "audio": "audio/S29-02.mp3",
     "dur": 5.64,
     "off": 940.48,
     "rect": [
      0.75,
      28.333,
      93.083,
      11.445
     ]
    },
    {
     "id": "S29.03",
     "kind": "point",
     "label": "TaskTracker reports",
     "text": "التاسك تراكرز بتشغّل المهام وتبلّغ بالتقدّم. الجوب تراكر بيسجّل تقدّم كل جوب ولو مهمة فشلت يقدر ينقلها لتاسك تراكر تاني.",
     "audio": "audio/S29-03.mp3",
     "dur": 10.56,
     "off": 946.12,
     "rect": [
      0.75,
      43.111,
      95.5,
      19.445
     ]
    },
    {
     "id": "S29.04",
     "kind": "point",
     "label": "Scheduling and monitoring",
     "text": "يعني الجوب تراكر بيجمع بين توزيع المهام ومتابعتها، وإعادة تشغيل البطيء أو الفاشل منها، وحفظ بيانات المتابعة زي إجماليات العدّادات.",
     "audio": "audio/S29-04.mp3",
     "dur": 11.04,
     "off": 956.68,
     "rect": [
      0.75,
      65.111,
      97.333,
      26.778
     ]
    }
   ]
  },
  {
   "page": 31,
   "srcPage": 30,
   "title": "Dividing JobTracker Duties",
   "label": "Dividing JobTracker Duties",
   "note": "",
   "rail": "Dividing JobTracker Duties",
   "image": "slides/slide-031.webp",
   "plate": "slides/plate-031.webp",
   "segments": [
    {
     "id": "S30.00",
     "kind": "title",
     "label": "Dividing JobTracker Duties",
     "text": "إزاي يارن وزّعت مسؤوليات ماب ريديوس واحد؟",
     "audio": "audio/S30-00.mp3",
     "dur": 4.36,
     "off": 967.72,
     "rect": [
      26.333,
      4.667,
      47.167,
      6.889
     ]
    },
    {
     "id": "S30.01",
     "kind": "point",
     "label": "Separate roles",
     "text": "المسؤوليات اتقسّمت بين مدير الموارد والأبليكيشن ماستر، وفيه واحد لكل جوب ماب ريديوس.",
     "audio": "audio/S30-01.mp3",
     "dur": 6.88,
     "off": 972.08,
     "rect": [
      0.75,
      15.778,
      97.583,
      12.111
     ]
    },
    {
     "id": "S30.02",
     "kind": "point",
     "label": "Job history",
     "text": "الجوب تراكر كان بيحتفظ بتاريخ الشغل المكتمل، وممكن ننقل ده لسيرفر تاريخ مستقل عشان نخفّف الحمل. يارن عندها تايم لاين سيرفر بيحتفظ بتاريخ التطبيقات.",
     "audio": "audio/S30-02.mp3",
     "dur": 12.08,
     "off": 978.96,
     "rect": [
      0.75,
      30.444,
      98.083,
      26.778
     ]
    },
    {
     "id": "S30.03",
     "kind": "point",
     "label": "NodeManager",
     "text": "والنود مانجر هو اللي بيقابل التاسك تراكر في يارن.",
     "audio": "audio/S30-03.mp3",
     "dur": 3.84,
     "off": 991.04,
     "rect": [
      0.75,
      59.778,
      74.5,
      4.778
     ]
    }
   ]
  },
  {
   "page": 32,
   "srcPage": 31,
   "title": "Component Mapping",
   "label": "Component Mapping",
   "note": "",
   "rail": "Component Mapping",
   "image": "slides/slide-032.webp",
   "plate": "slides/plate-032.webp",
   "segments": [
    {
     "id": "S31.00",
     "kind": "title",
     "label": "Component Mapping",
     "text": "نلخّص المقارنة بين النظامين.",
     "audio": "audio/S31-00.mp3",
     "dur": 2.36,
     "off": 994.88,
     "rect": [
      22.167,
      9.333,
      47.166,
      6.889
     ]
    },
    {
     "id": "S31.01",
     "kind": "point",
     "label": "Old and new components",
     "text": "على الشمال مكوّنات ماب ريديوس واحد، وعلى اليمين اللي بيقابلها في يارن.",
     "audio": "audio/S31-01.mp3",
     "dur": 6.32,
     "off": 997.24,
     "rect": [
      7.25,
      26.667,
      90.5,
      10.0
     ]
    },
    {
     "id": "S31.02",
     "kind": "point",
     "label": "JobTracker roles",
     "text": "أدوار الجوب تراكر اتوزّعت على الريسورس مانجر والأبليكيشن ماستر والتايم لاين سيرفر.",
     "audio": "audio/S31-02.mp3",
     "dur": 6.24,
     "off": 1003.56,
     "rect": [
      7.25,
      36.667,
      90.5,
      25.0
     ]
    },
    {
     "id": "S31.03",
     "kind": "point",
     "label": "TaskTracker equivalent",
     "text": "التاسك تراكر بيقابله النود مانجر.",
     "audio": "audio/S31-03.mp3",
     "dur": 3.36,
     "off": 1009.8,
     "rect": [
      7.25,
      61.667,
      90.5,
      10.0
     ]
    },
    {
     "id": "S31.04",
     "kind": "point",
     "label": "Slot equivalent",
     "text": "ومكان التنفيذ اللي كان اسمه سلوت بيقابله الكونتينر.",
     "audio": "audio/S31-04.mp3",
     "dur": 4.16,
     "off": 1013.16,
     "rect": [
      7.25,
      71.667,
      90.5,
      10.0
     ]
    }
   ]
  },
  {
   "page": 33,
   "srcPage": 33,
   "title": "إتش دي إف إس: اتعمل لمين، وحدوده إيه؟",
   "label": "إتش دي إف إس: اتعمل لمين، وحدوده إيه؟",
   "note": "",
   "rail": "إتش دي إف إس: اتعمل لمين، وحدوده إيه؟",
   "image": "slides/slide-033.webp",
   "plate": "slides/slide-033.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "إتش دي إف إس: اتعمل لمين، وحدوده إيه؟",
     "text": "خلاصة المحاضرة دي في تلات حاجات. الأولى إن إتش دي إف إس اتصمّم لملفات كبيرة وقراءة متتابعة وأجهزة عادية، مش لتحديثات عشوائية ولا لرد في عشرات المللي ثانية. والتانية إن البيانات بتتقسّم بلوكات، والبلوك بيتنسخ تلات مرات على عُقد مختلفة، والتوزيع بيحاول يفصل النسخ على راكات مختلفة. والتالتة إن الملفات الصغيرة الكتير بتضغط على النيم نود، لأن كل كائن بياخد حوالي مية وخمسين بايت في الذاكرة.",
     "audio": "audio/R1.mp3",
     "dur": 30.88,
     "off": 1017.32,
     "rect": null
    }
   ]
  },
  {
   "page": 34,
   "srcPage": 34,
   "title": "يارن: الموارد بقت حاجة مستقلة",
   "label": "يارن: الموارد بقت حاجة مستقلة",
   "note": "",
   "rail": "يارن: الموارد بقت حاجة مستقلة",
   "image": "slides/slide-034.webp",
   "plate": "slides/slide-034.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "يارن: الموارد بقت حاجة مستقلة",
     "text": "وعلى ناحية يارن، الفكرة إن إدارة الموارد اتفصلت عن المعالجة: الريسورس مانجر بيوزّع الموارد، والنود مانجر وكيل على كل عُقدة بيشغّل الكونتينرز ويراقبها، والأبليكيشن ماستر بينسّق تطبيق واحد. والجدولة تلات سياسات: فايفو للمجموعات الصغيرة، وكاباسيتي بطوابير وحصص، وفير اللي بتوازن بين الشغل. والنتيجة إن أُطر مختلفة بتشتغل على نفس الأجهزة.",
     "audio": "audio/R2.mp3",
     "dur": 26.92,
     "off": 1048.2,
     "rect": null
    }
   ]
  },
  {
   "page": 35,
   "srcPage": 35,
   "title": "خريطة Tom White",
   "label": "خريطة Tom White",
   "note": "",
   "rail": "خريطة Tom White",
   "image": "slides/slide-035.webp",
   "plate": "slides/slide-035.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "خريطة Tom White",
     "text": "وعلى خريطة الكتاب، المحاضرة دي جوه Part II، جزء MapReduce، عند الفصلين اللي بيتكلموا عن نظام الملفات وعن إزاي ماب ريديوس بيشتغل على يارن. وكل اللي جاي بعد كده من أدوات بتشتغل فوق يارن. وخلاصة المحاضرة في سطر: إتش دي إف إس بيخزّن، ويارن بتدير الموارد، وماب ريديوس بقى واحد من التطبيقات اللي بتشتغل فوقهم.",
     "audio": "audio/R3.mp3",
     "dur": 23.64,
     "off": 1075.12,
     "rect": null
    }
   ]
  }
 ],
 "totalDur": 1098.76
}
window.CH1_MANIFEST ={
 "version": 4,
 "title": "Big Data Technologies (IS 365) - Lecture 5",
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
   "title": "Side Data and Job Configuration"
  },
  {
   "page": 6,
   "title": "Filtering by City"
  },
  {
   "page": 15,
   "title": "Distributed Cache"
  },
  {
   "page": 26,
   "title": "Joins in MapReduce"
  },
  {
   "page": 30,
   "title": "Reduce Join Example"
  },
  {
   "page": 36,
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
     "dur": 5.6,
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
     "label": "Lecture 5",
     "text": "دي المحاضرة الخامسة.",
     "audio": "audio/S01-01.mp3",
     "dur": 1.72,
     "off": 5.6,
     "rect": [
      41.5,
      55.222,
      17.083,
      5.0
     ]
    },
    {
     "id": "S01.02",
     "kind": "point",
     "label": "MapReduce",
     "text": "موضوعنا هو ماب ريديوس.",
     "audio": "audio/S01-02.mp3",
     "dur": 3.0,
     "off": 7.32,
     "rect": [
      39.083,
      63.556,
      22.0,
      6.222
     ]
    },
    {
     "id": "S01.03",
     "kind": "note",
     "label": "Dr. Wael Abbas and academic year",
     "text": "المحاضرة للعام الدراسي ألفين ستة وعشرين، ألفين سبعة وعشرين.",
     "audio": "audio/S01-03.mp3",
     "dur": 4.72,
     "off": 10.32,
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
     "dur": 7.56,
     "off": 15.04,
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
     "text": "المحاضرة دي مكمّلة لماب ريديوس، وموضوعها حاجة بتتكرر في كل جوب تقريبًا: إزاي المهمة توصلها بيانات زيادة محتاجاها وهي شغالة. هنمشي على خمس محطات. الأولى: البيانات المساعدة في ماب ريديوس، يعني إيه، وإزاي نمرّرها في إعدادات الجوب، وإيه حدود الطريقة دي. التانية: مثال فلترة السجلات على حسب قايمة مدن، من الدرايفر لحد دالة الماب. التالتة: الكاش الموزّع، الطريقة التانية والأقوى لما البيانات تبقى أكبر، ومثال حساب مشتريات العملاء. الرابعة: الربط في ماب ريديوس، ماب سايد جوين وريديوس سايد جوين، وكل واحد فيهم بيطلب إيه. والخامسة: مثال ريديوس جوين كامل، مابرين وريديُوسر ودرايفر. الفكرة اللي بتجمع الخمس محطات إن البيانات المساعدة مش حاجة على جنب، هي جزء من تصميم الجوب.",
     "audio": "audio/I01.mp3",
     "dur": 52.76,
     "off": 22.6,
     "rect": null
    }
   ]
  },
  {
   "page": 3,
   "srcPage": 2,
   "title": "Side Data in MapReduce",
   "label": "Side Data in MapReduce",
   "note": "",
   "rail": "Side Data in MapReduce",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "Side Data in MapReduce",
     "text": "إيه المقصود بالبيانات المساعدة في ماب ريديوس؟",
     "audio": "audio/S02-00.mp3",
     "dur": 4.04,
     "off": 75.36,
     "rect": [
      20.417,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S02.01",
     "kind": "point",
     "label": "Read-only side data",
     "text": "دي بيانات إضافية للقراءة بس، بنحتاجها عشان نعالج البيانات الأساسية. التحدي إننا نوصلها بكفاءة لكل مهام الماب أو الريديُوس الموزّعة على الأجهزة.",
     "audio": "audio/S02-01.mp3",
     "dur": 11.32,
     "off": 79.4,
     "rect": [
      4.083,
      23.556,
      92.584,
      26.0
     ]
    },
    {
     "id": "S02.02",
     "kind": "point",
     "label": "Two delivery methods",
     "text": "هادوب بيوفّر لنا طريقتين.",
     "audio": "audio/S02-02.mp3",
     "dur": 2.32,
     "off": 90.72,
     "rect": [
      4.083,
      52.889,
      58.084,
      4.778
     ]
    },
    {
     "id": "S02.03",
     "kind": "point",
     "label": "Job configuration",
     "text": "الأولى نمرّر البيانات في إعدادات الجوب.",
     "audio": "audio/S02-03.mp3",
     "dur": 3.8,
     "off": 93.04,
     "rect": [
      9.083,
      60.222,
      40.417,
      4.778
     ]
    },
    {
     "id": "S02.04",
     "kind": "point",
     "label": "Distributed cache",
     "text": "والتانية نستخدم الكاش الموزّع.",
     "audio": "audio/S02-04.mp3",
     "dur": 3.28,
     "off": 96.84,
     "rect": [
      9.083,
      67.556,
      35.167,
      4.777
     ]
    }
   ]
  },
  {
   "page": 4,
   "srcPage": 3,
   "title": "Configuration Properties",
   "label": "Configuration Properties",
   "note": "",
   "rail": "Configuration Properties",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "Configuration Properties",
     "text": "إزاي نمرّر بيانات مساعدة صغيرة؟",
     "audio": "audio/S03-00.mp3",
     "dur": 2.6,
     "off": 100.12,
     "rect": [
      20.417,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S03.01",
     "kind": "point",
     "label": "Job configuration",
     "text": "هنستخدم إعدادات الجوب.",
     "audio": "audio/S03-01.mp3",
     "dur": 1.88,
     "off": 102.72,
     "rect": [
      5.5,
      18.0,
      40.0,
      5.222
     ]
    },
    {
     "id": "S03.02",
     "kind": "point",
     "label": "Key–value settings",
     "text": "دوال الضبط في كونفيجريشن بتسمح لنا نضيف أزواج من المفاتيح والقيم اللي محتاجينها.",
     "audio": "audio/S03-02.mp3",
     "dur": 6.56,
     "off": 104.6,
     "rect": [
      0.75,
      27.333,
      90.833,
      12.111
     ]
    },
    {
     "id": "S03.03",
     "kind": "point",
     "label": "Small metadata",
     "text": "ده مفيد لما نحب نبعت كمية صغيرة من البيانات الوصفية للمهام.",
     "audio": "audio/S03-03.mp3",
     "dur": 4.48,
     "off": 111.16,
     "rect": [
      0.75,
      42.0,
      96.833,
      11.333
     ]
    },
    {
     "id": "S03.04",
     "kind": "point",
     "label": "Getting the configuration",
     "text": "جوه المهمة بنطلب الإعدادات من السياق بدالة جت كونفيجريشن ونقرا منها القيمة.",
     "audio": "audio/S03-04.mp3",
     "dur": 5.92,
     "off": 115.64,
     "rect": [
      0.75,
      56.667,
      91.833,
      12.111
     ]
    },
    {
     "id": "S03.05",
     "kind": "point",
     "label": "Hadoop Stringifier",
     "text": "النوع البسيط غالبًا بيكفي. لو معانا كائن أعقد، ممكن نحوّله لنص ونرجّعه بنفسنا، أو نستخدم كلاس سترينجيفاير بتاع هادوب.",
     "audio": "audio/S03-05.mp3",
     "dur": 10.08,
     "off": 121.56,
     "rect": [
      0.75,
      71.333,
      97.833,
      26.778
     ]
    }
   ]
  },
  {
   "page": 5,
   "srcPage": 4,
   "title": "Configuration Limits",
   "label": "Configuration Limits",
   "note": "",
   "rail": "Configuration Limits",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "Configuration Limits",
     "text": "إيه حدود استخدام الإعدادات لنقل البيانات المساعدة؟",
     "audio": "audio/S04-00.mp3",
     "dur": 3.72,
     "off": 131.64,
     "rect": [
      20.417,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S04.01",
     "kind": "point",
     "label": "Job configuration",
     "text": "خلّينا نبص على اللي بيحصل جوه إعدادات الجوب.",
     "audio": "audio/S04-01.mp3",
     "dur": 3.32,
     "off": 135.36,
     "rect": [
      8.0,
      20.222,
      40.0,
      5.222
     ]
    },
    {
     "id": "S04.02",
     "kind": "point",
     "label": "DefaultStringifier",
     "text": "ديفولت سترينجيفاير بيستخدم آلية هادوب لتحويل الكائنات لشكل ينفع يتخزّن.",
     "audio": "audio/S04-02.mp3",
     "dur": 6.48,
     "off": 138.68,
     "rect": [
      0.75,
      29.556,
      94.167,
      12.111
     ]
    },
    {
     "id": "S04.03",
     "kind": "note",
     "label": "Size limits",
     "text": "الأفضل ما نعدّيش كام كيلوبايت بالطريقة دي، عشان ما نضغطش على الذاكرة.",
     "audio": "audio/S04-03.mp3",
     "dur": 5.04,
     "off": 145.16,
     "rect": [
      0.75,
      44.222,
      89.167,
      12.111
     ]
    },
    {
     "id": "S04.04",
     "kind": "point",
     "label": "Memory used by readers",
     "text": "العميل والأبليكيشن ماستر والجافا فيرتشوال ماشين بتاعة المهمة بيقروا الإعدادات، وفي كل مرة كل البنود بتتحمّل في الذاكرة حتى اللي مش مستخدم.",
     "audio": "audio/S04-04.mp3",
     "dur": 11.28,
     "off": 150.2,
     "rect": [
      4.25,
      58.889,
      93.917,
      19.444
     ]
    }
   ]
  },
  {
   "page": 6,
   "srcPage": 5,
   "title": "City Filter",
   "label": "City Filter",
   "note": "",
   "rail": "City Filter",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "City Filter",
     "text": "نطبّق فكرة البيانات المساعدة في هادوب ماب ريديوس.",
     "audio": "audio/S05-00.mp3",
     "dur": 3.76,
     "off": 161.48,
     "rect": [
      8.917,
      9.0,
      82.0,
      8.111
     ]
    },
    {
     "id": "S05.01",
     "kind": "point",
     "label": "Additional metadata",
     "text": "ساعات الجوب بتحتاج معلومات إضافية عن البيانات عشان تعرف تعالجها.",
     "audio": "audio/S05-01.mp3",
     "dur": 4.68,
     "off": 165.24,
     "rect": [
      5.75,
      24.889,
      78.25,
      19.555
     ]
    },
    {
     "id": "S05.02",
     "kind": "example",
     "label": "Allowed cities",
     "text": "مثلًا، نفلتر السجلات على حسب قايمة مدن مسموح بيها محدّدينها من الأول.",
     "audio": "audio/S05-02.mp3",
     "dur": 6.4,
     "off": 169.92,
     "rect": [
      5.75,
      47.667,
      86.0,
      12.444
     ]
    },
    {
     "id": "S05.03",
     "kind": "point",
     "label": "Passing the city list",
     "text": "هنمرّر قايمة المدن ككائن جافا لكل مابر عن طريق إعدادات الجوب.",
     "audio": "audio/S05-03.mp3",
     "dur": 5.24,
     "off": 176.32,
     "rect": [
      5.75,
      63.333,
      77.25,
      13.445
     ]
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 6,
   "title": "Input Dataset",
   "label": "Input Dataset",
   "note": "",
   "rail": "Input Dataset",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "Input Dataset",
     "text": "نبدأ بالبيانات اللي داخلة لعملية الفلترة.",
     "audio": "audio/S06-00.mp3",
     "dur": 3.24,
     "off": 181.56,
     "rect": [
      33.167,
      9.333,
      34.083,
      7.778
     ]
    },
    {
     "id": "S06.01",
     "kind": "example",
     "label": "Ahmed · Cairo",
     "text": "عندنا أحمد من القاهرة.",
     "audio": "audio/S06-01.mp3",
     "dur": 2.36,
     "off": 184.8,
     "rect": [
      5.75,
      24.889,
      27.833,
      6.111
     ]
    },
    {
     "id": "S06.02",
     "kind": "example",
     "label": "Ali · Giza",
     "text": "وعلي من الجيزة.",
     "audio": "audio/S06-02.mp3",
     "dur": 2.08,
     "off": 187.16,
     "rect": [
      5.75,
      33.444,
      17.583,
      6.112
     ]
    },
    {
     "id": "S06.03",
     "kind": "example",
     "label": "Sara · Alexandria",
     "text": "وسارة من إسكندرية.",
     "audio": "audio/S06-03.mp3",
     "dur": 2.08,
     "off": 189.24,
     "rect": [
      5.75,
      42.0,
      21.0,
      6.111
     ]
    },
    {
     "id": "S06.04",
     "kind": "example",
     "label": "Mona · Mansoura",
     "text": "ومنى من المنصورة.",
     "audio": "audio/S06-04.mp3",
     "dur": 1.64,
     "off": 191.32,
     "rect": [
      5.75,
      50.778,
      34.25,
      5.778
     ]
    },
    {
     "id": "S06.05",
     "kind": "point",
     "label": "Cities to keep",
     "text": "الهدف نرجّع بس الناس اللي مدينتهم القاهرة أو إسكندرية.",
     "audio": "audio/S06-05.mp3",
     "dur": 4.88,
     "off": 192.96,
     "rect": [
      5.75,
      67.556,
      76.667,
      13.333
     ]
    }
   ]
  },
  {
   "page": 8,
   "srcPage": 7,
   "title": "Storing Java Objects",
   "label": "Storing Java Objects",
   "note": "",
   "rail": "Storing Java Objects",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "Storing Java Objects",
     "text": "إيه المشكلة في تخزين القايمة؟",
     "audio": "audio/S07-00.mp3",
     "dur": 2.4,
     "off": 197.84,
     "rect": [
      32.0,
      9.0,
      35.667,
      8.111
     ]
    },
    {
     "id": "S07.01",
     "kind": "point",
     "label": "String values",
     "text": "إعدادات هادوب بتخزّن القيم في شكل نصوص بس.",
     "audio": "audio/S07-01.mp3",
     "dur": 3.72,
     "off": 200.24,
     "rect": [
      5.75,
      24.889,
      86.833,
      13.444
     ]
    },
    {
     "id": "S07.02",
     "kind": "point",
     "label": "Java objects",
     "text": "عشان كده ما نقدرش نحط كائن جافا مباشرة.",
     "audio": "audio/S07-02.mp3",
     "dur": 3.6,
     "off": 203.96,
     "rect": [
      5.75,
      40.556,
      71.917,
      6.333
     ]
    },
    {
     "id": "S07.03",
     "kind": "point",
     "label": "Object conversion",
     "text": "الحل نحوّل الكائن لنص أو نستخدم ديفولت سترينجيفاير من هادوب.",
     "audio": "audio/S07-03.mp3",
     "dur": 5.52,
     "off": 207.56,
     "rect": [
      5.75,
      49.111,
      83.5,
      13.445
     ]
    }
   ]
  },
  {
   "page": 9,
   "srcPage": 8,
   "title": "Driver Setup",
   "label": "Driver Setup",
   "note": "",
   "rail": "Driver Setup",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "Driver Setup",
     "text": "نبدأ تنفيذ الحل من عند الدرايفر.",
     "audio": "audio/S08-00.mp3",
     "dur": 2.8,
     "off": 213.08,
     "rect": [
      34.083,
      9.0,
      31.417,
      6.778
     ]
    },
    {
     "id": "S08.01",
     "kind": "point",
     "label": "Sending an object",
     "text": "الدرايفر هو اللي بيبعت الكائن لإعدادات هادوب.",
     "audio": "audio/S08-01.mp3",
     "dur": 3.44,
     "off": 215.88,
     "rect": [
      5.75,
      24.889,
      81.25,
      13.444
     ]
    },
    {
     "id": "S08.02",
     "kind": "example",
     "label": "Configuration instance",
     "text": "بنعمل كائن إعدادات جديد.",
     "audio": "audio/S08-02.mp3",
     "dur": 2.76,
     "off": 219.32,
     "rect": [
      9.083,
      44.444,
      40.334,
      4.223
     ]
    },
    {
     "id": "S08.03",
     "kind": "example",
     "label": "Building the list",
     "text": "وبننشئ أراي ليست من النصوص ونضيف القاهرة وإسكندرية.",
     "audio": "audio/S08-03.mp3",
     "dur": 5.12,
     "off": 222.08,
     "rect": [
      9.083,
      54.0,
      51.0,
      13.778
     ]
    },
    {
     "id": "S08.04",
     "kind": "example",
     "label": "Storing allowed.cities",
     "text": "ديفولت سترينجيفاير بيخزّن القايمة تحت المفتاح ألاود سيتيز.",
     "audio": "audio/S08-04.mp3",
     "dur": 4.84,
     "off": 227.2,
     "rect": [
      9.083,
      73.0,
      62.5,
      4.222
     ]
    },
    {
     "id": "S08.05",
     "kind": "example",
     "label": "Filter Cities job",
     "text": "وفي الآخر بننشئ جوب فلتر سيتيز بالإعدادات دي.",
     "audio": "audio/S08-05.mp3",
     "dur": 4.52,
     "off": 232.04,
     "rect": [
      9.25,
      82.556,
      47.833,
      4.222
     ]
    }
   ]
  },
  {
   "page": 10,
   "srcPage": 9,
   "title": "Mapper Setup",
   "label": "Mapper Setup",
   "note": "",
   "rail": "Mapper Setup",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "Mapper Setup",
     "text": "إزاي القايمة بتوصل لكل مابر؟",
     "audio": "audio/S09-00.mp3",
     "dur": 2.52,
     "off": 236.56,
     "rect": [
      34.083,
      9.0,
      31.417,
      6.778
     ]
    },
    {
     "id": "S09.01",
     "kind": "point",
     "label": "Retrieving the list",
     "text": "كل مابر بيسترجع الكائن في دالة سيت أب.",
     "audio": "audio/S09-01.mp3",
     "dur": 3.08,
     "off": 239.08,
     "rect": [
      5.75,
      24.889,
      75.75,
      13.444
     ]
    },
    {
     "id": "S09.02",
     "kind": "example",
     "label": "Setup context",
     "text": "الدالة بتستقبل السياق اللي هنوصل منه للإعدادات.",
     "audio": "audio/S09-02.mp3",
     "dur": 3.8,
     "off": 242.16,
     "rect": [
      8.583,
      49.889,
      72.5,
      4.0
     ]
    },
    {
     "id": "S09.03",
     "kind": "example",
     "label": "Loading the ArrayList",
     "text": "بنطلب لود من ديفولت سترينجيفاير ونمرّر الإعدادات ونفس المفتاح ونوع أراي ليست، فترجع لنا قايمة المدن.",
     "audio": "audio/S09-03.mp3",
     "dur": 9.04,
     "off": 245.96,
     "rect": [
      8.583,
      58.667,
      50.167,
      25.666
     ]
    }
   ]
  },
  {
   "page": 11,
   "srcPage": 10,
   "title": "Filtering Records",
   "label": "Filtering Records",
   "note": "",
   "rail": "Filtering Records",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "Filtering Records",
     "text": "نستخدم القايمة إزاي مع السجلات؟",
     "audio": "audio/S10-00.mp3",
     "dur": 2.6,
     "off": 255.0,
     "rect": [
      34.083,
      9.0,
      31.417,
      6.778
     ]
    },
    {
     "id": "S10.01",
     "kind": "point",
     "label": "Applying the list",
     "text": "كل مابر بيفلتر السجلات باستخدام المدن المسموح بيها.",
     "audio": "audio/S10-01.mp3",
     "dur": 4.24,
     "off": 257.6,
     "rect": [
      5.75,
      24.889,
      76.583,
      12.444
     ]
    },
    {
     "id": "S10.02",
     "kind": "example",
     "label": "Map parameters",
     "text": "دالة ماب بتاخد المفتاح والقيمة والسياق.",
     "audio": "audio/S10-02.mp3",
     "dur": 4.04,
     "off": 261.84,
     "rect": [
      6.75,
      47.111,
      70.083,
      6.667
     ]
    },
    {
     "id": "S10.03",
     "kind": "example",
     "label": "Comma separator",
     "text": "بنحوّل القيمة لنص ونقسّمها عند الفاصلة.",
     "audio": "audio/S10-03.mp3",
     "dur": 3.8,
     "off": 265.88,
     "rect": [
      6.75,
      57.0,
      56.333,
      3.333
     ]
    },
    {
     "id": "S10.04",
     "kind": "example",
     "label": "Name and city fields",
     "text": "أول عنصر هو الاسم والتاني المدينة.",
     "audio": "audio/S10-04.mp3",
     "dur": 3.8,
     "off": 269.68,
     "rect": [
      6.75,
      63.556,
      29.167,
      6.888
     ]
    },
    {
     "id": "S10.05",
     "kind": "example",
     "label": "Membership check",
     "text": "لو المدينة موجودة في القايمة، بنكتب الاسم والمدينة في الخرج.",
     "audio": "audio/S10-05.mp3",
     "dur": 4.68,
     "off": 273.48,
     "rect": [
      6.833,
      73.556,
      62.5,
      16.666
     ]
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 11,
   "title": "Driver Example",
   "label": "Driver Example",
   "note": "",
   "rail": "Driver Example",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "Driver Example",
     "text": "نجمّع كود الدرايفر في مثال واحد.",
     "audio": "audio/S11-00.mp3",
     "dur": 2.6,
     "off": 278.16,
     "rect": [
      34.083,
      9.0,
      31.417,
      6.778
     ]
    },
    {
     "id": "S11.01",
     "kind": "point",
     "label": "Full example",
     "text": "ده الجزء الكامل الخاص بتجهيز الجوب.",
     "audio": "audio/S11-01.mp3",
     "dur": 3.04,
     "off": 280.76,
     "rect": [
      5.75,
      24.889,
      27.0,
      6.333
     ]
    },
    {
     "id": "S11.02",
     "kind": "point",
     "label": "New configuration",
     "text": "بنبدأ بكائن إعدادات جديد.",
     "audio": "audio/S11-02.mp3",
     "dur": 2.68,
     "off": 283.8,
     "rect": [
      7.583,
      36.667,
      55.334,
      3.666
     ]
    },
    {
     "id": "S11.03",
     "kind": "point",
     "label": "Enabling Java serialization",
     "text": "أراي ليست مش من نوع رايتابل، عشان كده بنضيف جافا سيريالايزيشن لقائمة طرق التحويل الموجودة في الإعدادات.",
     "audio": "audio/S11-03.mp3",
     "dur": 8.56,
     "off": 286.48,
     "rect": [
      7.583,
      44.667,
      82.084,
      15.666
     ]
    },
    {
     "id": "S11.04",
     "kind": "point",
     "label": "Allowed city names",
     "text": "بننشئ قايمة المدن ونحط فيها القاهرة وإسكندرية.",
     "audio": "audio/S11-04.mp3",
     "dur": 4.04,
     "off": 295.04,
     "rect": [
      7.5,
      64.667,
      70.083,
      11.666
     ]
    },
    {
     "id": "S11.05",
     "kind": "point",
     "label": "Storing the list",
     "text": "بنخزّنها بمفتاح ألاود سيتيز باستخدام ديفولت سترينجيفاير.",
     "audio": "audio/S11-05.mp3",
     "dur": 5.12,
     "off": 299.08,
     "rect": [
      7.583,
      80.667,
      86.084,
      3.666
     ]
    },
    {
     "id": "S11.06",
     "kind": "point",
     "label": "Creating the job",
     "text": "وبننشئ الجوب باسم فلتر سيتيز.",
     "audio": "audio/S11-06.mp3",
     "dur": 2.96,
     "off": 304.2,
     "rect": [
      7.583,
      88.667,
      66.0,
      3.777
     ]
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 12,
   "title": "Setup Example",
   "label": "Setup Example",
   "note": "",
   "rail": "Setup Example",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "Setup Example",
     "text": "نراجع كود التهيئة جوه المابر.",
     "audio": "audio/S12-00.mp3",
     "dur": 3.0,
     "off": 307.16,
     "rect": [
      34.083,
      9.0,
      31.417,
      6.778
     ]
    },
    {
     "id": "S12.01",
     "kind": "point",
     "label": "Full example",
     "text": "ده تعريف سيت أب بالكامل.",
     "audio": "audio/S12-01.mp3",
     "dur": 2.08,
     "off": 310.16,
     "rect": [
      5.75,
      24.889,
      27.0,
      6.333
     ]
    },
    {
     "id": "S12.02",
     "kind": "point",
     "label": "Method annotations",
     "text": "بنحدّد إننا بنعيد تعريف الدالة وبنوقف تحذير التحويل اللي نوعه مش متحقّق منه.",
     "audio": "audio/S12-02.mp3",
     "dur": 6.52,
     "off": 312.24,
     "rect": [
      5.333,
      40.333,
      46.25,
      10.0
     ]
    },
    {
     "id": "S12.03",
     "kind": "point",
     "label": "Setup parameters",
     "text": "الدالة بتاخد السياق وممكن ترمي استثناء إدخال وإخراج.",
     "audio": "audio/S12-03.mp3",
     "dur": 5.0,
     "off": 318.76,
     "rect": [
      5.583,
      51.222,
      88.917,
      4.556
     ]
    },
    {
     "id": "S12.04",
     "kind": "point",
     "label": "Loading allowed.cities",
     "text": "ومنها بنسترجع القيمة المخزّنة بمفتاح ألاود سيتيز ونحمّلها كأراي ليست قبل ما نبدأ قراءة السجلات.",
     "audio": "audio/S12-04.mp3",
     "dur": 9.0,
     "off": 323.76,
     "rect": [
      5.583,
      62.111,
      67.417,
      31.778
     ]
    }
   ]
  },
  {
   "page": 14,
   "srcPage": 13,
   "title": "Map Example",
   "label": "Map Example",
   "note": "",
   "rail": "Map Example",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "Map Example",
     "text": "نختم الفلترة بدالة ماب.",
     "audio": "audio/S13-00.mp3",
     "dur": 2.52,
     "off": 332.76,
     "rect": [
      34.083,
      9.0,
      31.417,
      6.778
     ]
    },
    {
     "id": "S13.01",
     "kind": "point",
     "label": "Full example",
     "text": "ده الكود الكامل لمعالجة السطر.",
     "audio": "audio/S13-01.mp3",
     "dur": 2.6,
     "off": 335.28,
     "rect": [
      5.75,
      24.889,
      27.0,
      6.333
     ]
    },
    {
     "id": "S13.02",
     "kind": "point",
     "label": "Map method",
     "text": "الدالة بتستقبل المفتاح والقيمة والسياق وبتحدّد الاستثناءات المحتملة.",
     "audio": "audio/S13-02.mp3",
     "dur": 5.84,
     "off": 337.88,
     "rect": [
      5.083,
      40.778,
      92.917,
      7.555
     ]
    },
    {
     "id": "S13.03",
     "kind": "point",
     "label": "Splitting a record",
     "text": "بنحوّل قيمة السطر لنص ونفصل عند الفاصلة.",
     "audio": "audio/S13-03.mp3",
     "dur": 4.0,
     "off": 343.72,
     "rect": [
      11.583,
      52.556,
      74.75,
      3.666
     ]
    },
    {
     "id": "S13.04",
     "kind": "point",
     "label": "Skipping incomplete rows",
     "text": "لو عدد الأجزاء أقل من اتنين، بنخرج من الدالة عشان السجل ناقص.",
     "audio": "audio/S13-04.mp3",
     "dur": 4.92,
     "off": 347.72,
     "rect": [
      11.583,
      57.0,
      48.25,
      3.222
     ]
    },
    {
     "id": "S13.05",
     "kind": "point",
     "label": "Trimming fields",
     "text": "بناخد الاسم والمدينة ونشيل المسافات الزيادة من الطرفين.",
     "audio": "audio/S13-05.mp3",
     "dur": 3.92,
     "off": 352.64,
     "rect": [
      11.583,
      64.444,
      49.917,
      7.667
     ]
    },
    {
     "id": "S13.06",
     "kind": "point",
     "label": "Writing matching records",
     "text": "لو القايمة فيها المدينة، بنكتب الاسم والمدينة كنصوص في الخرج.",
     "audio": "audio/S13-06.mp3",
     "dur": 5.28,
     "off": 356.56,
     "rect": [
      5.083,
      76.333,
      89.5,
      19.334
     ]
    }
   ]
  },
  {
   "page": 15,
   "srcPage": 14,
   "title": "Distributed Cache",
   "label": "Distributed Cache",
   "note": "",
   "rail": "Distributed Cache",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "Distributed Cache",
     "text": "هنشوف طريقة تانية لتوصيل البيانات المساعدة.",
     "audio": "audio/S14-00.mp3",
     "dur": 3.52,
     "off": 361.84,
     "rect": [
      20.417,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S14.01",
     "kind": "point",
     "label": "Distributed cache",
     "text": "هنا بنستخدم الكاش الموزّع.",
     "audio": "audio/S14-01.mp3",
     "dur": 2.56,
     "off": 365.36,
     "rect": [
      8.0,
      23.111,
      26.083,
      5.222
     ]
    },
    {
     "id": "S14.02",
     "kind": "point",
     "label": "Choosing file distribution",
     "text": "لما يبقى معانا مجموعة بيانات، توزيعها عن طريق الكاش بيكون أنسب من تحويلها وتخزينها في الإعدادات.",
     "audio": "audio/S14-02.mp3",
     "dur": 6.88,
     "off": 367.92,
     "rect": [
      2.417,
      32.889,
      95.416,
      12.111
     ]
    },
    {
     "id": "S14.03",
     "kind": "point",
     "label": "Copying files once per node",
     "text": "الخدمة بتنسخ الملفات والأرشيفات للعُقد في وقت يسمح للمهام تستخدمها، وغالبًا كل عُقدة بتاخد نسخة واحدة لكل جوب عشان نوفر في الشبكة.",
     "audio": "audio/S14-03.mp3",
     "dur": 10.48,
     "off": 374.8,
     "rect": [
      2.417,
      47.556,
      94.583,
      19.444
     ]
    },
    {
     "id": "S14.04",
     "kind": "point",
     "label": "MapReduce support",
     "text": "الخدمة دي جزء من إطار هادوب ماب ريديوس.",
     "audio": "audio/S14-04.mp3",
     "dur": 3.68,
     "off": 385.28,
     "rect": [
      2.417,
      69.556,
      82.5,
      12.111
     ]
    }
   ]
  },
  {
   "page": 16,
   "srcPage": 15,
   "title": "Lookup Files",
   "label": "Lookup Files",
   "note": "",
   "rail": "Lookup Files",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "Lookup Files",
     "text": "فين المهام بتلاقي ملفات البيانات المساعدة؟",
     "audio": "audio/S15-00.mp3",
     "dur": 3.32,
     "off": 388.96,
     "rect": [
      20.417,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S15.01",
     "kind": "point",
     "label": "Distributed cache",
     "text": "الكاش الموزّع بيخلّيها قريبة من مكان التنفيذ.",
     "audio": "audio/S15-01.mp3",
     "dur": 3.8,
     "off": 392.28,
     "rect": [
      8.0,
      23.111,
      26.083,
      5.222
     ]
    },
    {
     "id": "S15.02",
     "kind": "point",
     "label": "Availability on task nodes",
     "text": "لما التطبيق يحتاج ملف ويتحط في الكاش، هادوب بيوفّره على كل عُقدة عليها مهمة ماب أو ريديوس للجوب دي.",
     "audio": "audio/S15-02.mp3",
     "dur": 8.24,
     "off": 396.08,
     "rect": [
      4.417,
      32.889,
      93.5,
      26.778
     ]
    },
    {
     "id": "S15.03",
     "kind": "example",
     "label": "Lookup files",
     "text": "من أشهر الاستخدامات توصيل ملفات البحث اللي بنرجع لها عشان نلاقي قيمة مرتبطة بمفتاح.",
     "audio": "audio/S15-03.mp3",
     "dur": 7.6,
     "off": 404.32,
     "rect": [
      4.417,
      62.222,
      89.416,
      12.111
     ]
    }
   ]
  },
  {
   "page": 17,
   "srcPage": 16,
   "title": "Localizing Files",
   "label": "Localizing Files",
   "note": "",
   "rail": "Localizing Files",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "Localizing Files",
     "text": "نضيف ملف للكاش إزاي؟",
     "audio": "audio/S16-00.mp3",
     "dur": 2.52,
     "off": 411.92,
     "rect": [
      22.083,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S16.01",
     "kind": "point",
     "label": "Cache mechanism",
     "text": "خلّينا نمشي مع خطوات الكاش الموزّع.",
     "audio": "audio/S16-01.mp3",
     "dur": 3.24,
     "off": 414.44,
     "rect": [
      7.167,
      21.0,
      26.083,
      5.111
     ]
    },
    {
     "id": "S16.02",
     "kind": "point",
     "label": "Preparation",
     "text": "تجهيز الملف بيبدأ بخطوتين.",
     "audio": "audio/S16-02.mp3",
     "dur": 2.6,
     "off": 417.68,
     "rect": [
      4.0,
      31.444,
      82.833,
      5.223
     ]
    },
    {
     "id": "S16.03",
     "kind": "point",
     "label": "Copying to HDFS",
     "text": "بننسخ الملف المطلوب لإتش دي إف إس.",
     "audio": "audio/S16-03.mp3",
     "dur": 3.28,
     "off": 420.28,
     "rect": [
      29.833,
      39.444,
      43.834,
      5.223
     ]
    },
    {
     "id": "S16.04",
     "kind": "point",
     "label": "Configuring the job",
     "text": "وبنضبط إعدادات جوب التطبيق.",
     "audio": "audio/S16-04.mp3",
     "dur": 2.76,
     "off": 423.56,
     "rect": [
      25.0,
      47.444,
      53.167,
      5.223
     ]
    },
    {
     "id": "S16.05",
     "kind": "point",
     "label": "File localization",
     "text": "قبل تشغيل المهام، ماب ريديوس بينسخ الملف لكل عُقدة محتاجاه، وساعتها بنقول إن الملف بقى متاح محليًا.",
     "audio": "audio/S16-05.mp3",
     "dur": 8.36,
     "off": 426.32,
     "rect": [
      4.0,
      55.444,
      90.833,
      21.223
     ]
    },
    {
     "id": "S16.06",
     "kind": "note",
     "label": "Cache size",
     "text": "الحجم الافتراضي المذكور هنا عشرة جيجا، ونقدر نغيّره في ملف إعدادات ماب ريد سايت.",
     "audio": "audio/S16-06.mp3",
     "dur": 6.92,
     "off": 434.68,
     "rect": [
      4.0,
      79.444,
      93.5,
      13.223
     ]
    }
   ]
  },
  {
   "page": 18,
   "srcPage": 17,
   "title": "Customer Spending Task",
   "label": "Customer Spending Task",
   "note": "",
   "rail": "Customer Spending Task",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "Customer Spending Task",
     "text": "نطبّق البيانات المساعدة على حساب مشتريات العملاء.",
     "audio": "audio/S17-00.mp3",
     "dur": 3.64,
     "off": 441.6,
     "rect": [
      22.083,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S17.01",
     "kind": "point",
     "label": "Distributed cache",
     "text": "هنستخدم الكاش الموزّع في الحل.",
     "audio": "audio/S17-01.mp3",
     "dur": 2.68,
     "off": 445.24,
     "rect": [
      7.167,
      21.0,
      26.083,
      5.111
     ]
    },
    {
     "id": "S17.02",
     "kind": "example",
     "label": "Two sports datasets",
     "text": "عندنا مجموعتين بيانات خاصين بالرياضة.",
     "audio": "audio/S17-02.mp3",
     "dur": 3.04,
     "off": 447.92,
     "rect": [
      4.0,
      31.444,
      76.917,
      5.223
     ]
    },
    {
     "id": "S17.03",
     "kind": "example",
     "label": "Customer records",
     "text": "ملف كاستمر ديتيلز فيه تفاصيل العملاء.",
     "audio": "audio/S17-03.mp3",
     "dur": 3.12,
     "off": 450.96,
     "rect": [
      4.167,
      39.444,
      73.5,
      4.889
     ]
    },
    {
     "id": "S17.04",
     "kind": "example",
     "label": "Transactions",
     "text": "وملف ترانزاكشن ديتيلز فيه سجل معاملات كل عميل.",
     "audio": "audio/S17-04.mp3",
     "dur": 4.16,
     "off": 454.08,
     "rect": [
      3.917,
      47.444,
      84.666,
      12.334
     ]
    },
    {
     "id": "S17.05",
     "kind": "point",
     "label": "Total per first name",
     "text": "المطلوب نكتب جوب ترجع الاسم الأول لكل عميل مع إجمالي اللي صرفه.",
     "audio": "audio/S17-05.mp3",
     "dur": 4.8,
     "off": 458.24,
     "rect": [
      4.0,
      63.444,
      94.75,
      21.0
     ]
    }
   ]
  },
  {
   "page": 19,
   "srcPage": 18,
   "title": "Customer Details",
   "label": "Customer Details",
   "note": "",
   "rail": "Customer Details",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "Customer Details",
     "text": "نبدأ بالملف اللي هنرجع له وقت البحث.",
     "audio": "audio/S18-00.mp3",
     "dur": 3.28,
     "off": 463.04,
     "rect": [
      22.083,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S18.01",
     "kind": "point",
     "label": "Cached data",
     "text": "هنحط بيانات العملاء في الكاش الموزّع.",
     "audio": "audio/S18-01.mp3",
     "dur": 3.36,
     "off": 466.32,
     "rect": [
      7.167,
      21.0,
      26.083,
      5.111
     ]
    },
    {
     "id": "S18.02",
     "kind": "example",
     "label": "Customer details",
     "text": "دي عيّنة من تفاصيل العملاء.",
     "audio": "audio/S18-02.mp3",
     "dur": 2.36,
     "off": 469.68,
     "rect": [
      46.417,
      29.333,
      18.916,
      3.556
     ]
    },
    {
     "id": "S18.03",
     "kind": "point",
     "label": "Customer fields",
     "text": "كل صف فيه رقم العميل واسمه الأول واسم العيلة والسن والمهنة.",
     "audio": "audio/S18-03.mp3",
     "dur": 6.36,
     "off": 472.04,
     "rect": [
      6.75,
      34.0,
      83.75,
      7.667
     ]
    },
    {
     "id": "S18.04",
     "kind": "example",
     "label": "Kristina Chung",
     "text": "رقم أربعة مليون وواحد لكريستينا تشانج، عندها خمسة وخمسين سنة وبتشتغل طيّارة.",
     "audio": "audio/S18-04.mp3",
     "dur": 6.72,
     "off": 478.4,
     "rect": [
      6.75,
      41.667,
      83.75,
      9.0
     ]
    },
    {
     "id": "S18.05",
     "kind": "example",
     "label": "Paige Chen",
     "text": "رقم أربعة مليون واتنين لبيج تشين، عندها أربعة وسبعين سنة ومدرّسة.",
     "audio": "audio/S18-05.mp3",
     "dur": 6.84,
     "off": 485.12,
     "rect": [
      6.75,
      50.667,
      83.75,
      9.333
     ]
    },
    {
     "id": "S18.06",
     "kind": "example",
     "label": "Sherri Melton",
     "text": "رقم أربعة مليون وتلاتة لشيري ميلتون، عندها أربعة وتلاتين سنة وبتشتغل في الإطفاء.",
     "audio": "audio/S18-06.mp3",
     "dur": 6.32,
     "off": 491.96,
     "rect": [
      6.75,
      60.0,
      83.75,
      9.0
     ]
    },
    {
     "id": "S18.07",
     "kind": "example",
     "label": "Gretchen Hill",
     "text": "رقم أربعة مليون وأربعة لجريتشن هيل، عندها ستة وستين سنة ومهندسة.",
     "audio": "audio/S18-07.mp3",
     "dur": 6.88,
     "off": 498.28,
     "rect": [
      6.75,
      69.0,
      83.75,
      9.333
     ]
    },
    {
     "id": "S18.08",
     "kind": "note",
     "label": "Further records",
     "text": "وباقي العملاء بيمشوا بنفس ترتيب الحقول.",
     "audio": "audio/S18-08.mp3",
     "dur": 3.36,
     "off": 505.16,
     "rect": [
      6.75,
      78.333,
      83.75,
      9.334
     ]
    }
   ]
  },
  {
   "page": 20,
   "srcPage": 19,
   "title": "Transaction Details",
   "label": "Transaction Details",
   "note": "",
   "rail": "Transaction Details",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "Transaction Details",
     "text": "ننتقل لسجلات الشراء اللي هنعالجها.",
     "audio": "audio/S19-00.mp3",
     "dur": 3.16,
     "off": 508.52,
     "rect": [
      22.083,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S19.01",
     "kind": "point",
     "label": "Customer lookup",
     "text": "هنربطها ببيانات الكاش الموزّع.",
     "audio": "audio/S19-01.mp3",
     "dur": 3.0,
     "off": 511.68,
     "rect": [
      5.5,
      19.111,
      26.083,
      5.111
     ]
    },
    {
     "id": "S19.02",
     "kind": "example",
     "label": "Transaction records",
     "text": "دي عيّنة من المعاملات.",
     "audio": "audio/S19-02.mp3",
     "dur": 2.4,
     "off": 514.68,
     "rect": [
      58.0,
      22.111,
      23.167,
      3.556
     ]
    },
    {
     "id": "S19.03",
     "kind": "point",
     "label": "Transaction fields",
     "text": "عندنا رقم العملية وتاريخها ورقم العميل والمبلغ ونوع الرياضة والمعدّات والمدينة والولاية وطريقة الدفع.",
     "audio": "audio/S19-03.mp3",
     "dur": 9.88,
     "off": 517.08,
     "rect": [
      6.25,
      28.667,
      90.0,
      7.333
     ]
    },
    {
     "id": "S19.04",
     "kind": "example",
     "label": "Cardio accessories",
     "text": "العملية صفر للعميل الأول، إكسسوارات أجهزة كارديو في كلاركسفيل بأربعين وتلاتة وتلاتين من مية.",
     "audio": "audio/S19-04.mp3",
     "dur": 7.48,
     "off": 526.96,
     "rect": [
      6.25,
      36.0,
      90.0,
      8.333
     ]
    },
    {
     "id": "S19.05",
     "kind": "example",
     "label": "Weightlifting gloves",
     "text": "العملية واحد للعميل التاني، قفازات رفع أثقال في لونج بيتش بمية تمانية وتسعين وأربعة وأربعين من مية.",
     "audio": "audio/S19-05.mp3",
     "dur": 9.36,
     "off": 534.44,
     "rect": [
      6.25,
      44.333,
      90.0,
      7.0
     ]
    },
    {
     "id": "S19.06",
     "kind": "example",
     "label": "Weightlifting accessories",
     "text": "العملية اتنين لنفس العميل، إكسسوارات جهاز رفع أثقال في أنهايم بخمسة وتمانية وخمسين من مية.",
     "audio": "audio/S19-06.mp3",
     "dur": 8.84,
     "off": 543.8,
     "rect": [
      6.25,
      51.333,
      90.0,
      8.334
     ]
    },
    {
     "id": "S19.07",
     "kind": "example",
     "label": "Gymnastics rings",
     "text": "العملية تلاتة للعميل التالت، حلقات جمباز في ميلووكي بمية تمانية وتسعين وتسعتاشر من مية.",
     "audio": "audio/S19-07.mp3",
     "dur": 7.44,
     "off": 552.64,
     "rect": [
      6.25,
      59.667,
      90.0,
      7.333
     ]
    },
    {
     "id": "S19.08",
     "kind": "example",
     "label": "Field hockey",
     "text": "العملية أربعة للعميل التاني تاني، هوكي ميدان في ناشفيل بتمانية وتسعين وواحد وتمانين من مية.",
     "audio": "audio/S19-08.mp3",
     "dur": 9.2,
     "off": 560.08,
     "rect": [
      6.25,
      67.0,
      90.0,
      7.0
     ]
    },
    {
     "id": "S19.09",
     "kind": "example",
     "label": "Camping and hiking",
     "text": "العملية خمسة للعميل الرابع، لوازم تخييم ومشي في شيكاغو بمية تلاتة وتسعين وتلاتة وستين من مية.",
     "audio": "audio/S19-09.mp3",
     "dur": 7.8,
     "off": 569.28,
     "rect": [
      6.25,
      74.0,
      90.0,
      8.333
     ]
    },
    {
     "id": "S19.10",
     "kind": "example",
     "label": "Jigsaw puzzles",
     "text": "العملية ستة للعميل الخامس، بازل في تشارلستون بسبعة وعشرين وتسعة وتمانين من مية.",
     "audio": "audio/S19-10.mp3",
     "dur": 6.8,
     "off": 577.08,
     "rect": [
      6.25,
      82.333,
      90.0,
      7.0
     ]
    },
    {
     "id": "S19.11",
     "kind": "note",
     "label": "Customer ID as a link",
     "text": "وهكذا باقي المعاملات، ورقم العميل هو اللي بيسمح لنا نجمع مشترياته.",
     "audio": "audio/S19-11.mp3",
     "dur": 5.52,
     "off": 583.88,
     "rect": [
      6.25,
      89.333,
      90.0,
      7.334
     ]
    }
   ]
  },
  {
   "page": 21,
   "srcPage": 20,
   "title": "Transaction Mapper",
   "label": "Transaction Mapper",
   "note": "",
   "rail": "Transaction Mapper",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "Transaction Mapper",
     "text": "إزاي نستخرج المبلغ ورقم العميل؟",
     "audio": "audio/S20-00.mp3",
     "dur": 3.4,
     "off": 589.4,
     "rect": [
      22.083,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S20.01",
     "kind": "point",
     "label": "Cache-based lookup",
     "text": "هنستخدم الكاش في مرحلة الربط.",
     "audio": "audio/S20-01.mp3",
     "dur": 2.68,
     "off": 592.8,
     "rect": [
      5.5,
      19.111,
      26.083,
      5.111
     ]
    },
    {
     "id": "S20.02",
     "kind": "point",
     "label": "Mapper code",
     "text": "نبدأ بكود المابر.",
     "audio": "audio/S20-02.mp3",
     "dur": 2.12,
     "off": 595.48,
     "rect": [
      63.417,
      23.667,
      15.0,
      4.111
     ]
    },
    {
     "id": "S20.03",
     "kind": "point",
     "label": "Imports",
     "text": "بنحدّد الحزمة وبنستورد أدوات الإدخال والإخراج وأنواع الأعداد والنصوص وكلاس مابر.",
     "audio": "audio/S20-03.mp3",
     "dur": 8.16,
     "off": 597.6,
     "rect": [
      3.0,
      32.111,
      48.583,
      27.667
     ]
    },
    {
     "id": "S20.04",
     "kind": "point",
     "label": "Output types",
     "text": "الكلاس هيرجّع مفتاح نصي وقيمة من نوع فلوت رايتابل.",
     "audio": "audio/S20-04.mp3",
     "dur": 4.48,
     "off": 605.76,
     "rect": [
      3.0,
      60.111,
      81.833,
      3.667
     ]
    },
    {
     "id": "S20.05",
     "kind": "point",
     "label": "Map parameters",
     "text": "بنعيد تعريف ماب عشان تستقبل السجل والسياق.",
     "audio": "audio/S20-05.mp3",
     "dur": 3.96,
     "off": 610.24,
     "rect": [
      3.0,
      64.111,
      85.417,
      11.889
     ]
    },
    {
     "id": "S20.06",
     "kind": "point",
     "label": "Splitting the record",
     "text": "بنحوّل السجل لنص ونقسّمه عند الفاصلة.",
     "audio": "audio/S20-06.mp3",
     "dur": 3.84,
     "off": 614.2,
     "rect": [
      8.083,
      76.111,
      37.417,
      7.889
     ]
    },
    {
     "id": "S20.07",
     "kind": "point",
     "label": "Customer ID and amount",
     "text": "بنكتب الحقل التالت، رقم العميل، كمفتاح، ومعاه الحقل الرابع بعد تحويل المبلغ لعدد عشري.",
     "audio": "audio/S20-07.mp3",
     "dur": 7.72,
     "off": 618.04,
     "rect": [
      3.0,
      84.111,
      48.833,
      15.889
     ]
    }
   ]
  },
  {
   "page": 22,
   "srcPage": 21,
   "title": "Reducer Setup and Index",
   "label": "Reducer Setup and Index",
   "note": "",
   "rail": "Reducer Setup and Index",
   "image": "slides/slide-022.webp",
   "plate": "slides/plate-022.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "Reducer Setup and Index",
     "text": "إزاي نربط رقم العميل باسمه؟",
     "audio": "audio/S21-00.mp3",
     "dur": 3.12,
     "off": 625.76,
     "rect": [
      22.083,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S21.01",
     "kind": "point",
     "label": "Cached file",
     "text": "هنقرا ملف الكاش الموزّع.",
     "audio": "audio/S21-01.mp3",
     "dur": 2.4,
     "off": 628.88,
     "rect": [
      5.5,
      19.111,
      26.083,
      5.111
     ]
    },
    {
     "id": "S21.02",
     "kind": "point",
     "label": "Setup method",
     "text": "ده كود سيت أب في الريديُوسر.",
     "audio": "audio/S21-02.mp3",
     "dur": 2.04,
     "off": 631.28,
     "rect": [
      57.0,
      21.556,
      31.833,
      3.111
     ]
    },
    {
     "id": "S21.03",
     "kind": "point",
     "label": "Index and URI fields",
     "text": "بنعرّف الريديُوسر ومصفوفة عناوين الملفات وهاش ماب نستخدمها كفهرس نصي.",
     "audio": "audio/S21-03.mp3",
     "dur": 5.92,
     "off": 633.32,
     "rect": [
      0.5,
      24.667,
      79.0,
      9.333
     ]
    },
    {
     "id": "S21.04",
     "kind": "point",
     "label": "Initialization",
     "text": "بنبدأ التهيئة ومعاها محاولة فتح الملفات.",
     "audio": "audio/S21-04.mp3",
     "dur": 3.8,
     "off": 639.24,
     "rect": [
      2.5,
      34.111,
      65.583,
      6.111
     ]
    },
    {
     "id": "S21.05",
     "kind": "point",
     "label": "Locating the file",
     "text": "بناخد ملفات الكاش من إعدادات السياق ونحدّد مسار أول ملف.",
     "audio": "audio/S21-05.mp3",
     "dur": 5.12,
     "off": 643.04,
     "rect": [
      4.417,
      40.333,
      56.083,
      8.667
     ]
    },
    {
     "id": "S21.06",
     "kind": "point",
     "label": "Opening the reader",
     "text": "بنجيب نظام الملفات ونفتح مسار القراءة ونجهّز قارئ مؤقت.",
     "audio": "audio/S21-06.mp3",
     "dur": 5.48,
     "off": 648.16,
     "rect": [
      6.333,
      49.222,
      57.084,
      9.111
     ]
    },
    {
     "id": "S21.07",
     "kind": "point",
     "label": "Reading each line",
     "text": "بنقرا سطر ورا التاني لحد نهاية الملف.",
     "audio": "audio/S21-07.mp3",
     "dur": 3.44,
     "off": 653.64,
     "rect": [
      6.333,
      58.556,
      30.417,
      6.111
     ]
    },
    {
     "id": "S21.08",
     "kind": "point",
     "label": "Building the index",
     "text": "بنقسّم السطر ونضيف أول حقل كمفتاح والتاني كاسم في الفهرس.",
     "audio": "audio/S21-08.mp3",
     "dur": 5.44,
     "off": 657.08,
     "rect": [
      6.583,
      64.778,
      26.5,
      9.222
     ]
    },
    {
     "id": "S21.09",
     "kind": "point",
     "label": "Closing streams",
     "text": "بعد ما نخلص بنقفل القارئ ومجرى البيانات.",
     "audio": "audio/S21-09.mp3",
     "dur": 3.64,
     "off": 662.52,
     "rect": [
      6.333,
      74.111,
      8.75,
      5.889
     ]
    },
    {
     "id": "S21.10",
     "kind": "note",
     "label": "Handling exceptions",
     "text": "لو حصل خطأ في القراءة، بنسجّله ونطبع تفاصيله، ولو حصل استثناء تاني بنطبع مساره.",
     "audio": "audio/S21-10.mp3",
     "dur": 6.92,
     "off": 666.16,
     "rect": [
      2.75,
      80.333,
      68.917,
      19.667
     ]
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 22,
   "title": "Reducer Aggregation",
   "label": "Reducer Aggregation",
   "note": "",
   "rail": "Reducer Aggregation",
   "image": "slides/slide-023.webp",
   "plate": "slides/plate-023.webp",
   "segments": [
    {
     "id": "S22.00",
     "kind": "title",
     "label": "Reducer Aggregation",
     "text": "إزاي نطلع إجمالي كل عميل باسمه؟",
     "audio": "audio/S22-00.mp3",
     "dur": 3.12,
     "off": 673.08,
     "rect": [
      22.083,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S22.01",
     "kind": "point",
     "label": "Cached index",
     "text": "هنستفيد من فهرس الكاش.",
     "audio": "audio/S22-01.mp3",
     "dur": 2.12,
     "off": 676.2,
     "rect": [
      5.5,
      19.111,
      26.083,
      5.111
     ]
    },
    {
     "id": "S22.02",
     "kind": "point",
     "label": "Reduce method",
     "text": "هنا دالة ريديوس.",
     "audio": "audio/S22-02.mp3",
     "dur": 2.04,
     "off": 678.32,
     "rect": [
      56.25,
      21.556,
      33.333,
      3.555
     ]
    },
    {
     "id": "S22.03",
     "kind": "point",
     "label": "Customer and amounts",
     "text": "بتستقبل رقم العميل وكل المبالغ المرتبطة بيه والسياق.",
     "audio": "audio/S22-03.mp3",
     "dur": 5.04,
     "off": 680.36,
     "rect": [
      5.5,
      34.778,
      85.417,
      11.889
     ]
    },
    {
     "id": "S22.04",
     "kind": "point",
     "label": "Summing values",
     "text": "بنبدأ من صفر ونعدّي على كل قيمة ونضيف المبلغ للمجموع.",
     "audio": "audio/S22-04.mp3",
     "dur": 4.76,
     "off": 685.4,
     "rect": [
      10.583,
      46.778,
      32.834,
      15.555
     ]
    },
    {
     "id": "S22.05",
     "kind": "point",
     "label": "Finding the name",
     "text": "بنستخدم رقم العميل كنص عشان نجيب اسمه من الفهرس.",
     "audio": "audio/S22-05.mp3",
     "dur": 4.68,
     "off": 690.16,
     "rect": [
      10.583,
      62.778,
      50.167,
      3.889
     ]
    },
    {
     "id": "S22.06",
     "kind": "point",
     "label": "Writing the total",
     "text": "وبنكتب اسم العميل ومعاه إجمالي مشترياته.",
     "audio": "audio/S22-06.mp3",
     "dur": 3.88,
     "off": 694.84,
     "rect": [
      5.833,
      66.778,
      72.084,
      12.111
     ]
    }
   ]
  },
  {
   "page": 24,
   "srcPage": 23,
   "title": "Setup and File Lifetime",
   "label": "Setup and File Lifetime",
   "note": "",
   "rail": "Setup and File Lifetime",
   "image": "slides/slide-024.webp",
   "plate": "slides/plate-024.webp",
   "segments": [
    {
     "id": "S23.00",
     "kind": "title",
     "label": "Setup and File Lifetime",
     "text": "إمتى بنجهّز البيانات وإمتى نقدر نمسحها؟",
     "audio": "audio/S23-00.mp3",
     "dur": 3.96,
     "off": 698.72,
     "rect": [
      22.083,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S23.01",
     "kind": "point",
     "label": "Distributed cache",
     "text": "الكلام هنا عن عمر ملف الكاش الموزّع.",
     "audio": "audio/S23-01.mp3",
     "dur": 3.08,
     "off": 702.68,
     "rect": [
      5.5,
      19.111,
      26.083,
      5.111
     ]
    },
    {
     "id": "S23.02",
     "kind": "point",
     "label": "Initializing resources",
     "text": "سيت أب دالة تهيئة، بنستخدمها في المابر أو الريديُوسر عشان نجهّز الموارد قبل المعالجة.",
     "audio": "audio/S23-02.mp3",
     "dur": 7.64,
     "off": 705.76,
     "rect": [
      0.75,
      28.444,
      93.667,
      19.445
     ]
    },
    {
     "id": "S23.03",
     "kind": "point",
     "label": "Reference count",
     "text": "النود مانجر بيحتفظ بعدّاد للمهام اللي بتستخدم كل ملف. بيزوّده واحد قبل تشغيل المهمة وبينقصه واحد بعد ما تخلص.",
     "audio": "audio/S23-03.mp3",
     "dur": 10.24,
     "off": 713.4,
     "rect": [
      0.75,
      50.444,
      96.417,
      26.778
     ]
    },
    {
     "id": "S23.04",
     "kind": "point",
     "label": "File deletion",
     "text": "ولما العدّاد يوصل لصفر يبقى مفيش مهمة بتستخدم الملف، وساعتها ينفع يتمسح.",
     "audio": "audio/S23-04.mp3",
     "dur": 6.56,
     "off": 723.64,
     "rect": [
      0.75,
      79.778,
      91.333,
      12.111
     ]
    }
   ]
  },
  {
   "page": 25,
   "srcPage": 24,
   "title": "Distributed Cache Driver",
   "label": "Distributed Cache Driver",
   "note": "",
   "rail": "Distributed Cache Driver",
   "image": "slides/slide-025.webp",
   "plate": "slides/plate-025.webp",
   "segments": [
    {
     "id": "S24.00",
     "kind": "title",
     "label": "Distributed Cache Driver",
     "text": "نجمع خطوات تشغيل مثال العملاء.",
     "audio": "audio/S24-00.mp3",
     "dur": 3.44,
     "off": 730.2,
     "rect": [
      22.083,
      9.333,
      50.75,
      6.889
     ]
    },
    {
     "id": "S24.01",
     "kind": "point",
     "label": "Cache file distribution",
     "text": "الدرايفر هنا بيوزّع ملف الكاش.",
     "audio": "audio/S24-01.mp3",
     "dur": 2.76,
     "off": 733.64,
     "rect": [
      5.5,
      19.111,
      26.083,
      5.111
     ]
    },
    {
     "id": "S24.02",
     "kind": "point",
     "label": "Driver entry point",
     "text": "بنعرّف كلاس الدرايفر ودالة مين بالاستثناءات اللي ممكن تحصل.",
     "audio": "audio/S24-02.mp3",
     "dur": 5.04,
     "off": 736.4,
     "rect": [
      0,
      26.667,
      99.0,
      16.333
     ]
    },
    {
     "id": "S24.03",
     "kind": "point",
     "label": "Configuration and job",
     "text": "بننشئ إعدادات ونحدّد نظام الملفات الافتراضي على الجهاز المحلي وننشئ الجوب.",
     "audio": "audio/S24-03.mp3",
     "dur": 6.76,
     "off": 741.44,
     "rect": [
      0,
      43.0,
      43.5,
      11.667
     ]
    },
    {
     "id": "S24.04",
     "kind": "point",
     "label": "Adding customer details",
     "text": "بنضيف مسار تفاصيل العملاء كعنوان ملف في الكاش.",
     "audio": "audio/S24-04.mp3",
     "dur": 4.32,
     "off": 748.2,
     "rect": [
      0,
      54.667,
      85.0,
      3.333
     ]
    },
    {
     "id": "S24.05",
     "kind": "point",
     "label": "Registering classes",
     "text": "وبنسجّل المابر والريديُوسر وكلاس الجار.",
     "audio": "audio/S24-05.mp3",
     "dur": 4.04,
     "off": 752.52,
     "rect": [
      0,
      58.0,
      38.083,
      9.333
     ]
    },
    {
     "id": "S24.06",
     "kind": "point",
     "label": "Text and FloatWritable",
     "text": "نوع مفتاح الخرج تكست وقيمته فلوت رايتابل.",
     "audio": "audio/S24-06.mp3",
     "dur": 4.64,
     "off": 756.56,
     "rect": [
      0,
      67.333,
      40.417,
      6.334
     ]
    },
    {
     "id": "S24.07",
     "kind": "point",
     "label": "Transaction input",
     "text": "بنحدّد تفاصيل المعاملات كمدخلات.",
     "audio": "audio/S24-07.mp3",
     "dur": 3.44,
     "off": 761.2,
     "rect": [
      0,
      73.667,
      97.333,
      3.333
     ]
    },
    {
     "id": "S24.08",
     "kind": "point",
     "label": "Replacing old output",
     "text": "وبنضبط مسار النتايج ونمسح المجلّد القديم في المسار ده.",
     "audio": "audio/S24-08.mp3",
     "dur": 4.68,
     "off": 764.64,
     "rect": [
      0,
      77.0,
      81.917,
      9.667
     ]
    },
    {
     "id": "S24.09",
     "kind": "point",
     "label": "Job status",
     "text": "بنستنى اكتمال الجوب وبنرجّع صفر لو نجحت أو واحد لو فشلت.",
     "audio": "audio/S24-09.mp3",
     "dur": 5.48,
     "off": 769.32,
     "rect": [
      0,
      86.667,
      43.5,
      11.666
     ]
    }
   ]
  },
  {
   "page": 26,
   "srcPage": 25,
   "title": "Map-Side and Reduce-Side Joins",
   "label": "Map-Side and Reduce-Side Joins",
   "note": "",
   "rail": "Map-Side and Reduce-Side Joins",
   "image": "slides/slide-026.webp",
   "plate": "slides/plate-026.webp",
   "segments": [
    {
     "id": "S25.00",
     "kind": "title",
     "label": "Map-Side and Reduce-Side Joins",
     "text": "إزاي نربط مجموعات بيانات كبيرة في ماب ريديوس؟",
     "audio": "audio/S25-00.mp3",
     "dur": 4.16,
     "off": 774.8,
     "rect": [
      27.417,
      9.333,
      40.0,
      6.889
     ]
    },
    {
     "id": "S25.01",
     "kind": "point",
     "label": "Higher-level frameworks",
     "text": "كتابة الربط من الصفر فيها تفاصيل كتير. أدوات زي بيج وهايف وسبارك بتقدّم الربط كعملية أساسية جاهزة.",
     "audio": "audio/S25-01.mp3",
     "dur": 9.64,
     "off": 778.96,
     "rect": [
      0.75,
      21.778,
      95.917,
      34.111
     ]
    },
    {
     "id": "S25.02",
     "kind": "point",
     "label": "Where joins run",
     "text": "لو المابر عمل الربط بنسمّيه ماب سايد جوين، ولو الريديُوسر عمله يبقى ريديوس سايد جوين.",
     "audio": "audio/S25-02.mp3",
     "dur": 6.76,
     "off": 788.6,
     "rect": [
      0.75,
      58.333,
      98.583,
      12.223
     ]
    },
    {
     "id": "S25.03",
     "kind": "point",
     "label": "Joining large inputs",
     "text": "لو المجموعتين كبار ومش هنقدر ننسخ واحدة منهم لكل جهاز، لسه نقدر نختار طريقة الربط حسب تنظيم البيانات.",
     "audio": "audio/S25-03.mp3",
     "dur": 8.72,
     "off": 795.36,
     "rect": [
      0.75,
      73.111,
      96.667,
      19.445
     ]
    }
   ]
  },
  {
   "page": 27,
   "srcPage": 26,
   "title": "Join Requirements",
   "label": "Join Requirements",
   "note": "",
   "rail": "Join Requirements",
   "image": "slides/slide-027.webp",
   "plate": "slides/plate-027.webp",
   "segments": [
    {
     "id": "S26.00",
     "kind": "title",
     "label": "Join Requirements",
     "text": "إيه متطلبات كل نوع من الربط؟",
     "audio": "audio/S26-00.mp3",
     "dur": 2.8,
     "off": 804.08,
     "rect": [
      27.417,
      9.333,
      40.0,
      6.889
     ]
    },
    {
     "id": "S26.01",
     "kind": "point",
     "label": "SQL analogy",
     "text": "زي ما بنربط بيانات من جداول مختلفة في إس كيو إل، عندنا هنا طريقتين للربط.",
     "audio": "audio/S26-01.mp3",
     "dur": 5.84,
     "off": 806.88,
     "rect": [
      0.5,
      21.889,
      94.75,
      21.222
     ]
    },
    {
     "id": "S26.02",
     "kind": "point",
     "label": "Sorted map inputs",
     "text": "في ماب سايد جوين الربط بيتم في المابر، وضروري المدخلات تكون متقسّمة ومترتّبة حسب المفاتيح بالشكل المناسب.",
     "audio": "audio/S26-02.mp3",
     "dur": 8.44,
     "off": 812.72,
     "rect": [
      0.667,
      45.889,
      98.416,
      29.222
     ]
    },
    {
     "id": "S26.03",
     "kind": "point",
     "label": "Reduce phase",
     "text": "في ريديوس سايد جوين بنأجّل الربط لمرحلة الريديُوس، وده أسهل في التنفيذ.",
     "audio": "audio/S26-03.mp3",
     "dur": 5.44,
     "off": 821.16,
     "rect": [
      0.5,
      77.889,
      97.167,
      13.222
     ]
    }
   ]
  },
  {
   "page": 28,
   "srcPage": 27,
   "title": "Reduce Join",
   "label": "Reduce Join",
   "note": "",
   "rail": "Reduce Join",
   "image": "slides/slide-028.webp",
   "plate": "slides/plate-028.webp",
   "segments": [
    {
     "id": "S27.00",
     "kind": "title",
     "label": "Reduce Join",
     "text": "نركّز على الربط في ماب ريديوس.",
     "audio": "audio/S27-00.mp3",
     "dur": 3.8,
     "off": 826.6,
     "rect": [
      27.417,
      9.333,
      40.0,
      6.889
     ]
    },
    {
     "id": "S27.01",
     "kind": "point",
     "label": "Reducer-side joining",
     "text": "هنستخدم ريديوس جوين.",
     "audio": "audio/S27-01.mp3",
     "dur": 2.6,
     "off": 830.4,
     "rect": [
      3.833,
      16.889,
      18.0,
      5.222
     ]
    },
    {
     "id": "S27.02",
     "kind": "point",
     "label": "Shuffle cost",
     "text": "الطريقة دي أعمّ، لأن المدخلات مش محتاجة ترتيب مخصوص. تكلفتها أكبر عشان المجموعتين لازم يعدّوا على مرحلة الشافل.",
     "audio": "audio/S27-02.mp3",
     "dur": 8.72,
     "off": 833.0,
     "rect": [
      1.583,
      25.778,
      95.584,
      19.444
     ]
    },
    {
     "id": "S27.03",
     "kind": "point",
     "label": "Source tags and join keys",
     "text": "المابر بيعلّم كل سجل بعلامة توضّح مصدره وبيختار مفتاح الربط كمفتاح للخرج، فتتجمع السجلات اللي لها نفس المفتاح عند الريديُوسر.",
     "audio": "audio/S27-03.mp3",
     "dur": 11.4,
     "off": 841.72,
     "rect": [
      1.583,
      47.778,
      97.5,
      19.444
     ]
    },
    {
     "id": "S27.04",
     "kind": "point",
     "label": "Implementation steps",
     "text": "خلّينا نحدّد الخطوات اللي بتخلّي الفكرة دي تشتغل.",
     "audio": "audio/S27-04.mp3",
     "dur": 3.56,
     "off": 853.12,
     "rect": [
      1.583,
      68.222,
      73.917,
      4.778
     ]
    }
   ]
  },
  {
   "page": 29,
   "srcPage": 28,
   "title": "Reduce Join Steps",
   "label": "Reduce Join Steps",
   "note": "",
   "rail": "Reduce Join Steps",
   "image": "slides/slide-029.webp",
   "plate": "slides/plate-029.webp",
   "segments": [
    {
     "id": "S28.00",
     "kind": "title",
     "label": "Reduce Join Steps",
     "text": "الربط بيمشي بترتيب محدّد.",
     "audio": "audio/S28-00.mp3",
     "dur": 2.72,
     "off": 856.68,
     "rect": [
      27.417,
      9.333,
      40.0,
      6.667
     ]
    },
    {
     "id": "S28.01",
     "kind": "point",
     "label": "Reduce-side workflow",
     "text": "نعدّ خطوات ريديوس جوين.",
     "audio": "audio/S28-01.mp3",
     "dur": 3.04,
     "off": 859.4,
     "rect": [
      3.833,
      16.889,
      44.084,
      5.222
     ]
    },
    {
     "id": "S28.02",
     "kind": "point",
     "label": "Read inputs",
     "text": "المابر بيقرا المدخلات اللي هنربطها على عمود مشترك أو مفتاح ربط.",
     "audio": "audio/S28-02.mp3",
     "dur": 5.72,
     "off": 862.44,
     "rect": [
      1.667,
      26.444,
      96.166,
      12.112
     ]
    },
    {
     "id": "S28.03",
     "kind": "point",
     "label": "Tag the source",
     "text": "بيضيف علامة تميّز مصدر كل سجل سواء كان مجموعة بيانات أو قاعدة بيانات مختلفة.",
     "audio": "audio/S28-03.mp3",
     "dur": 7.32,
     "off": 868.16,
     "rect": [
      1.417,
      41.111,
      97.916,
      12.111
     ]
    },
    {
     "id": "S28.04",
     "kind": "point",
     "label": "Emit the join key",
     "text": "بيطلّع زوج وسيط مفتاحه هو مفتاح الربط نفسه.",
     "audio": "audio/S28-04.mp3",
     "dur": 4.84,
     "off": 875.48,
     "rect": [
      1.417,
      55.778,
      98.583,
      12.111
     ]
    },
    {
     "id": "S28.05",
     "kind": "point",
     "label": "Group by key",
     "text": "بعد الشافل والترتيب، بيوصل للريديُوسر كل مفتاح ومعاه قايمة قيم.",
     "audio": "audio/S28-05.mp3",
     "dur": 5.92,
     "off": 880.32,
     "rect": [
      1.333,
      70.556,
      86.334,
      12.111
     ]
    },
    {
     "id": "S28.06",
     "kind": "point",
     "label": "Combine and aggregate",
     "text": "وفي الآخر الريديُوسر بيربط القيم باستخدام المفتاح ويطلّع النتيجة المجمّعة.",
     "audio": "audio/S28-06.mp3",
     "dur": 6.4,
     "off": 886.24,
     "rect": [
      1.417,
      85.222,
      96.5,
      12.111
     ]
    }
   ]
  },
  {
   "page": 30,
   "srcPage": 29,
   "title": "Customer Join Task",
   "label": "Customer Join Task",
   "note": "",
   "rail": "Customer Join Task",
   "image": "slides/slide-030.webp",
   "plate": "slides/plate-030.webp",
   "segments": [
    {
     "id": "S29.00",
     "kind": "title",
     "label": "Customer Join Task",
     "text": "نطبّق الربط على بيانات العملاء.",
     "audio": "audio/S29-00.mp3",
     "dur": 2.8,
     "off": 892.64,
     "rect": [
      27.417,
      9.333,
      40.0,
      6.667
     ]
    },
    {
     "id": "S29.01",
     "kind": "point",
     "label": "Reduce join",
     "text": "الطريقة هنا ريديوس جوين.",
     "audio": "audio/S29-01.mp3",
     "dur": 2.76,
     "off": 895.44,
     "rect": [
      3.833,
      16.889,
      27.5,
      5.222
     ]
    },
    {
     "id": "S29.02",
     "kind": "example",
     "label": "Two sports datasets",
     "text": "عندنا مجموعتين بيانات لمشتريات رياضية.",
     "audio": "audio/S29-02.mp3",
     "dur": 3.68,
     "off": 898.2,
     "rect": [
      4.083,
      37.444,
      70.584,
      4.778
     ]
    },
    {
     "id": "S29.03",
     "kind": "example",
     "label": "Customer details",
     "text": "تفاصيل العملاء فيها بيانات كل عميل.",
     "audio": "audio/S29-03.mp3",
     "dur": 3.76,
     "off": 901.88,
     "rect": [
      4.0,
      44.667,
      68.917,
      4.666
     ]
    },
    {
     "id": "S29.04",
     "kind": "example",
     "label": "Transaction details",
     "text": "وتفاصيل المعاملات بتسجّل مشترياته.",
     "audio": "audio/S29-04.mp3",
     "dur": 3.28,
     "off": 905.64,
     "rect": [
      3.833,
      52.111,
      92.167,
      4.556
     ]
    },
    {
     "id": "S29.05",
     "kind": "point",
     "label": "Required result",
     "text": "المطلوب نطلع الاسم الأول مع إجمالي المصروفات عن طريق الربط عند الريديُوسر.",
     "audio": "audio/S29-05.mp3",
     "dur": 6.56,
     "off": 908.92,
     "rect": [
      3.833,
      64.333,
      91.75,
      12.111
     ]
    }
   ]
  },
  {
   "page": 31,
   "srcPage": 30,
   "title": "Customer Mapper",
   "label": "Customer Mapper",
   "note": "",
   "rail": "Customer Mapper",
   "image": "slides/slide-031.webp",
   "plate": "slides/plate-031.webp",
   "segments": [
    {
     "id": "S30.00",
     "kind": "title",
     "label": "Customer Mapper",
     "text": "هنربط العملاء بالمعاملات في ماب ريديوس.",
     "audio": "audio/S30-00.mp3",
     "dur": 3.72,
     "off": 915.48,
     "rect": [
      27.417,
      9.333,
      40.0,
      6.667
     ]
    },
    {
     "id": "S30.01",
     "kind": "point",
     "label": "Reduce join",
     "text": "الطريقة هي ريديوس جوين.",
     "audio": "audio/S30-01.mp3",
     "dur": 2.84,
     "off": 919.2,
     "rect": [
      3.833,
      16.889,
      27.5,
      5.222
     ]
    },
    {
     "id": "S30.02",
     "kind": "point",
     "label": "First mapper",
     "text": "المابر الأول لبيانات العملاء.",
     "audio": "audio/S30-02.mp3",
     "dur": 2.72,
     "off": 922.04,
     "rect": [
      57.833,
      21.333,
      32.584,
      4.111
     ]
    },
    {
     "id": "S30.03",
     "kind": "point",
     "label": "Imports",
     "text": "بنستورد أدوات الإدخال والإخراج والأنواع وكلاس مابر.",
     "audio": "audio/S30-03.mp3",
     "dur": 4.72,
     "off": 924.76,
     "rect": [
      4.667,
      26.222,
      52.916,
      16.556
     ]
    },
    {
     "id": "S30.04",
     "kind": "point",
     "label": "Text output",
     "text": "المابر ده هيطلّع مفتاح وقيمة من نوع تكست.",
     "audio": "audio/S30-04.mp3",
     "dur": 4.2,
     "off": 929.48,
     "rect": [
      4.667,
      42.778,
      74.0,
      5.778
     ]
    },
    {
     "id": "S30.05",
     "kind": "point",
     "label": "Map method",
     "text": "بنعيد تعريف ماب، والتعليق جوه الدالة خاص بالقالب اللي ولّدها.",
     "audio": "audio/S30-05.mp3",
     "dur": 5.72,
     "off": 933.68,
     "rect": [
      4.667,
      52.889,
      87.833,
      21.889
     ]
    },
    {
     "id": "S30.06",
     "kind": "point",
     "label": "Splitting fields",
     "text": "بنحوّل السجل لنص ونقسّمه على الفاصلة.",
     "audio": "audio/S30-06.mp3",
     "dur": 4.08,
     "off": 939.4,
     "rect": [
      9.667,
      75.111,
      42.0,
      8.556
     ]
    },
    {
     "id": "S30.07",
     "kind": "point",
     "label": "The cname tag",
     "text": "بنكتب رقم العميل من أول حقل كمفتاح، والقيمة علامة سي نيم وبعدها الاسم الأول.",
     "audio": "audio/S30-07.mp3",
     "dur": 7.2,
     "off": 943.48,
     "rect": [
      5.0,
      84.0,
      88.417,
      16.0
     ]
    }
   ]
  },
  {
   "page": 32,
   "srcPage": 31,
   "title": "Transaction Mapper for Join",
   "label": "Transaction Mapper for Join",
   "note": "",
   "rail": "Transaction Mapper for Join",
   "image": "slides/slide-032.webp",
   "plate": "slides/plate-032.webp",
   "segments": [
    {
     "id": "S31.00",
     "kind": "title",
     "label": "Transaction Mapper for Join",
     "text": "نكمّل للمابر اللي بعده.",
     "audio": "audio/S31-00.mp3",
     "dur": 2.08,
     "off": 950.68,
     "rect": [
      27.417,
      9.333,
      40.0,
      6.667
     ]
    },
    {
     "id": "S31.01",
     "kind": "point",
     "label": "Reduce join",
     "text": "وده كوده كامل.",
     "audio": "audio/S31-01.mp3",
     "dur": 2.0,
     "off": 952.76,
     "rect": [
      3.833,
      16.889,
      27.5,
      5.222
     ]
    },
    {
     "id": "S31.02",
     "kind": "point",
     "label": "Second mapper",
     "text": "المابر التاني لبيانات المعاملات.",
     "audio": "audio/S31-02.mp3",
     "dur": 3.28,
     "off": 954.76,
     "rect": [
      54.833,
      19.556,
      37.834,
      4.111
     ]
    },
    {
     "id": "S31.03",
     "kind": "point",
     "label": "Package and imports",
     "text": "بنحدّد حزمة الكود ونستورد الأدوات والأنواع والمابر.",
     "audio": "audio/S31-03.mp3",
     "dur": 5.36,
     "off": 958.04,
     "rect": [
      3.833,
      31.667,
      52.917,
      21.777
     ]
    },
    {
     "id": "S31.04",
     "kind": "point",
     "label": "Text output",
     "text": "بنعرّف مابر اتنين بمخرجات نصية.",
     "audio": "audio/S31-04.mp3",
     "dur": 3.48,
     "off": 963.4,
     "rect": [
      3.833,
      53.889,
      74.75,
      4.555
     ]
    },
    {
     "id": "S31.05",
     "kind": "point",
     "label": "Map method",
     "text": "بنعيد تعريف ماب لاستقبال كل سجل.",
     "audio": "audio/S31-05.mp3",
     "dur": 4.04,
     "off": 966.88,
     "rect": [
      3.833,
      62.778,
      79.084,
      13.222
     ]
    },
    {
     "id": "S31.06",
     "kind": "point",
     "label": "Parsing the transaction",
     "text": "بنحوّله لنص ونقسّمه عند الفاصلة.",
     "audio": "audio/S31-06.mp3",
     "dur": 3.48,
     "off": 970.92,
     "rect": [
      9.5,
      76.111,
      41.333,
      8.556
     ]
    },
    {
     "id": "S31.07",
     "kind": "point",
     "label": "The camount tag",
     "text": "المفتاح هو رقم العميل من تالت حقل، والقيمة علامة سي أماونت ومعاها المبلغ من رابع حقل.",
     "audio": "audio/S31-07.mp3",
     "dur": 8.6,
     "off": 974.4,
     "rect": [
      3.917,
      85.0,
      75.333,
      15.0
     ]
    }
   ]
  },
  {
   "page": 33,
   "srcPage": 32,
   "title": "Tagged Mapper Output",
   "label": "Tagged Mapper Output",
   "note": "",
   "rail": "Tagged Mapper Output",
   "image": "slides/slide-033.webp",
   "plate": "slides/plate-033.webp",
   "segments": [
    {
     "id": "S32.00",
     "kind": "title",
     "label": "Tagged Mapper Output",
     "text": "بعد المابرين، إيه اللي بيوصل للشافل؟",
     "audio": "audio/S32-00.mp3",
     "dur": 3.48,
     "off": 983.0,
     "rect": [
      27.417,
      9.333,
      40.0,
      6.667
     ]
    },
    {
     "id": "S32.01",
     "kind": "point",
     "label": "Reduce join",
     "text": "العلامة هي اللي بتحمي النوعين من بعض.",
     "audio": "audio/S32-01.mp3",
     "dur": 2.96,
     "off": 986.48,
     "rect": [
      3.833,
      16.889,
      27.5,
      5.222
     ]
    },
    {
     "id": "S32.02",
     "kind": "point",
     "label": "Two mapper outputs",
     "text": "نقارن خرج المابر قبل التجميع.",
     "audio": "audio/S32-02.mp3",
     "dur": 3.24,
     "off": 989.44,
     "rect": [
      54.833,
      19.556,
      37.834,
      4.111
     ]
    },
    {
     "id": "S32.03",
     "kind": "example",
     "label": "Tagged names",
     "text": "المابر الأول بيطلّع رقم أربعة مليون وواحد مع علامة الاسم وكريستينا، والرقم اللي بعده مع بيج.",
     "audio": "audio/S32-03.mp3",
     "dur": 8.2,
     "off": 992.68,
     "rect": [
      0,
      30.667,
      96.0,
      12.111
     ]
    },
    {
     "id": "S32.04",
     "kind": "example",
     "label": "Tagged amounts",
     "text": "المابر التاني بيستخدم علامة المبلغ، زي أربعين وتلاتة وتلاتين من مية للأول، ومية تمانية وتسعين وأربعة وأربعين من مية للتاني.",
     "audio": "audio/S32-04.mp3",
     "dur": 9.76,
     "off": 1000.88,
     "rect": [
      0,
      45.333,
      95.583,
      11.889
     ]
    },
    {
     "id": "S32.05",
     "kind": "point",
     "label": "Shuffle and sort",
     "text": "بعد النقل والترتيب القيم بتتجمّع حسب المفتاح.",
     "audio": "audio/S32-05.mp3",
     "dur": 4.28,
     "off": 1010.64,
     "rect": [
      0,
      60.0,
      41.333,
      4.778
     ]
    },
    {
     "id": "S32.06",
     "kind": "example",
     "label": "Values for Kristina",
     "text": "بنلاقي تحت رقم كريستينا اسمها وبعدين المبالغ، منها أربعين وتلاتة وتلاتين من مية وسبعة وأربعين وخمسة من مية.",
     "audio": "audio/S32-06.mp3",
     "dur": 9.48,
     "off": 1014.92,
     "rect": [
      2.25,
      67.222,
      96.75,
      4.778
     ]
    }
   ]
  },
  {
   "page": 34,
   "srcPage": 33,
   "title": "Join Reducer",
   "label": "Join Reducer",
   "note": "",
   "rail": "Join Reducer",
   "image": "slides/slide-034.webp",
   "plate": "slides/plate-034.webp",
   "segments": [
    {
     "id": "S33.00",
     "kind": "title",
     "label": "Join Reducer",
     "text": "دور الريديُوسر بقى.",
     "audio": "audio/S33-00.mp3",
     "dur": 1.76,
     "off": 1024.4,
     "rect": [
      27.417,
      9.333,
      40.0,
      6.667
     ]
    },
    {
     "id": "S33.01",
     "kind": "point",
     "label": "Reduce join",
     "text": "بتتحوّل القيم لنتيجة واحدة.",
     "audio": "audio/S33-01.mp3",
     "dur": 3.36,
     "off": 1026.16,
     "rect": [
      3.833,
      16.889,
      27.5,
      5.222
     ]
    },
    {
     "id": "S33.02",
     "kind": "point",
     "label": "Reducer code",
     "text": "هنا كود الريديُوسر.",
     "audio": "audio/S33-02.mp3",
     "dur": 2.08,
     "off": 1029.52,
     "rect": [
      65.75,
      19.556,
      16.0,
      3.555
     ]
    },
    {
     "id": "S33.03",
     "kind": "point",
     "label": "Imports and types",
     "text": "بنستورد أنواع النصوص وكلاس الريديُوسر ونعرّف الأنواع كلها كنصوص.",
     "audio": "audio/S33-03.mp3",
     "dur": 5.52,
     "off": 1031.6,
     "rect": [
      2.333,
      26.0,
      65.417,
      16.0
     ]
    },
    {
     "id": "S33.04",
     "kind": "point",
     "label": "Reduce method",
     "text": "بنعيد تعريف ريديوس عشان توصل لها القيم المتجمّعة لكل عميل.",
     "audio": "audio/S33-04.mp3",
     "dur": 5.36,
     "off": 1037.12,
     "rect": [
      2.333,
      42.0,
      82.417,
      12.0
     ]
    },
    {
     "id": "S33.05",
     "kind": "point",
     "label": "Initial name and amount",
     "text": "نبدأ باسم فاضي ومبلغ صفر.",
     "audio": "audio/S33-05.mp3",
     "dur": 2.84,
     "off": 1042.48,
     "rect": [
      6.75,
      54.0,
      18.417,
      7.889
     ]
    },
    {
     "id": "S33.06",
     "kind": "point",
     "label": "Parsing tags",
     "text": "نعدّي على كل قيمة ونفصل العلامة عن البيانات عند المسافة.",
     "audio": "audio/S33-06.mp3",
     "dur": 5.28,
     "off": 1045.32,
     "rect": [
      6.75,
      62.0,
      38.667,
      8.0
     ]
    },
    {
     "id": "S33.07",
     "kind": "point",
     "label": "Name branch",
     "text": "لو العلامة سي نيم، نحفظ الاسم.",
     "audio": "audio/S33-07.mp3",
     "dur": 3.0,
     "off": 1050.6,
     "rect": [
      9.167,
      70.0,
      30.5,
      7.889
     ]
    },
    {
     "id": "S33.08",
     "kind": "point",
     "label": "Amount branch",
     "text": "ولو سي أماونت، نحوّل القيمة لرقم ونزوّد بيه الإجمالي.",
     "audio": "audio/S33-08.mp3",
     "dur": 4.64,
     "off": 1053.6,
     "rect": [
      6.833,
      78.0,
      48.834,
      11.333
     ]
    },
    {
     "id": "S33.09",
     "kind": "point",
     "label": "Writing the result",
     "text": "في النهاية بنكتب الاسم والإجمالي بعد تحويله لنص.",
     "audio": "audio/S33-09.mp3",
     "dur": 4.76,
     "off": 1058.24,
     "rect": [
      2.25,
      89.889,
      72.833,
      10.111
     ]
    }
   ]
  },
  {
   "page": 35,
   "srcPage": 34,
   "title": "MultipleInputs Driver",
   "label": "MultipleInputs Driver",
   "note": "",
   "rail": "MultipleInputs Driver",
   "image": "slides/slide-035.webp",
   "plate": "slides/plate-035.webp",
   "segments": [
    {
     "id": "S34.00",
     "kind": "title",
     "label": "MultipleInputs Driver",
     "text": "باقي حاجة واحدة: إزاي بنشغّل الجوب ده.",
     "audio": "audio/S34-00.mp3",
     "dur": 3.76,
     "off": 1063.0,
     "rect": [
      27.417,
      9.333,
      40.0,
      6.667
     ]
    },
    {
     "id": "S34.01",
     "kind": "point",
     "label": "Reduce join",
     "text": "اللي بيربط المدخلين ببعض.",
     "audio": "audio/S34-01.mp3",
     "dur": 2.56,
     "off": 1066.76,
     "rect": [
      3.833,
      16.889,
      27.5,
      5.222
     ]
    },
    {
     "id": "S34.02",
     "kind": "point",
     "label": "Driver code",
     "text": "نختم بكود الدرايفر.",
     "audio": "audio/S34-02.mp3",
     "dur": 2.44,
     "off": 1069.32,
     "rect": [
      67.0,
      19.556,
      13.5,
      3.555
     ]
    },
    {
     "id": "S34.03",
     "kind": "point",
     "label": "Entry point",
     "text": "بنبدأ بكلاس الدرايفر ودالة مين.",
     "audio": "audio/S34-03.mp3",
     "dur": 3.16,
     "off": 1071.76,
     "rect": [
      4.083,
      25.556,
      75.167,
      10.777
     ]
    },
    {
     "id": "S34.04",
     "kind": "point",
     "label": "Configuration and job",
     "text": "بنجهّز الإعدادات وننشئ جوب ريديوس جوين.",
     "audio": "audio/S34-04.mp3",
     "dur": 4.4,
     "off": 1074.92,
     "rect": [
      8.5,
      36.333,
      40.667,
      7.0
     ]
    },
    {
     "id": "S34.05",
     "kind": "point",
     "label": "JAR and reducer",
     "text": "بنحدّد نظام الملفات وكلاس الجار والريديُوسر.",
     "audio": "audio/S34-05.mp3",
     "dur": 4.2,
     "off": 1079.32,
     "rect": [
      7.917,
      43.333,
      41.416,
      10.667
     ]
    },
    {
     "id": "S34.06",
     "kind": "point",
     "label": "Text output types",
     "text": "وبنضبط نوع المفتاح والقيمة في الخرج على تكست.",
     "audio": "audio/S34-06.mp3",
     "dur": 3.8,
     "off": 1083.52,
     "rect": [
      8.25,
      54.0,
      31.75,
      7.0
     ]
    },
    {
     "id": "S34.07",
     "kind": "point",
     "label": "Customer input",
     "text": "باستخدام مالتيبل إنبوتس بنربط مسار بيانات العملاء بتكست إنبوت فورمات والمابر الأول.",
     "audio": "audio/S34-07.mp3",
     "dur": 8.16,
     "off": 1087.32,
     "rect": [
      4.083,
      61.0,
      88.0,
      10.667
     ]
    },
    {
     "id": "S34.08",
     "kind": "point",
     "label": "Transaction input",
     "text": "وبنربط مسار المعاملات بنفس طريقة القراءة والمابر التاني.",
     "audio": "audio/S34-08.mp3",
     "dur": 4.32,
     "off": 1095.48,
     "rect": [
      4.083,
      71.667,
      71.417,
      10.666
     ]
    },
    {
     "id": "S34.09",
     "kind": "point",
     "label": "Output path",
     "text": "بنمسح مجلّد الخرج القديم ونحدّد مكان النتايج.",
     "audio": "audio/S34-09.mp3",
     "dur": 4.52,
     "off": 1099.8,
     "rect": [
      8.5,
      82.444,
      79.917,
      6.889
     ]
    },
    {
     "id": "S34.10",
     "kind": "point",
     "label": "Job completion",
     "text": "وبنشغّل الجوب ونستنى النتيجة، صفر للنجاح وواحد للفشل.",
     "audio": "audio/S34-10.mp3",
     "dur": 5.36,
     "off": 1104.32,
     "rect": [
      4.333,
      89.556,
      47.25,
      10.444
     ]
    }
   ]
  },
  {
   "page": 36,
   "srcPage": 36,
   "title": "بيانات زيادة، وطريقين توصّلها",
   "label": "بيانات زيادة، وطريقين توصّلها",
   "note": "",
   "rail": "بيانات زيادة، وطريقين توصّلها",
   "image": "slides/slide-036.webp",
   "plate": "slides/slide-036.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "بيانات زيادة، وطريقين توصّلها",
     "text": "خلاصة المحاضرة دي في تلات حاجات. الأولى إن البيانات المساعدة مش رفاهية، أي جوب محتاج معلومة زيادة عن البيانات وهو شغال. والتانية إن لهادوب طريقين: إعدادات الجوب للبيانات الصغيرة، بس كل البنود بتتحمّل في ذاكرة كل مهمة، فما نعدّيش كام كيلوبايت. والكاش الموزّع لما البيانات تبقى ملفات أو أكبر، وهادوب بينسخ الملف مرة واحدة لكل عُقدة في الجوب.",
     "audio": "audio/R1.mp3",
     "dur": 25.16,
     "off": 1109.68,
     "rect": null
    }
   ]
  },
  {
   "page": 37,
   "srcPage": 37,
   "title": "الربط بيتحسم عند الريديُوسر",
   "label": "الربط بيتحسم عند الريديُوسر",
   "note": "",
   "rail": "الربط بيتحسم عند الريديُوسر",
   "image": "slides/slide-037.webp",
   "plate": "slides/slide-037.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "الربط بيتحسم عند الريديُوسر",
     "text": "والتالتة إن الربط في ماب ريديوس بيتحسم عند الريديُوسر: كل مابر بيلزق علامة على السجل توضّح مصدره، ويطلّع رقم العميل كمفتاح، فالشافل بيجمّع الاسم والمبالغ تحت نفس المفتاح، والريديُوسر بيفصل العلامة ويجمع. والدرايفر هو اللي بيحط ملف الكاش، والريديُوسر بيقراه مرة واحدة في سيت أب ويبني فهرس في الذاكرة. وماب سايد جوين أسرع بس بيطلب المدخلات متقسّمة ومترتّبة، وريديوس جوين أعمّ وأسهل وأغلى.",
     "audio": "audio/R2.mp3",
     "dur": 30.28,
     "off": 1134.84,
     "rect": null
    }
   ]
  },
  {
   "page": 38,
   "srcPage": 38,
   "title": "خريطة Tom White",
   "label": "خريطة Tom White",
   "note": "",
   "rail": "خريطة Tom White",
   "image": "slides/slide-038.webp",
   "plate": "slides/slide-038.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "خريطة Tom White",
     "text": "وعلى خريطة الكتاب، المحاضرة دي جوه Part II، جزء MapReduce، عند الفصل اللي بيتكلم عن الميزات: الربط والبيانات المساعدة والكاش الموزّع. وكل اللي جاي بعد كده من أدوات زي Hive وSpark بيبني على الفكرة دي. وخلاصة المحاضرة في سطر: البيانات المساعدة بتتحل بالحجم، والربط بيتحل بالعلامة، والدرايفر هو اللي بيظبط الاتنين.",
     "audio": "audio/R3.mp3",
     "dur": 24.0,
     "off": 1165.12,
     "rect": null
    }
   ]
  }
 ],
 "totalDur": 1189.12
}
window.CH1_MANIFEST ={
 "version": 4,
 "title": "Big Data Technologies (IS 365) - Lecture 4",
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
   "title": "Reading Data in MapReduce"
  },
  {
   "page": 6,
   "title": "Text Input Formats"
  },
  {
   "page": 15,
   "title": "Sequence Files"
  },
  {
   "page": 23,
   "title": "RecordReader and Word Count"
  },
  {
   "page": 30,
   "title": "Serialization and Hadoop Workloads"
  },
  {
   "page": 33,
   "title": "Website Traffic Analysis"
  },
  {
   "page": 44,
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
     "dur": 5.48,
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
     "label": "Lecture 4",
     "text": "دي المحاضرة الرابعة.",
     "audio": "audio/S01-01.mp3",
     "dur": 1.72,
     "off": 5.48,
     "rect": [
      41.5,
      55.222,
      17.25,
      5.0
     ]
    },
    {
     "id": "S01.02",
     "kind": "point",
     "label": "MapReduce",
     "text": "موضوعنا هو ماب ريديوس.",
     "audio": "audio/S01-02.mp3",
     "dur": 2.96,
     "off": 7.2,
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
     "text": "المحاضرة للدكتور وائل عباس، للعام الدراسي ألفين ستة وعشرين، ألفين سبعة وعشرين.",
     "audio": "audio/S01-03.mp3",
     "dur": 4.48,
     "off": 10.16,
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
     "dur": 6.92,
     "off": 14.64,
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
     "text": "المحاضرة دي بتكمّل ماب ريديوس، وبتجاوب على سؤال واحد: البيانات بتوصل للمابرز إزاي. هنمشي على ست محطات بالترتيب. الأولى: شكل قراءة البيانات في ماب ريديوس، الـ InputFormat والـ InputSplit. التانية: صيغ النص، Text و KeyValue و NLine، وإزاي السطر بيتقسم على المابرز. التالتة: الـ SequenceFile، وليه الملفات الصغيرة مشكلة وبيتحل إزاي. الرابعة: الـ RecordReader، وبعده مثال الوورد كاونت كود كامل: مابر وريدوسر ودرايفر. الخامسة: التسلسل والـ Writable، وإمتى هادوب مناسب وإمتى لأ. والسادسة: مثال حقيقي كامل، تحليل لوج موقع، من أول ما الـ InputFormat يخطط لحد ما الـ Reducer يطلع النتيجة. الفكرة اللي بتجمع الست محطات إن ماب ريديوس مش بيقرا ملف، هو بيقرا splits، وكل حاجة بعد كده مبنية على القرار ده.",
     "audio": "audio/I01.mp3",
     "dur": 54.64,
     "off": 21.56,
     "rect": null
    }
   ]
  },
  {
   "page": 3,
   "srcPage": 2,
   "title": "Reading Data in MapReduce",
   "label": "Reading Data in MapReduce",
   "note": "",
   "rail": "Reading Data in MapReduce",
   "image": "slides/slide-003.webp",
   "plate": "slides/plate-003.webp",
   "segments": [
    {
     "id": "S02.00",
     "kind": "title",
     "label": "Reading Data in MapReduce",
     "text": "إزاي بنقرا البيانات في ماب ريديوس؟",
     "audio": "audio/S02-00.mp3",
     "dur": 2.8,
     "off": 76.2,
     "rect": [
      17.167,
      9.333,
      57.5,
      6.889
     ]
    },
    {
     "id": "S02.01",
     "kind": "point",
     "label": "Supported data sources",
     "text": "هادوب بيتعامل مع أشكال كتير من البيانات، من الملفات النصية البسيطة لحد قواعد البيانات.",
     "audio": "audio/S02-01.mp3",
     "dur": 7.0,
     "off": 79.0,
     "rect": [
      4.083,
      23.444,
      95.417,
      11.445
     ]
    },
    {
     "id": "S02.02",
     "kind": "point",
     "label": "Three reading components",
     "text": "عندنا تلات مكونات أساسية في جافا بتشارك في القراءة.",
     "audio": "audio/S02-02.mp3",
     "dur": 3.92,
     "off": 86.0,
     "rect": [
      4.083,
      40.0,
      95.417,
      12.111
     ]
    },
    {
     "id": "S02.03",
     "kind": "point",
     "label": "InputSplitter",
     "text": "أول واحد مسؤول عن تقسيم المدخلات.",
     "audio": "audio/S02-03.mp3",
     "dur": 3.32,
     "off": 89.92,
     "rect": [
      9.0,
      56.444,
      23.0,
      4.889
     ]
    },
    {
     "id": "S02.04",
     "kind": "point",
     "label": "RecordReader",
     "text": "والتاني ريكورد ريدر، وده بيقرا السجلات.",
     "audio": "audio/S02-04.mp3",
     "dur": 4.04,
     "off": 93.24,
     "rect": [
      8.833,
      65.778,
      25.0,
      4.0
     ]
    },
    {
     "id": "S02.05",
     "kind": "point",
     "label": "InputFormat",
     "text": "والتالت إنبوت فورمات، وده بيحدّد طريقة التعامل مع المدخلات.",
     "audio": "audio/S02-05.mp3",
     "dur": 5.28,
     "off": 97.28,
     "rect": [
      8.833,
      74.889,
      23.084,
      4.778
     ]
    }
   ]
  },
  {
   "page": 4,
   "srcPage": 3,
   "title": "Input Pipeline",
   "label": "Input Pipeline",
   "note": "",
   "rail": "Input Pipeline",
   "image": "slides/slide-004.webp",
   "plate": "slides/plate-004.webp",
   "segments": [
    {
     "id": "S03.00",
     "kind": "title",
     "label": "Input Pipeline",
     "text": "خلّينا نمشي مع الأسهم عشان نشوف دور كل مكوّن.",
     "audio": "audio/S03-00.mp3",
     "dur": 3.88,
     "off": 102.56,
     "rect": [
      16.667,
      9.333,
      58.5,
      6.889
     ]
    },
    {
     "id": "S03.01",
     "kind": "point",
     "label": "Reading and splitting",
     "text": "إنبوت فورمات بيحدّد هنقرا البيانات ونقسّمها إزاي.",
     "audio": "audio/S03-01.mp3",
     "dur": 3.96,
     "off": 106.44,
     "rect": [
      8.917,
      41.333,
      32.416,
      23.223
     ]
    },
    {
     "id": "S03.02",
     "kind": "point",
     "label": "Portion to process",
     "text": "إنبوت سبليت بيوصف الجزء اللي هنعالجه.",
     "audio": "audio/S03-02.mp3",
     "dur": 3.4,
     "off": 110.4,
     "rect": [
      42.167,
      34.444,
      30.416,
      37.112
     ]
    },
    {
     "id": "S03.03",
     "kind": "point",
     "label": "Reading records",
     "text": "وريكورد ريدر هو اللي بيقرا البيانات فعليًا.",
     "audio": "audio/S03-03.mp3",
     "dur": 3.36,
     "off": 113.8,
     "rect": [
      73.417,
      44.444,
      23.583,
      17.112
     ]
    }
   ]
  },
  {
   "page": 5,
   "srcPage": 4,
   "title": "InputFormat Comparison",
   "label": "InputFormat Comparison",
   "note": "",
   "rail": "InputFormat Comparison",
   "image": "slides/slide-005.webp",
   "plate": "slides/plate-005.webp",
   "segments": [
    {
     "id": "S04.00",
     "kind": "title",
     "label": "InputFormat Comparison",
     "text": "هنقارن بين أربع طرق لقراءة البيانات.",
     "audio": "audio/S04-00.mp3",
     "dur": 3.0,
     "off": 117.16,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S04.01",
     "kind": "point",
     "label": "Formats, keys and values",
     "text": "الجدول بيربط كل طريقة بوظيفتها ونوع المفتاح والقيمة ونوع الملف.",
     "audio": "audio/S04-01.mp3",
     "dur": 5.56,
     "off": 120.16,
     "rect": [
      3.25,
      23.333,
      91.0,
      7.0
     ]
    },
    {
     "id": "S04.02",
     "kind": "point",
     "label": "TextInputFormat",
     "text": "تكست إنبوت فورمات هي الطريقة الافتراضية للنصوص. المفتاح مكان بداية السطر بالبايت والقيمة محتواه.",
     "audio": "audio/S04-02.mp3",
     "dur": 8.16,
     "off": 125.72,
     "rect": [
      3.25,
      30.333,
      91.0,
      13.667
     ]
    },
    {
     "id": "S04.03",
     "kind": "point",
     "label": "KeyValueInputFormat",
     "text": "في كي فاليو إنبوت فورمات، اللي قبل أول تاب هو المفتاح، وباقي السطر هو القيمة.",
     "audio": "audio/S04-03.mp3",
     "dur": 6.6,
     "off": 133.88,
     "rect": [
      3.25,
      44.0,
      91.0,
      15.667
     ]
    },
    {
     "id": "S04.04",
     "kind": "point",
     "label": "NLineInputFormat",
     "text": "إن لاين إنبوت فورمات بتحدد عدد السطور لكل مابر، وبتحتفظ بمكان السطر ومحتواه.",
     "audio": "audio/S04-04.mp3",
     "dur": 6.64,
     "off": 140.48,
     "rect": [
      3.25,
      59.667,
      91.0,
      15.666
     ]
    },
    {
     "id": "S04.05",
     "kind": "point",
     "label": "SequenceFileInputFormat",
     "text": "سيكوينس فايل إنبوت فورمات بتقرا ملفات هادوب الثنائية عالية الأداء، والمستخدم بيحدّد نوع المفتاح والقيمة.",
     "audio": "audio/S04-05.mp3",
     "dur": 8.8,
     "off": 147.12,
     "rect": [
      3.25,
      75.333,
      91.0,
      15.667
     ]
    }
   ]
  },
  {
   "page": 6,
   "srcPage": 5,
   "title": "TextInputFormat",
   "label": "TextInputFormat",
   "note": "",
   "rail": "TextInputFormat",
   "image": "slides/slide-006.webp",
   "plate": "slides/plate-006.webp",
   "segments": [
    {
     "id": "S05.00",
     "kind": "title",
     "label": "TextInputFormat",
     "text": "هنشوف إنبوت فورمات بيجهّز البيانات لماب ريديوس إزاي.",
     "audio": "audio/S05-00.mp3",
     "dur": 3.88,
     "off": 155.92,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S05.01",
     "kind": "point",
     "label": "Text input",
     "text": "نبدأ بقراءة الملف كنص، سطر بسطر.",
     "audio": "audio/S05-01.mp3",
     "dur": 4.0,
     "off": 159.8,
     "rect": [
      3.833,
      17.222,
      24.834,
      4.889
     ]
    },
    {
     "id": "S05.02",
     "kind": "point",
     "label": "Default reader",
     "text": "تكست إنبوت فورمات هي الاختيار الافتراضي.",
     "audio": "audio/S05-02.mp3",
     "dur": 3.16,
     "off": 163.8,
     "rect": [
      0.75,
      24.0,
      60.5,
      4.778
     ]
    },
    {
     "id": "S05.03",
     "kind": "point",
     "label": "One record per line",
     "text": "كل سطر في الملف بيتقري كسجل مستقل.",
     "audio": "audio/S05-03.mp3",
     "dur": 3.72,
     "off": 166.96,
     "rect": [
      0.75,
      31.333,
      41.167,
      4.778
     ]
    },
    {
     "id": "S05.04",
     "kind": "point",
     "label": "LongWritable offset",
     "text": "المفتاح نوعه لونج رايتابل، وبيمثّل عدد البايتات من أول الملف لحد بداية السطر.",
     "audio": "audio/S05-04.mp3",
     "dur": 7.32,
     "off": 170.68,
     "rect": [
      0.75,
      38.556,
      96.25,
      11.444
     ]
    },
    {
     "id": "S05.05",
     "kind": "point",
     "label": "Text without a line ending",
     "text": "القيمة هي محتوى السطر في كائن تكست، من غير علامات نهاية السطر زي النزول لسطر جديد أو الرجوع لأوله.",
     "audio": "audio/S05-05.mp3",
     "dur": 7.72,
     "off": 178.0,
     "rect": [
      0.75,
      53.222,
      95.167,
      19.556
     ]
    },
    {
     "id": "S05.06",
     "kind": "example",
     "label": "Four input lines",
     "text": "قدامنا نص من أربع سطور عن شخصية قاعدة فوق شجرة، كل سطر منهم هيدينا سجل.",
     "audio": "audio/S05-06.mp3",
     "dur": 6.12,
     "off": 185.72,
     "rect": [
      31.333,
      75.0,
      37.417,
      24.444
     ]
    }
   ]
  },
  {
   "page": 7,
   "srcPage": 6,
   "title": "Byte Offsets",
   "label": "Byte Offsets",
   "note": "",
   "rail": "Byte Offsets",
   "image": "slides/slide-007.webp",
   "plate": "slides/plate-007.webp",
   "segments": [
    {
     "id": "S06.00",
     "kind": "title",
     "label": "Byte Offsets",
     "text": "إيه شكل النتيجة بعد قراءة السطور؟",
     "audio": "audio/S06-00.mp3",
     "dur": 3.48,
     "off": 191.84,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S06.01",
     "kind": "point",
     "label": "Text records",
     "text": "نبدأ بقراءة الملف كنص، سطر بسطر.",
     "audio": "audio/S06-01.mp3",
     "dur": 3.8,
     "off": 195.32,
     "rect": [
      0.583,
      17.889,
      24.834,
      4.778
     ]
    },
    {
     "id": "S06.02",
     "kind": "point",
     "label": "One split with four records",
     "text": "الملف هنا كله في سبليت واحد، وجواه أربع سجلات، كل سجل مفتاح وقيمة.",
     "audio": "audio/S06-02.mp3",
     "dur": 6.56,
     "off": 199.12,
     "rect": [
      0.5,
      24.0,
      97.083,
      12.111
     ]
    },
    {
     "id": "S06.03",
     "kind": "example",
     "label": "First line · byte 0",
     "text": "أول سطر عن قمة الشجرة بيبدأ عند البايت صفر.",
     "audio": "audio/S06-03.mp3",
     "dur": 4.44,
     "off": 205.68,
     "rect": [
      26.917,
      38.667,
      46.166,
      4.777
     ]
    },
    {
     "id": "S06.04",
     "kind": "example",
     "label": "Second line · byte 33",
     "text": "السطر اللي فيه اسم الشخصية بيبدأ عند تلاتة وتلاتين.",
     "audio": "audio/S06-04.mp3",
     "dur": 4.72,
     "off": 210.12,
     "rect": [
      30.917,
      46.0,
      38.166,
      4.778
     ]
    },
    {
     "id": "S06.05",
     "kind": "example",
     "label": "Third line · byte 57",
     "text": "السطر التالت عن وشه اللي مش باين بيبدأ عند سبعة وخمسين.",
     "audio": "audio/S06-05.mp3",
     "dur": 4.64,
     "off": 214.84,
     "rect": [
      27.667,
      53.333,
      44.666,
      4.778
     ]
    },
    {
     "id": "S06.06",
     "kind": "example",
     "label": "Fourth line · byte 89",
     "text": "وسطر القبعة بيبدأ عند تسعة وتمانين.",
     "audio": "audio/S06-06.mp3",
     "dur": 3.0,
     "off": 219.48,
     "rect": [
      27.667,
      60.667,
      44.583,
      4.777
     ]
    },
    {
     "id": "S06.07",
     "kind": "note",
     "label": "Offset from file start",
     "text": "الإزاحة هنا بتقول لنا عدّينا كام بايت من أول الملف عشان نوصل لأول السطر.",
     "audio": "audio/S06-07.mp3",
     "dur": 5.92,
     "off": 222.48,
     "rect": [
      0.667,
      75.222,
      95.5,
      11.445
     ]
    }
   ]
  },
  {
   "page": 8,
   "srcPage": 7,
   "title": "Splits and HDFS Blocks",
   "label": "Splits and HDFS Blocks",
   "note": "",
   "rail": "Splits and HDFS Blocks",
   "image": "slides/slide-008.webp",
   "plate": "slides/plate-008.webp",
   "segments": [
    {
     "id": "S07.00",
     "kind": "title",
     "label": "Splits and HDFS Blocks",
     "text": "إيه علاقة تقسيم المدخلات بطريقة تخزينها؟",
     "audio": "audio/S07-00.mp3",
     "dur": 3.44,
     "off": 228.4,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S07.01",
     "kind": "point",
     "label": "Text input",
     "text": "هنطبّق ده على ملف نصي.",
     "audio": "audio/S07-01.mp3",
     "dur": 2.24,
     "off": 231.84,
     "rect": [
      0.583,
      17.889,
      24.834,
      4.778
     ]
    },
    {
     "id": "S07.02",
     "kind": "point",
     "label": "Record vs block boundaries",
     "text": "خلّينا نقارن حدود السبليت بحدود البلوك في إتش دي إف إس.",
     "audio": "audio/S07-02.mp3",
     "dur": 4.36,
     "off": 234.08,
     "rect": [
      0.5,
      24.333,
      86.917,
      4.111
     ]
    },
    {
     "id": "S07.03",
     "kind": "point",
     "label": "Line 5 spans two blocks",
     "text": "نهاية السطر مش شرط تيجي عند نهاية البلوك. السطر الخامس ممتد على بلوكين، بس القارئ بيكمّله مع أول جزء، فيبدأ الجزء التاني بالسطر السادس.",
     "audio": "audio/S07-03.mp3",
     "dur": 10.96,
     "off": 238.44,
     "rect": [
      0.5,
      32.0,
      98.917,
      26.778
     ]
    },
    {
     "id": "S07.04",
     "kind": "example",
     "label": "Logical split diagram",
     "text": "بص على الخطوط الحمرا، بتعدّي جوه السطور، لكن التقسيم المنطقي فوقها بيضم السطور كاملة لحد السطر الحداشر.",
     "audio": "audio/S07-04.mp3",
     "dur": 8.44,
     "off": 249.4,
     "rect": [
      0,
      62.778,
      100.0,
      25.889
     ]
    },
    {
     "id": "S07.05",
     "kind": "note",
     "label": "Hadoop guide source",
     "text": "الرسم من دليل هادوب الشامل.",
     "audio": "audio/S07-05.mp3",
     "dur": 2.8,
     "off": 257.84,
     "rect": [
      9.0,
      94.222,
      50.0,
      4.111
     ]
    }
   ]
  },
  {
   "page": 9,
   "srcPage": 8,
   "title": "KeyValueTextInputFormat",
   "label": "KeyValueTextInputFormat",
   "note": "",
   "rail": "KeyValueTextInputFormat",
   "image": "slides/slide-009.webp",
   "plate": "slides/plate-009.webp",
   "segments": [
    {
     "id": "S08.00",
     "kind": "title",
     "label": "KeyValueTextInputFormat",
     "text": "ممكن نختار مفتاح له معنى جوه البيانات نفسها؟",
     "audio": "audio/S08-00.mp3",
     "dur": 3.64,
     "off": 260.64,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S08.01",
     "kind": "point",
     "label": "Key–value input",
     "text": "الفكرة إن المفتاح يطلع من البيانات نفسها، مش من مكانها.",
     "audio": "audio/S08-01.mp3",
     "dur": 4.4,
     "off": 264.28,
     "rect": [
      0.75,
      24.111,
      33.167,
      5.0
     ]
    },
    {
     "id": "S08.02",
     "kind": "point",
     "label": "Using a delimiter",
     "text": "مكان السطر ساعات ما يفيدناش. لو السطر متقسّم بمحدّد زي التاب، نقدر ناخد الجزء اللي قبله كمفتاح.",
     "audio": "audio/S08-02.mp3",
     "dur": 8.2,
     "off": 268.68,
     "rect": [
      0.75,
      32.0,
      98.5,
      19.444
     ]
    },
    {
     "id": "S08.03",
     "kind": "example",
     "label": "TextOutputFormat",
     "text": "ده مثلًا شكل الخرج اللي بتكتبه تكست أوتبوت فورمات، وهي طريقة الكتابة الافتراضية في هادوب.",
     "audio": "audio/S08-03.mp3",
     "dur": 6.88,
     "off": 276.88,
     "rect": [
      0.75,
      54.0,
      91.167,
      12.111
     ]
    },
    {
     "id": "S08.04",
     "kind": "point",
     "label": "KeyValueTextInputFormat",
     "text": "عشان نقرا الشكل ده صح، بنختار كي فاليو تكست إنبوت فورمات.",
     "audio": "audio/S08-04.mp3",
     "dur": 4.64,
     "off": 283.76,
     "rect": [
      0.75,
      69.111,
      97.667,
      4.778
     ]
    }
   ]
  },
  {
   "page": 10,
   "srcPage": 9,
   "title": "Key and Value Separator",
   "label": "Key and Value Separator",
   "note": "",
   "rail": "Key and Value Separator",
   "image": "slides/slide-010.webp",
   "plate": "slides/plate-010.webp",
   "segments": [
    {
     "id": "S09.00",
     "kind": "title",
     "label": "Key and Value Separator",
     "text": "نحدّد إزاي مكان الفصل جوه السطر؟",
     "audio": "audio/S09-00.mp3",
     "dur": 3.52,
     "off": 288.4,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S09.01",
     "kind": "point",
     "label": "Key–value input",
     "text": "والفاصل اللي بيقسّم السطر بنتحكّم فيه إحنا.",
     "audio": "audio/S09-01.mp3",
     "dur": 3.28,
     "off": 291.92,
     "rect": [
      0.75,
      24.111,
      33.167,
      5.0
     ]
    },
    {
     "id": "S09.02",
     "kind": "point",
     "label": "Configuring the separator",
     "text": "نقدر نغيّر الفاصل من خاصية كي فاليو سيباريتور في إعدادات قارئ السجلات.",
     "audio": "audio/S09-02.mp3",
     "dur": 6.12,
     "off": 295.2,
     "rect": [
      0.75,
      32.0,
      95.5,
      12.111
     ]
    },
    {
     "id": "S09.03",
     "kind": "point",
     "label": "Default tab",
     "text": "الفاصل الافتراضي هو التاب الأفقي، والسهم في المثال بيمثّل مكانه.",
     "audio": "audio/S09-03.mp3",
     "dur": 5.56,
     "off": 301.32,
     "rect": [
      0.75,
      46.556,
      95.833,
      12.222
     ]
    },
    {
     "id": "S09.04",
     "kind": "example",
     "label": "Four labeled lines",
     "text": "لاحظ إن كل سطر بيبدأ بكلمة لاين ورقمه من واحد لأربعة، وبعد السهم بييجي النص بتاعه.",
     "audio": "audio/S09-04.mp3",
     "dur": 8.0,
     "off": 306.88,
     "rect": [
      0.583,
      59.667,
      50.25,
      19.555
     ]
    }
   ]
  },
  {
   "page": 11,
   "srcPage": 10,
   "title": "Text Keys",
   "label": "Text Keys",
   "note": "",
   "rail": "Text Keys",
   "image": "slides/slide-011.webp",
   "plate": "slides/plate-011.webp",
   "segments": [
    {
     "id": "S10.00",
     "kind": "title",
     "label": "Text Keys",
     "text": "نشوف القارئ رجّع لنا إيه.",
     "audio": "audio/S10-00.mp3",
     "dur": 2.28,
     "off": 314.88,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S10.01",
     "kind": "point",
     "label": "Key–value records",
     "text": "تعالَ نشوف النتيجة على نفس الملف بتاعنا.",
     "audio": "audio/S10-01.mp3",
     "dur": 2.84,
     "off": 317.16,
     "rect": [
      0.75,
      24.111,
      33.167,
      5.0
     ]
    },
    {
     "id": "S10.02",
     "kind": "point",
     "label": "Keys before the tab",
     "text": "لسه عندنا جزء واحد فيه أربع سجلات، لكن المفاتيح بقت نصوص مأخوذة من قبل التاب.",
     "audio": "audio/S10-02.mp3",
     "dur": 7.28,
     "off": 320.0,
     "rect": [
      0.5,
      32.0,
      96.417,
      18.667
     ]
    },
    {
     "id": "S10.03",
     "kind": "example",
     "label": "Key · line1",
     "text": "لاين واحد مفتاح سطر الشجرة.",
     "audio": "audio/S10-03.mp3",
     "dur": 2.76,
     "off": 327.28,
     "rect": [
      0.583,
      52.444,
      50.75,
      4.223
     ]
    },
    {
     "id": "S10.04",
     "kind": "example",
     "label": "Key · line2",
     "text": "ولاين اتنين مفتاح السطر اللي فيه الاسم.",
     "audio": "audio/S10-04.mp3",
     "dur": 3.44,
     "off": 330.04,
     "rect": [
      0.583,
      57.333,
      41.25,
      4.334
     ]
    },
    {
     "id": "S10.05",
     "kind": "example",
     "label": "Key · line3",
     "text": "ولاين تلاتة مع جملة الوش اللي مش باين.",
     "audio": "audio/S10-05.mp3",
     "dur": 3.4,
     "off": 333.48,
     "rect": [
      0.583,
      62.222,
      47.667,
      4.445
     ]
    },
    {
     "id": "S10.06",
     "kind": "example",
     "label": "Key · line4",
     "text": "ولاين أربعة مع سطر القبعة، وكده كل قيمة معاها اسم السطر بتاعها.",
     "audio": "audio/S10-06.mp3",
     "dur": 6.28,
     "off": 336.88,
     "rect": [
      0.583,
      67.111,
      47.584,
      4.778
     ]
    }
   ]
  },
  {
   "page": 12,
   "srcPage": 11,
   "title": "NLineInputFormat",
   "label": "NLineInputFormat",
   "note": "",
   "rail": "NLineInputFormat",
   "image": "slides/slide-012.webp",
   "plate": "slides/plate-012.webp",
   "segments": [
    {
     "id": "S11.00",
     "kind": "title",
     "label": "NLineInputFormat",
     "text": "إزاي نوزع السطور على المابرز؟",
     "audio": "audio/S11-00.mp3",
     "dur": 2.8,
     "off": 343.16,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S11.01",
     "kind": "point",
     "label": "Lines per mapper",
     "text": "عندنا طريقة تالتة، إن لاين إنبوت فورمات، بتدينا تحكّم مباشر في التوزيع.",
     "audio": "audio/S11-01.mp3",
     "dur": 7.36,
     "off": 345.96,
     "rect": [
      0.75,
      24.111,
      44.917,
      5.0
     ]
    },
    {
     "id": "S11.02",
     "kind": "point",
     "label": "Variable line counts",
     "text": "في التكست والكي فاليو تكست، كل مابر ممكن ياخد عدد مختلف من السطور.",
     "audio": "audio/S11-02.mp3",
     "dur": 5.4,
     "off": 353.32,
     "rect": [
      0.75,
      32.0,
      97.583,
      12.111
     ]
    },
    {
     "id": "S11.03",
     "kind": "point",
     "label": "Split size and line length",
     "text": "العدد ده بيتوقّف على حجم الجزء وطول كل سطر.",
     "audio": "audio/S11-03.mp3",
     "dur": 3.92,
     "off": 358.72,
     "rect": [
      0.75,
      46.667,
      90.75,
      4.777
     ]
    },
    {
     "id": "S11.04",
     "kind": "point",
     "label": "Fixed line count",
     "text": "لو عايزين عدد ثابت من السطور لكل مابر، نختار إن لاين إنبوت فورمات.",
     "audio": "audio/S11-04.mp3",
     "dur": 6.2,
     "off": 362.64,
     "rect": [
      0.75,
      54.0,
      95.75,
      12.111
     ]
    },
    {
     "id": "S11.05",
     "kind": "point",
     "label": "Byte offsets and values",
     "text": "والمفتاح بيفضل إزاحة البداية بالبايت، والقيمة هي السطر نفسه.",
     "audio": "audio/S11-05.mp3",
     "dur": 5.28,
     "off": 368.84,
     "rect": [
      0.75,
      68.556,
      97.25,
      11.444
     ]
    }
   ]
  },
  {
   "page": 13,
   "srcPage": 12,
   "title": "Lines per Map",
   "label": "Lines per Map",
   "note": "",
   "rail": "Lines per Map",
   "image": "slides/slide-013.webp",
   "plate": "slides/plate-013.webp",
   "segments": [
    {
     "id": "S12.00",
     "kind": "title",
     "label": "Lines per Map",
     "text": "خلّينا نحدد عدد السطور عمليًا.",
     "audio": "audio/S12-00.mp3",
     "dur": 2.88,
     "off": 374.12,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S12.01",
     "kind": "point",
     "label": "NLineInputFormat",
     "text": "خلّينا نشوف الرقم ده بيتظبط منين في إن لاين إنبوت فورمات.",
     "audio": "audio/S12-01.mp3",
     "dur": 4.64,
     "off": 377.0,
     "rect": [
      0.75,
      24.111,
      44.917,
      5.0
     ]
    },
    {
     "id": "S12.02",
     "kind": "point",
     "label": "Default value of N",
     "text": "إن هي عدد السطور لكل مابر، والقيمة الافتراضية واحد، يعني كل مابر بياخد سطر واحد.",
     "audio": "audio/S12-02.mp3",
     "dur": 7.24,
     "off": 381.64,
     "rect": [
      0.75,
      32.0,
      98.167,
      19.333
     ]
    },
    {
     "id": "S12.03",
     "kind": "point",
     "label": "Lines per map setting",
     "text": "نقدر نضبط العدد من خاصية لاينز بير ماب.",
     "audio": "audio/S12-03.mp3",
     "dur": 3.8,
     "off": 388.88,
     "rect": [
      0.75,
      52.333,
      94.333,
      9.334
     ]
    },
    {
     "id": "S12.04",
     "kind": "example",
     "label": "Four source records",
     "text": "هنجرّب على النص اللي فيه أربع سطور من سطر الشجرة لحد سطر القبعة.",
     "audio": "audio/S12-04.mp3",
     "dur": 6.12,
     "off": 392.68,
     "rect": [
      31.333,
      62.0,
      37.417,
      17.333
     ]
    },
    {
     "id": "S12.05",
     "kind": "example",
     "label": "N equals two",
     "text": "لو خلّينا إن باتنين، يبقى كل جزء فيه سطرين، وأول مابر هياخد أول زوجين.",
     "audio": "audio/S12-05.mp3",
     "dur": 7.36,
     "off": 398.8,
     "rect": [
      0.75,
      80.0,
      95.583,
      9.333
     ]
    },
    {
     "id": "S12.06",
     "kind": "example",
     "label": "First pair · offset 0",
     "text": "أولهم سطر الشجرة اللي بيبدأ عند صفر.",
     "audio": "audio/S12-06.mp3",
     "dur": 3.4,
     "off": 406.16,
     "rect": [
      29.0,
      89.556,
      42.0,
      4.111
     ]
    },
    {
     "id": "S12.07",
     "kind": "example",
     "label": "Second pair · offset 33",
     "text": "وتانيهم سطر الاسم اللي بيبدأ عند تلاتة وتلاتين.",
     "audio": "audio/S12-07.mp3",
     "dur": 3.92,
     "off": 409.56,
     "rect": [
      32.583,
      94.0,
      34.834,
      4.444
     ]
    }
   ]
  },
  {
   "page": 14,
   "srcPage": 13,
   "title": "Second Mapper",
   "label": "Second Mapper",
   "note": "",
   "rail": "Second Mapper",
   "image": "slides/slide-014.webp",
   "plate": "slides/plate-014.webp",
   "segments": [
    {
     "id": "S13.00",
     "kind": "title",
     "label": "Second Mapper",
     "text": "إيه اللي بيروح للمابر التاني؟",
     "audio": "audio/S13-00.mp3",
     "dur": 2.48,
     "off": 413.48,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S13.01",
     "kind": "point",
     "label": "NLineInputFormat",
     "text": "وإن لاين إنبوت فورمات بتعمل مابر تاني لنفس الملف.",
     "audio": "audio/S13-01.mp3",
     "dur": 4.32,
     "off": 415.96,
     "rect": [
      0.75,
      24.111,
      44.917,
      5.0
     ]
    },
    {
     "id": "S13.02",
     "kind": "point",
     "label": "Second pair of records",
     "text": "المابر ده هياخد الزوجين الباقيين من الملف.",
     "audio": "audio/S13-02.mp3",
     "dur": 3.64,
     "off": 420.28,
     "rect": [
      0.75,
      32.111,
      91.083,
      5.222
     ]
    },
    {
     "id": "S13.03",
     "kind": "example",
     "label": "Third line · offset 57",
     "text": "السطر التالت مفتاحه سبعة وخمسين.",
     "audio": "audio/S13-03.mp3",
     "dur": 3.12,
     "off": 423.92,
     "rect": [
      29.5,
      38.222,
      40.917,
      4.445
     ]
    },
    {
     "id": "S13.04",
     "kind": "example",
     "label": "Fourth line · offset 89",
     "text": "والرابع مفتاحه تسعة وتمانين.",
     "audio": "audio/S13-04.mp3",
     "dur": 2.52,
     "off": 427.04,
     "rect": [
      29.75,
      42.667,
      40.417,
      4.333
     ]
    },
    {
     "id": "S13.05",
     "kind": "point",
     "label": "Unchanged keys and values",
     "text": "المفاتيح والقيم هي نفسها اللي بتطلع من تكست إنبوت فورمات.",
     "audio": "audio/S13-05.mp3",
     "dur": 4.68,
     "off": 429.56,
     "rect": [
      0.75,
      48.889,
      95.0,
      4.778
     ]
    },
    {
     "id": "S13.06",
     "kind": "point",
     "label": "Split construction",
     "text": "اللي اتغيّر هو طريقة تكوين الأجزاء وتوزيعها.",
     "audio": "audio/S13-06.mp3",
     "dur": 3.88,
     "off": 434.24,
     "rect": [
      0.75,
      56.222,
      71.0,
      4.778
     ]
    }
   ]
  },
  {
   "page": 15,
   "srcPage": 14,
   "title": "Binary Input",
   "label": "Binary Input",
   "note": "",
   "rail": "Binary Input",
   "image": "slides/slide-015.webp",
   "plate": "slides/plate-015.webp",
   "segments": [
    {
     "id": "S14.00",
     "kind": "title",
     "label": "Binary Input",
     "text": "هنشوف نوع تاني من مدخلات ماب ريديوس.",
     "audio": "audio/S14-00.mp3",
     "dur": 3.32,
     "off": 438.12,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S14.01",
     "kind": "point",
     "label": "Binary formats",
     "text": "المرة دي الملفات ثنائية.",
     "audio": "audio/S14-01.mp3",
     "dur": 2.32,
     "off": 441.44,
     "rect": [
      0.75,
      19.667,
      30.25,
      5.0
     ]
    },
    {
     "id": "S14.02",
     "kind": "point",
     "label": "Support for binary data",
     "text": "هادوب بيدعم معالجة البيانات الثنائية جنب الملفات النصية.",
     "audio": "audio/S14-02.mp3",
     "dur": 4.68,
     "off": 443.76,
     "rect": [
      0.75,
      27.667,
      96.917,
      13.222
     ]
    },
    {
     "id": "S14.03",
     "kind": "point",
     "label": "SequenceFile pairs",
     "text": "سيكوينس فايل بيخزّن سلسلة من أزواج المفاتيح والقيم بشكل ثنائي.",
     "audio": "audio/S14-03.mp3",
     "dur": 6.08,
     "off": 448.44,
     "rect": [
      0.75,
      43.444,
      94.917,
      4.889
     ]
    },
    {
     "id": "S14.04",
     "kind": "point",
     "label": "Sync points",
     "text": "الملف قابل للتقسيم، لأن فيه نقط مزامنة تخلّي القارئ يلاقي حدود السجل حتى لو بدأ من مكان في نص الملف.",
     "audio": "audio/S14-04.mp3",
     "dur": 8.4,
     "off": 454.52,
     "rect": [
      0.75,
      50.889,
      97.167,
      19.444
     ]
    },
    {
     "id": "S14.05",
     "kind": "point",
     "label": "Compression and serialization",
     "text": "وكمان بيدعم الضغط ضمن الصيغة نفسها، ويقدر يخزّن أنواع مختلفة باستخدام أكتر من طريقة لتحويل الكائنات لبايتات.",
     "audio": "audio/S14-05.mp3",
     "dur": 8.52,
     "off": 462.92,
     "rect": [
      4.333,
      72.889,
      92.25,
      12.555
     ]
    }
   ]
  },
  {
   "page": 16,
   "srcPage": 15,
   "title": "SequenceFileInputFormat",
   "label": "SequenceFileInputFormat",
   "note": "",
   "rail": "SequenceFileInputFormat",
   "image": "slides/slide-016.webp",
   "plate": "slides/plate-016.webp",
   "segments": [
    {
     "id": "S15.00",
     "kind": "title",
     "label": "SequenceFileInputFormat",
     "text": "هنوصّل الملف الثنائي بماب ريديوس إزاي؟",
     "audio": "audio/S15-00.mp3",
     "dur": 3.2,
     "off": 471.44,
     "rect": [
      21.333,
      9.333,
      55.0,
      6.889
     ]
    },
    {
     "id": "S15.01",
     "kind": "point",
     "label": "Binary input",
     "text": "الصيغة اللي تهمّنا هنا هي سيكوينس فايل إنبوت فورمات.",
     "audio": "audio/S15-01.mp3",
     "dur": 4.44,
     "off": 474.64,
     "rect": [
      0.75,
      19.667,
      68.667,
      5.0
     ]
    },
    {
     "id": "S15.02",
     "kind": "point",
     "label": "Selecting the file reader",
     "text": "بنختارها لما تكون البيانات اللي عايزين نقراها متخزّنة في سيكوينس فايل.",
     "audio": "audio/S15-02.mp3",
     "dur": 5.24,
     "off": 479.08,
     "rect": [
      0.75,
      27.556,
      92.417,
      12.111
     ]
    },
    {
     "id": "S15.03",
     "kind": "point",
     "label": "Matching input types",
     "text": "الملف نفسه بيحدّد نوع المفتاح والقيمة، فلازم نطابق معاهم الأنواع اللي دالة ماب بتستقبلها.",
     "audio": "audio/S15-03.mp3",
     "dur": 7.4,
     "off": 484.32,
     "rect": [
      0.75,
      42.222,
      94.333,
      12.111
     ]
    }
   ]
  },
  {
   "page": 17,
   "srcPage": 16,
   "title": "Small Files in HDFS",
   "label": "Small Files in HDFS",
   "note": "",
   "rail": "Small Files in HDFS",
   "image": "slides/slide-017.webp",
   "plate": "slides/plate-017.webp",
   "segments": [
    {
     "id": "S16.00",
     "kind": "title",
     "label": "Small Files in HDFS",
     "text": "إيه المشكلة اللي بيحلها سيكوينس فايل؟",
     "audio": "audio/S16-00.mp3",
     "dur": 2.8,
     "off": 491.72,
     "rect": [
      5.5,
      9.333,
      92.167,
      13.778
     ]
    },
    {
     "id": "S16.01",
     "kind": "point",
     "label": "HDFS overhead",
     "text": "نبدأ بتأثيرها على إتش دي إف إس.",
     "audio": "audio/S16-01.mp3",
     "dur": 2.88,
     "off": 494.52,
     "rect": [
      2.417,
      28.333,
      13.083,
      4.111
     ]
    },
    {
     "id": "S16.02",
     "kind": "point",
     "label": "Small files",
     "text": "من استخداماته إنه يجمع الملفات الصغيرة اللي بتعمل عبء على هادوب.",
     "audio": "audio/S16-02.mp3",
     "dur": 5.04,
     "off": 497.4,
     "rect": [
      2.417,
      36.0,
      89.333,
      4.778
     ]
    },
    {
     "id": "S16.03",
     "kind": "point",
     "label": "Block size",
     "text": "الملف الصغير هنا حجمه أقل بكتير من حجم البلوك، اللي هو مية تمانية وعشرين ميجابايت.",
     "audio": "audio/S16-03.mp3",
     "dur": 6.4,
     "off": 502.44,
     "rect": [
      2.417,
      43.333,
      89.166,
      4.778
     ]
    },
    {
     "id": "S16.04",
     "kind": "point",
     "label": "Memory per object",
     "text": "كل ملف أو مجلّد أو بلوك ليه كائن بيمثّله، والكائن بياخد حوالي مية وخمسين بايت.",
     "audio": "audio/S16-04.mp3",
     "dur": 7.0,
     "off": 508.84,
     "rect": [
      2.417,
      50.667,
      93.5,
      12.111
     ]
    },
    {
     "id": "S16.05",
     "kind": "example",
     "label": "Ten million files",
     "text": "عشرة مليون ملف ممكن ياخدوا حوالي تلاتة جيجابايت من ذاكرة النيم نود.",
     "audio": "audio/S16-05.mp3",
     "dur": 6.04,
     "off": 515.84,
     "rect": [
      2.417,
      65.333,
      92.25,
      4.778
     ]
    },
    {
     "id": "S16.06",
     "kind": "point",
     "label": "Scaling to a billion",
     "text": "فتخيّل لو وصلنا لمليار ملف، الحجم ده مش عملي بالطريقة دي.",
     "audio": "audio/S16-06.mp3",
     "dur": 5.0,
     "off": 521.88,
     "rect": [
      2.417,
      72.667,
      39.583,
      4.0
     ]
    }
   ]
  },
  {
   "page": 18,
   "srcPage": 17,
   "title": "Small Files in MapReduce",
   "label": "Small Files in MapReduce",
   "note": "",
   "rail": "Small Files in MapReduce",
   "image": "slides/slide-018.webp",
   "plate": "slides/plate-018.webp",
   "segments": [
    {
     "id": "S17.00",
     "kind": "title",
     "label": "Small Files in MapReduce",
     "text": "إيه أثر الملفات الصغيرة على وقت التنفيذ؟",
     "audio": "audio/S17-00.mp3",
     "dur": 3.28,
     "off": 526.88,
     "rect": [
      5.5,
      9.333,
      92.167,
      13.778
     ]
    },
    {
     "id": "S17.01",
     "kind": "point",
     "label": "MapReduce overhead",
     "text": "نبص عليها من ناحية ماب ريديوس.",
     "audio": "audio/S17-01.mp3",
     "dur": 3.4,
     "off": 530.16,
     "rect": [
      2.417,
      28.222,
      23.916,
      4.889
     ]
    },
    {
     "id": "S17.02",
     "kind": "point",
     "label": "One block per map task",
     "text": "مع التقسيم الافتراضي لفايل إنبوت فورمات، مهمة الماب عادة بتعالج قد بلوك من المدخلات في المرة.",
     "audio": "audio/S17-02.mp3",
     "dur": 7.96,
     "off": 533.56,
     "rect": [
      2.417,
      36.0,
      89.916,
      12.111
     ]
    },
    {
     "id": "S17.03",
     "kind": "point",
     "label": "Task startup costs",
     "text": "كل ما عدد الملفات يزيد، بنحتاج مهام ماب أكتر، فالشغل كله ممكن يبطّأ.",
     "audio": "audio/S17-03.mp3",
     "dur": 5.96,
     "off": 541.52,
     "rect": [
      2.417,
      50.667,
      96.916,
      12.111
     ]
    },
    {
     "id": "S17.04",
     "kind": "example",
     "label": "Small file scenario",
     "text": "خلّينا ناخد حالة ملفات صغيرة ليها علاقة ببعض.",
     "audio": "audio/S17-04.mp3",
     "dur": 3.72,
     "off": 547.48,
     "rect": [
      2.25,
      65.444,
      27.5,
      4.334
     ]
    },
    {
     "id": "S17.05",
     "kind": "example",
     "label": "Parts of one logical file",
     "text": "كل ملف فيهم جزء من ملف واحد أكبر من الناحية المنطقية.",
     "audio": "audio/S17-05.mp3",
     "dur": 4.96,
     "off": 551.2,
     "rect": [
      2.417,
      73.333,
      55.916,
      4.778
     ]
    }
   ]
  },
  {
   "page": 19,
   "srcPage": 18,
   "title": "SequenceFile Layout",
   "label": "SequenceFile Layout",
   "note": "",
   "rail": "SequenceFile Layout",
   "image": "slides/slide-019.webp",
   "plate": "slides/plate-019.webp",
   "segments": [
    {
     "id": "S18.00",
     "kind": "title",
     "label": "SequenceFile Layout",
     "text": "إزاي نستفيد من سيكوينس فايل في الحالة دي؟",
     "audio": "audio/S18-00.mp3",
     "dur": 2.92,
     "off": 556.16,
     "rect": [
      10.583,
      9.333,
      82.25,
      14.889
     ]
    },
    {
     "id": "S18.01",
     "kind": "point",
     "label": "Packing files",
     "text": "بنضم الملفات الصغيرة جوه ملف واحد كبير.",
     "audio": "audio/S18-01.mp3",
     "dur": 4.04,
     "off": 559.08,
     "rect": [
      2.417,
      28.0,
      95.75,
      4.778
     ]
    },
    {
     "id": "S18.02",
     "kind": "example",
     "label": "Filename and contents",
     "text": "لو عندنا عشر تلاف ملف، كل واحد مية كيلوبايت، نكتب برنامج يجمعهم ويحط اسم كل ملف كمفتاح والمحتوى كقيمة.",
     "audio": "audio/S18-02.mp3",
     "dur": 10.0,
     "off": 563.12,
     "rect": [
      2.417,
      35.333,
      95.083,
      19.889
     ]
    },
    {
     "id": "S18.03",
     "kind": "example",
     "label": "SequenceFile layout",
     "text": "الشكل بيوضّح ترتيب التخزين، كل مفتاح وراه قيمته وبعدين المفتاح اللي بعده وقيمته.",
     "audio": "audio/S18-03.mp3",
     "dur": 7.0,
     "off": 573.12,
     "rect": [
      7.167,
      64.0,
      80.333,
      19.111
     ]
    }
   ]
  },
  {
   "page": 20,
   "srcPage": 19,
   "title": "Memory Savings",
   "label": "Memory Savings",
   "note": "",
   "rail": "Memory Savings",
   "image": "slides/slide-020.webp",
   "plate": "slides/plate-020.webp",
   "segments": [
    {
     "id": "S19.00",
     "kind": "title",
     "label": "Memory Savings",
     "text": "هنستفيد إيه من التجميع؟",
     "audio": "audio/S19-00.mp3",
     "dur": 2.04,
     "off": 580.12,
     "rect": [
      10.583,
      9.333,
      82.25,
      14.889
     ]
    },
    {
     "id": "S19.01",
     "kind": "point",
     "label": "Example data volume",
     "text": "أول مكسب تقليل الذاكرة على النيم نود. العشر تلاف ملف، كل واحد مية كيلوبايت، حجمهم مع بعض حوالي جيجابايت.",
     "audio": "audio/S19-01.mp3",
     "dur": 8.8,
     "off": 582.16,
     "rect": [
      2.5,
      28.0,
      93.083,
      12.111
     ]
    },
    {
     "id": "S19.02",
     "kind": "example",
     "label": "Before packing",
     "text": "قبل التجميع، تمثيل الملفات دي بيستهلك حوالي تلاتة ميجابايت من الرام.",
     "audio": "audio/S19-02.mp3",
     "dur": 5.56,
     "off": 590.96,
     "rect": [
      12.333,
      42.667,
      85.417,
      11.333
     ]
    },
    {
     "id": "S19.03",
     "kind": "example",
     "label": "After packing",
     "text": "بعد التجميع بقى عندنا ملف جيجابايت على تمن بلوكات، والبيانات الوصفية بتحتاج حوالي واحد وأربعة من عشرة كيلوبايت.",
     "audio": "audio/S19-03.mp3",
     "dur": 8.2,
     "off": 596.52,
     "rect": [
      12.333,
      57.333,
      86.584,
      12.111
     ]
    },
    {
     "id": "S19.04",
     "kind": "point",
     "label": "Splittable data",
     "text": "تاني ميزة إنه قابل للتقسيم، فمناسب لماب ريديوس.",
     "audio": "audio/S19-04.mp3",
     "dur": 4.76,
     "off": 604.72,
     "rect": [
      2.25,
      72.0,
      74.833,
      4.778
     ]
    },
    {
     "id": "S19.05",
     "kind": "point",
     "label": "Compression support",
     "text": "وتالت ميزة إنه بيدعم ضغط البيانات.",
     "audio": "audio/S19-05.mp3",
     "dur": 3.44,
     "off": 609.48,
     "rect": [
      2.25,
      79.333,
      54.75,
      4.778
     ]
    }
   ]
  },
  {
   "page": 21,
   "srcPage": 20,
   "title": "NameNode Objects",
   "label": "NameNode Objects",
   "note": "",
   "rail": "NameNode Objects",
   "image": "slides/slide-021.webp",
   "plate": "slides/plate-021.webp",
   "segments": [
    {
     "id": "S20.00",
     "kind": "title",
     "label": "NameNode Objects",
     "text": "نحسب استهلاك الذاكرة إزاي؟",
     "audio": "audio/S20-00.mp3",
     "dur": 2.44,
     "off": 612.92,
     "rect": [
      10.583,
      9.333,
      82.25,
      14.889
     ]
    },
    {
     "id": "S20.01",
     "kind": "point",
     "label": "Minimum object count",
     "text": "كل ملف فيه بيانات هنا بيكلّف النيم نود كائنين على الأقل.",
     "audio": "audio/S20-01.mp3",
     "dur": 4.6,
     "off": 615.36,
     "rect": [
      7.167,
      28.889,
      68.333,
      4.444
     ]
    },
    {
     "id": "S20.02",
     "kind": "point",
     "label": "Object and stored information",
     "text": "الجدول بيفصل نوع الكائن عن المعلومات اللي بيحتفظ بيها.",
     "audio": "audio/S20-02.mp3",
     "dur": 4.32,
     "off": 619.96,
     "rect": [
      6.5,
      36.333,
      90.25,
      6.334
     ]
    },
    {
     "id": "S20.03",
     "kind": "point",
     "label": "File metadata",
     "text": "كائن الملف فيه الاسم والمسار والصلاحيات والمالك والتواريخ وقايمة البلوكات.",
     "audio": "audio/S20-03.mp3",
     "dur": 7.6,
     "off": 624.28,
     "rect": [
      6.5,
      42.667,
      90.25,
      10.0
     ]
    },
    {
     "id": "S20.04",
     "kind": "point",
     "label": "Block metadata",
     "text": "كائن البلوك فيه المعرّف والحجم والداتا نودز اللي شايلة النسخ.",
     "audio": "audio/S20-04.mp3",
     "dur": 4.96,
     "off": 631.88,
     "rect": [
      6.5,
      52.667,
      90.25,
      6.0
     ]
    },
    {
     "id": "S20.05",
     "kind": "note",
     "label": "Estimated bytes per object",
     "text": "هنقرّب تكلفة كل كائن لمية وخمسين بايت من الرام.",
     "audio": "audio/S20-05.mp3",
     "dur": 3.8,
     "off": 636.84,
     "rect": [
      7.25,
      67.778,
      53.667,
      4.555
     ]
    },
    {
     "id": "S20.06",
     "kind": "example",
     "label": "One small file",
     "text": "في مثال ملف حجمه مية كيلوبايت، عندنا كائن للملف وكائن للبلوك، يبقوا اتنين.",
     "audio": "audio/S20-06.mp3",
     "dur": 6.6,
     "off": 640.64,
     "rect": [
      7.167,
      72.333,
      55.833,
      8.334
     ]
    },
    {
     "id": "S20.07",
     "kind": "example",
     "label": "Ten thousand small files",
     "text": "عشر تلاف ملف في اتنين يدّونا عشرين ألف كائن، يعني حوالي تلاتة ميجابايت.",
     "audio": "audio/S20-07.mp3",
     "dur": 7.56,
     "off": 647.24,
     "rect": [
      7.333,
      81.111,
      64.917,
      4.222
     ]
    },
    {
     "id": "S20.08",
     "kind": "example",
     "label": "One SequenceFile",
     "text": "سيكوينس فايل واحد جيجابايت مع تمن بلوكات يدّينا تسع كائنات، حوالي واحد وأربعة من عشرة كيلوبايت.",
     "audio": "audio/S20-08.mp3",
     "dur": 8.0,
     "off": 654.8,
     "rect": [
      7.333,
      85.556,
      73.334,
      4.555
     ]
    }
   ]
  },
  {
   "page": 22,
   "srcPage": 21,
   "title": "Before and After Packing",
   "label": "Before and After Packing",
   "note": "",
   "rail": "Before and After Packing",
   "image": "slides/slide-022.webp",
   "plate": "slides/plate-022.webp",
   "segments": [
    {
     "id": "S21.00",
     "kind": "title",
     "label": "Before and After Packing",
     "text": "نقارن الوضع قبل التجميع وبعده.",
     "audio": "audio/S21-00.mp3",
     "dur": 2.8,
     "off": 662.8,
     "rect": [
      10.583,
      9.333,
      82.25,
      14.889
     ]
    },
    {
     "id": "S21.01",
     "kind": "point",
     "label": "HDFS block size",
     "text": "إتش دي إف إس معمول للملفات الكبيرة، وحجم البلوك هنا مية تمانية وعشرين ميجابايت.",
     "audio": "audio/S21-01.mp3",
     "dur": 6.56,
     "off": 665.6,
     "rect": [
      0.5,
      27.333,
      92.167,
      4.556
     ]
    },
    {
     "id": "S21.02",
     "kind": "point",
     "label": "NameNode load",
     "text": "مع الملفات الصغيرة، النيم نود بيشيل كائن لكل ملف ولكل بلوك، يعني عشرين ألف كائن للعشر تلاف ملف.",
     "audio": "audio/S21-02.mp3",
     "dur": 9.52,
     "off": 672.16,
     "rect": [
      0.667,
      34.0,
      98.583,
      11.222
     ]
    },
    {
     "id": "S21.03",
     "kind": "point",
     "label": "Starting many mappers",
     "text": "وبما إن كل ملف بقى جزء مستقل، تشغيل عشر تلاف مابر عشان كل واحد يقرا مية كيلوبايت ممكن يكلّف أكتر من المعالجة نفسها.",
     "audio": "audio/S21-03.mp3",
     "dur": 10.0,
     "off": 681.68,
     "rect": [
      0.5,
      47.333,
      98.583,
      11.223
     ]
    },
    {
     "id": "S21.04",
     "kind": "point",
     "label": "Before and after",
     "text": "الجدول بيقارن الملفات المنفصلة بسيكوينس فايل واحد.",
     "audio": "audio/S21-04.mp3",
     "dur": 4.56,
     "off": 691.68,
     "rect": [
      4.25,
      62.0,
      94.75,
      6.667
     ]
    },
    {
     "id": "S21.05",
     "kind": "point",
     "label": "File count",
     "text": "عدد الملفات نزل من عشر تلاف لواحد.",
     "audio": "audio/S21-05.mp3",
     "dur": 3.8,
     "off": 696.24,
     "rect": [
      4.25,
      68.667,
      94.75,
      6.666
     ]
    },
    {
     "id": "S21.06",
     "kind": "point",
     "label": "Block count",
     "text": "والبلوكات من عشر تلاف لتمانية بقسمة الجيجابايت على مية تمانية وعشرين ميجابايت.",
     "audio": "audio/S21-06.mp3",
     "dur": 5.64,
     "off": 700.04,
     "rect": [
      4.25,
      75.333,
      94.75,
      6.667
     ]
    },
    {
     "id": "S21.07",
     "kind": "point",
     "label": "NameNode objects",
     "text": "وكائنات النيم نود من حوالي عشرين ألف لتسعة.",
     "audio": "audio/S21-07.mp3",
     "dur": 5.4,
     "off": 705.68,
     "rect": [
      4.25,
      82.0,
      94.75,
      6.667
     ]
    },
    {
     "id": "S21.08",
     "kind": "point",
     "label": "RAM estimate",
     "text": "والرام من تلاتة ميجابايت تقريبًا لحوالي واحد وأربعة من عشرة كيلوبايت.",
     "audio": "audio/S21-08.mp3",
     "dur": 5.16,
     "off": 711.08,
     "rect": [
      4.25,
      88.667,
      94.75,
      6.666
     ]
    },
    {
     "id": "S21.09",
     "kind": "point",
     "label": "Map tasks",
     "text": "وعدد المابرز المتوقع من حوالي عشر تلاف لتمانية.",
     "audio": "audio/S21-09.mp3",
     "dur": 4.28,
     "off": 716.24,
     "rect": [
      4.25,
      95.333,
      94.75,
      4.667
     ]
    }
   ]
  },
  {
   "page": 23,
   "srcPage": 22,
   "title": "RecordReader",
   "label": "RecordReader",
   "note": "",
   "rail": "RecordReader",
   "image": "slides/slide-023.webp",
   "plate": "slides/plate-023.webp",
   "segments": [
    {
     "id": "S22.00",
     "kind": "title",
     "label": "RecordReader",
     "text": "إزاي ريكورد ريدر بيتعامل مع نهاية الجزء؟",
     "audio": "audio/S22-00.mp3",
     "dur": 3.52,
     "off": 720.52,
     "rect": [
      22.25,
      8.333,
      58.25,
      6.889
     ]
    },
    {
     "id": "S22.01",
     "kind": "point",
     "label": "Split boundaries",
     "text": "نهاية الجزء مش دايمًا بتوافق نهاية البلوك.",
     "audio": "audio/S22-01.mp3",
     "dur": 3.44,
     "off": 724.04,
     "rect": [
      7.917,
      24.111,
      65.916,
      4.445
     ]
    },
    {
     "id": "S22.02",
     "kind": "point",
     "label": "Records",
     "text": "القارئ بيحوّل بيانات الملفات لسجلات.",
     "audio": "audio/S22-02.mp3",
     "dur": 4.12,
     "off": 727.48,
     "rect": [
      7.917,
      29.556,
      68.333,
      4.444
     ]
    },
    {
     "id": "S22.03",
     "kind": "point",
     "label": "Starting and stopping",
     "text": "في العادي بيبدأ ويقف عند حدود الجزء بتاعه.",
     "audio": "audio/S22-03.mp3",
     "dur": 4.08,
     "off": 731.6,
     "rect": [
      10.833,
      34.778,
      71.5,
      3.889
     ]
    },
    {
     "id": "S22.04",
     "kind": "point",
     "label": "Completing a line",
     "text": "لكن لاين ريكورد ريدر بيكمّل لحد نهاية السطر حتى لو عدّى الحد.",
     "audio": "audio/S22-04.mp3",
     "dur": 5.2,
     "off": 735.68,
     "rect": [
      7.917,
      39.667,
      83.166,
      4.444
     ]
    },
    {
     "id": "S22.05",
     "kind": "point",
     "label": "Transferring missing bytes",
     "text": "وإتش دي إف إس بيبعت باقي السجل على الشبكة.",
     "audio": "audio/S22-05.mp3",
     "dur": 3.44,
     "off": 740.88,
     "rect": [
      10.833,
      44.889,
      75.917,
      3.778
     ]
    },
    {
     "id": "S22.06",
     "kind": "point",
     "label": "Skipping a fragment",
     "text": "القارئ بتاع البلوك التاني بيتخطّى أول حتة ناقصة.",
     "audio": "audio/S22-06.mp3",
     "dur": 3.92,
     "off": 744.32,
     "rect": [
      7.917,
      49.778,
      75.166,
      8.555
     ]
    },
    {
     "id": "S22.07",
     "kind": "example",
     "label": "Panther across two nodes",
     "text": "في الرسم كلمة بانثر متقسّمة على جهازين. القارئ الأول بياخد تكملتها من الجهاز التاني.",
     "audio": "audio/S22-07.mp3",
     "dur": 6.68,
     "off": 748.24,
     "rect": [
      15.833,
      58.333,
      69.334,
      26.334
     ]
    },
    {
     "id": "S22.08",
     "kind": "note",
     "label": "Avoiding duplicates",
     "text": "عشان كده الأول مش هيقف عند بان، والتاني هيتجاهل باقي الكلمة عشان ما تتعدش مرتين.",
     "audio": "audio/S22-08.mp3",
     "dur": 7.4,
     "off": 754.92,
     "rect": [
      10.5,
      84.667,
      80.667,
      7.777
     ]
    }
   ]
  },
  {
   "page": 24,
   "srcPage": 23,
   "title": "Word Count Mapper",
   "label": "Word Count Mapper",
   "note": "",
   "rail": "Word Count Mapper",
   "image": "slides/slide-024.webp",
   "plate": "slides/plate-024.webp",
   "segments": [
    {
     "id": "S23.00",
     "kind": "title",
     "label": "Word Count Mapper",
     "text": "نبدأ كود عدّ الكلمات بالمابر.",
     "audio": "audio/S23-00.mp3",
     "dur": 3.08,
     "off": 762.32,
     "rect": [
      13.667,
      9.333,
      70.416,
      6.889
     ]
    },
    {
     "id": "S23.01",
     "kind": "point",
     "label": "Imports",
     "text": "بنستورد إنت رايتابل وتكست وكلاس مابر من هادوب.",
     "audio": "audio/S23-01.mp3",
     "dur": 5.28,
     "off": 765.4,
     "rect": [
      3.833,
      21.667,
      42.584,
      14.555
     ]
    },
    {
     "id": "S23.02",
     "kind": "point",
     "label": "Mapper class",
     "text": "بنعرّف وورد كاونت مابر، وبنحدّد أنواع المدخلات والمخرجات بالترتيب.",
     "audio": "audio/S23-02.mp3",
     "dur": 5.6,
     "off": 770.68,
     "rect": [
      3.833,
      37.778,
      76.334,
      3.889
     ]
    },
    {
     "id": "S23.03",
     "kind": "point",
     "label": "Overriding map",
     "text": "بنعيد تعريف دالة ماب عشان تستقبل المفتاح والسطر والسياق، ومعاهم احتمالات خطأ القراءة أو المقاطعة.",
     "audio": "audio/S23-03.mp3",
     "dur": 7.96,
     "off": 776.28,
     "rect": [
      3.833,
      43.222,
      95.5,
      12.778
     ]
    },
    {
     "id": "S23.04",
     "kind": "note",
     "label": "Template comment",
     "text": "التعليق هنا خاص بقالب توليد الدالة.",
     "audio": "audio/S23-04.mp3",
     "dur": 3.36,
     "off": 784.24,
     "rect": [
      8.833,
      57.444,
      59.834,
      4.112
     ]
    },
    {
     "id": "S23.05",
     "kind": "point",
     "label": "Converting to a string",
     "text": "بنحوّل قيمة السطر لسترينج.",
     "audio": "audio/S23-05.mp3",
     "dur": 2.64,
     "off": 787.6,
     "rect": [
      7.75,
      63.111,
      29.5,
      3.778
     ]
    },
    {
     "id": "S23.06",
     "kind": "point",
     "label": "Splitting words",
     "text": "وبنقسم النص عند المسافات فتطلع مصفوفة كلمات.",
     "audio": "audio/S23-06.mp3",
     "dur": 4.44,
     "off": 790.24,
     "rect": [
      7.75,
      68.444,
      32.917,
      3.778
     ]
    },
    {
     "id": "S23.07",
     "kind": "point",
     "label": "Iterating over words",
     "text": "بنعدّي على كل كلمة في المصفوفة.",
     "audio": "audio/S23-07.mp3",
     "dur": 2.6,
     "off": 794.68,
     "rect": [
      7.75,
      73.889,
      21.25,
      3.778
     ]
    },
    {
     "id": "S23.08",
     "kind": "point",
     "label": "Writing word and one",
     "text": "ولكل كلمة بنكتبها في السياق كمفتاح ومعاها العدد واحد كقيمة.",
     "audio": "audio/S23-08.mp3",
     "dur": 5.64,
     "off": 797.28,
     "rect": [
      8.0,
      79.222,
      46.25,
      9.111
     ]
    }
   ]
  },
  {
   "page": 25,
   "srcPage": 24,
   "title": "Mapper Type Parameters",
   "label": "Mapper Type Parameters",
   "note": "",
   "rail": "Mapper Type Parameters",
   "image": "slides/slide-025.webp",
   "plate": "slides/plate-025.webp",
   "segments": [
    {
     "id": "S24.00",
     "kind": "title",
     "label": "Mapper Type Parameters",
     "text": "ليه كلاس المابر مكتوب معاه أربع أنواع؟",
     "audio": "audio/S24-00.mp3",
     "dur": 3.32,
     "off": 802.92,
     "rect": [
      13.667,
      9.333,
      70.416,
      6.889
     ]
    },
    {
     "id": "S24.01",
     "kind": "point",
     "label": "Four type parameters",
     "text": "ده كلاس عام، والمعاملات الأربعة بتحدّد بالترتيب نوع مفتاح الدخول وقيمته، وبعدهم نوع مفتاح الخروج وقيمته.",
     "audio": "audio/S24-01.mp3",
     "dur": 9.32,
     "off": 806.24,
     "rect": [
      3.167,
      27.222,
      88.666,
      19.556
     ]
    },
    {
     "id": "S24.02",
     "kind": "example",
     "label": "Word count types",
     "text": "في عدّ الكلمات بنستقبل مفتاح من نوع أوبجكت وسطر من نوع تكست، ونطلّع كلمة من نوع تكست وعدد من نوع إنت رايتابل.",
     "audio": "audio/S24-02.mp3",
     "dur": 9.76,
     "off": 815.56,
     "rect": [
      3.167,
      49.333,
      90.833,
      12.111
     ]
    }
   ]
  },
  {
   "page": 26,
   "srcPage": 25,
   "title": "Word Count Reducer",
   "label": "Word Count Reducer",
   "note": "",
   "rail": "Word Count Reducer",
   "image": "slides/slide-026.webp",
   "plate": "slides/plate-026.webp",
   "segments": [
    {
     "id": "S25.00",
     "kind": "title",
     "label": "Word Count Reducer",
     "text": "دور الريديُوسر إنه يجمع مرات ظهور الكلمة.",
     "audio": "audio/S25-00.mp3",
     "dur": 3.36,
     "off": 825.32,
     "rect": [
      13.417,
      9.333,
      70.916,
      6.889
     ]
    },
    {
     "id": "S25.01",
     "kind": "point",
     "label": "Imports",
     "text": "بنستورد استثناء الإدخال والإخراج وأنواع هادوب وكلاس ريديوسر.",
     "audio": "audio/S25-01.mp3",
     "dur": 5.48,
     "off": 828.68,
     "rect": [
      3.833,
      22.889,
      43.0,
      14.111
     ]
    },
    {
     "id": "S25.02",
     "kind": "point",
     "label": "Reducer class",
     "text": "بنعرّف وورد كاونت ريديوسر، والمفتاح نص والقيمة عدد صحيح في الناحيتين.",
     "audio": "audio/S25-02.mp3",
     "dur": 6.36,
     "off": 834.16,
     "rect": [
      3.833,
      37.0,
      82.25,
      3.889
     ]
    },
    {
     "id": "S25.03",
     "kind": "point",
     "label": "Overriding reduce",
     "text": "بنعيد تعريف ريديوس عشان تاخد كلمة ومجموعة قيم نقدر نلف عليها، ومعاهم السياق.",
     "audio": "audio/S25-03.mp3",
     "dur": 6.84,
     "off": 840.52,
     "rect": [
      3.833,
      44.222,
      93.167,
      10.778
     ]
    },
    {
     "id": "S25.04",
     "kind": "note",
     "label": "Template comment",
     "text": "السطر ده تعليق من قالب الدالة.",
     "audio": "audio/S25-04.mp3",
     "dur": 2.96,
     "off": 847.36,
     "rect": [
      8.25,
      55.0,
      59.833,
      3.667
     ]
    },
    {
     "id": "S25.05",
     "kind": "point",
     "label": "Initial sum",
     "text": "بنبدأ المجموع بصفر.",
     "audio": "audio/S25-05.mp3",
     "dur": 1.84,
     "off": 850.32,
     "rect": [
      8.333,
      58.667,
      11.584,
      3.333
     ]
    },
    {
     "id": "S25.06",
     "kind": "point",
     "label": "Accumulating values",
     "text": "وبنلف على القيم، ناخد الرقم من كل كائن ونضيفه للمجموع.",
     "audio": "audio/S25-06.mp3",
     "dur": 4.84,
     "off": 852.16,
     "rect": [
      8.333,
      62.333,
      27.334,
      10.334
     ]
    },
    {
     "id": "S25.07",
     "kind": "point",
     "label": "Writing totals",
     "text": "في النهاية بنكتب الكلمة ومعاها مجموعها متغلّف في إنت رايتابل.",
     "audio": "audio/S25-07.mp3",
     "dur": 5.48,
     "off": 857.0,
     "rect": [
      4.083,
      72.667,
      42.167,
      14.333
     ]
    }
   ]
  },
  {
   "page": 27,
   "srcPage": 26,
   "title": "Reducer Type Parameters",
   "label": "Reducer Type Parameters",
   "note": "",
   "rail": "Reducer Type Parameters",
   "image": "slides/slide-027.webp",
   "plate": "slides/plate-027.webp",
   "segments": [
    {
     "id": "S26.00",
     "kind": "title",
     "label": "Reducer Type Parameters",
     "text": "إزاي نختار الأنواع المناسبة للريديُوسر؟",
     "audio": "audio/S26-00.mp3",
     "dur": 3.36,
     "off": 862.48,
     "rect": [
      13.417,
      9.333,
      70.916,
      6.889
     ]
    },
    {
     "id": "S26.01",
     "kind": "point",
     "label": "Generic types",
     "text": "الكلاس هنا برضه ليه أربع معاملات، مفتاح وقيمة للدخول ومفتاح وقيمة للخروج.",
     "audio": "audio/S26-01.mp3",
     "dur": 6.68,
     "off": 865.84,
     "rect": [
      1.5,
      22.889,
      95.583,
      18.667
     ]
    },
    {
     "id": "S26.02",
     "kind": "point",
     "label": "Matching mapper output",
     "text": "أنواع الدخول لريديُوس لازم تطابق أنواع الخروج من ماب.",
     "audio": "audio/S26-02.mp3",
     "dur": 4.68,
     "off": 872.52,
     "rect": [
      1.5,
      44.889,
      94.833,
      12.111
     ]
    },
    {
     "id": "S26.03",
     "kind": "example",
     "label": "Word count example",
     "text": "هنا المفتاح تكست والقيمة إنت رايتابل، وبنرجّع نفس النوعين بعد ما نجمع الأعداد.",
     "audio": "audio/S26-03.mp3",
     "dur": 6.72,
     "off": 877.2,
     "rect": [
      1.5,
      59.556,
      89.75,
      12.111
     ]
    }
   ]
  },
  {
   "page": 28,
   "srcPage": 27,
   "title": "Word Count Driver",
   "label": "Word Count Driver",
   "note": "",
   "rail": "Word Count Driver",
   "image": "slides/slide-028.webp",
   "plate": "slides/plate-028.webp",
   "segments": [
    {
     "id": "S27.00",
     "kind": "title",
     "label": "Word Count Driver",
     "text": "الدرايفر هو اللي بيربط أجزاء برنامج عدّ الكلمات.",
     "audio": "audio/S27-00.mp3",
     "dur": 5.04,
     "off": 883.92,
     "rect": [
      15.5,
      9.333,
      66.75,
      6.889
     ]
    },
    {
     "id": "S27.01",
     "kind": "point",
     "label": "Imports",
     "text": "بنستورد أدوات الإعداد والمسارات وأنواع البيانات والجوب وأدوات تحديد ملفات الدخل والخرج.",
     "audio": "audio/S27-01.mp3",
     "dur": 8.2,
     "off": 888.96,
     "rect": [
      2.167,
      23.111,
      53.416,
      25.556
     ]
    },
    {
     "id": "S27.02",
     "kind": "point",
     "label": "Driver and main",
     "text": "بنعرّف كلاس الدرايفر ودالة مين بالاستثناءات اللي ممكن تحصل.",
     "audio": "audio/S27-02.mp3",
     "dur": 4.68,
     "off": 897.16,
     "rect": [
      2.167,
      48.889,
      87.583,
      6.111
     ]
    },
    {
     "id": "S27.03",
     "kind": "point",
     "label": "Creating the job",
     "text": "بنعمل إعدادات جديدة وننشئ جوب اسمها ماي وورد كاونت.",
     "audio": "audio/S27-03.mp3",
     "dur": 4.72,
     "off": 901.84,
     "rect": [
      6.0,
      55.111,
      37.75,
      6.0
     ]
    },
    {
     "id": "S27.04",
     "kind": "point",
     "label": "Registering classes",
     "text": "بنسجّل كلاس المابر وبعده كلاس الريديُوسر.",
     "audio": "audio/S27-04.mp3",
     "dur": 3.68,
     "off": 906.56,
     "rect": [
      5.917,
      61.333,
      37.5,
      6.0
     ]
    },
    {
     "id": "S27.05",
     "kind": "note",
     "label": "Disabled combiner",
     "text": "سطر الكومباينر متعلّق، فمش هيتنفّذ.",
     "audio": "audio/S27-05.mp3",
     "dur": 3.32,
     "off": 910.24,
     "rect": [
      6.0,
      67.556,
      39.917,
      2.888
     ]
    },
    {
     "id": "S27.06",
     "kind": "point",
     "label": "Locating the JAR",
     "text": "بنحدّد ملف الجار من كلاس الدرايفر.",
     "audio": "audio/S27-06.mp3",
     "dur": 2.84,
     "off": 913.56,
     "rect": [
      5.917,
      70.667,
      34.333,
      3.333
     ]
    },
    {
     "id": "S27.07",
     "kind": "point",
     "label": "Final key and value types",
     "text": "بنضبط نوع مفتاح الخرج على تكست والقيمة على إنت رايتابل.",
     "audio": "audio/S27-07.mp3",
     "dur": 4.88,
     "off": 916.4,
     "rect": [
      5.917,
      74.0,
      35.833,
      6.0
     ]
    },
    {
     "id": "S27.08",
     "kind": "point",
     "label": "Input path",
     "text": "بنختار ملف داتا دات من مجلّد الإدخال على إتش دي إف إس.",
     "audio": "audio/S27-08.mp3",
     "dur": 5.08,
     "off": 921.28,
     "rect": [
      6.083,
      80.0,
      83.084,
      3.333
     ]
    },
    {
     "id": "S27.09",
     "kind": "point",
     "label": "Output directory",
     "text": "وبنحدّد مجلّد الخرج على نفس النظام.",
     "audio": "audio/S27-09.mp3",
     "dur": 2.88,
     "off": 926.36,
     "rect": [
      6.083,
      83.333,
      78.0,
      3.0
     ]
    },
    {
     "id": "S27.10",
     "kind": "point",
     "label": "Completion status",
     "text": "بنستنى الشغل يخلص، ولو نجح بنخرج بصفر، ولو فشل بنخرج بواحد.",
     "audio": "audio/S27-10.mp3",
     "dur": 6.04,
     "off": 929.24,
     "rect": [
      4.417,
      86.333,
      41.583,
      6.334
     ]
    }
   ]
  },
  {
   "page": 29,
   "srcPage": 28,
   "title": "Map and Reduce Output Types",
   "label": "Map and Reduce Output Types",
   "note": "",
   "rail": "Map and Reduce Output Types",
   "image": "slides/slide-029.webp",
   "plate": "slides/plate-029.webp",
   "segments": [
    {
     "id": "S28.00",
     "kind": "title",
     "label": "Map and Reduce Output Types",
     "text": "إزاي الدرايفر بيحدّد أنواع الخرج؟",
     "audio": "audio/S28-00.mp3",
     "dur": 3.48,
     "off": 935.28,
     "rect": [
      15.5,
      9.333,
      66.75,
      6.889
     ]
    },
    {
     "id": "S28.01",
     "kind": "point",
     "label": "Final output classes",
     "text": "دوال ضبط كلاس المفتاح والقيمة للخرج لازم تعكس الأنواع اللي الريديُوسر بيكتبها فعلًا.",
     "audio": "audio/S28-01.mp3",
     "dur": 6.36,
     "off": 938.76,
     "rect": [
      2.333,
      27.222,
      94.084,
      19.556
     ]
    },
    {
     "id": "S28.02",
     "kind": "point",
     "label": "Intermediate output classes",
     "text": "لو خرج المابر مختلف عن الخرج النهائي، بنستخدم دوال ضبط مفتاح وقيمة ماب أوتبوت عشان نحدّد النوعين الوسيطين.",
     "audio": "audio/S28-02.mp3",
     "dur": 9.4,
     "off": 945.12,
     "rect": [
      2.333,
      49.222,
      89.917,
      19.556
     ]
    }
   ]
  },
  {
   "page": 30,
   "srcPage": 29,
   "title": "Serialization and Deserialization",
   "label": "Serialization and Deserialization",
   "note": "",
   "rail": "Serialization and Deserialization",
   "image": "slides/slide-030.webp",
   "plate": "slides/plate-030.webp",
   "segments": [
    {
     "id": "S29.00",
     "kind": "title",
     "label": "Serialization and Deserialization",
     "text": "إزاي هادوب بيحوّل الكائنات لشكل ينفع يتنقل؟",
     "audio": "audio/S29-00.mp3",
     "dur": 3.96,
     "off": 954.52,
     "rect": [
      4.167,
      9.333,
      89.083,
      6.889
     ]
    },
    {
     "id": "S29.01",
     "kind": "point",
     "label": "From objects to bytes",
     "text": "السيريالايزيشن بتحوّل الكائنات المنظّمة لسلسلة بايتات نقدر نبعتها على الشبكة أو نكتبها على تخزين دائم.",
     "audio": "audio/S29-01.mp3",
     "dur": 8.24,
     "off": 958.48,
     "rect": [
      0.667,
      21.0,
      96.25,
      12.222
     ]
    },
    {
     "id": "S29.02",
     "kind": "point",
     "label": "Restoring objects",
     "text": "والديسيريالايزيشن بتعمل العكس، بترجّع الكائنات من البايتات.",
     "audio": "audio/S29-02.mp3",
     "dur": 4.88,
     "off": 966.72,
     "rect": [
      0.667,
      35.667,
      93.833,
      12.222
     ]
    },
    {
     "id": "S29.03",
     "kind": "point",
     "label": "Communication and storage",
     "text": "بنحتاج التحويل في حالتين، التواصل بين العمليات والاحتفاظ بالبيانات بشكل دائم.",
     "audio": "audio/S29-03.mp3",
     "dur": 6.36,
     "off": 971.6,
     "rect": [
      0.667,
      50.556,
      98.083,
      12.111
     ]
    },
    {
     "id": "S29.04",
     "kind": "point",
     "label": "RPC messages",
     "text": "في هادوب العُقد بتتواصل باستدعاءات إجراءات عن بُعد، آر بي سي. البروتوكول بيحوّل الرسالة لبايتات، والعُقدة اللي بتستقبلها بترجّعها لشكلها الأصلي.",
     "audio": "audio/S29-04.mp3",
     "dur": 11.16,
     "off": 977.96,
     "rect": [
      0.667,
      65.222,
      95.25,
      34.111
     ]
    }
   ]
  },
  {
   "page": 31,
   "srcPage": 30,
   "title": "Writable Types",
   "label": "Writable Types",
   "note": "",
   "rail": "Writable Types",
   "image": "slides/slide-031.webp",
   "plate": "slides/plate-031.webp",
   "segments": [
    {
     "id": "S30.00",
     "kind": "title",
     "label": "Writable Types",
     "text": "اختيار نوع البيانات بيفرق في تكلفة التحويل.",
     "audio": "audio/S30-00.mp3",
     "dur": 3.84,
     "off": 989.12,
     "rect": [
      4.167,
      9.333,
      89.083,
      6.889
     ]
    },
    {
     "id": "S30.01",
     "kind": "point",
     "label": "IntWritable and Text",
     "text": "ليه هادوب بيستخدم إنت رايتابل وتكست بدل إنت وسترينج؟",
     "audio": "audio/S30-01.mp3",
     "dur": 4.36,
     "off": 992.96,
     "rect": [
      0.5,
      21.333,
      96.667,
      13.223
     ]
    },
    {
     "id": "S30.02",
     "kind": "point",
     "label": "Writable overhead",
     "text": "لأن طريقة سيريالايزابل في جافا تقيلة على الاستخدام ده، ورايتابل بيسمح لهادوب يحوّل الكائنات لبايتات بتكلفة أخف.",
     "audio": "audio/S30-02.mp3",
     "dur": 9.04,
     "off": 997.32,
     "rect": [
      0.667,
      37.333,
      99.333,
      13.223
     ]
    }
   ]
  },
  {
   "page": 32,
   "srcPage": 31,
   "title": "When to Use Hadoop",
   "label": "When to Use Hadoop",
   "note": "",
   "rail": "When to Use Hadoop",
   "image": "slides/slide-032.webp",
   "plate": "slides/plate-032.webp",
   "segments": [
    {
     "id": "S31.00",
     "kind": "title",
     "label": "When to Use Hadoop",
     "text": "إمتى هادوب يناسبنا وإمتى استخدامه يبقى صعب؟",
     "audio": "audio/S31-00.mp3",
     "dur": 3.96,
     "off": 1006.36,
     "rect": [
      5.25,
      9.0,
      86.917,
      7.222
     ]
    },
    {
     "id": "S31.01",
     "kind": "point",
     "label": "Suitable workloads",
     "text": "نبدأ بالحالات اللي بيشتغل فيها كويس.",
     "audio": "audio/S31-01.mp3",
     "dur": 2.6,
     "off": 1010.32,
     "rect": [
      6.583,
      21.556,
      38.25,
      5.0
     ]
    },
    {
     "id": "S31.02",
     "kind": "point",
     "label": "Massive parallel data",
     "text": "لو البيانات ضخمة ونقدر نعالجها بالتوازي.",
     "audio": "audio/S31-02.mp3",
     "dur": 3.36,
     "off": 1012.92,
     "rect": [
      6.667,
      29.111,
      60.75,
      4.778
     ]
    },
    {
     "id": "S31.03",
     "kind": "point",
     "label": "Varied formats",
     "text": "ولو أنواع البيانات متنوعة، منظّمة أو غير منظّمة أو شبه منظّمة.",
     "audio": "audio/S31-03.mp3",
     "dur": 6.0,
     "off": 1016.28,
     "rect": [
      6.417,
      36.444,
      78.583,
      4.778
     ]
    },
    {
     "id": "S31.04",
     "kind": "point",
     "label": "Commodity hardware",
     "text": "ولو هنستخدم أجهزة عادية تكلفتها قليلة.",
     "audio": "audio/S31-04.mp3",
     "dur": 3.44,
     "off": 1022.28,
     "rect": [
      6.417,
      43.778,
      47.416,
      4.778
     ]
    },
    {
     "id": "S31.05",
     "kind": "point",
     "label": "Unsuitable workloads",
     "text": "طيب إيه الحالات اللي مش مناسب ليها؟",
     "audio": "audio/S31-05.mp3",
     "dur": 3.36,
     "off": 1025.72,
     "rect": [
      6.583,
      50.889,
      35.167,
      5.0
     ]
    },
    {
     "id": "S31.06",
     "kind": "point",
     "label": "Random access",
     "text": "معالجة المعاملات اللي محتاجة وصول عشوائي.",
     "audio": "audio/S31-06.mp3",
     "dur": 3.36,
     "off": 1029.08,
     "rect": [
      6.667,
      58.444,
      59.25,
      4.778
     ]
    },
    {
     "id": "S31.07",
     "kind": "point",
     "label": "Serial work",
     "text": "والشغل اللي ما ينفعش نقسّمه على مهام متوازية.",
     "audio": "audio/S31-07.mp3",
     "dur": 3.64,
     "off": 1032.44,
     "rect": [
      6.417,
      65.778,
      60.083,
      4.778
     ]
    },
    {
     "id": "S31.08",
     "kind": "point",
     "label": "Low latency",
     "text": "والحالات اللي محتاجة وصول للبيانات بزمن انتظار قليل جدًا.",
     "audio": "audio/S31-08.mp3",
     "dur": 5.44,
     "off": 1036.08,
     "rect": [
      6.417,
      73.111,
      50.916,
      4.778
     ]
    },
    {
     "id": "S31.09",
     "kind": "point",
     "label": "Small files",
     "text": "ومعالجة أعداد كبيرة من الملفات الصغيرة.",
     "audio": "audio/S31-09.mp3",
     "dur": 3.08,
     "off": 1041.52,
     "rect": [
      6.333,
      80.444,
      57.334,
      4.778
     ]
    },
    {
     "id": "S31.10",
     "kind": "point",
     "label": "Little data, heavy computation",
     "text": "وكمان الحسابات المكثّفة على كمية بيانات قليلة.",
     "audio": "audio/S31-10.mp3",
     "dur": 3.68,
     "off": 1044.6,
     "rect": [
      6.417,
      87.778,
      67.25,
      4.778
     ]
    }
   ]
  },
  {
   "page": 33,
   "srcPage": 32,
   "title": "Website Access Log",
   "label": "Website Access Log",
   "note": "",
   "rail": "Website Access Log",
   "image": "slides/slide-033.webp",
   "plate": "slides/plate-033.webp",
   "segments": [
    {
     "id": "S32.00",
     "kind": "title",
     "label": "Website Access Log",
     "text": "نطبّق القراءة والتقسيم على سجل زيارات موقع.",
     "audio": "audio/S32-00.mp3",
     "dur": 4.2,
     "off": 1048.28,
     "rect": [
      8.0,
      13.556,
      63.5,
      5.111
     ]
    },
    {
     "id": "S32.01",
     "kind": "example",
     "label": "Home request",
     "text": "أول طلب من عنوان بينتهي بواحد للصفحة الرئيسية، وكود الرد ميتين.",
     "audio": "audio/S32-01.mp3",
     "dur": 6.12,
     "off": 1052.48,
     "rect": [
      5.583,
      30.667,
      36.0,
      4.777
     ]
    },
    {
     "id": "S32.02",
     "kind": "example",
     "label": "Products request",
     "text": "العنوان اللي بينتهي باتنين طلب صفحة المنتجات ورجع له ميتين.",
     "audio": "audio/S32-02.mp3",
     "dur": 5.6,
     "off": 1058.6,
     "rect": [
      5.583,
      38.667,
      42.834,
      5.444
     ]
    },
    {
     "id": "S32.03",
     "kind": "example",
     "label": "Cart request",
     "text": "الزائر الأول فتح سلّة المشتريات برضه برمز ميتين.",
     "audio": "audio/S32-03.mp3",
     "dur": 4.4,
     "off": 1064.2,
     "rect": [
      5.583,
      46.667,
      36.0,
      4.666
     ]
    },
    {
     "id": "S32.04",
     "kind": "example",
     "label": "Long URL and 404",
     "text": "والعنوان اللي بينتهي بتلاتة طلب مسار طويل ورجع له كود ربعمية وأربعة.",
     "audio": "audio/S32-04.mp3",
     "dur": 5.76,
     "off": 1068.6,
     "rect": [
      5.583,
      54.556,
      59.834,
      5.555
     ]
    },
    {
     "id": "S32.05",
     "kind": "example",
     "label": "Checkout request",
     "text": "وآخر طلب لصفحة إتمام الشراء رجع ميتين.",
     "audio": "audio/S32-05.mp3",
     "dur": 3.8,
     "off": 1074.36,
     "rect": [
      5.583,
      62.556,
      42.834,
      4.777
     ]
    },
    {
     "id": "S32.06",
     "kind": "note",
     "label": "Line 4 at a boundary",
     "text": "ركّز على السطر الرابع، لأنه متوزّع على بلوكين.",
     "audio": "audio/S32-06.mp3",
     "dur": 3.6,
     "off": 1078.16,
     "rect": [
      4.667,
      77.556,
      45.5,
      4.333
     ]
    }
   ]
  },
  {
   "page": 34,
   "srcPage": 33,
   "title": "InputFormat in the Driver",
   "label": "InputFormat in the Driver",
   "note": "",
   "rail": "InputFormat in the Driver",
   "image": "slides/slide-034.webp",
   "plate": "slides/plate-034.webp",
   "segments": [
    {
     "id": "S33.00",
     "kind": "title",
     "label": "InputFormat in the Driver",
     "text": "تعالَ نشوف المثال ده بيتنفّذ إزاي من جوه الكود.",
     "audio": "audio/S33-00.mp3",
     "dur": 3.28,
     "off": 1081.76,
     "rect": [
      8.083,
      13.333,
      45.584,
      4.889
     ]
    },
    {
     "id": "S33.01",
     "kind": "point",
     "label": "InputFormat planning",
     "text": "أول مرحلة هي التخطيط للقراءة باستخدام إنبوت فورمات.",
     "audio": "audio/S33-01.mp3",
     "dur": 4.8,
     "off": 1085.04,
     "rect": [
      8.0,
      27.556,
      43.083,
      4.333
     ]
    },
    {
     "id": "S33.02",
     "kind": "example",
     "label": "Creating a job",
     "text": "في درايفر تحليل الزيارات بنبدأ من مين وننشئ جوب.",
     "audio": "audio/S33-02.mp3",
     "dur": 4.72,
     "off": 1089.84,
     "rect": [
      5.833,
      40.0,
      82.5,
      11.444
     ]
    },
    {
     "id": "S33.03",
     "kind": "example",
     "label": "Selecting the log source",
     "text": "بنختار تكست إنبوت فورمات ونحدّد مجلّد لوجز كمصدر للسجلات.",
     "audio": "audio/S33-03.mp3",
     "dur": 6.44,
     "off": 1094.56,
     "rect": [
      16.5,
      56.0,
      71.583,
      11.333
     ]
    },
    {
     "id": "S33.04",
     "kind": "example",
     "label": "TrafficMapper registration",
     "text": "وبنسجّل ترافيك مابر ونطلب من الجوب تشتغل ونستنى لحد ما تخلص.",
     "audio": "audio/S33-04.mp3",
     "dur": 6.2,
     "off": 1101.0,
     "rect": [
      5.917,
      71.889,
      64.75,
      15.444
     ]
    }
   ]
  },
  {
   "page": 35,
   "srcPage": 34,
   "title": "Creating Input Splits",
   "label": "Creating Input Splits",
   "note": "",
   "rail": "Creating Input Splits",
   "image": "slides/slide-035.webp",
   "plate": "slides/plate-035.webp",
   "segments": [
    {
     "id": "S34.00",
     "kind": "title",
     "label": "Creating Input Splits",
     "text": "خطوة التخطيط ليها تفاصيل جوه هادوب تستاهل وقفة.",
     "audio": "audio/S34-00.mp3",
     "dur": 3.68,
     "off": 1107.2,
     "rect": [
      8.083,
      13.333,
      45.584,
      4.889
     ]
    },
    {
     "id": "S34.01",
     "kind": "point",
     "label": "Planning inside Hadoop",
     "text": "هنشوف التخطيط للمدخلات من جوه هادوب.",
     "audio": "audio/S34-01.mp3",
     "dur": 3.68,
     "off": 1110.88,
     "rect": [
      6.333,
      27.556,
      43.084,
      4.111
     ]
    },
    {
     "id": "S34.02",
     "kind": "point",
     "label": "Framework operations",
     "text": "إيه اللي بيحصل جوه الإطار؟",
     "audio": "audio/S34-02.mp3",
     "dur": 2.36,
     "off": 1114.56,
     "rect": [
      6.333,
      31.667,
      40.25,
      4.222
     ]
    },
    {
     "id": "S34.03",
     "kind": "point",
     "label": "Calling getSplits",
     "text": "بيعمل كائن تكست إنبوت فورمات، وبينادي جت سبليتس بسياق الجوب عشان يرجّع قايمة الأجزاء.",
     "audio": "audio/S34-03.mp3",
     "dur": 7.88,
     "off": 1116.92,
     "rect": [
      5.333,
      42.889,
      76.75,
      9.111
     ]
    },
    {
     "id": "S34.04",
     "kind": "example",
     "label": "150-byte example",
     "text": "المثال بيفترض ملف مية وخمسين بايت متقسّم حسب بلوكات التخزين.",
     "audio": "audio/S34-04.mp3",
     "dur": 5.44,
     "off": 1124.8,
     "rect": [
      5.333,
      58.222,
      83.0,
      3.889
     ]
    },
    {
     "id": "S34.05",
     "kind": "example",
     "label": "Split 1 · bytes 0–127",
     "text": "الجزء الأول من بايت صفر لمية سبعة وعشرين.",
     "audio": "audio/S34-05.mp3",
     "dur": 4.12,
     "off": 1130.24,
     "rect": [
      5.333,
      63.222,
      45.084,
      3.889
     ]
    },
    {
     "id": "S34.06",
     "kind": "example",
     "label": "Split 2 · bytes 128–149",
     "text": "والتاني من مية تمانية وعشرين لمية تسعة وأربعين.",
     "audio": "audio/S34-06.mp3",
     "dur": 4.08,
     "off": 1134.36,
     "rect": [
      5.417,
      68.333,
      47.5,
      3.889
     ]
    }
   ]
  },
  {
   "page": 36,
   "srcPage": 35,
   "title": "Data Across Blocks",
   "label": "Data Across Blocks",
   "note": "",
   "rail": "Data Across Blocks",
   "image": "slides/slide-036.webp",
   "plate": "slides/plate-036.webp",
   "segments": [
    {
     "id": "S35.00",
     "kind": "title",
     "label": "Data Across Blocks",
     "text": "تعالَ نبص على الملف نفسه، هو متوزّع إزاي على البلوكات؟",
     "audio": "audio/S35-00.mp3",
     "dur": 4.52,
     "off": 1138.44,
     "rect": [
      8.083,
      13.333,
      45.584,
      4.889
     ]
    },
    {
     "id": "S35.01",
     "kind": "point",
     "label": "InputSplit",
     "text": "تاني مرحلة هي الأجزاء اللي كل مابر هيقرا منها.",
     "audio": "audio/S35-01.mp3",
     "dur": 3.8,
     "off": 1142.96,
     "rect": [
      6.083,
      23.0,
      45.917,
      4.0
     ]
    },
    {
     "id": "S35.02",
     "kind": "point",
     "label": "Data distribution",
     "text": "خلّينا نشوف توزيع البيانات الفعلي في المثال.",
     "audio": "audio/S35-02.mp3",
     "dur": 3.08,
     "off": 1146.76,
     "rect": [
      5.917,
      27.0,
      41.083,
      4.0
     ]
    },
    {
     "id": "S35.03",
     "kind": "example",
     "label": "Block 1 contents",
     "text": "البلوك الأول فيه مية تمانية وعشرين بايت، شايل أول تلات سطور كاملة وبداية المسار الطويل في السطر الرابع.",
     "audio": "audio/S35-03.mp3",
     "dur": 7.88,
     "off": 1149.84,
     "rect": [
      7.667,
      36.333,
      28.833,
      23.0
     ]
    },
    {
     "id": "S35.04",
     "kind": "example",
     "label": "Block 2 contents",
     "text": "البلوك التاني فيه اتنين وعشرين بايت، بيبدأ بتكملة الاسم وكود الخطأ وبعدها سطر إتمام الشراء.",
     "audio": "audio/S35-04.mp3",
     "dur": 7.6,
     "off": 1157.72,
     "rect": [
      7.667,
      65.111,
      29.666,
      13.0
     ]
    },
    {
     "id": "S35.05",
     "kind": "note",
     "label": "The split URL",
     "text": "المهم إن طلب المسار الطويل ده سجل واحد، حتى لو اتخزّن في بلوكين.",
     "audio": "audio/S35-05.mp3",
     "dur": 5.4,
     "off": 1165.32,
     "rect": [
      5.75,
      86.889,
      84.583,
      4.444
     ]
    }
   ]
  },
  {
   "page": 37,
   "srcPage": 36,
   "title": "LineRecordReader",
   "label": "LineRecordReader",
   "note": "",
   "rail": "LineRecordReader",
   "image": "slides/slide-037.webp",
   "plate": "slides/plate-037.webp",
   "segments": [
    {
     "id": "S36.00",
     "kind": "title",
     "label": "LineRecordReader",
     "text": "وصلنا للحظة اللي البايتات فيها بتبقى سجلات.",
     "audio": "audio/S36-00.mp3",
     "dur": 3.64,
     "off": 1170.72,
     "rect": [
      8.083,
      13.333,
      45.584,
      4.889
     ]
    },
    {
     "id": "S36.01",
     "kind": "point",
     "label": "RecordReader",
     "text": "المرحلة التالتة هي قراءة السجلات.",
     "audio": "audio/S36-01.mp3",
     "dur": 3.16,
     "off": 1174.36,
     "rect": [
      1.333,
      23.556,
      71.334,
      4.333
     ]
    },
    {
     "id": "S36.02",
     "kind": "point",
     "label": "Line boundaries",
     "text": "إزاي لاين ريكورد ريدر بيتعامل مع الحدود؟",
     "audio": "audio/S36-02.mp3",
     "dur": 3.36,
     "off": 1177.52,
     "rect": [
      1.333,
      28.889,
      61.084,
      5.111
     ]
    },
    {
     "id": "S36.03",
     "kind": "point",
     "label": "Converting raw bytes",
     "text": "كل مابر بيستخدمه عشان يحوّل البايتات لأزواج.",
     "audio": "audio/S36-03.mp3",
     "dur": 4.16,
     "off": 1180.88,
     "rect": [
      1.667,
      35.222,
      93.833,
      4.445
     ]
    },
    {
     "id": "S36.04",
     "kind": "point",
     "label": "Key · byte offset",
     "text": "المفتاح هو مكان أول السطر بالبايت.",
     "audio": "audio/S36-04.mp3",
     "dur": 3.28,
     "off": 1185.04,
     "rect": [
      2.5,
      39.667,
      44.083,
      4.333
     ]
    },
    {
     "id": "S36.05",
     "kind": "point",
     "label": "Value · line text",
     "text": "والقيمة نص السطر بالكامل.",
     "audio": "audio/S36-05.mp3",
     "dur": 2.24,
     "off": 1188.32,
     "rect": [
      1.75,
      44.111,
      27.583,
      3.778
     ]
    },
    {
     "id": "S36.06",
     "kind": "point",
     "label": "Crossing blocks",
     "text": "القارئ يقدر يكمّل السطر اللي بيعدّي من بلوك للتاني.",
     "audio": "audio/S36-06.mp3",
     "dur": 4.28,
     "off": 1190.56,
     "rect": [
      1.667,
      48.667,
      88.833,
      4.444
     ]
    },
    {
     "id": "S36.07",
     "kind": "example",
     "label": "Two-block problem",
     "text": "خلينا نطبّق ده على سطر موزّع على بلوكين.",
     "audio": "audio/S36-07.mp3",
     "dur": 3.12,
     "off": 1194.84,
     "rect": [
      1.667,
      57.0,
      41.5,
      4.333
     ]
    },
    {
     "id": "S36.08",
     "kind": "example",
     "label": "Fourth request",
     "text": "الطلب الرابع اللي رجع ربعمية وأربعة بيبدأ في آخر البلوك الأول وبيخلص في أول التاني.",
     "audio": "audio/S36-08.mp3",
     "dur": 7.12,
     "off": 1197.96,
     "rect": [
      1.75,
      61.444,
      90.917,
      8.889
     ]
    },
    {
     "id": "S36.09",
     "kind": "point",
     "label": "Potential errors",
     "text": "من غير معالجة للحدود قدّامنا احتمالين.",
     "audio": "audio/S36-09.mp3",
     "dur": 3.08,
     "off": 1205.08,
     "rect": [
      1.667,
      70.333,
      42.0,
      4.334
     ]
    },
    {
     "id": "S36.10",
     "kind": "point",
     "label": "Missing data",
     "text": "يا إمّا نفقد جزء من السطر.",
     "audio": "audio/S36-10.mp3",
     "dur": 2.6,
     "off": 1208.16,
     "rect": [
      2.0,
      74.667,
      29.583,
      4.666
     ]
    },
    {
     "id": "S36.11",
     "kind": "point",
     "label": "Duplicate records",
     "text": "يا إمّا نقراه مرتين.",
     "audio": "audio/S36-11.mp3",
     "dur": 1.88,
     "off": 1210.76,
     "rect": [
      2.0,
      79.333,
      18.667,
      3.667
     ]
    },
    {
     "id": "S36.12",
     "kind": "point",
     "label": "Automatic handling",
     "text": "وهادوب بيتولّى الموضوع ده تلقائي.",
     "audio": "audio/S36-12.mp3",
     "dur": 3.2,
     "off": 1212.64,
     "rect": [
      1.75,
      83.667,
      42.333,
      4.555
     ]
    }
   ]
  },
  {
   "page": 38,
   "srcPage": 37,
   "title": "Mapper 1 at the Boundary",
   "label": "Mapper 1 at the Boundary",
   "note": "",
   "rail": "Mapper 1 at the Boundary",
   "image": "slides/slide-038.webp",
   "plate": "slides/plate-038.webp",
   "segments": [
    {
     "id": "S37.00",
     "kind": "title",
     "label": "Mapper 1 at the Boundary",
     "text": "المابر الأول شغّال، تعالَ نتابعه خطوة خطوة.",
     "audio": "audio/S37-00.mp3",
     "dur": 3.72,
     "off": 1215.84,
     "rect": [
      8.083,
      13.333,
      45.584,
      4.889
     ]
    },
    {
     "id": "S37.01",
     "kind": "point",
     "label": "First mapper",
     "text": "إيه اللي بيحصل فعليًا عند أول حد؟",
     "audio": "audio/S37-01.mp3",
     "dur": 3.2,
     "off": 1219.56,
     "rect": [
      8.0,
      22.444,
      34.167,
      5.223
     ]
    },
    {
     "id": "S37.02",
     "kind": "example",
     "label": "Block 1",
     "text": "المابر الأول ماسك الجزء الأول في البلوك الأول.",
     "audio": "audio/S37-02.mp3",
     "dur": 4.12,
     "off": 1222.76,
     "rect": [
      6.333,
      30.111,
      28.834,
      4.333
     ]
    },
    {
     "id": "S37.03",
     "kind": "example",
     "label": "Three complete lines",
     "text": "بيقرا تلات سطور كاملة.",
     "audio": "audio/S37-03.mp3",
     "dur": 2.48,
     "off": 1226.88,
     "rect": [
      7.25,
      35.111,
      25.75,
      4.333
     ]
    },
    {
     "id": "S37.04",
     "kind": "example",
     "label": "Partial fourth line",
     "text": "وبيلاقي أول حتة من السطر الرابع في الآخر.",
     "audio": "audio/S37-04.mp3",
     "dur": 3.56,
     "off": 1229.36,
     "rect": [
      7.25,
      40.556,
      31.333,
      4.333
     ]
    },
    {
     "id": "S37.05",
     "kind": "example",
     "label": "Requesting missing bytes",
     "text": "فبيجيب باقي المسار وكود ربعمية وأربعة من البلوك التاني عبر الشبكة.",
     "audio": "audio/S37-05.mp3",
     "dur": 5.32,
     "off": 1232.92,
     "rect": [
      7.25,
      46.0,
      71.583,
      4.333
     ]
    },
    {
     "id": "S37.06",
     "kind": "example",
     "label": "Four full records",
     "text": "وكده بيطلّع أربع سجلات كاملة.",
     "audio": "audio/S37-06.mp3",
     "dur": 2.76,
     "off": 1238.24,
     "rect": [
      7.25,
      51.556,
      25.583,
      3.555
     ]
    },
    {
     "id": "S37.07",
     "kind": "example",
     "label": "Home · offset 0",
     "text": "الصفحة الرئيسية بمفتاح صفر.",
     "audio": "audio/S37-07.mp3",
     "dur": 3.04,
     "off": 1241.0,
     "rect": [
      9.083,
      65.778,
      35.0,
      4.889
     ]
    },
    {
     "id": "S37.08",
     "kind": "example",
     "label": "Products · offset 24",
     "text": "والمنتجات بمفتاح أربعة وعشرين.",
     "audio": "audio/S37-08.mp3",
     "dur": 2.84,
     "off": 1244.04,
     "rect": [
      9.083,
      72.444,
      39.834,
      5.0
     ]
    },
    {
     "id": "S37.09",
     "kind": "example",
     "label": "Cart · offset 49",
     "text": "وسلّة المشتريات بمفتاح تسعة وأربعين.",
     "audio": "audio/S37-09.mp3",
     "dur": 3.24,
     "off": 1246.88,
     "rect": [
      9.083,
      79.111,
      35.0,
      5.0
     ]
    },
    {
     "id": "S37.10",
     "kind": "example",
     "label": "Long URL · offset 73",
     "text": "والمسار الطويل كله بمفتاح تلاتة وسبعين.",
     "audio": "audio/S37-10.mp3",
     "dur": 3.56,
     "off": 1250.12,
     "rect": [
      9.083,
      85.889,
      51.75,
      5.0
     ]
    }
   ]
  },
  {
   "page": 39,
   "srcPage": 38,
   "title": "Mapper 2 and Network Cost",
   "label": "Mapper 2 and Network Cost",
   "note": "",
   "rail": "Mapper 2 and Network Cost",
   "image": "slides/slide-039.webp",
   "plate": "slides/plate-039.webp",
   "segments": [
    {
     "id": "S38.00",
     "kind": "title",
     "label": "Mapper 2 and Network Cost",
     "text": "لحد هنا كل حاجة محليّة، لكن عند المابر التاني بيتغيّر الوضع.",
     "audio": "audio/S38-00.mp3",
     "dur": 6.0,
     "off": 1253.68,
     "rect": [
      8.083,
      13.333,
      45.584,
      4.889
     ]
    },
    {
     "id": "S38.01",
     "kind": "point",
     "label": "Second mapper",
     "text": "نشوف دور المابر التاني وتكلفة النقل.",
     "audio": "audio/S38-01.mp3",
     "dur": 3.0,
     "off": 1259.68,
     "rect": [
      8.0,
      22.444,
      34.167,
      5.223
     ]
    },
    {
     "id": "S38.02",
     "kind": "example",
     "label": "Block 2",
     "text": "المابر التاني مسؤول عن الجزء التاني.",
     "audio": "audio/S38-02.mp3",
     "dur": 3.0,
     "off": 1262.68,
     "rect": [
      5.583,
      30.889,
      33.167,
      3.444
     ]
    },
    {
     "id": "S38.03",
     "kind": "example",
     "label": "Starting offset",
     "text": "بيبدأ من إزاحة مية تمانية وعشرين.",
     "audio": "audio/S38-03.mp3",
     "dur": 2.84,
     "off": 1265.68,
     "rect": [
      5.583,
      34.667,
      23.75,
      3.333
     ]
    },
    {
     "id": "S38.04",
     "kind": "example",
     "label": "Incomplete line",
     "text": "بيلاحظ إنه بدأ في نص السطر عند نهاية الاسم وكود الخطأ.",
     "audio": "audio/S38-04.mp3",
     "dur": 4.28,
     "off": 1268.52,
     "rect": [
      5.583,
      38.444,
      49.084,
      3.223
     ]
    },
    {
     "id": "S38.05",
     "kind": "example",
     "label": "Skipping a fragment",
     "text": "بيتخطّى الحتة دي عشان المابر الأول عالجها.",
     "audio": "audio/S38-05.mp3",
     "dur": 3.32,
     "off": 1272.8,
     "rect": [
      5.583,
      42.333,
      46.25,
      3.445
     ]
    },
    {
     "id": "S38.06",
     "kind": "example",
     "label": "Next full record",
     "text": "وبيتحرّك لأول سطر كامل.",
     "audio": "audio/S38-06.mp3",
     "dur": 2.64,
     "off": 1276.12,
     "rect": [
      5.583,
      46.333,
      36.5,
      2.889
     ]
    },
    {
     "id": "S38.07",
     "kind": "example",
     "label": "Checkout in the example",
     "text": "المثال كاتب سجل إتمام الشراء بمفتاح مية وخمسين وكود رد ميتين.",
     "audio": "audio/S38-07.mp3",
     "dur": 6.2,
     "off": 1278.76,
     "rect": [
      7.0,
      53.667,
      36.167,
      4.0
     ]
    },
    {
     "id": "S38.08",
     "kind": "note",
     "label": "Network overhead",
     "text": "فيه تكلفة مش باينة في كود المابر، وهي النقل على الشبكة.",
     "audio": "audio/S38-08.mp3",
     "dur": 4.84,
     "off": 1284.96,
     "rect": [
      7.333,
      60.889,
      37.75,
      3.778
     ]
    },
    {
     "id": "S38.09",
     "kind": "note",
     "label": "Transfer to mapper 1",
     "text": "المثال بيقدّر النقل من مكان البلوك التاني للمابر الأول بحوالي اتنين وعشرين بايت.",
     "audio": "audio/S38-09.mp3",
     "dur": 6.84,
     "off": 1289.8,
     "rect": [
      6.833,
      64.889,
      79.917,
      4.111
     ]
    }
   ]
  },
  {
   "page": 40,
   "srcPage": 39,
   "title": "TrafficMapper",
   "label": "TrafficMapper",
   "note": "",
   "rail": "TrafficMapper",
   "image": "slides/slide-040.webp",
   "plate": "slides/plate-040.webp",
   "segments": [
    {
     "id": "S39.00",
     "kind": "title",
     "label": "TrafficMapper",
     "text": "بعد ما فهمنا القراءة، نكتب الكود بتاعنا إحنا.",
     "audio": "audio/S39-00.mp3",
     "dur": 3.44,
     "off": 1296.64,
     "rect": [
      8.083,
      13.333,
      45.584,
      4.889
     ]
    },
    {
     "id": "S39.01",
     "kind": "point",
     "label": "Mapper code",
     "text": "نكتب المابر اللي هيستخرج الصفحة المطلوبة.",
     "audio": "audio/S39-01.mp3",
     "dur": 3.32,
     "off": 1300.08,
     "rect": [
      8.0,
      22.556,
      19.75,
      5.111
     ]
    },
    {
     "id": "S39.02",
     "kind": "point",
     "label": "Input and output types",
     "text": "ترافيك مابر بيستقبل إزاحة ونص وبيرجّع نص وعدد.",
     "audio": "audio/S39-02.mp3",
     "dur": 4.56,
     "off": 1303.4,
     "rect": [
      6.333,
      31.333,
      79.334,
      8.778
     ]
    },
    {
     "id": "S39.03",
     "kind": "point",
     "label": "Map parameters",
     "text": "دالة ماب بتاخد المفتاح والقيمة والسياق.",
     "audio": "audio/S39-03.mp3",
     "dur": 4.08,
     "off": 1307.96,
     "rect": [
      9.167,
      44.667,
      74.416,
      4.555
     ]
    },
    {
     "id": "S39.04",
     "kind": "point",
     "label": "Line conversion",
     "text": "بنحوّل قيمة السطر لسترينج.",
     "audio": "audio/S39-04.mp3",
     "dur": 3.04,
     "off": 1312.04,
     "rect": [
      12.0,
      53.556,
      33.583,
      4.111
     ]
    },
    {
     "id": "S39.05",
     "kind": "point",
     "label": "Splitting fields",
     "text": "وبنفصل مكوّنات السطر عند المسافات.",
     "audio": "audio/S39-05.mp3",
     "dur": 3.32,
     "off": 1315.08,
     "rect": [
      12.0,
      58.0,
      33.583,
      4.0
     ]
    },
    {
     "id": "S39.06",
     "kind": "point",
     "label": "Finding the page",
     "text": "المسار هو تاني عنصر، يعني عند الفهرس واحد.",
     "audio": "audio/S39-06.mp3",
     "dur": 4.24,
     "off": 1318.4,
     "rect": [
      12.0,
      62.444,
      25.833,
      4.556
     ]
    },
    {
     "id": "S39.07",
     "kind": "point",
     "label": "One visit per request",
     "text": "بنكتب اسم الصفحة كمفتاح، ومعاه واحد لكل زيارة.",
     "audio": "audio/S39-07.mp3",
     "dur": 4.4,
     "off": 1322.64,
     "rect": [
      6.667,
      71.333,
      63.166,
      13.223
     ]
    }
   ]
  },
  {
   "page": 41,
   "srcPage": 40,
   "title": "PageViewReducer",
   "label": "PageViewReducer",
   "note": "",
   "rail": "PageViewReducer",
   "image": "slides/slide-041.webp",
   "plate": "slides/plate-041.webp",
   "segments": [
    {
     "id": "S40.00",
     "kind": "title",
     "label": "PageViewReducer",
     "text": "نكمّل حساب الزيارات لكل صفحة.",
     "audio": "audio/S40-00.mp3",
     "dur": 2.88,
     "off": 1327.04,
     "rect": [
      6.417,
      6.667,
      45.583,
      4.889
     ]
    },
    {
     "id": "S40.01",
     "kind": "point",
     "label": "Reducer code",
     "text": "هنا دور كود الريديُوسر.",
     "audio": "audio/S40-01.mp3",
     "dur": 2.24,
     "off": 1329.92,
     "rect": [
      6.25,
      13.222,
      20.333,
      5.111
     ]
    },
    {
     "id": "S40.02",
     "kind": "point",
     "label": "PageViewReducer types",
     "text": "بنعرّف بيدج فيو ريديوسر بأنواع النص والعدد للمدخلات والمخرجات.",
     "audio": "audio/S40-02.mp3",
     "dur": 5.8,
     "off": 1332.16,
     "rect": [
      3.167,
      23.111,
      87.25,
      4.111
     ]
    },
    {
     "id": "S40.03",
     "kind": "point",
     "label": "Result object",
     "text": "وبنجهّز كائن إنت رايتابل للنتيجة.",
     "audio": "audio/S40-03.mp3",
     "dur": 3.08,
     "off": 1337.96,
     "rect": [
      5.417,
      27.333,
      47.166,
      3.889
     ]
    },
    {
     "id": "S40.04",
     "kind": "point",
     "label": "Reduce parameters",
     "text": "دالة ريديوس بتاخد مفتاح الصفحة ومجموعة الأعداد والسياق، وممكن يحصل خطأ إدخال وإخراج أو مقاطعة.",
     "audio": "audio/S40-04.mp3",
     "dur": 8.08,
     "off": 1341.04,
     "rect": [
      5.417,
      35.111,
      76.083,
      8.111
     ]
    },
    {
     "id": "S40.05",
     "kind": "point",
     "label": "Initial sum",
     "text": "بنبدأ المجموع من صفر.",
     "audio": "audio/S40-05.mp3",
     "dur": 2.24,
     "off": 1349.12,
     "rect": [
      7.75,
      47.222,
      12.583,
      3.778
     ]
    },
    {
     "id": "S40.06",
     "kind": "point",
     "label": "Summing visits",
     "text": "نلف على كل القيم الخاصة بالمسار ده ونجمع عدد الزيارات.",
     "audio": "audio/S40-06.mp3",
     "dur": 5.08,
     "off": 1351.36,
     "rect": [
      7.583,
      55.0,
      44.25,
      16.111
     ]
    },
    {
     "id": "S40.07",
     "kind": "point",
     "label": "Writing the result",
     "text": "نحط المجموع في كائن النتيجة ونكتبه مع مفتاح الصفحة.",
     "audio": "audio/S40-07.mp3",
     "dur": 4.88,
     "off": 1356.44,
     "rect": [
      7.667,
      75.111,
      26.583,
      8.111
     ]
    },
    {
     "id": "S40.08",
     "kind": "note",
     "label": "Debug output",
     "text": "ولمتابعة التنفيذ بنطبع اسم الصفحة وعدد الزيارات اللي الريديُوسر حسبها.",
     "audio": "audio/S40-08.mp3",
     "dur": 5.72,
     "off": 1361.32,
     "rect": [
      3.083,
      87.0,
      78.084,
      13.0
     ]
    }
   ]
  },
  {
   "page": 42,
   "srcPage": 41,
   "title": "Pipeline Summary",
   "label": "Pipeline Summary",
   "note": "",
   "rail": "Pipeline Summary",
   "image": "slides/slide-042.webp",
   "plate": "slides/plate-042.webp",
   "segments": [
    {
     "id": "S41.00",
     "kind": "title",
     "label": "Pipeline Summary",
     "text": "نلخّص مراحل تحليل الزيارات.",
     "audio": "audio/S41-00.mp3",
     "dur": 2.6,
     "off": 1367.04,
     "rect": [
      6.417,
      6.667,
      45.583,
      4.889
     ]
    },
    {
     "id": "S41.01",
     "kind": "point",
     "label": "Component roles",
     "text": "إيه وظيفة كل جزء في العملية؟",
     "audio": "audio/S41-01.mp3",
     "dur": 2.36,
     "off": 1369.64,
     "rect": [
      8.833,
      16.889,
      16.917,
      5.111
     ]
    },
    {
     "id": "S41.02",
     "kind": "point",
     "label": "Concept and meaning",
     "text": "الجدول بيربط اسم المكوّن بدوره.",
     "audio": "audio/S41-02.mp3",
     "dur": 3.52,
     "off": 1372.0,
     "rect": [
      6.25,
      24.333,
      93.25,
      8.0
     ]
    },
    {
     "id": "S41.03",
     "kind": "point",
     "label": "TextInputFormat",
     "text": "تكست إنبوت فورمات بيقسّم الملفات لأجزاء حسب بلوكات إتش دي إف إس.",
     "audio": "audio/S41-03.mp3",
     "dur": 5.44,
     "off": 1375.52,
     "rect": [
      6.25,
      32.333,
      93.25,
      12.0
     ]
    },
    {
     "id": "S41.04",
     "kind": "point",
     "label": "InputSplit",
     "text": "كل إنبوت سبليت جزء منطقي بيتخصّص لمابر واحد.",
     "audio": "audio/S41-04.mp3",
     "dur": 4.36,
     "off": 1380.96,
     "rect": [
      6.25,
      44.333,
      93.25,
      12.0
     ]
    },
    {
     "id": "S41.05",
     "kind": "point",
     "label": "LineRecordReader",
     "text": "لاين ريكورد ريدر بيقرا السطر كامل حتى لو ممتد على أكتر من بلوك.",
     "audio": "audio/S41-05.mp3",
     "dur": 5.68,
     "off": 1385.32,
     "rect": [
      6.25,
      56.333,
      93.25,
      12.334
     ]
    },
    {
     "id": "S41.06",
     "kind": "point",
     "label": "Mapper",
     "text": "المابر بيعالج أزواج الإزاحة والسطر.",
     "audio": "audio/S41-06.mp3",
     "dur": 3.24,
     "off": 1391.0,
     "rect": [
      6.25,
      68.667,
      93.25,
      12.0
     ]
    },
    {
     "id": "S41.07",
     "kind": "point",
     "label": "Reducer",
     "text": "والريديُوسر بيجمّع النتايج.",
     "audio": "audio/S41-07.mp3",
     "dur": 2.52,
     "off": 1394.24,
     "rect": [
      6.25,
      80.667,
      93.25,
      12.666
     ]
    }
   ]
  },
  {
   "page": 43,
   "srcPage": 42,
   "title": "Automatic Boundary Handling",
   "label": "Automatic Boundary Handling",
   "note": "",
   "rail": "Automatic Boundary Handling",
   "image": "slides/slide-043.webp",
   "plate": "slides/plate-043.webp",
   "segments": [
    {
     "id": "S42.00",
     "kind": "title",
     "label": "Automatic Boundary Handling",
     "text": "في تحليل الزيارات، إيه اللي سهّل علينا كتابة الكود؟",
     "audio": "audio/S42-00.mp3",
     "dur": 3.4,
     "off": 1396.76,
     "rect": [
      6.417,
      6.667,
      45.583,
      4.889
     ]
    },
    {
     "id": "S42.01",
     "kind": "point",
     "label": "Conclusion",
     "text": "نختم بأهم نتيجة في المثال.",
     "audio": "audio/S42-01.mp3",
     "dur": 2.8,
     "off": 1400.16,
     "rect": [
      8.833,
      16.889,
      16.917,
      5.111
     ]
    },
    {
     "id": "S42.02",
     "kind": "point",
     "label": "Automatic reading",
     "text": "هادوب بيتولّى تفاصيل القراءة.",
     "audio": "audio/S42-02.mp3",
     "dur": 2.64,
     "off": 1402.96,
     "rect": [
      6.167,
      27.333,
      24.333,
      4.334
     ]
    },
    {
     "id": "S42.03",
     "kind": "point",
     "label": "Lines across blocks",
     "text": "بيتعامل تلقائي مع السطور اللي بتعدّي حدود البلوكات.",
     "audio": "audio/S42-03.mp3",
     "dur": 3.96,
     "off": 1405.6,
     "rect": [
      6.25,
      32.333,
      57.333,
      4.334
     ]
    },
    {
     "id": "S42.04",
     "kind": "point",
     "label": "Complete records",
     "text": "وبيمنع تكرار البيانات أو ضياعها.",
     "audio": "audio/S42-04.mp3",
     "dur": 3.0,
     "off": 1409.56,
     "rect": [
      6.25,
      37.222,
      45.5,
      4.222
     ]
    },
    {
     "id": "S42.05",
     "kind": "point",
     "label": "Extra bytes only",
     "text": "وبينقل بس البايتات الزيادة اللازمة لتكملة السطر.",
     "audio": "audio/S42-05.mp3",
     "dur": 3.88,
     "off": 1412.56,
     "rect": [
      6.25,
      42.111,
      69.667,
      4.222
     ]
    },
    {
     "id": "S42.06",
     "kind": "point",
     "label": "Simple mapper code",
     "text": "فممكن نكتب مابر بسيط يشتغل على السطر من غير ما نشغل بالنا بحدود الأجزاء والبلوكات.",
     "audio": "audio/S42-06.mp3",
     "dur": 6.72,
     "off": 1416.44,
     "rect": [
      6.167,
      47.0,
      86.333,
      8.889
     ]
    }
   ]
  },
  {
   "page": 44,
   "srcPage": 44,
   "title": "الخلاصة — إزاي البيانات بتوصل للمابر",
   "label": "الخلاصة — إزاي البيانات بتوصل للمابر",
   "note": "",
   "rail": "الخلاصة — إزاي البيانات بتوصل للمابر",
   "image": "slides/slide-044.webp",
   "plate": "slides/slide-044.webp",
   "segments": [
    {
     "id": "R1",
     "kind": "narration",
     "label": "الخلاصة — إزاي البيانات بتوصل للمابر",
     "text": "خلاصة المحاضرة دي في تلات حاجات. الأولى إن ماب ريديوس مش بيقرا ملف، هو بيقرا split. الـ InputFormat بيقرر الملف بيتقسّم إزاي، والـ InputSplit بيوصف الجزء، والـ RecordReader بيحوّل بايتات الجزء لسجلات. والتانية إن حدود الجزء مش حدود البلوك: السطر ممكن يعدّي البلوك، والـ LineRecordReader بيكمّله من البلوك اللي بعده على الشبكة، وبكده مفيش سطر بيتقطّع ولا بيتكرر.",
     "audio": "audio/R1.mp3",
     "dur": 27.2,
     "off": 1423.16,
     "rect": null
    }
   ]
  },
  {
   "page": 45,
   "srcPage": 45,
   "title": "الخلاصة — أربع صيغ، ومشكلة واحدة اتحلّت",
   "label": "الخلاصة — أربع صيغ، ومشكلة واحدة اتحلّت",
   "note": "",
   "rail": "الخلاصة — أربع صيغ، ومشكلة واحدة اتحلّت",
   "image": "slides/slide-045.webp",
   "plate": "slides/slide-045.webp",
   "segments": [
    {
     "id": "R2",
     "kind": "narration",
     "label": "الخلاصة — أربع صيغ، ومشكلة واحدة اتحلّت",
     "text": "والتالتة إن للقراءة أشكال: Text للأسطر العادية، وKeyValue لما السطر نفسه مفتاح وقيمة، وNLine لما نحدد عدد سطور ثابت لكل مابر، وSequenceFile للملفات الثنائية. والـ SequenceFile مش شكل قراءة وبس، ده حل لمشكلة الملفات الصغيرة: بيضم آلاف الملفات في ملف واحد، فكائنات النيم نود تنزل من حوالي عشرين ألف لتسعة، والذاكرة من تلاتة ميجابايت لواحد وأربعة من عشرة كيلوبايت.",
     "audio": "audio/R2.mp3",
     "dur": 29.6,
     "off": 1450.36,
     "rect": null
    }
   ]
  },
  {
   "page": 46,
   "srcPage": 46,
   "title": "الخلاصة — موقع المحاضرة على الخريطة",
   "label": "الخلاصة — موقع المحاضرة على الخريطة",
   "note": "",
   "rail": "الخلاصة — موقع المحاضرة على الخريطة",
   "image": "slides/slide-046.webp",
   "plate": "slides/slide-046.webp",
   "segments": [
    {
     "id": "R3",
     "kind": "narration",
     "label": "الخلاصة — موقع المحاضرة على الخريطة",
     "text": "وعلى خريطة الكتاب، المحاضرة دي واقفة جوه Part II، جزء MapReduce، وتحديدًا عند الفصل اللي بيتكلم عن الأنواع والمدخلات: إزاي البيانات بتتقرا وتتقسّم وتوصل للمابر. وكل اللي جاي مبني على الأساس ده، لأن أي محرك بعد كده بيفترض إن الجزء والسجل مضبوطين. وخلاصة المحاضرة في سطر: البيانات بتوصل للمابر كأجزاء منطقية، والفرق بين الشكل والجزء هو اللي بيحدد كل حاجة بعد كده.",
     "audio": "audio/R3.mp3",
     "dur": 27.36,
     "off": 1479.96,
     "rect": null
    }
   ]
  }
 ],
 "totalDur": 1507.32
}
window.REVISION_BANK = {
 "lec": 3,
 "title": "Data Preprocessing I",
 "questions": [
  {
   "id": "L3-01",
   "slide": 2,
   "type": "mcq",
   "stem": "Why does the lecture say real-world databases are susceptible to noisy, missing and inconsistent data?",
   "options": [
    "because of their huge size and their origin in multiple heterogeneous sources",
    "because they are always stored in one format",
    "because they are always small",
    "because they contain no numbers"
   ],
   "answer": 0,
   "why": "الشريحة بتربط المشكلة بحجم الداتا الكبير ومصادرها المتعددة غير المتجانسة، وده اللي بيولّد ضوضاء ونقص وتناقض."
  },
  {
   "id": "L3-02",
   "slide": 2,
   "type": "mcq",
   "stem": "The lecture's opening claim about quality is:",
   "options": [
    "low-quality data leads to low-quality mining results",
    "quality of data does not affect mining",
    "only the algorithm matters",
    "only the size of the data matters"
   ],
   "answer": 0,
   "why": "الجملة على الشريحة: garbage in garbage out بالمعنى — داتا وحشة بطلع نتايج تعدين وحشة، فالمعالجة مش رفاهية."
  },
  {
   "id": "L3-03",
   "slide": 4,
   "type": "mcq",
   "stem": "Data have quality if:",
   "options": [
    "they satisfy the requirements of the intended use",
    "they are stored in a relational database",
    "they contain no missing values at all",
    "they are all numeric"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: الجودة مش صفة مطلقة، لكنها مرتبطة بالاستخدام المقصود، وبتتقاس من كذا بُعد."
  },
  {
   "id": "L3-04",
   "slide": 4,
   "type": "mcq",
   "stem": "Which of these is one of the dimensions of data quality listed?",
   "options": [
    "accuracy, completeness, consistency and timeliness",
    "colour, font, size and shape",
    "rows, columns, keys and indexes",
    "mean, median, mode and range"
   ],
   "answer": 0,
   "why": "الشريحة بتعدّد أبعاد الجودة: الدقة، الاكتمال، الاتساق، الحداثة، وغيرها — كلها بتوصف جودة البيانات من ناحية."
  },
  {
   "id": "L3-05",
   "slide": 5,
   "type": "mcq",
   "stem": "Which of these is NOT one of the major tasks of data preprocessing?",
   "options": [
    "query optimization",
    "data cleaning",
    "data integration",
    "data reduction"
   ],
   "answer": 0,
   "why": "المهام الكبرى: cleaning، integration، reduction، transformation و discretization. تحسين الاستعلامات حاجة تانية خالص."
  },
  {
   "id": "L3-06",
   "slide": 5,
   "type": "mcq",
   "stem": "Data cleaning includes:",
   "options": [
    "filling in missing values, smoothing noisy data, identifying or removing outliers and resolving inconsistencies",
    "only deleting rows",
    "only sorting the table",
    "only compressing the data"
   ],
   "answer": 0,
   "why": "الشريحة بتجمع المهام دي تحت cleaning: تعويض الناقص، تنعيم الضوضاء، معالجة الـ outliers، وحل التناقضات."
  },
  {
   "id": "L3-07",
   "slide": 6,
   "type": "mcq",
   "stem": "The lecture names three ways data can be dirty. They are:",
   "options": [
    "incomplete, noisy and inconsistent",
    "large, small and medium",
    "numeric, nominal and ordinal",
    "clean, dirty and unknown"
   ],
   "answer": 0,
   "why": "الشريحة بتقسّم الداتا الوسخة: ناقصة، فيها ضوضاء، ومتناقضة — وكل نوع ليه طريقة معالجة."
  },
  {
   "id": "L3-08",
   "slide": 8,
   "type": "mcq",
   "stem": "Which of these is given as a reason for missing data?",
   "options": [
    "equipment malfunction",
    "too many attributes",
    "too many classes",
    "the use of a decision tree"
   ],
   "answer": 0,
   "why": "من أسباب النقص: عطل الأجهزة، أو إن البيانات مش متسقة فاتشالت، أو إنها ما اتسجلتش أصلًا."
  },
  {
   "id": "L3-09",
   "slide": 9,
   "type": "mcq",
   "stem": "MCAR stands for:",
   "options": [
    "Missing Completely at Random",
    "Missing Caused by Attribute Removal",
    "Mostly Complete and Reliable",
    "Missing Computed as a Ratio"
   ],
   "answer": 0,
   "why": "الشريحة بتعدّد تلات أنواع: MCAR و MAR و MNAR، والأول معناه إن الغياب مالوش علاقة بأي حاجة في البيانات."
  },
  {
   "id": "L3-10",
   "slide": 9,
   "type": "mcq",
   "stem": "In MNAR, missingness is:",
   "options": [
    "directly related to the value that is missing itself",
    "unrelated to everything",
    "related only to the row number",
    "caused by the database engine"
   ],
   "answer": 0,
   "why": "الـ MNAR معناها إن الغياب مرتبط بالقيمة الغايبة نفسها، وده أصعب نوع في المعالجة لأنه بيحرّف النتيجة."
  },
  {
   "id": "L3-11",
   "slide": 10,
   "type": "mcq",
   "stem": "Ignoring the tuple is usually done when:",
   "options": [
    "the class label is missing, especially in classification",
    "any numeric attribute is missing",
    "the table is large",
    "the data is noisy"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن تجاهل الصف بيتعمل غالبًا لما الـ class label ناقص، لأنه بلا فايدة في التدريب، وبيبقى غير فعّال لو النسبة كبيرة."
  },
  {
   "id": "L3-12",
   "slide": 11,
   "type": "mcq",
   "stem": "For categorical data, the imputation technique named on the slide is:",
   "options": [
    "mode",
    "mean",
    "median",
    "Euclidean distance"
   ],
   "answer": 0,
   "why": "الشريحة بتحط الـ mode للبيانات الفئوية، والـ mean للرقمية، والـ KNN للاتنين."
  },
  {
   "id": "L3-13",
   "slide": 11,
   "type": "mcq",
   "stem": "KNN imputation is described as suitable for:",
   "options": [
    "both numerical and categorical data",
    "numerical data only",
    "categorical data only",
    "only missing class labels"
   ],
   "answer": 0,
   "why": "الشريحة بتقول KNN يشتغل على النوعين، وده اللي بيميزه، وبيتعامل مع الحالات اللي فيها أكتر من قيمة ناقصة."
  },
  {
   "id": "L3-14",
   "slide": 12,
   "type": "mcq",
   "stem": "When choosing an imputation technique, the lecture says you should consider:",
   "options": [
    "the nature of the data, the analysis goals and the impact on results",
    "only the speed of the computer",
    "only the number of rows",
    "only the database vendor"
   ],
   "answer": 0,
   "why": "العوامل على الشريحة: طبيعة البيانات، هدف التحليل، والتأثير المحتمل على النتايج — مفيش طريقة واحدة صح دايمًا."
  },
  {
   "id": "L3-15",
   "slide": 13,
   "type": "mcq",
   "stem": "Noise is defined as:",
   "options": [
    "random error or variance in a measured variable",
    "a missing value",
    "a duplicated record",
    "a class label"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: الضوضاء خطأ عشوائي أو تباين في المتغيّر المقاس، ومصادره أجهزة معطوبة أو أخطاء إدخال أو نقل."
  },
  {
   "id": "L3-16",
   "slide": 14,
   "type": "mcq",
   "stem": "Which method for handling noisy data is based on sorting the data and smoothing within bins?",
   "options": [
    "binning",
    "regression",
    "clustering",
    "integration"
   ],
   "answer": 0,
   "why": "الـ binning بيرتّب البيانات ويقسّمها bins، وبعدها بينعّم بالقيم أو الحدود جوه كل bin."
  },
  {
   "id": "L3-17",
   "slide": 14,
   "type": "mcq",
   "stem": "Smoothing by regression means:",
   "options": [
    "fitting the data to a regression function",
    "deleting the noisy rows",
    "rounding every value",
    "sorting the table"
   ],
   "answer": 0,
   "why": "الانحدار بينعّم البيانات بمطابقتها على دالة، فالانحرافات الصغيرة بتتمسح مع المنحنى."
  },
  {
   "id": "L3-18",
   "slide": 15,
   "type": "mcq",
   "stem": "Equal-width binning divides the range into N intervals where the width is:",
   "options": [
    "W = (B - A) / N, with A and B the lowest and highest values",
    "W = N / (B - A)",
    "W = the mean of the data",
    "W = the IQR"
   ],
   "answer": 0,
   "why": "الشريحة بتكتب القانون: عرض الفترة = (أعلى قيمة - أقل قيمة) / عدد الفترات."
  },
  {
   "id": "L3-19",
   "slide": 15,
   "type": "mcq",
   "stem": "Which two types of bins does the lecture name?",
   "options": [
    "equal-width and equal-depth (equal-frequency)",
    "symmetric and asymmetric",
    "numeric and nominal",
    "clean and noisy"
   ],
   "answer": 0,
   "why": "الشريحة بتفرّق بين equal-width اللي بتقسم المدى بالتساوي، و equal-depth اللي بتحط نفس العدد في كل bin."
  },
  {
   "id": "L3-20",
   "slide": 16,
   "type": "mcq",
   "stem": "In the smoothing example, replacing each value with the closest boundary value is called:",
   "options": [
    "smoothing by bin boundaries",
    "smoothing by bin mean",
    "smoothing by bin median",
    "regression smoothing"
   ],
   "answer": 0,
   "why": "الشريحة بتعرض الطرق التلاتة على نفس الـ bins، والقيم بتتبدل بأقرب حد للـ bin، وده التنعيم بالحدود."
  },
  {
   "id": "L3-21",
   "slide": 17,
   "type": "mcq",
   "stem": "Data integration means:",
   "options": [
    "combining data from multiple sources into a coherent store",
    "deleting duplicate tables",
    "compressing the database",
    "sorting the records"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: دمج بيانات من مصادر متعددة في مخزن واحد متماسك، ومعاه مشاكل زي توحيد الـ schema."
  },
  {
   "id": "L3-22",
   "slide": 17,
   "type": "mcq",
   "stem": "Schema integration deals with cases such as:",
   "options": [
    "A.cust-id and B.cust-# meaning the same thing",
    "two unrelated attributes",
    "a missing value",
    "a noisy measurement"
   ],
   "answer": 0,
   "why": "الشريحة بتحط المثال ده بالظبط: نفس الحقل بأسماء مختلفة في قاعدتين، والحل بيحتاج metadata."
  },
  {
   "id": "L3-23",
   "slide": 18,
   "type": "mcq",
   "stem": "Record duplication in data integration comes in which two types?",
   "options": [
    "deterministic (exact) and probabilistic (near)",
    "numeric and nominal",
    "clean and noisy",
    "symmetric and asymmetric"
   ],
   "answer": 0,
   "why": "الشريحة بتفرّق بين التكرار التام اللي بيتلقط بالمطابقة الدقيقة، والتكرار القريب اللي محتاج مطابقة احتمالية زي Mohamed و Muhammed."
  },
  {
   "id": "L3-24",
   "slide": 19,
   "type": "mcq",
   "stem": "An attribute may be redundant in data integration when:",
   "options": [
    "the same attribute has different names in different databases, or duplicates information in other attributes",
    "it has a missing value",
    "it is numeric",
    "it is the class label"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن التكرار بيحصل لما نفس الخاصية تتسمى باسمين، أو لما خاصية تكرر معلومة موجودة في غيرها، وده اللي بتحاول تحله بـ correlation analysis."
  },
  {
   "id": "L3-25",
   "slide": 20,
   "type": "mcq",
   "stem": "Correlation analysis for nominal data is done with:",
   "options": [
    "the chi-square test",
    "Euclidean distance",
    "the mean",
    "binning"
   ],
   "answer": 0,
   "why": "الشريحة بتخصص chi-square للبيانات الفئوية، وبتحسب منه معامل الارتباط بين خاصيتين اسميتين."
  },
  {
   "id": "L3-26",
   "slide": 22,
   "type": "mcq",
   "stem": "In the chi-square example, the numbers in parentheses are:",
   "options": [
    "the expected counts",
    "the observed counts",
    "the row totals",
    "the column totals"
   ],
   "answer": 0,
   "why": "الشريحة بتقول صريح إن الأرقام بين الأقواس هي القيم المتوقعة، واللي برّاها هي القيم المشاهدة."
  },
  {
   "id": "L3-27",
   "slide": 22,
   "type": "mcq",
   "stem": "The chi-square value in the example is computed as:",
   "options": [
    "the sum over all cells of (observed - expected) squared divided by expected",
    "the sum of observed counts",
    "the difference between the two row totals",
    "the mean of the expected counts"
   ],
   "answer": 0,
   "why": "ده قانون chi-square اللي الشريحة بتحسبه: مجموع (المشاهد - المتوقع) تربيع على المتوقع، والنتيجة بتتقارن بالجدول."
  },
  {
   "id": "L3-28",
   "slide": 5,
   "type": "mcq",
   "stem": "Data reduction, as listed among the major tasks, is about:",
   "options": [
    "obtaining a reduced representation of the data that produces the same analytical results",
    "deleting rows with missing values",
    "converting all attributes to numeric",
    "sorting the records"
   ],
   "answer": 0,
   "why": "الـ reduction بتقلل حجم التمثيل مع الحفاظ على النتايج التحليلية، وهي واحدة من المهام الكبرى الأربعة."
  },
  {
   "id": "L3-29",
   "slide": 5,
   "type": "mcq",
   "stem": "Data transformation and discretization are listed as:",
   "options": [
    "a major task of preprocessing",
    "a kind of missing-data type",
    "a chi-square variant",
    "a binning defect"
   ],
   "answer": 0,
   "why": "من المهام الكبرى: cleaning، integration، reduction، و transformation و discretization، وكلها بتسبق التعدين."
  },
  {
   "id": "L3-30",
   "slide": 4,
   "type": "mcq",
   "stem": "Completeness as a quality dimension is about:",
   "options": [
    "data that are not recorded or unavailable",
    "data that are wrong",
    "data that contradict each other",
    "data that are out of date"
   ],
   "answer": 0,
   "why": "الاكتمال عن النقص: قيمة مش مسجلة أو مش متاحة، وده غير الدقة اللي عن الغلط، وغير الاتساق اللي عن التناقض."
  },
  {
   "id": "L3-31",
   "slide": 6,
   "type": "mcq",
   "stem": "Which of these is given as a source of incorrect data in the real world?",
   "options": [
    "instrument faults, human or computer error and transmission error",
    "too many attributes",
    "too many classes",
    "the choice of distance measure"
   ],
   "answer": 0,
   "why": "الشريحة بتعدّد: جهاز معطوب، خطأ بشري أو من الحاسب، وخطأ في النقل — وكلها بتولّد بيانات غلط."
  },
  {
   "id": "L3-32",
   "slide": 10,
   "type": "mcq",
   "stem": "Filling in a missing value manually is described as:",
   "options": [
    "tedious and not scalable",
    "the best general method",
    "automatic",
    "impossible"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الملء اليدوي مرهق وبطيء، فبيبقى مقبول في حالات محدودة مش كأسلوب عام."
  },
  {
   "id": "L3-33",
   "slide": 11,
   "type": "mcq",
   "stem": "Which imputation technique is described as simple but with limitations?",
   "options": [
    "mean for numerical data",
    "KNN for mixed data",
    "chi-square",
    "binning"
   ],
   "answer": 0,
   "why": "الـ mean بسيط وسريع، لكنه بيقلل التباين وبيتأثر بالقيم الشاذة، فمش دايمًا الاختيار الصح."
  },
  {
   "id": "L3-34",
   "slide": 14,
   "type": "mcq",
   "stem": "Clustering as a way to handle noise works by:",
   "options": [
    "detecting outliers, which fall outside the clusters",
    "sorting the data",
    "fitting a regression line",
    "filling missing values with the mode"
   ],
   "answer": 0,
   "why": "الشريحة بتحط الـ clustering كطريقة: اللي بره العناقيد بيبقى outlier، فبنكتشفه ونتعامل معاه."
  },
  {
   "id": "L3-35",
   "slide": 17,
   "type": "mcq",
   "stem": "Besides schema integration, the lecture mentions two things to consider during integration:",
   "options": [
    "functional dependency and referential integrity",
    "mean and median",
    "precision and recall",
    "binning and smoothing"
   ],
   "answer": 0,
   "why": "الشريحة بتقول نعتبر الـ functional dependency والـ referential integrity عشان نضمن إن الدمج مش بيكسر العلاقات."
  },
  {
   "id": "L3-36",
   "slide": 18,
   "type": "mcq",
   "stem": "The duplicate-record example pairs Mohamed Ahmed and Muhammed Ahmed to show:",
   "options": [
    "a near duplicate that exact matching would miss",
    "two different people",
    "a missing value",
    "a noisy measurement"
   ],
   "answer": 0,
   "why": "الشريحة بتعرض الحالتين: تكرار تام بيتلقط بالمطابقة، وتكرار قريب باختلاف الكتابة أو التاريخ محتاج مطابقة احتمالية."
  },
  {
   "id": "L3-37",
   "slide": 20,
   "type": "mcq",
   "stem": "Why is correlation analysis used on nominal attributes during integration?",
   "options": [
    "to detect redundant attributes, since redundancy can be measured by how strongly two attributes are associated",
    "to fill missing values",
    "to sort the data",
    "to compute the mean"
   ],
   "answer": 0,
   "why": "لو خاصيتين مرتبطتين بقوة، واحدة منهم ممكن تكون زايدة، وده اللي chi-square بيكشفه."
  },
  {
   "id": "L3-38",
   "slide": 22,
   "type": "mcq",
   "stem": "The chi-square value computed in the example is:",
   "options": [
    "507.93",
    "1500",
    "250",
    "0.001"
   ],
   "answer": 0,
   "why": "الحساب على الشريحة بيطلّع 507.93، والرقم ده أكبر بكتير من القيمة الحرجة، فبيرفض فرضية الاستقلال."
  },
  {
   "id": "L3-39",
   "slide": 8,
   "type": "mcq",
   "stem": "Missing data may occur because data are inconsistent with other recorded data and therefore:",
   "options": [
    "were deleted",
    "were duplicated",
    "were compressed",
    "were encrypted"
   ],
   "answer": 0,
   "why": "من الأسباب المذكورة: التناقض مع بيانات تانية بيخلي القيمة تتشال، فبتظهر كنقص في الجدول."
  },
  {
   "id": "L3-40",
   "slide": 2,
   "type": "mcq",
   "stem": "The phrase that sums up the introduction is that low-quality data will lead to:",
   "options": [
    "low-quality mining results",
    "faster mining",
    "smaller databases",
    "better accuracy"
   ],
   "answer": 0,
   "why": "الجملة على الشريحة، وده اللي بيفسّر ليه بنصرف محاضرة كاملة على المعالجة قبل أي تعدين."
  },
  {
   "id": "L3-41",
   "slide": 4,
   "type": "tf",
   "stem": "Data quality is an absolute property that does not depend on how the data will be used.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتقول إن البيانات ليها جودة لو حققت متطلبات الاستخدام المقصود، يعني الجودة مرتبطة بالاستخدام."
  },
  {
   "id": "L3-42",
   "slide": 5,
   "type": "tf",
   "stem": "Data cleaning includes filling in missing values and smoothing noisy data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، ومعاه كمان تحديد أو إزالة الـ outliers وحل التناقضات."
  },
  {
   "id": "L3-43",
   "slide": 8,
   "type": "tf",
   "stem": "Equipment malfunction is one of the reasons data can be missing.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "من الأسباب المذكورة على الشريحة، ومعاه التناقض اللي بيخلي القيمة تتشال، وإن البيانات ما اتسجلتش."
  },
  {
   "id": "L3-44",
   "slide": 9,
   "type": "tf",
   "stem": "MAR means the fact that data are missing is unrelated to anything in the data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "اللي مالوش علاقة بأي حاجة هو MCAR. الـ MAR معناه إن الغياب مرتبط ببيانات مشاهدة تانية."
  },
  {
   "id": "L3-45",
   "slide": 10,
   "type": "tf",
   "stem": "Ignoring the tuple is especially useful when the class label is missing.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول كده، لأن الصف من غير label مالوش فايدة في التدريب، بس الحل ده بيبقى ضعيف لو النسبة كبيرة."
  },
  {
   "id": "L3-46",
   "slide": 11,
   "type": "tf",
   "stem": "The mode is used to impute missing values in categorical data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتحط الـ mode للفئوي، والـ mean للرقمي، والـ KNN للاتنين."
  },
  {
   "id": "L3-47",
   "slide": 13,
   "type": "tf",
   "stem": "Noise is a systematic error that repeats identically in every record.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "التعريف على الشريحة: الضوضاء خطأ عشوائي أو تباين في المتغيّر المقاس، مش خطأ منتظم متكرر."
  },
  {
   "id": "L3-48",
   "slide": 14,
   "type": "tf",
   "stem": "Binning smooths data by first sorting it and partitioning it into bins.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده وصف الشريحة للـ binning، وبعده التنعيم بالمتوسط أو الوسيط أو الحدود."
  },
  {
   "id": "L3-49",
   "slide": 15,
   "type": "tf",
   "stem": "In equal-width binning, the width is W = (B - A) / N.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده القانون المكتوب على الشريحة، حيث A أقل قيمة و B أعلى قيمة و N عدد الفترات."
  },
  {
   "id": "L3-50",
   "slide": 16,
   "type": "tf",
   "stem": "Equal-depth bins put a different number of values in each bin.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: الـ equal-depth بتحط نفس العدد في كل bin، والـ equal-width هي اللي بتساوي عرض المدى."
  },
  {
   "id": "L3-51",
   "slide": 17,
   "type": "tf",
   "stem": "Schema integration can use metadata to match attributes across sources.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الـ metadata بتساعد في المطابقة، زي A.cust-id مع B.cust-#."
  },
  {
   "id": "L3-52",
   "slide": 18,
   "type": "tf",
   "stem": "Probabilistic duplicate detection handles near duplicates that exact matching would miss.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "التكرار القريب زي اختلاف كتابة الاسم أو ترتيب التاريخ مش بيتلقط بالمطابقة الدقيقة، فبيحتاج مطابقة احتمالية."
  },
  {
   "id": "L3-53",
   "slide": 19,
   "type": "tf",
   "stem": "An attribute that duplicates information held in other attributes may be redundant.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة عن التكرار في الدمج، ومعاه حالة نفس الخاصية بأسماء مختلفة في قواعد مختلفة."
  },
  {
   "id": "L3-54",
   "slide": 20,
   "type": "tf",
   "stem": "Chi-square is used for correlation analysis of nominal data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتخصصه للبيانات الفئوية، والنتيجة بتقارن بالقيمة الحرجة عشان نقرر فيه ارتباط ولا لأ."
  },
  {
   "id": "L3-55",
   "slide": 22,
   "type": "tf",
   "stem": "In the chi-square table, the numbers in parentheses are the observed counts.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "اللي بين الأقواس هي القيم المتوقعة، واللي برّاها هي المشاهدة، والفرق بينهم هو أساس الحساب."
  },
  {
   "id": "L3-56",
   "slide": 22,
   "type": "tf",
   "stem": "The computed chi-square in the example is large enough to reject independence between the two attributes.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الرقم 507.93 أكبر بكتير من القيمة الحرجة عند درجة حرية واحدة، فالارتباط معنوي، والخاصيتين مش مستقلتين."
  },
  {
   "id": "L3-57",
   "slide": 5,
   "type": "tf",
   "stem": "Data reduction aims at a smaller representation while keeping the analytical results.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده هدف الـ reduction، وهي مهمة كبرى مستقلة عن التنظيف والدمج."
  },
  {
   "id": "L3-58",
   "slide": 12,
   "type": "tf",
   "stem": "There is one correct imputation technique that suits every dataset.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتقول إن الاختيار بيعتمد على طبيعة البيانات وهدف التحليل والتأثير المحتمل، فمفيش حل واحد للكل."
  },
  {
   "id": "L3-59",
   "slide": 2,
   "type": "tf",
   "stem": "Heterogeneous sources are one reason real-world data become inconsistent.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتربط التناقض بتعدد المصادر غير المتجانسة، ومعاه الحجم الكبير اللي بيصعّب المراجعة."
  },
  {
   "id": "L3-60",
   "slide": 14,
   "type": "tf",
   "stem": "Regression can be used to smooth noisy data by fitting the data to a function.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده أحد الحلول التلاتة للضوضاء على الشريحة، ومعاه الـ binning والـ clustering."
  }
 ]
};

window.REVISION_BANK = {
 "lec": 1,
 "title": "Introduction",
 "hideCount": true,
 "questions": [
  {
   "id": "L1-01",
   "slide": 10,
   "type": "mcq",
   "stem": "Data mining is defined in the lecture as the extraction of ______ patterns or knowledge from huge amounts of data.",
   "options": [
    "interesting, non-trivial, implicit, previously unknown and potentially useful",
    "simple and explicit patterns a search query already returns",
    "patterns that are already known and only need to be stored",
    "deductive rules copied from an expert system"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: استخراج patterns مثيرة للاهتمام، non-trivial، ضمنية، مش معروفة قبل كده، وممكن تكون مفيدة. البحث البسيط والـ expert systems الشريحة حاطّة عليهم watch out، مش تعريف."
  },
  {
   "id": "L1-02",
   "slide": 10,
   "type": "mcq",
   "stem": "Which of these is given in the lecture as an alternative name for data mining?",
   "options": [
    "Knowledge Discovery in Databases (KDD)",
    "Data Warehousing",
    "Database Normalization",
    "Data Compression"
   ],
   "answer": 0,
   "why": "الشريحة بتسميها Knowledge Discovery (mining) in Databases، وده الاسم البديل الأشهر للـ data mining."
  },
  {
   "id": "L1-03",
   "slide": 13,
   "type": "mcq",
   "stem": "According to the lecture, description methods are used to:",
   "options": [
    "find human-interpretable patterns that describe the data",
    "predict a continuous target value",
    "detect fraudulent credit card transactions",
    "compress the data into a smaller store"
   ],
   "answer": 0,
   "why": "الوصف = patterns الإنسان يقدر يفهمها وتوصف البيانات، مقابل الـ prediction اللي بيتنبأ بقيم مجهولة."
  },
  {
   "id": "L1-04",
   "slide": 13,
   "type": "mcq",
   "stem": "Prediction methods, as defined on the tasks slide, do what?",
   "options": [
    "use some variables to predict unknown or future values of other variables",
    "describe the data in a form a human can read",
    "group objects without using class labels",
    "remove noise from the dataset"
   ],
   "answer": 0,
   "why": "نص الشريحة: الـ prediction methods بتستخدم متغيّرات تتنبأ بقيم مجهولة أو مستقبلية لمتغيّرات تانية."
  },
  {
   "id": "L1-05",
   "slide": 16,
   "type": "mcq",
   "stem": "Classification is also called label prediction, and it is:",
   "options": [
    "supervised learning",
    "unsupervised learning",
    "association rule mining",
    "deviation detection"
   ],
   "answer": 0,
   "why": "الشريحة بتقول classification and label prediction = supervised learning، لأن الموديل بيتبني على training examples متسمّية."
  },
  {
   "id": "L1-06",
   "slide": 16,
   "type": "mcq",
   "stem": "A classification model is built to:",
   "options": [
    "describe and distinguish classes or concepts for future prediction",
    "sort records alphabetically",
    "find items that are bought together",
    "reduce the number of attributes"
   ],
   "answer": 0,
   "why": "بناء model من training examples بغرض وصف الفئات وتمييزها عشان يتنبأ بيها بعدين."
  },
  {
   "id": "L1-07",
   "slide": 17,
   "type": "mcq",
   "stem": "Which of these is NOT an example of a classification task given in the lecture?",
   "options": [
    "predicting next month's sales figure for a new product",
    "classifying credit card transactions as legitimate or fraudulent",
    "classifying land covers from satellite data",
    "categorizing news stories as finance, weather, entertainment or sports"
   ],
   "answer": 0,
   "why": "توقع رقم مبيعات قيمة continuous ده regression، مش classification. التلاتة التانية مذكورة حرفيًا كأمثلة classification."
  },
  {
   "id": "L1-08",
   "slide": 18,
   "type": "mcq",
   "stem": "Regression predicts:",
   "options": [
    "a value of a continuous valued variable from other variables",
    "a class label from a fixed set of classes",
    "groups of similar objects",
    "frequent itemsets in a transaction database"
   ],
   "answer": 0,
   "why": "الـ regression بتتوقع قيمة متغيّر continuous على أساس متغيّرات تانية، بافتراض موديل خطي أو غير خطي للعلاقة."
  },
  {
   "id": "L1-09",
   "slide": 19,
   "type": "mcq",
   "stem": "Clustering works on which principle?",
   "options": [
    "maximizing intra-class similarity and minimizing inter-class similarity",
    "minimizing intra-class similarity and maximizing inter-class similarity",
    "maximizing both intra-class and inter-class similarity",
    "ranking objects by one numeric attribute"
   ],
   "answer": 0,
   "why": "القاعدة: قرّب اللي جوه المجموعة من بعض، وبعّد المجموعات عن بعض — intra-class similarity أكبر ما يمكن و inter-class أقل ما يمكن."
  },
  {
   "id": "L1-10",
   "slide": 19,
   "type": "mcq",
   "stem": "Clustering is unsupervised learning because:",
   "options": [
    "the class label is unknown",
    "the dataset is too small",
    "it always uses a decision tree",
    "the attributes are categorical"
   ],
   "answer": 0,
   "why": "الشريحة بتكتبها صريحة: unsupervised learning (i.e., class label is unknown) — مفيش labels نتعلم منها."
  },
  {
   "id": "L1-11",
   "slide": 20,
   "type": "mcq",
   "stem": "Market segmentation as an application of cluster analysis aims to:",
   "options": [
    "subdivide a market into distinct subsets of customers that can each be reached with a distinct marketing mix",
    "predict the price of a house",
    "find items frequently bought together",
    "detect fraudulent transactions"
   ],
   "answer": 0,
   "why": "الهدف المذكور: تقسيم السوق لمجموعات عملاء، كل مجموعة ممكن تتباع لها بحملة مختلفة."
  },
  {
   "id": "L1-12",
   "slide": 22,
   "type": "mcq",
   "stem": "Association analysis takes a set of records containing items and produces:",
   "options": [
    "dependency rules that predict the occurrence of an item from the occurrence of other items",
    "a class label for each record",
    "a numeric prediction for each record",
    "a distance matrix between records"
   ],
   "answer": 0,
   "why": "الـ association بتطلّع rules للاعتمادية: وجود حاجة بيتنبأ بوجود حاجة تانية، زي قواعد السلة."
  },
  {
   "id": "L1-13",
   "slide": 23,
   "type": "mcq",
   "stem": "In the rule Tea → Sugar [0.5%, 75%], the two numbers in brackets are:",
   "options": [
    "support then confidence",
    "confidence then support",
    "accuracy then error",
    "lift then support"
   ],
   "answer": 0,
   "why": "الترتيب على الشريحة [support, confidence]، فالـ 0.5% support والـ 75% confidence."
  },
  {
   "id": "L1-14",
   "slide": 23,
   "type": "mcq",
   "stem": "The lecture warns that association does not imply:",
   "options": [
    "causality",
    "frequency",
    "correlation",
    "support"
   ],
   "answer": 0,
   "why": "الشريحة بتفرّق بين association و correlation و causality: وجود ارتباط قوي مش معناه إن حاجة بتسبب التانية."
  },
  {
   "id": "L1-15",
   "slide": 24,
   "type": "mcq",
   "stem": "Market-basket analysis uses association rules for:",
   "options": [
    "sales promotion, shelf management and inventory management",
    "fraud detection in banks",
    "image compression",
    "credit scoring"
   ],
   "answer": 0,
   "why": "التطبيق المذكور: الترويج وترتيب الرفوف وإدارة المخزون، لأن القواعد بتقول إيه اللي بيتشترى مع بعض."
  },
  {
   "id": "L1-16",
   "slide": 25,
   "type": "mcq",
   "stem": "Deviation detection is also known as:",
   "options": [
    "outlier analysis",
    "cluster analysis",
    "regression",
    "association analysis"
   ],
   "answer": 0,
   "why": "الشريحة بتسميها outlier analysis، ومن تطبيقاتها كشف الغش في الكروت واختراق الشبكات."
  },
  {
   "id": "L1-17",
   "slide": 26,
   "type": "mcq",
   "stem": "An outlier is defined on the slide as:",
   "options": [
    "a data object that does not comply with the general behavior of the data",
    "a record with a missing value",
    "a record with a duplicated key",
    "a record with a categorical attribute"
   ],
   "answer": 0,
   "why": "الـ outlier كائن مش متوافق مع السلوك العام للبيانات، والتحليل بيحاول يلاقي الانحرافات المعتبرة عن الطبيعي."
  },
  {
   "id": "L1-18",
   "slide": 26,
   "type": "mcq",
   "stem": "On the question of noise versus exception, the lecture says:",
   "options": [
    "one person's garbage could be another person's treasure",
    "noise is always an error and must be deleted",
    "every outlier is a measurement error",
    "outliers never carry information"
   ],
   "answer": 0,
   "why": "الشريحة بتحط السؤال noise or exception؟ والرد إن اللي ممكن يبان زبالة لحاجة ممكن يكون كنز لحاجة تانية، فمش كل انحراف خطأ."
  },
  {
   "id": "L1-19",
   "slide": 27,
   "type": "mcq",
   "stem": "Data mining is described as a confluence of which disciplines?",
   "options": [
    "statistics, machine learning, pattern recognition, database technology, visualization, algorithm and high-performance computing",
    "only statistics and database technology",
    "only machine learning and visualization",
    "only algorithm design and high-performance computing"
   ],
   "answer": 0,
   "why": "شريحة الـ confluence بتجمع: statistics، machine learning، pattern recognition، database technology، visualization، algorithm، high-performance computing."
  },
  {
   "id": "L1-20",
   "slide": 28,
   "type": "mcq",
   "stem": "Which of these is listed as a major issue in data mining?",
   "options": [
    "efficiency and scalability of data mining algorithms",
    "the colour scheme of the dashboard",
    "the name of the algorithm's author",
    "the programming language used"
   ],
   "answer": 0,
   "why": "من القضايا الكبرى: الكفاءة وقابلية التوسع، وتنوع أنواع البيانات، والبيانات الشبكية والديناميكية، وكلها مذكورة على الشريحة."
  },
  {
   "id": "L1-21",
   "slide": 28,
   "type": "mcq",
   "stem": "On diversity of data types, the issue raised in the lecture is:",
   "options": [
    "handling complex types of data and mining dynamic, networked and global repositories",
    "choosing between two database vendors",
    "writing portable SQL",
    "reducing the number of columns in a table"
   ],
   "answer": 0,
   "why": "الشريحة بتعتبر تنوع أنواع البيانات وعمليات التعدين على بيانات شبكية وديناميكية من القضايا الكبرى."
  },
  {
   "id": "L1-22",
   "slide": 9,
   "type": "mcq",
   "stem": "Why does data mining matter? The lecture points first to:",
   "options": [
    "the explosive growth of data, from terabytes to petabytes",
    "the falling price of printers",
    "the shortage of programming languages",
    "the invention of the spreadsheet"
   ],
   "answer": 0,
   "why": "الشريحة بتبدأ من النمو الهائل في البيانات: من terabytes لـ petabytes، ومعاه أدوات جمع آلية وقواعد بيانات وويب."
  },
  {
   "id": "L1-23",
   "slide": 9,
   "type": "mcq",
   "stem": "Which are named as major sources of abundant data?",
   "options": [
    "business, science and society",
    "only scientific databases",
    "only social media",
    "only government archives"
   ],
   "answer": 0,
   "why": "المصادر على الشريحة: business (ويب وتجارة إلكترونية ومعاملات وأسهم)، science (استشعار عن بعد وغيره)، والمجتمع."
  },
  {
   "id": "L1-24",
   "slide": 8,
   "type": "mcq",
   "stem": "The 'new mantra' quoted on the large-scale data slide is:",
   "options": [
    "gather whatever data you can whenever and wherever possible",
    "store as little as possible",
    "delete data as soon as it is collected",
    "only collect data you already understand"
   ],
   "answer": 0,
   "why": "الشريحة بتنقل الشعار: اجمع أي بيانات تقدر، وقت ما تقدر، ومكان ما تقدر — وده اللي فجّر حجم البيانات."
  },
  {
   "id": "L1-25",
   "slide": 12,
   "type": "mcq",
   "stem": "Which of these is listed as a database-oriented data set that can be mined?",
   "options": [
    "relational database, data warehouse and transactional database",
    "sensor streams only",
    "bio-sequences only",
    "web pages only"
   ],
   "answer": 0,
   "why": "الشريحة بتقسم البيانات لـ database-oriented (relational، warehouse، transactional) و advanced (streams، time-series، sequences، structures، text، web)."
  },
  {
   "id": "L1-26",
   "slide": 12,
   "type": "mcq",
   "stem": "Time-series, temporal and sequence data, including bio-sequences, belong to which group on the data slide?",
   "options": [
    "advanced data sets and advanced applications",
    "relational databases",
    "data warehouses",
    "transactional databases"
   ],
   "answer": 0,
   "why": "التقسيمة على الشريحة: الأنواع المتقدمة بتشمل streams و sensor، و time-series و temporal و sequence زي bio-sequences."
  },
  {
   "id": "L1-27",
   "slide": 15,
   "type": "mcq",
   "stem": "In the predictive modelling example about credit worthiness, the model is used to:",
   "options": [
    "predict a class label for a new applicant from attributes such as years employed and level of education",
    "compute the average income of all applicants",
    "cluster applicants into groups",
    "find items bought with a loan"
   ],
   "answer": 0,
   "why": "المثال بيبني موديل من صفوف فيها years employed و level of education ويستخدمه يتوقع credit worthiness لعميل جديد — ده تصنيف."
  },
  {
   "id": "L1-28",
   "slide": 14,
   "type": "mcq",
   "stem": "In the data table used for the tasks slide (Tid, Refund, Marital Status, Taxable Income, Cheat), what does the Cheat column represent?",
   "options": [
    "the class label the model is trained to predict",
    "an identifier of the record",
    "a redundant copy of Tid",
    "the table's primary key"
   ],
   "answer": 0,
   "why": "الـ Cheat هو الـ class label: الجدول فيه صفات (Refund، Marital Status، Taxable Income) والعمود الأخير هو اللي بنتعلم نتوقعه."
  },
  {
   "id": "L1-29",
   "slide": 21,
   "type": "mcq",
   "stem": "Document clustering, as an application of cluster analysis, groups documents by:",
   "options": [
    "a similarity measure built on the frequencies of important terms in them",
    "their file size",
    "their creation date only",
    "the author's name"
   ],
   "answer": 0,
   "why": "الطريقة على الشريحة: تحديد المصطلحات المتكررة في كل مستند، وبناء مقياس تشابه على تكرارها، والتجميع على أساسه."
  },
  {
   "id": "L1-30",
   "slide": 24,
   "type": "mcq",
   "stem": "Telecommunication alarm diagnosis uses association rules to:",
   "options": [
    "find combinations of alarms that occur together frequently in the same time period",
    "compress alarm logs",
    "rank alarms by severity",
    "delete duplicate alarms"
   ],
   "answer": 0,
   "why": "التطبيق المذكور: قواعد الـ association بتلاقي أطقم الإنذارات اللي بتحصل مع بعض في نفس الفترة، وده بيساعد في التشخيص."
  },
  {
   "id": "L1-31",
   "slide": 29,
   "type": "mcq",
   "stem": "Where does the lecture point you for references?",
   "options": [
    "DBLP, CiteSeer and Google, plus SIGKDD conferences and journals",
    "only the course textbook",
    "only Wikipedia",
    "only the instructor's slides"
   ],
   "answer": 0,
   "why": "الشريحة بتوجّه لـ DBLP و CiteSeer و Google، ومؤتمرات SIGKDD و ICDM وغيرها، ومجلات زي Data Mining and Knowledge Discovery."
  },
  {
   "id": "L1-32",
   "slide": 26,
   "type": "mcq",
   "stem": "Outlier analysis is described as detecting:",
   "options": [
    "significant deviations from normal behaviour",
    "the most frequent pattern in the data",
    "the strongest association rule",
    "the best split in a decision tree"
   ],
   "answer": 0,
   "why": "التحليل ده هدفه يلاقي الانحرافات المعتبرة عن السلوك الطبيعي، وده اللي بيفرق بينه وبين تحليل الأنماط المتكررة."
  },
  {
   "id": "L1-33",
   "slide": 16,
   "type": "mcq",
   "stem": "Classification models are built from:",
   "options": [
    "training examples whose class labels are known",
    "unlabelled records only",
    "association rules",
    "outliers"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الموديل بيتبني على training examples، وده اللي بيخليها supervised — عندنا الإجابة الصح في التدريب."
  },
  {
   "id": "L1-34",
   "slide": 10,
   "type": "mcq",
   "stem": "The definition stresses that the patterns found should be 'previously unknown and potentially useful'. Why does that matter?",
   "options": [
    "because patterns a search query already returns, or that are obvious, are not knowledge discovery",
    "because the patterns must be encrypted",
    "because the data must be deleted afterwards",
    "because only numeric patterns count"
   ],
   "answer": 0,
   "why": "الشريحة بتحذّر من إن مجرد استرجاع حاجة معروفة أو استعلام بسيط مش data mining؛ لازم تكون الأنماط جديدة ومفيدة."
  },
  {
   "id": "L1-35",
   "slide": 13,
   "type": "mcq",
   "stem": "The two task families on the tasks slide are:",
   "options": [
    "prediction methods and description methods",
    "classification and regression",
    "clustering and association",
    "supervised and unsupervised"
   ],
   "answer": 0,
   "why": "التقسيمة الأساسية على الشريحة: prediction methods و description methods، والاتنين بيتفرّعوا بعد كده لكل التقنيات."
  },
  {
   "id": "L1-36",
   "slide": 19,
   "type": "mcq",
   "stem": "Which pairing of task and learning type is correct in the lecture?",
   "options": [
    "clustering - unsupervised, classification - supervised",
    "clustering - supervised, classification - unsupervised",
    "both supervised",
    "both unsupervised"
   ],
   "answer": 0,
   "why": "الـ classification supervised لأن عندنا labels، والـ clustering unsupervised لأن الـ class label مجهول."
  },
  {
   "id": "L1-37",
   "slide": 22,
   "type": "mcq",
   "stem": "In the transaction table of the association slide, a rule is discovered from records such as Bread, Coke and Milk. The rule describes:",
   "options": [
    "which items tend to appear together in the same records",
    "which record came first in time",
    "how much each item costs",
    "which customer is most profitable"
   ],
   "answer": 0,
   "why": "القواعد بتوصف الاعتمادية بين الأصناف: وجود صنف بيتنبأ بوجود صنف تاني في نفس السجلات."
  },
  {
   "id": "L1-38",
   "slide": 18,
   "type": "mcq",
   "stem": "The regression slide notes that regression has been studied extensively in:",
   "options": [
    "statistics and neural networks",
    "databases and compilers",
    "operating systems",
    "networking"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنها مدروسة بشكل موسّع في الإحصاء والشبكات العصبية، وده اللي بيخليها أداة ناضجة."
  },
  {
   "id": "L1-39",
   "slide": 28,
   "type": "mcq",
   "stem": "Besides efficiency and scalability, the major issues slide includes:",
   "options": [
    "diversity of data types and mining dynamic, networked and global repositories",
    "the cost of the projector",
    "the choice of font",
    "the room number of the lecture"
   ],
   "answer": 0,
   "why": "القضايا المذكورة: الكفاءة وقابلية التوسع، تنوع أنواع البيانات، وقواعد البيانات الديناميكية والشبكية والعالمية."
  },
  {
   "id": "L1-40",
   "slide": 30,
   "type": "mcq",
   "stem": "The recommended reference books slide is there to:",
   "options": [
    "point to further reading beyond the course textbook",
    "replace the course textbook",
    "list the exam questions",
    "list the lecture schedule"
   ],
   "answer": 0,
   "why": "الشريحة دي قراءات إضافية مقترحة، مش بديل للكتاب الأساسي ولا جدول امتحانات."
  },
  {
   "id": "L1-41",
   "slide": 10,
   "type": "tf",
   "stem": "Data mining is defined as the extraction of non-trivial, implicit, previously unknown and potentially useful patterns from huge amounts of data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص التعريف على الشريحة بالحرف، ومعاه إن الهدف كمان التنبؤ بالاتجاهات المستقبلية."
  },
  {
   "id": "L1-42",
   "slide": 13,
   "type": "tf",
   "stem": "Description methods use some variables to predict unknown or future values of other variables.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "اللي بيتنبأ بقيم مجهولة أو مستقبلية هي الـ prediction methods. الـ description هدفها patterns مفهومة للإنسان بتوصف البيانات."
  },
  {
   "id": "L1-43",
   "slide": 16,
   "type": "tf",
   "stem": "Classification is supervised learning because it builds models from training examples.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتسميها supervised learning، والسبب إن الموديل بيتبني على أمثلة تدريب متسمّية."
  },
  {
   "id": "L1-44",
   "slide": 18,
   "type": "tf",
   "stem": "Regression predicts a continuous valued variable, assuming a linear or non-linear model of dependency.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة: توقع قيمة continuous من متغيّرات تانية بافتراض علاقة خطية أو غير خطية."
  },
  {
   "id": "L1-45",
   "slide": 19,
   "type": "tf",
   "stem": "Clustering requires the class label to be known in advance.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: clustering unsupervised learning، والـ class label مجهول. لو الـ label معروف كنا هنبقى في classification."
  },
  {
   "id": "L1-46",
   "slide": 23,
   "type": "tf",
   "stem": "In Tea → Sugar [0.5%, 75%], 0.5% is the confidence of the rule.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الترتيب [support, confidence]، فالـ 0.5% هي الـ support والـ 75% هي الـ confidence."
  },
  {
   "id": "L1-47",
   "slide": 23,
   "type": "tf",
   "stem": "Strongly associated items are always strongly correlated, and correlation always means causation.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتحذّر: الارتباط القوي مش معناه ارتباط إحصائي بالضرورة، والـ correlation مش causation."
  },
  {
   "id": "L1-48",
   "slide": 25,
   "type": "tf",
   "stem": "Deviation detection is also called outlier analysis.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتكتبها: Also known as outlier analysis، ومن تطبيقاتها الغش في الكروت واختراق الشبكات."
  },
  {
   "id": "L1-49",
   "slide": 26,
   "type": "tf",
   "stem": "Every outlier is noise and should be removed from the dataset.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتسأل noise or exception؟ وتقول one person's garbage could be another person's treasure، يعني مش كل انحراف ضوضاء."
  },
  {
   "id": "L1-50",
   "slide": 26,
   "type": "tf",
   "stem": "An outlier is a data object that does not comply with the general behaviour of the data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده التعريف الحرفي على الشريحة، والتحليل بعده بيحاول يلاقي الانحرافات المعتبرة."
  },
  {
   "id": "L1-51",
   "slide": 12,
   "type": "tf",
   "stem": "Data streams, sensor data and time-series data are listed as advanced data sets that can be mined.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتفصل بين database-oriented و advanced، والـ streams والـ sensor والـ time-series من النوع التاني."
  },
  {
   "id": "L1-52",
   "slide": 12,
   "type": "tf",
   "stem": "Only relational databases can be mined; other data types are out of scope.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتوسّع النطاق: relational و warehouse و transactional، وكمان streams و time-series و sequences و text و web."
  },
  {
   "id": "L1-53",
   "slide": 17,
   "type": "tf",
   "stem": "Categorizing news stories as finance, weather, entertainment or sports is given as an example of classification.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده مذكور حرفيًا في أمثلة الـ classification، لأنه بيحط كل خبر في فئة من مجموعة فئات معروفة."
  },
  {
   "id": "L1-54",
   "slide": 24,
   "type": "tf",
   "stem": "Association rules are used in market-basket analysis for sales promotion, shelf management and inventory management.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة تحت التطبيقات، لأن القواعد بتقول إيه اللي بيتشترى مع بعض."
  },
  {
   "id": "L1-55",
   "slide": 27,
   "type": "tf",
   "stem": "Data mining draws on statistics, machine learning, pattern recognition, database technology, visualization and high-performance computing.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "شريحة الـ confluence بتجمع كل التخصصات دي، وده اللي بيفسّر تنوع أدواته."
  },
  {
   "id": "L1-56",
   "slide": 28,
   "type": "tf",
   "stem": "Efficiency and scalability of data mining algorithms are listed among the major issues.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "أول قضية على الشريحة: الكفاءة وقابلية التوسع، ومعاها طرق التعدين المتوازية والموزعة والتدفقية."
  },
  {
   "id": "L1-57",
   "slide": 9,
   "type": "tf",
   "stem": "The lecture attributes the data explosion to the growth of data from terabytes to petabytes, with automated collection tools and the web.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتبدأ بالنمو من terabytes لـ petabytes، وبتربطه بأدوات الجمع الآلية وقواعد البيانات والويب."
  },
  {
   "id": "L1-58",
   "slide": 20,
   "type": "tf",
   "stem": "Market segmentation subdivides a market into distinct subsets of customers that can be reached with a distinct marketing mix.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده الهدف المكتوب على الشريحة، وده تطبيق مباشر للـ cluster analysis."
  },
  {
   "id": "L1-59",
   "slide": 21,
   "type": "tf",
   "stem": "Document clustering finds groups of documents that are similar to each other based on the important terms appearing in them.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول كده، والطريقة: تحديد المصطلحات المتكررة، وبناء مقياس تشابه على تكرارها."
  },
  {
   "id": "L1-60",
   "slide": 10,
   "type": "tf",
   "stem": "Data mining is the same as running a simple search query over a database.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتحذّر من كده: الأنماط لازم تكون non-trivial وغير معروفة، والاستعلام البسيط بيرجّع حاجة معروفة أصلًا."
  }
 ]
};

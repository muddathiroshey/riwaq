window.REVISION_BANK = {
 "lec": 2,
 "title": "Getting to Know Your Data",
 "questions": [
  {
   "id": "L2-01",
   "slide": 3,
   "type": "mcq",
   "stem": "A data object in a dataset represents:",
   "options": [
    "an entity",
    "an attribute",
    "a class label",
    "a distance"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الـ dataset مكوّنة من data objects، والـ data object بيمثل entity: عميل، سلعة، مريض، طالب."
  },
  {
   "id": "L2-02",
   "slide": 4,
   "type": "mcq",
   "stem": "An attribute is defined on the slide as:",
   "options": [
    "the class label of the record",
    "a data field representing a characteristic or feature of a data object",
    "the distance between two objects",
    "the number of records in a table"
   ],
   "answer": 1,
   "why": "الـ attribute (أو dimension/feature/variable) حقل بيمثل خاصية من خصائص الكائن، زي customer_ID أو name أو address."
  },
  {
   "id": "L2-03",
   "slide": 4,
   "type": "mcq",
   "stem": "Attributes are divided first into:",
   "options": [
    "discrete and continuous",
    "symmetric and asymmetric",
    "qualitative and quantitative",
    "nominal and ordinal"
   ],
   "answer": 2,
   "why": "التقسيمة الأولى على الشريحة: qualitative و quantitative، وبعدها كل واحد بيتفرّع لأنواعه."
  },
  {
   "id": "L2-04",
   "slide": 5,
   "type": "mcq",
   "stem": "A nominal attribute is:",
   "options": [
    "an attribute measured on equal-sized units",
    "an attribute with only two states",
    "a numeric attribute with a true zero",
    "categories, states or names of things, with no meaningful order"
   ],
   "answer": 3,
   "why": "الـ nominal فئات أو أسماء حاجات زي hair_color أو marital status، ومفيش ترتيب معنوي بين قيمها."
  },
  {
   "id": "L2-05",
   "slide": 5,
   "type": "mcq",
   "stem": "A binary attribute is:",
   "options": [
    "a continuous attribute",
    "a nominal attribute with only two states, 0 and 1",
    "an ordinal attribute with two ranks",
    "any attribute with two numeric values"
   ],
   "answer": 1,
   "why": "الشريحة بتعرّفها كـ nominal attribute بحالتين بس، صفر وواحد، زي smoked أو لا."
  },
  {
   "id": "L2-06",
   "slide": 6,
   "type": "mcq",
   "stem": "An interval-scaled attribute is measured on a scale of equal-sized units and:",
   "options": [
    "has no order",
    "has only two states",
    "has a true zero-point",
    "has order but no true zero-point"
   ],
   "answer": 3,
   "why": "الـ interval زي درجة الحرارة بالسيليزيوس أو التواريخ: الترتيب موجود لكن مفيش صفر حقيقي."
  },
  {
   "id": "L2-07",
   "slide": 6,
   "type": "mcq",
   "stem": "Which attribute type has a true zero-point, so ratios make sense?",
   "options": [
    "binary",
    "nominal",
    "ratio-scaled",
    "interval-scaled"
   ],
   "answer": 2,
   "why": "الـ ratio-scaled هو الوحيد اللي فيه صفر حقيقي، وده اللي بيسمح نقول إن حاجة ضعف التانية."
  },
  {
   "id": "L2-08",
   "slide": 7,
   "type": "mcq",
   "stem": "A discrete attribute:",
   "options": [
    "can take any value in a continuous range",
    "is always nominal",
    "is always numeric",
    "has a finite or countably infinite set of values"
   ],
   "answer": 3,
   "why": "الـ discrete قيمه محدودة أو قابلة للعد، زي zip codes أو profession، وممكن يتحوّل لعدد صحيح."
  },
  {
   "id": "L2-09",
   "slide": 8,
   "type": "mcq",
   "stem": "Basic statistical descriptions are used to:",
   "options": [
    "encrypt the dataset",
    "identify properties of the data and highlight which values should be treated as noise or outliers",
    "join two tables",
    "normalize the schema"
   ],
   "answer": 1,
   "why": "الشريحة بتقول إنها بتحدد خصائص البيانات وبتبرز القيم اللي لازم تتعامل كضوضاء أو outliers."
  },
  {
   "id": "L2-10",
   "slide": 9,
   "type": "mcq",
   "stem": "The mean is described on the slide as:",
   "options": [
    "an algebraic measure",
    "a distance metric",
    "a class label",
    "a graphic display"
   ],
   "answer": 0,
   "why": "الـ mean مقياس جبري بيتحسب بجمع القيم والقسمة على العدد، وده اللي بيخليه يتأثر بالقيم الشاذة."
  },
  {
   "id": "L2-11",
   "slide": 9,
   "type": "mcq",
   "stem": "A trimmed mean is obtained by:",
   "options": [
    "sorting the values only",
    "chopping extreme values before averaging",
    "taking the most frequent value",
    "multiplying each value by a weight"
   ],
   "answer": 1,
   "why": "الـ trimmed mean بيقص القيم المتطرفة من الطرفين قبل الحساب، عشان يقلل تأثيرها على المتوسط."
  },
  {
   "id": "L2-12",
   "slide": 9,
   "type": "mcq",
   "stem": "The median is:",
   "options": [
    "the middle value of an ordered set",
    "the difference between the quartiles",
    "the sum divided by n",
    "the most frequent value"
   ],
   "answer": 0,
   "why": "الـ median هي القيمة اللي في النص بعد الترتيب، والـ mode هو الأكثر تكرارًا، وكل واحدة ليها استخدامها."
  },
  {
   "id": "L2-13",
   "slide": 10,
   "type": "mcq",
   "stem": "In a positively skewed distribution:",
   "options": [
    "the distribution is symmetric",
    "the mean equals the median",
    "the mean is pulled towards the long right tail",
    "the mode is the largest of the three"
   ],
   "answer": 2,
   "why": "الشريحة بتقارن symmetric و positively skewed و negatively skewed: في الموجب المتوسط بيتسحب ناحية الذيل الطويل."
  },
  {
   "id": "L2-14",
   "slide": 11,
   "type": "mcq",
   "stem": "The inter-quartile range is:",
   "options": [
    "median - Q1",
    "IQR = Q3 - Q1",
    "max - min",
    "Q1 + Q3"
   ],
   "answer": 1,
   "why": "الشريحة بتعرّفها: Q3 ناقص Q1، وهي بتقيس تشتت النص الأوسط من البيانات."
  },
  {
   "id": "L2-15",
   "slide": 11,
   "type": "mcq",
   "stem": "The five-number summary consists of:",
   "options": [
    "min, Q1, median, Q3, max",
    "min, mean, max, IQR, mode",
    "Q1, Q2, Q3, IQR, outliers",
    "mean, median, mode, range, variance"
   ],
   "answer": 0,
   "why": "الملخص الخماسي: الأصغر، الربيع الأول، الوسيط، الربيع التالت، الأكبر — وده أساس الـ boxplot."
  },
  {
   "id": "L2-16",
   "slide": 12,
   "type": "mcq",
   "stem": "In a boxplot, the height of the box is:",
   "options": [
    "the median",
    "the range",
    "the standard deviation",
    "the IQR"
   ],
   "answer": 3,
   "why": "الشريحة بتقول إن طرفي الصندوق عند الربيع الأول والتالت، فطول الصندوق هو الـ IQR."
  },
  {
   "id": "L2-17",
   "slide": 13,
   "type": "mcq",
   "stem": "A quantile plot pairs each value with:",
   "options": [
    "its frequency",
    "the fraction of data that is less than or equal to it",
    "its class label",
    "its distance to the mean"
   ],
   "answer": 1,
   "why": "الشريحة بتوصف الـ quantile plot: كل قيمة xi بتتقارن بـ fi اللي بتقول نسبة البيانات اللي أصغر منها أو تساويها."
  },
  {
   "id": "L2-18",
   "slide": 14,
   "type": "mcq",
   "stem": "Similarity is a numerical measure of how alike two objects are, and:",
   "options": [
    "it is higher when objects are more different",
    "it is higher when objects are more alike, often in [0,1]",
    "it ignores the attributes",
    "it is always negative"
   ],
   "answer": 1,
   "why": "الشريحة: الـ similarity بتزيد لما الكائنين يتشابهوا، وغالبًا في المدى من صفر لواحد."
  },
  {
   "id": "L2-19",
   "slide": 15,
   "type": "mcq",
   "stem": "A data matrix stores:",
   "options": [
    "only the distances between objects",
    "the attribute types",
    "the data objects, n objects with p dimensions",
    "the class labels of the objects"
   ],
   "answer": 2,
   "why": "الـ data matrix بتحفظ البيانات نفسها: n كائن و p بُعد، والـ dissimilarity matrix بتحفظ المسافات بينهم."
  },
  {
   "id": "L2-20",
   "slide": 16,
   "type": "mcq",
   "stem": "Simple matching for nominal attributes computes dissimilarity as:",
   "options": [
    "the maximum difference between the states",
    "the cosine between two vectors",
    "the sum of the matching values",
    "the number of mismatches divided by the total number of attributes"
   ],
   "answer": 3,
   "why": "الطريقة الأولى على الشريحة: d = (p - m) / p، يعني عدد الاختلافات على إجمالي عدد الخصائص."
  },
  {
   "id": "L2-21",
   "slide": 18,
   "type": "mcq",
   "stem": "In the contingency table for binary data, the letter q stands for:",
   "options": [
    "the number of attributes that differ",
    "the total number of attributes",
    "the number of attributes that equal 1 for both objects",
    "the number of attributes that are zero for both"
   ],
   "answer": 2,
   "why": "الشريحة بتعرّف q كعدد الخصائص اللي بتساوي 1 للكائنين مع بعض، وده اللي بيدخل في حساب التشابه."
  },
  {
   "id": "L2-22",
   "slide": 19,
   "type": "mcq",
   "stem": "Negative matches are ignored in which measure?",
   "options": [
    "asymmetric binary dissimilarity",
    "symmetric binary dissimilarity",
    "cosine similarity",
    "Euclidean distance"
   ],
   "answer": 0,
   "why": "في الـ asymmetric بنتجاهل الحالات اللي الاتنين فيها صفر، لأن غياب الصفة عند الاتنين مش دليل تشابه."
  },
  {
   "id": "L2-23",
   "slide": 20,
   "type": "mcq",
   "stem": "The Jaccard coefficient is:",
   "options": [
    "a distance for numeric variables",
    "a similarity measure for asymmetric binary variables",
    "a measure of central tendency",
    "a type of boxplot"
   ],
   "answer": 1,
   "why": "الـ Jaccard بيتحسب على الأساس اللي بيتجاهل الـ negative matches، فهو مقياس تشابه للمتغيّرات الثنائية غير المتماثلة."
  },
  {
   "id": "L2-24",
   "slide": 21,
   "type": "mcq",
   "stem": "In the disease example, Gender is treated as:",
   "options": [
    "a numeric attribute",
    "the class label",
    "an asymmetric attribute",
    "a symmetric attribute"
   ],
   "answer": 3,
   "why": "الشريحة بتقول Gender متماثل، فالـ male/female عندهم نفس الوزن، بينما الأعراض بتتعامل asymmetric."
  },
  {
   "id": "L2-25",
   "slide": 22,
   "type": "mcq",
   "stem": "From the computed distances in the disease example, Jack and Mary are:",
   "options": [
    "the most likely to have a similar disease",
    "not comparable",
    "identical",
    "the least similar pair"
   ],
   "answer": 0,
   "why": "النتايج طلعت d(jack,mary)=0.33 وهي الأصغر، فمعناه إنهم الأقرب، أي الأكثر احتمالًا لنفس المرض."
  },
  {
   "id": "L2-26",
   "slide": 23,
   "type": "mcq",
   "stem": "Why does the lecture warn about units in numeric dissimilarity?",
   "options": [
    "units change the number of attributes",
    "smaller units make the distance negative",
    "units change the class labels",
    "an attribute expressed in smaller units has a larger range and so gets a greater weight"
   ],
   "answer": 3,
   "why": "الشريحة بتحذّر إن الوحدة الصغيرة بتكبّر المدى، فالخاصية دي بتاخد وزن أكبر من غير ما نقصد، وعلشان كده بنعمل normalization."
  },
  {
   "id": "L2-27",
   "slide": 24,
   "type": "mcq",
   "stem": "Euclidean distance is described as:",
   "options": [
    "the maximum coordinate difference",
    "the cosine of the angle",
    "the sum of absolute differences",
    "the straight line, shortest distance between two points"
   ],
   "answer": 3,
   "why": "الـ Euclidean هي المسافة على طول الخط المستقيم، وأشهر مقياس للمسافة بين نقطتين."
  },
  {
   "id": "L2-28",
   "slide": 26,
   "type": "mcq",
   "stem": "Manhattan distance is also known as:",
   "options": [
    "supremum distance",
    "Hamming distance",
    "city block distance",
    "cosine distance"
   ],
   "answer": 2,
   "why": "الـ Manhattan معروفة كـ city block، لأنها بتمشي على المحاور زي شوارع المدينة بدل الخط المستقيم."
  },
  {
   "id": "L2-29",
   "slide": 27,
   "type": "mcq",
   "stem": "Minkowski distance is:",
   "options": [
    "a graphic display",
    "a measure of central tendency",
    "a generalization of Euclidean and Manhattan distances",
    "a type of nominal attribute"
   ],
   "answer": 2,
   "why": "الـ Minkowski بتعمّم الاتنين، والفرق بينهم بيبقى في قيمة الأس h."
  },
  {
   "id": "L2-30",
   "slide": 29,
   "type": "mcq",
   "stem": "In Minkowski distance, h = 1 gives:",
   "options": [
    "the Manhattan (city block, L1) distance",
    "the supremum distance",
    "the cosine similarity",
    "the Euclidean distance"
   ],
   "answer": 0,
   "why": "الشريحة بتقول h=1 هي L1 أي Manhattan، و h=2 هي L2 أي Euclidean، و h اللانهاية هي supremum."
  },
  {
   "id": "L2-31",
   "slide": 29,
   "type": "mcq",
   "stem": "The Hamming distance is given as an example of:",
   "options": [
    "the Jaccard coefficient",
    "the Euclidean distance",
    "the cosine similarity",
    "the Manhattan distance on binary vectors"
   ],
   "answer": 3,
   "why": "الـ Hamming = عدد البتات المختلفة بين متجهين ثنائيين، والشريحة بتحطها مثال على مسافة L1."
  },
  {
   "id": "L2-32",
   "slide": 33,
   "type": "mcq",
   "stem": "For a measure to be a metric, the slide lists four conditions. Which one is among them?",
   "options": [
    "non-negativity",
    "linearity",
    "normalization",
    "symmetry of the data matrix"
   ],
   "answer": 0,
   "why": "من شروط المقياس: إن المسافة مش سالبة، ومعاها التماثل، والتماثل مع النفس بصفر، ومتباينة المثلث."
  },
  {
   "id": "L2-33",
   "slide": 34,
   "type": "mcq",
   "stem": "An ordinal variable:",
   "options": [
    "has no meaningful order",
    "is always continuous",
    "must be binary",
    "has an order that matters, such as a rank"
   ],
   "answer": 3,
   "why": "الشريحة بتقول إن الترتيب مهم في الـ ordinal، زي الرتب، وممكن يتعامل معاملة interval بعد ما نحوله لرتب."
  },
  {
   "id": "L2-34",
   "slide": 35,
   "type": "mcq",
   "stem": "Treating an ordinal variable as a distance takes which steps?",
   "options": [
    "replace each value by its rank, then normalize the ranks, then use a distance such as Euclidean",
    "delete the variable",
    "sort the objects by name",
    "convert it to a class label"
   ],
   "answer": 0,
   "why": "الخطوات على الشريحة: استبدال القيمة برتبتها، وتطبيع الرتب، وبعدها حساب المسافة عليها."
  },
  {
   "id": "L2-35",
   "slide": 36,
   "type": "mcq",
   "stem": "For a dataset with mixed attribute types, the lecture recommends:",
   "options": [
    "dropping every non-numeric attribute",
    "a weighted formula that combines the per-attribute dissimilarities",
    "converting everything to nominal",
    "using only the cosine measure"
   ],
   "answer": 1,
   "why": "الشريحة بتقول إن الداتا ممكن تجمع nominal و binary و numeric و ordinal، فبنستخدم صيغة موزونة بتجمع تأثير كل خصيصة."
  },
  {
   "id": "L2-36",
   "slide": 40,
   "type": "mcq",
   "stem": "A document is represented for cosine similarity by:",
   "options": [
    "its creation date",
    "the number of paragraphs",
    "a vector whose entries record the frequency of each term in the document",
    "its file size"
   ],
   "answer": 2,
   "why": "الشريحة بتقول إن المستند بيتحول لمتجه تكرارات للمصطلحات، وده اللي بنقيس بيه التشابه بين مستندين."
  },
  {
   "id": "L2-37",
   "slide": 41,
   "type": "mcq",
   "stem": "Cosine similarity is described as:",
   "options": [
    "a measure of central tendency",
    "a metric that satisfies the triangle inequality",
    "a nonmetric measure that compares documents by the angle between their vectors",
    "a type of attribute"
   ],
   "answer": 2,
   "why": "الشريحة بتسميها nonmetric لأنها مش مسافة بالمعنى الرياضي، لكنها مقياس تشابه بيقيس جيب تمام الزاوية بين المتجهين."
  },
  {
   "id": "L2-38",
   "slide": 42,
   "type": "mcq",
   "stem": "In the worked example, the cosine similarity of documents x and y comes out as:",
   "options": [
    "0.94",
    "0.33",
    "0.50",
    "1.00"
   ],
   "answer": 0,
   "why": "الحساب على الشريحة بيطلّع cos = 0.94، يعني المستندين قريبين جدًا في اتجاه المصطلحات."
  },
  {
   "id": "L2-39",
   "slide": 39,
   "type": "mcq",
   "stem": "On the mixed-type example, the lecture notes that objects 1 and 4 are:",
   "options": [
    "missing",
    "the least similar",
    "the most similar",
    "identical"
   ],
   "answer": 2,
   "why": "الشريحة بتقول إن الكائنين 1 و4 الأكثر تشابهًا، وبعدها بتسأل مين الأقل تشابهًا عشان تتأكد إنك فاهم المصفوفة."
  },
  {
   "id": "L2-40",
   "slide": 8,
   "type": "mcq",
   "stem": "Central tendency measures the ______ of the data.",
   "options": [
    "spread",
    "location",
    "number of attributes",
    "shape of the tail only"
   ],
   "answer": 1,
   "why": "الشريحة بتقسم الإحصاء الوصفي: central tendency للموقع، و dispersion للتشتت، والاتنين بيكملوا بعض."
  },
  {
   "id": "L2-41",
   "slide": 3,
   "type": "tf",
   "stem": "A data object represents an entity such as a customer, a store item or a patient.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تعريف الشريحة، وأمثلتها: sales database، medical database، university database."
  },
  {
   "id": "L2-42",
   "slide": 4,
   "type": "tf",
   "stem": "Attribute, dimension, feature and variable are names for the same thing.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتكتبهم بين قوسين كأسماء بديلة للحقل اللي بيمثل خاصية في الكائن."
  },
  {
   "id": "L2-43",
   "slide": 5,
   "type": "tf",
   "stem": "A binary attribute is a nominal attribute with only two states, 0 and 1.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص تعريف الشريحة، والـ 0 والـ 1 ممكن يبقوا true/false أو yes/no."
  },
  {
   "id": "L2-44",
   "slide": 6,
   "type": "tf",
   "stem": "An interval-scaled attribute has a true zero-point.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الـ interval زي درجة الحرارة مفيش فيه صفر حقيقي، والصفر الحقيقي في الـ ratio-scaled بس."
  },
  {
   "id": "L2-45",
   "slide": 7,
   "type": "tf",
   "stem": "A discrete attribute may have a countably infinite set of values.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول finite أو countably infinite، زي أسماء المهن أو كلمات مستند."
  },
  {
   "id": "L2-46",
   "slide": 10,
   "type": "tf",
   "stem": "In a symmetric distribution the mean, median and mode coincide.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقارن التلات حالات، وفي المتماثل التلاتة بيبقوا عند نفس النقطة تقريبًا، والانحراف بيبان في الحالتين التانيين."
  },
  {
   "id": "L2-47",
   "slide": 11,
   "type": "tf",
   "stem": "The five-number summary is min, Q1, median, Q3 and max.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، وهو نفسه اللي بيترسم عليه الـ boxplot."
  },
  {
   "id": "L2-48",
   "slide": 12,
   "type": "tf",
   "stem": "In a boxplot, the ends of the box are at the first and third quartiles.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول كده صريح، وطول الصندوق هو الـ IQR."
  },
  {
   "id": "L2-49",
   "slide": 14,
   "type": "tf",
   "stem": "Dissimilarity is higher when objects are more alike.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: الـ dissimilarity بتزيد لما الكائنين يختلفوا، والـ similarity هي اللي بتزيد لما يتشابهوا."
  },
  {
   "id": "L2-50",
   "slide": 15,
   "type": "tf",
   "stem": "A dissimilarity matrix stores the pairwise distances between data objects.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتفرّق بين الاتنين: الـ data matrix للبيانات، والـ dissimilarity matrix للمسافات بين الكائنات."
  },
  {
   "id": "L2-51",
   "slide": 19,
   "type": "tf",
   "stem": "For asymmetric binary attributes, negative matches are ignored.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "لأن غياب الصفة عند الاتنين مش دليل تشابه، فبنستثني الحالات دي من الحساب."
  },
  {
   "id": "L2-52",
   "slide": 23,
   "type": "tf",
   "stem": "An attribute measured in smaller units tends to get a greater weight in the distance.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتحذّر من ده بالحرف، وعلشان كده بنعمل normalization قبل حساب المسافة."
  },
  {
   "id": "L2-53",
   "slide": 27,
   "type": "tf",
   "stem": "Minkowski distance generalizes Euclidean and Manhattan distance.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الاتنين حالات خاصة منها: h=1 لـ Manhattan و h=2 لـ Euclidean."
  },
  {
   "id": "L2-54",
   "slide": 33,
   "type": "tf",
   "stem": "Non-negativity, symmetry, identity and the triangle inequality are the four conditions for a metric.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "دي الشروط الأربعة اللي على الشريحة، وأي مقياس مسافة لازم يحققها كلها."
  },
  {
   "id": "L2-55",
   "slide": 34,
   "type": "tf",
   "stem": "An ordinal variable has an order that matters, such as a rank.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده الفرق الأساسي بينه وبين الـ nominal، والترتيب ده اللي بيسمح نحسب عليه مسافة."
  },
  {
   "id": "L2-56",
   "slide": 36,
   "type": "tf",
   "stem": "When a dataset mixes nominal, binary, numeric and ordinal attributes, the lecture recommends treating them all as numeric.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "التوصية إننا نستخدم صيغة موزونة بتجمع تأثير كل نوع لوحده، مش نحولهم كلهم لأرقام."
  },
  {
   "id": "L2-57",
   "slide": 41,
   "type": "tf",
   "stem": "Cosine similarity is a nonmetric measure.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتسميها nonmetric، لأنها بتقيس الزاوية بين المتجهين مش المسافة بينهم."
  },
  {
   "id": "L2-58",
   "slide": 42,
   "type": "tf",
   "stem": "In the cosine example, the dot product of x and y is 25.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الحساب على الشريحة: 5*3 + 3*2 + 2*1 + 2*1 = 25، وبعدها بيتقسم على الأطوال فبيطلع 0.94."
  },
  {
   "id": "L2-59",
   "slide": 40,
   "type": "tf",
   "stem": "A document can be represented by thousands of attributes, each recording the frequency of a term.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده اللي بيخلي cosine مناسبة للمستندات: كل كلمة بُعد، والقيمة هي تكرارها."
  },
  {
   "id": "L2-60",
   "slide": 13,
   "type": "tf",
   "stem": "A histogram plots values on the x-axis and their frequencies on the y-axis.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده وصف الشريحة للـ histogram، ومعاه الـ boxplot والـ quantile plot كعروض بيانية للتوزيع."
  }
 ]
};

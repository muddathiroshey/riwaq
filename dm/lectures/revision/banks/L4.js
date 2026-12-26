window.REVISION_BANK = {
 "lec": 4,
 "title": "Data Preprocessing II",
 "questions": [
  {
   "id": "L4-01",
   "slide": 3,
   "type": "mcq",
   "stem": "Overfitting is the situation where a model:",
   "options": [
    "fits the current data very well but fails when predicting new samples",
    "fits the current data badly and also fails on new data",
    "cannot be trained at all",
    "has too few attributes"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: الموديل بيبقى ممتاز على الداتا الحالية وبيفشل على الجديدة، لأنه اعتمد على أنماط خاصة بالعينة."
  },
  {
   "id": "L4-02",
   "slide": 3,
   "type": "mcq",
   "stem": "Overfitting typically occurs when the model:",
   "options": [
    "relies too heavily on patterns and trends specific to the training data",
    "uses too few features",
    "is trained on too much data",
    "ignores the target variable"
   ],
   "answer": 0,
   "why": "الشريحة بتربط الـ overfitting بالاعتماد الزائد على أنماط موجودة في التدريب بس، واللي مش هتتكرر في الداتا الجديدة."
  },
  {
   "id": "L4-03",
   "slide": 5,
   "type": "mcq",
   "stem": "Two vectors are orthogonal if:",
   "options": [
    "they are perpendicular in a multi-dimensional space, meeting at 90 degrees",
    "they point in the same direction",
    "they have the same length",
    "their sum is zero"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: عموديين بزاوية 90 درجة، ومفيش إسقاط لأي واحد منهم على التاني."
  },
  {
   "id": "L4-04",
   "slide": 6,
   "type": "mcq",
   "stem": "Orthogonality is desirable in feature engineering because orthogonal features are:",
   "options": [
    "linearly independent, so they do not share redundant information",
    "always normally distributed",
    "always numeric",
    "always categorical"
   ],
   "answer": 0,
   "why": "الاستقلال الخطي معناه إن كل خصيصة بتضيف معلومة جديدة، ومفيش تكرار أو تداخل بينهم."
  },
  {
   "id": "L4-05",
   "slide": 8,
   "type": "mcq",
   "stem": "Feature encoding is the process of:",
   "options": [
    "converting categorical variables into numerical representations",
    "deleting categorical columns",
    "normalizing numeric columns",
    "fitting a regression line"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: تحويل المتغيّرات الفئوية لتمثيل رقمي، زي تحويل أسماء المدن لأرقام."
  },
  {
   "id": "L4-06",
   "slide": 9,
   "type": "mcq",
   "stem": "Label encoding gives:",
   "options": [
    "a unique integer to each label in the categorical column",
    "one binary column per category",
    "the frequency of each category",
    "the mean of the target for each category"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنه بيدي رقم صحيح لكل فئة، زي 0 لـ Audi و1 لـ Volvo، وبتوصفه بأنه bad عمومًا لكنه خطوة ناحية target encoding."
  },
  {
   "id": "L4-07",
   "slide": 10,
   "type": "mcq",
   "stem": "One hot encoding works by:",
   "options": [
    "spreading the distinct values of a categorical column into multiple flag columns holding 0 or 1",
    "assigning one integer per category",
    "removing one category as a reference",
    "replacing each category with its frequency"
   ],
   "answer": 0,
   "why": "الطريقة الأشهر: كل فئة بتاخد عمود flag خاص بيها، والقيمة 0 أو 1، فبيبقى فيه عمود لكل حالة."
  },
  {
   "id": "L4-08",
   "slide": 11,
   "type": "mcq",
   "stem": "Dummy encoding with a reference cell contrast means:",
   "options": [
    "one category is designated as the reference and the rest are represented by binary dummy variables",
    "every category gets its own column",
    "all categories are dropped",
    "categories are replaced by their rank"
   ],
   "answer": 0,
   "why": "الشريحة بتوصف الـ Reference Cell Contrast: فئة مرجعية بتتشال، والباقي بيتمثل بمتغيّرات ثنائية، فبنقلل عدد الأعمدة."
  },
  {
   "id": "L4-09",
   "slide": 12,
   "type": "mcq",
   "stem": "Frequency encoding replaces each category with:",
   "options": [
    "its relative frequency, a value between 0 and 1",
    "a unique integer",
    "the mean of the target",
    "a binary flag"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنها بتحول مستويات الفئة لقيم بين 0 و1 على أساس التكرار النسبي، وده بيحافظ على معلومة الانتشار."
  },
  {
   "id": "L4-10",
   "slide": 13,
   "type": "mcq",
   "stem": "Target encoding replaces each category with:",
   "options": [
    "the mean of the target variable for that category",
    "the number of rows in that category",
    "a random integer",
    "the standard deviation of the category"
   ],
   "answer": 0,
   "why": "الطريقة دي supervised: بتستبدل كل فئة بمتوسط المتغيّر الهدف للصفوف اللي فيها الفئة دي، زي متوسط الاحتمال في مدينة معينة."
  },
  {
   "id": "L4-11",
   "slide": 13,
   "type": "mcq",
   "stem": "Target encoding is classified in the lecture as:",
   "options": [
    "a supervised encoding method",
    "an unsupervised encoding method",
    "a normalization method",
    "a distance measure"
   ],
   "answer": 0,
   "why": "لأنها بتستخدم الـ target في الحساب، فبتتقسم لـ supervised encoding methods، ومعاها Weight of Evidence."
  },
  {
   "id": "L4-12",
   "slide": 16,
   "type": "mcq",
   "stem": "Weight of Evidence is commonly used in:",
   "options": [
    "credit scoring",
    "image compression",
    "database indexing",
    "text translation"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنها شائعة في تقييم الائتمان، لأنها بتقيس قوة كل فئة في التمييز بين الحالتين."
  },
  {
   "id": "L4-13",
   "slide": 16,
   "type": "mcq",
   "stem": "WOE is defined as:",
   "options": [
    "the natural logarithm of the probability that the target equals 1 divided by the probability that it equals 0",
    "the mean of the target",
    "the frequency of the category",
    "the variance of the predictor"
   ],
   "answer": 0,
   "why": "ده تعريف WOE على الشريحة: لوغاريتم نسبة احتمال الهدف = 1 لاحتمال الهدف = 0، وبيدي وزن لكل فئة."
  },
  {
   "id": "L4-14",
   "slide": 19,
   "type": "mcq",
   "stem": "Which problems does the lecture list for numeric predictors on a continuous scale?",
   "options": [
    "being on vastly different scales and following a skewed distribution",
    "being categorical",
    "being missing",
    "being duplicated"
   ],
   "answer": 0,
   "why": "الشريحة بتعدّد المشاكل: مقاييس مختلفة جدًا، وتوزيع ملتوي، ووجود قيم شاذة، وكلها بتحتاج معالجة قبل الموديل."
  },
  {
   "id": "L4-15",
   "slide": 20,
   "type": "mcq",
   "stem": "Feature creation means:",
   "options": [
    "deriving new features from existing data, using domain knowledge, to give the model more informative inputs",
    "deleting unused columns",
    "encoding categorical variables",
    "normalizing the data"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: بناء خصائص جديدة من الموجودة، بمساعدة معرفة المجال، عشان الموديل يبقى عنده إدخال أوضح."
  },
  {
   "id": "L4-16",
   "slide": 21,
   "type": "mcq",
   "stem": "Mathematical transformations help by:",
   "options": [
    "reducing skewness, normalizing data, improving relationships and handling outliers",
    "deleting rows",
    "increasing the number of classes",
    "replacing the target"
   ],
   "answer": 0,
   "why": "الشريحة بتلخص فايدة التحويلات الرياضية في النقاط دي، والهدف إن الخصيصة تبقى أقرب لشكل الموديل بيفهمه."
  },
  {
   "id": "L4-17",
   "slide": 22,
   "type": "mcq",
   "stem": "Box-Cox transformation is applied to:",
   "options": [
    "individual predictors with a skewed distribution",
    "the target variable only",
    "categorical columns",
    "binary flags"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الالتواء في توزيع الخصيصة بيأذي بعض الموديلات لأن الذيول بتسيطر على الحساب، والـ Box-Cox بتصلح ده."
  },
  {
   "id": "L4-18",
   "slide": 23,
   "type": "mcq",
   "stem": "Why is the logit transformation used for bounded variables?",
   "options": [
    "because standard models can produce predictions outside the valid range for a bounded variable",
    "because it increases the number of rows",
    "because it removes outliers",
    "because it encodes categories"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الموديلات زي الانحدار الخطي ممكن تطلع قيم بره المدى المسموح للمتغيّر المحدود، والـ logit بتحوّله لمدى مفتوح."
  },
  {
   "id": "L4-19",
   "slide": 24,
   "type": "mcq",
   "stem": "Why does the lecture raise measurement units under normalization?",
   "options": [
    "because the unit used can affect the data analysis, for example meters versus inches",
    "because units change the number of rows",
    "because units change the target",
    "because units are always wrong"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن تغيير الوحدة بيغيّر المدى والأثر، فتطبيع القيم بيمنع خاصية من إنها تسيطر على الحساب بسبب وحدتها."
  },
  {
   "id": "L4-20",
   "slide": 25,
   "type": "mcq",
   "stem": "Min-max normalization does what to the original data?",
   "options": [
    "a linear transformation that maps each value into a new range [new_min, new_max]",
    "a logarithmic transformation",
    "a ranking",
    "a removal of the category"
   ],
   "answer": 0,
   "why": "الشريحة بتوصفها كتحويل خطي بيحوّل قيم الخاصية للمدى الجديد اللي نختاره."
  },
  {
   "id": "L4-21",
   "slide": 26,
   "type": "mcq",
   "stem": "Z-score normalization expresses a value in terms of:",
   "options": [
    "how many standard deviations it is from the mean",
    "its rank in the column",
    "its frequency",
    "its minimum and maximum"
   ],
   "answer": 0,
   "why": "الشريحة بتكتب القانون: (القيمة - المتوسط) على الانحراف المعياري، والمثال بيطلع 1.225 لدرجة معينة."
  },
  {
   "id": "L4-22",
   "slide": 26,
   "type": "mcq",
   "stem": "With mean 54,000 and standard deviation 16,000, the value 73,600 normalizes to:",
   "options": [
    "1.225",
    "0.73",
    "2.45",
    "0.45"
   ],
   "answer": 0,
   "why": "الحساب على الشريحة: (73,600 - 54,000) / 16,000 = 1.225، يعني القيمة دي أعلى من المتوسط بـ 1.225 انحراف معياري."
  },
  {
   "id": "L4-23",
   "slide": 27,
   "type": "mcq",
   "stem": "Normalization by decimal scaling:",
   "options": [
    "moves the decimal point of the values, by a number of places that depends on the maximum absolute value",
    "subtracts the mean",
    "divides by the standard deviation",
    "ranks the values"
   ],
   "answer": 0,
   "why": "الشريحة بتوصفها كتحريك للفاصلة العشرية بعدد خانات بيتحدد من أكبر قيمة مطلقة في الخاصية."
  },
  {
   "id": "L4-24",
   "slide": 28,
   "type": "mcq",
   "stem": "Basis expansion creates new features in order to:",
   "options": [
    "model non-linear relationships between the predictors and the response",
    "remove missing values",
    "encode categories",
    "reduce the number of rows"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الـ basis expansion بتولّد خصائص جديدة من الأصلية عشان تلتقط علاقات غير خطية."
  },
  {
   "id": "L4-25",
   "slide": 29,
   "type": "mcq",
   "stem": "Polynomial expansion is a form of:",
   "options": [
    "basis expansion",
    "normalization",
    "encoding",
    "imputation"
   ],
   "answer": 0,
   "why": "الشريحة بتحطها تحت one-to-many transformations مع الـ basis expansion، وبتوضح إن الخصائص المحوّلة بتنمو بشكل غير خطي."
  },
  {
   "id": "L4-26",
   "slide": 30,
   "type": "mcq",
   "stem": "The lecture warns that a higher-degree polynomial is:",
   "options": [
    "highly sensitive to small variations in the data, especially near the boundaries, showing high variance",
    "always more accurate",
    "free of overfitting",
    "independent of the data"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الدرجة العالية حساسة جدًا للتغيرات الصغيرة، خصوصًا عند الأطراف، وده تباين عالي وميل للـ overfitting."
  },
  {
   "id": "L4-27",
   "slide": 8,
   "type": "mcq",
   "stem": "Which of these is listed among the feature encoding techniques?",
   "options": [
    "dropping categories",
    "min-max normalization",
    "decimal scaling",
    "Box-Cox"
   ],
   "answer": 0,
   "why": "الشريحة بتعدّد تقنيات الترميز ومنها إسقاط الفئات، جنب label و one hot و dummy و frequency و target و WOE."
  },
  {
   "id": "L4-28",
   "slide": 9,
   "type": "mcq",
   "stem": "Why does the lecture call label encoding 'generally bad'?",
   "options": [
    "because the integers impose an order and a magnitude that the categories do not have",
    "because it uses too many columns",
    "because it needs the target",
    "because it loses the category names"
   ],
   "answer": 0,
   "why": "الترقيم بيوهم الموديل إن 2 أكبر من 1، وفيه مسافة بينهم، وده مش موجود في الفئات الاسمية، وعلشان كده بيفضّل one hot."
  },
  {
   "id": "L4-29",
   "slide": 10,
   "type": "mcq",
   "stem": "One hot encoding is described as:",
   "options": [
    "one of the most common encoding methods in machine learning",
    "a normalization method",
    "a supervised encoding",
    "a distance measure"
   ],
   "answer": 0,
   "why": "الشريحة بتوصفها كأشهر طرق الترميز، لأنها بتفصل الفئات في أعمدة مستقلة بدون ترتيب وهمي."
  },
  {
   "id": "L4-30",
   "slide": 12,
   "type": "mcq",
   "stem": "Frequency encoding preserves:",
   "options": [
    "information about how common each category is",
    "the order of the categories",
    "the target mean",
    "the missing values"
   ],
   "answer": 0,
   "why": "بما إن القيمة بتبقى التكرار النسبي، الموديل بيعرف إن الفئة دي شائعة أو نادرة، وده اللي بيتحفظ."
  },
  {
   "id": "L4-31",
   "slide": 14,
   "type": "mcq",
   "stem": "In the target encoding example with the car brands, the category is replaced by:",
   "options": [
    "the average of the target variable across the rows of that category",
    "the number of rows of that category",
    "the rank of the brand",
    "a random number"
   ],
   "answer": 0,
   "why": "الشريحة بتوضح إن كل فئة بتتبدل بمتوسط الهدف، ولو الهدف فئوي ممكن نحتاج نعمله value encoding الأول."
  },
  {
   "id": "L4-32",
   "slide": 19,
   "type": "mcq",
   "stem": "A skewed distribution is a problem for a numeric predictor because:",
   "options": [
    "a small proportion of samples stretches the tail and can dominate the calculation",
    "it makes the column categorical",
    "it creates missing values",
    "it duplicates rows"
   ],
   "answer": 0,
   "why": "الشريحة بتحذّر إن نسبة صغيرة من العينات بتمدد الذيل، والذيل ده بيأثر على الحساب أكتر من اللازم."
  },
  {
   "id": "L4-33",
   "slide": 22,
   "type": "mcq",
   "stem": "The Box-Cox transformation is meant to:",
   "options": [
    "reduce the skew of an individual predictor's distribution",
    "encode a categorical variable",
    "impute a missing value",
    "merge two tables"
   ],
   "answer": 0,
   "why": "هدفها تخفيف الالتواء عشان الذيول ما تسيطرش على الحساب، وهي من التحويلات الرياضية للخصائص الفردية."
  },
  {
   "id": "L4-34",
   "slide": 23,
   "type": "mcq",
   "stem": "A bounded variable is one that:",
   "options": [
    "can only take values inside a fixed range",
    "has no upper limit",
    "is always categorical",
    "has missing values"
   ],
   "answer": 0,
   "why": "زي نسبة بين 0 و1 أو تقييم بين حدين، والموديلات الخطية ممكن تطلع قيم بره المدى، وده اللي الـ logit بتمنعه."
  },
  {
   "id": "L4-35",
   "slide": 25,
   "type": "mcq",
   "stem": "Min-max normalization maps a value into:",
   "options": [
    "a chosen new range [new_min_A, new_max_A]",
    "the interval [0, 1] only",
    "the set of ranks",
    "the mean and standard deviation"
   ],
   "answer": 0,
   "why": "التحويل خطي لمدى جديد نحدده إحنا، وأشهر استخدام ليه هو [0,1]، بس القانون بيسمح بأي مدى."
  },
  {
   "id": "L4-36",
   "slide": 27,
   "type": "mcq",
   "stem": "In decimal scaling, the divisor is:",
   "options": [
    "a power of ten chosen from the maximum absolute value",
    "the mean of the attribute",
    "the standard deviation",
    "the number of rows"
   ],
   "answer": 0,
   "why": "الشريحة بتكتب v' = v / 10^j، و j بيتحدد بأكبر قيمة مطلقة عشان كل القيم تبقى في مدى صغير."
  },
  {
   "id": "L4-37",
   "slide": 28,
   "type": "mcq",
   "stem": "Basis expansion belongs to which family of transformations?",
   "options": [
    "one-to-many transformations",
    "one-to-one transformations",
    "encoding methods",
    "imputation methods"
   ],
   "answer": 0,
   "why": "الشريحة بتسميها one-to-many لأن خصيصة واحدة بتتحول لعدة خصائص، زي X و X^2 و X^3."
  },
  {
   "id": "L4-38",
   "slide": 5,
   "type": "mcq",
   "stem": "When two vectors are orthogonal there is:",
   "options": [
    "no projection of one vector onto the other",
    "a full projection of one onto the other",
    "a negative projection",
    "a unit projection"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الزاوية 90 درجة، ومنها مفيش إسقاط لأي متجه على التاني، وده معنى عدم التداخل."
  },
  {
   "id": "L4-39",
   "slide": 6,
   "type": "mcq",
   "stem": "Why does orthogonality help a model?",
   "options": [
    "because each orthogonal feature adds information the others do not carry",
    "because it reduces the number of rows",
    "because it removes outliers",
    "because it encodes categories"
   ],
   "answer": 0,
   "why": "الاستقلال الخطي معناه مفيش معلومة مكررة، فكل خصيصة بتضيف حاجة جديدة، وده بيحسّن الاستقرار."
  },
  {
   "id": "L4-40",
   "slide": 20,
   "type": "mcq",
   "stem": "Domain knowledge matters in feature creation because:",
   "options": [
    "it guides which derived features will be meaningful for the model",
    "it replaces the data",
    "it removes the need for encoding",
    "it guarantees no overfitting"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن بناء الخصائص بيستخدم معرفة المجال عشان يطلع خصائص ليها معنى، مش أي تحويل عشوائي."
  },
  {
   "id": "L4-41",
   "slide": 3,
   "type": "tf",
   "stem": "Overfitting means the model performs badly on the training data and badly on new data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: الموديل بيبقى ممتاز على التدريب وبيفشل على الجديد، وده الفرق بينه وبين underfitting."
  },
  {
   "id": "L4-42",
   "slide": 5,
   "type": "tf",
   "stem": "Two vectors are orthogonal when they meet at a 90-degree angle.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تعريف الشريحة، ومعاه إن مفيش إسقاط لأي واحد منهم على التاني."
  },
  {
   "id": "L4-43",
   "slide": 6,
   "type": "tf",
   "stem": "Orthogonal features are linearly independent and do not share redundant information.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده سبب اعتبارها صفة مرغوبة في هندسة الخصائص، لأن كل خصيصة بتضيف معلومة جديدة."
  },
  {
   "id": "L4-44",
   "slide": 8,
   "type": "tf",
   "stem": "Feature encoding converts categorical variables into numerical representations.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تعريف الشريحة، والمثال تحويل أسماء المدن لقيم رقمية."
  },
  {
   "id": "L4-45",
   "slide": 9,
   "type": "tf",
   "stem": "Label encoding is described as generally good because the integers carry a real order.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتقول إنه generally bad، لأن الأرقام بتوهم الموديل بترتيب ومسافة مش موجودين في الفئات."
  },
  {
   "id": "L4-46",
   "slide": 10,
   "type": "tf",
   "stem": "One hot encoding spreads the distinct values into multiple flag columns with 0 or 1.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده وصفها على الشريحة، وهي من أشهر طرق الترميز في تعلم الآلة."
  },
  {
   "id": "L4-47",
   "slide": 11,
   "type": "tf",
   "stem": "Dummy encoding with a reference cell contrast keeps every category as its own column.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: فئة واحدة بتتعين كمرجع، والباقي بيتمثل بمتغيّرات ثنائية، فعدد الأعمدة بيقل بواحد."
  },
  {
   "id": "L4-48",
   "slide": 12,
   "type": "tf",
   "stem": "Frequency encoding maps categories to their relative frequency, a value between 0 and 1.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، والميزة إنه بيحفظ معلومة شيوع الفئة."
  },
  {
   "id": "L4-49",
   "slide": 13,
   "type": "tf",
   "stem": "Target encoding replaces each category with the mean of the target for that category.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تعريفها، وهي supervised لأنها بتستخدم الـ target في الحساب."
  },
  {
   "id": "L4-50",
   "slide": 16,
   "type": "tf",
   "stem": "Weight of Evidence is the natural logarithm of the probability that the target equals 1 divided by the probability that it equals 0.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تعريف WOE على الشريحة، وبيستخدم بكثرة في تقييم الائتمان."
  },
  {
   "id": "L4-51",
   "slide": 19,
   "type": "tf",
   "stem": "Continuous numeric predictors can suffer from being on vastly different scales and from skew.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "من المشاكل اللي عدّدتها الشريحة، ومعاها وجود قيم شاذة، وكلها بتحتاج تحويل أو تطبيع."
  },
  {
   "id": "L4-52",
   "slide": 21,
   "type": "tf",
   "stem": "Mathematical transformations can reduce skewness and handle outliers.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "دي فوايد التحويلات المذكورة على الشريحة، ومعاها التطبيع وتحسين العلاقات."
  },
  {
   "id": "L4-53",
   "slide": 23,
   "type": "tf",
   "stem": "The logit transformation is used because linear models can predict values outside the valid range of a bounded variable.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده السبب المكتوب على الشريحة، والـ logit بتحوّل المتغيّر المحدود لمدى مفتوح."
  },
  {
   "id": "L4-54",
   "slide": 25,
   "type": "tf",
   "stem": "Min-max normalization is a linear transformation of the original data.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتوصفها كتحويل خطي بيحوّل القيم للمدى الجديد."
  },
  {
   "id": "L4-55",
   "slide": 26,
   "type": "tf",
   "stem": "Z-score normalization divides by the standard deviation after subtracting the mean.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده قانونها على الشريحة، والمثال بيطلع 1.225."
  },
  {
   "id": "L4-56",
   "slide": 27,
   "type": "tf",
   "stem": "Decimal scaling divides by a power of ten chosen from the maximum absolute value.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، والهدف إن القيم كلها تبقى في مدى صغير."
  },
  {
   "id": "L4-57",
   "slide": 28,
   "type": "tf",
   "stem": "Basis expansion is used to model linear relationships only.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: الـ basis expansion موجودة أصلًا عشان تلتقط العلاقات غير الخطية بين الخصائص والاستجابة."
  },
  {
   "id": "L4-58",
   "slide": 30,
   "type": "tf",
   "stem": "A high-degree polynomial is highly sensitive to small variations in the data and shows high variance.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تحذير الشريحة، خصوصًا عند الأطراف، وده اللي بيخلي الدرجات العالية خطر."
  },
  {
   "id": "L4-59",
   "slide": 14,
   "type": "tf",
   "stem": "Target encoding may require value encoding of the target variable first.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول كده، لأن الحساب محتاج الهدف يبقى رقمي عشان نطلع المتوسط."
  },
  {
   "id": "L4-60",
   "slide": 24,
   "type": "tf",
   "stem": "Changing measurement units, such as meters to inches, can affect the data analysis.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده اللي بتقوله الشريحة، وعلشان كده بنعمل normalization قبل ما ندخل الموديل."
  }
 ]
};

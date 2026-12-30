window.REVISION_BANK = {
 "lec": 7,
 "title": "Supervised Learning II: Classification",
 "questions": [
  {
   "id": "L7-01",
   "slide": 2,
   "type": "mcq",
   "stem": "KNN classifies a new, unseen instance based on:",
   "options": [
    "the mean of the whole dataset",
    "the classes of its nearest neighbouring instances in the training dataset",
    "a decision boundary learned in advance",
    "a set of rules written by an expert"
   ],
   "answer": 1,
   "why": "الشريحة بتعرّفه كخوارزمية supervised بتصنّف الحالة الجديدة على أساس فئات أقرب الجيران في بيانات التدريب."
  },
  {
   "id": "L7-02",
   "slide": 3,
   "type": "mcq",
   "stem": "The first step of the KNN algorithm is to:",
   "options": [
    "build a decision tree",
    "compute the mean of the target",
    "normalize the target",
    "store the labelled training instances"
   ],
   "answer": 3,
   "why": "الخطوات على الشريحة: تخزين الأمثلة المتسمّية، استقبال الحالة الجديدة، حساب المسافة لكل مثال، اختيار أقرب k، والتصويت."
  },
  {
   "id": "L7-03",
   "slide": 3,
   "type": "mcq",
   "stem": "After computing the distance from every training instance, KNN:",
   "options": [
    "splits the data into bins",
    "identifies the k nearest neighbours and lets them vote",
    "fits a line through the data",
    "removes the farthest instances from the dataset"
   ],
   "answer": 1,
   "why": "الفكرة إن الجيران الأقرب هما اللي بيحددوا الفئة، فبنختارهم وبعدين بناخد تصويتهم."
  },
  {
   "id": "L7-04",
   "slide": 4,
   "type": "mcq",
   "stem": "In the university example, the two features used for each student are:",
   "options": [
    "height and weight",
    "income and age",
    "number of hours studied and attendance",
    "price and tax"
   ],
   "answer": 2,
   "why": "الشريحة بتقول إن كل طالب بيتمثل بخصيصتين، والهدف تصنيفه لـ Pass أو Fail."
  },
  {
   "id": "L7-05",
   "slide": 5,
   "type": "mcq",
   "stem": "In the KNN example, the distance used to compare students is:",
   "options": [
    "Hamming distance",
    "cosine similarity",
    "Manhattan distance",
    "Euclidean distance"
   ],
   "answer": 3,
   "why": "الشريحة بتقول suppose we use Euclidean distance، وبعدها بتعرض جدول المسافات والـ class الفعلي."
  },
  {
   "id": "L7-06",
   "slide": 6,
   "type": "mcq",
   "stem": "The performance and geometric behaviour of KNN depend heavily on:",
   "options": [
    "the chosen distance metric",
    "the number of rows only",
    "the programming language",
    "the number of classes only"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن اختيار مقياس المسافة قرار حرج، لأنه هو اللي بيحدد مين الجيران الأقرب."
  },
  {
   "id": "L7-07",
   "slide": 7,
   "type": "mcq",
   "stem": "The hyperparameter K represents:",
   "options": [
    "the number of nearest neighbours considered when classifying a new instance",
    "the number of training rows",
    "the number of features",
    "the number of classes"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: k هو عدد الجيران اللي بنبص لهم، واختياره من أهم قرارات KNN."
  },
  {
   "id": "L7-08",
   "slide": 7,
   "type": "mcq",
   "stem": "Choosing K is described as:",
   "options": [
    "fixed at 3 by definition",
    "one of the most important decisions in KNN, a bias-variance trade-off",
    "decided by the database",
    "irrelevant to the result"
   ],
   "answer": 1,
   "why": "الشريحة بتعنونها bias-variance trade-off: k صغير بيبقى حساس للضوضاء، وكبير بيبقى أكثر ثباتًا لكن أقل حساسية للتفاصيل."
  },
  {
   "id": "L7-09",
   "slide": 8,
   "type": "mcq",
   "stem": "Which of these is listed as an advantage of KNN?",
   "options": [
    "small storage requirement",
    "simple, intuitive and easy to implement, with no explicit model-building process",
    "handles high dimensions perfectly",
    "fast prediction on large datasets"
   ],
   "answer": 1,
   "why": "المزايا على الشريحة: بسيط وبديهي وسهل التنفيذ، ومفيش عملية بناء موديل صريحة."
  },
  {
   "id": "L7-10",
   "slide": 8,
   "type": "mcq",
   "stem": "Which of these is listed as a disadvantage of KNN?",
   "options": [
    "it requires a kernel function",
    "prediction can be computationally expensive and the whole training set must be stored",
    "it needs a decision tree",
    "it cannot handle classification"
   ],
   "answer": 1,
   "why": "العيوب: التنبؤ مكلّف حسابيًا، ولازم نخزن بيانات التدريب كلها، وده بيكبر مع حجم الداتا."
  },
  {
   "id": "L7-11",
   "slide": 9,
   "type": "mcq",
   "stem": "KNN relies on the assumption that:",
   "options": [
    "nearby instances are meaningful",
    "classes are always balanced",
    "features are categorical",
    "the data is linearly separable"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الخوارزمية كلها قايمة على إن القريب معناه متشابه، وده اللي بيتكسر في الأبعاد العالية."
  },
  {
   "id": "L7-12",
   "slide": 9,
   "type": "mcq",
   "stem": "The curse of dimensionality hurts KNN because in high dimensions:",
   "options": [
    "the dataset becomes smaller",
    "the distance becomes zero",
    "the classes disappear",
    "the concept of proximity becomes less informative"
   ],
   "answer": 3,
   "why": "لما الأبعاد تزيد المسافات بتتقارب والقرب بيفقد معناه، فالخوارزمية اللي أساسها المسافة بتضعف."
  },
  {
   "id": "L7-13",
   "slide": 10,
   "type": "mcq",
   "stem": "Feature normalization matters in KNN because:",
   "options": [
    "it removes outliers",
    "it encodes categories",
    "it reduces the number of rows",
    "distance calculations are directly affected by the magnitude of feature values"
   ],
   "answer": 3,
   "why": "خصيصة بمقياس كبير بتسيطر على المسافة، فتطبيع الخصائص بيخلي كل خصيصة تشارك بعدل."
  },
  {
   "id": "L7-14",
   "slide": 11,
   "type": "mcq",
   "stem": "Distance-weighted KNN differs from plain KNN because:",
   "options": [
    "it removes the neighbours",
    "closer neighbours get more influence than farther ones",
    "the farthest neighbour decides",
    "all neighbours get exactly one vote"
   ],
   "answer": 1,
   "why": "الشريحة بتقول إن KNN العادي بيدي كل الجيران نفس الصوت، أما الموزون فبيدي القريب وزن أكبر."
  },
  {
   "id": "L7-15",
   "slide": 12,
   "type": "mcq",
   "stem": "SVM is described as:",
   "options": [
    "a supervised learning algorithm used for classification and regression",
    "a data cleaning tool",
    "a feature encoding method",
    "an unsupervised clustering method"
   ],
   "answer": 0,
   "why": "الشريحة بتعرّفه كخوارزمية supervised قوية للتصنيف، ومعاها regression في صورة SVR."
  },
  {
   "id": "L7-16",
   "slide": 13,
   "type": "mcq",
   "stem": "Given labelled data, there are infinitely many separating hyperplanes; SVM picks:",
   "options": [
    "a random one",
    "the first one it finds",
    "the one with the largest slope",
    "the one that is farthest from the closest points of each class"
   ],
   "answer": 3,
   "why": "ده مبدأ SVM على الشريحة: مش أي حد فاصل، لكن الحد اللي عنده أكبر هامش من أقرب نقاط كل فئة."
  },
  {
   "id": "L7-17",
   "slide": 14,
   "type": "mcq",
   "stem": "A hyperplane is:",
   "options": [
    "a distance metric",
    "a cluster centre",
    "the decision boundary that separates the classes",
    "a class label"
   ],
   "answer": 2,
   "why": "التعريف على الشريحة، وبيتمثل رياضيًا بمعادلة فيها أوزان المتغيّرات."
  },
  {
   "id": "L7-18",
   "slide": 15,
   "type": "mcq",
   "stem": "SVM classifies a new observation using:",
   "options": [
    "the sign of the decision function",
    "the mean of the class",
    "the number of support vectors",
    "the Euclidean distance only"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن قاعدة التصنيف بتعتمد على إشارة الدالة: إشارة موجبة فئة +1، وسالبة الفئة التانية."
  },
  {
   "id": "L7-19",
   "slide": 16,
   "type": "mcq",
   "stem": "The maximum-margin principle says SVM searches for the hyperplane that:",
   "options": [
    "maximizes the distance (margin) between the decision boundary and the closest points",
    "touches every point",
    "minimizes the number of support vectors",
    "passes through the origin"
   ],
   "answer": 0,
   "why": "الشريحة بتسميها أهم فكرة في SVM: مش أي حد فاصل، لكن الحد اللي بيبعد عن أقرب نقاط الفئتين بأكبر مسافة."
  },
  {
   "id": "L7-20",
   "slide": 18,
   "type": "mcq",
   "stem": "Why is SVM effective on high-dimensional data?",
   "options": [
    "because it removes the extra dimensions",
    "because it uses KNN inside",
    "because it ignores the data",
    "the complexity of the trained classifier depends on the number of support vectors, not on the dimensionality"
   ],
   "answer": 3,
   "why": "الشريحة بتقول إن تعقيد المصنّف بيتحدد بعدد الـ support vectors، مش بعدد الأبعاد، وده اللي بيخليه يشتغل كويس في الأبعاد العالية."
  },
  {
   "id": "L7-21",
   "slide": 19,
   "type": "mcq",
   "stem": "When classes are non-linearly separable in the original space, for example concentric circles, the fix is to:",
   "options": [
    "use fewer features",
    "remove the smaller class",
    "increase K",
    "map the data into a higher-dimensional space where it is linearly separable"
   ],
   "answer": 3,
   "why": "الشريحة بتقول إن الحدود الخطية بتفشل في الحالة دي، فالحل رفع الداتا لمساحة أعلى فيها الفصل ممكن."
  },
  {
   "id": "L7-22",
   "slide": 20,
   "type": "mcq",
   "stem": "A kernel function lets SVM do the transformation:",
   "options": [
    "by deleting the old features first",
    "mathematically, without explicitly creating all the new features",
    "by storing every new dimension",
    "only after normalizing the labels"
   ],
   "answer": 1,
   "why": "ده اللي بيميز الـ kernel: بيحسب في المساحة الأصلية من غير ما يبني الإحداثيات العالية صراحة."
  },
  {
   "id": "L7-23",
   "slide": 20,
   "type": "mcq",
   "stem": "The kernel is described as:",
   "options": [
    "the Euclidean distance in the original space",
    "the number of support vectors",
    "the dot product in feature space, computed without going to feature space",
    "the margin width"
   ],
   "answer": 2,
   "why": "الشريحة بتكتب K(xi,xj) = φ(xi)·φ(xj) وبتسميها dot product في مساحة الخصائص من غير ما ندخلها."
  },
  {
   "id": "L7-24",
   "slide": 22,
   "type": "mcq",
   "stem": "The original SVM formulation is:",
   "options": [
    "a regression-only method",
    "a clustering algorithm",
    "a binary classifier that can be extended to multiclass classification",
    "a multiclass classifier from the start"
   ],
   "answer": 2,
   "why": "الشريحة بتقول إن الصيغة الأصلية ثنائية، لكنها بتتوسّع لتصنيف أكتر من فئتين، زي تصنيف الأخبار."
  },
  {
   "id": "L7-25",
   "slide": 23,
   "type": "mcq",
   "stem": "Feature scaling matters in SVM because:",
   "options": [
    "it changes the class labels",
    "it removes support vectors",
    "a feature with a much larger scale can dominate the expression",
    "it makes the data linear"
   ],
   "answer": 2,
   "why": "الشريحة بتضرب مثال العمر من 18 لـ 60 والدخل اللي بمقياس أكبر بكتير، والمقياس الكبير بيطغى على حساب المسافة."
  },
  {
   "id": "L7-26",
   "slide": 24,
   "type": "mcq",
   "stem": "In the comparison between KNN and SVM, KNN classification depends on:",
   "options": [
    "the number of classes",
    "a learned decision boundary determined by support vectors",
    "the neighbouring observations around the new point",
    "a kernel matrix only"
   ],
   "answer": 2,
   "why": "الشريحة بتقابل الاتنين: KNN بيسأل على الجيران حوالي النقطة الجديدة، وSVM على الحد اللي اتعلمه من الـ support vectors."
  },
  {
   "id": "L7-27",
   "slide": 25,
   "type": "mcq",
   "stem": "Which of these is listed as a limitation of SVM?",
   "options": [
    "it cannot be used for classification at all",
    "training can be computationally expensive on large datasets",
    "it fails in high-dimensional spaces",
    "it cannot handle non-linear classification"
   ],
   "answer": 1,
   "why": "الشريحة بتعدّد المزايا والعيوب، والتدريب على داتا كبيرة مكلّف، ومحتاج اختيار kernel وبارامترات بعناية."
  },
  {
   "id": "L7-28",
   "slide": 26,
   "type": "mcq",
   "stem": "Model evaluation is:",
   "options": [
    "a distance metric",
    "a way of training the model",
    "a feature selection step",
    "a method of assessing the correctness of models on test data"
   ],
   "answer": 3,
   "why": "التعريف على الشريحة، وبيشترط إن بيانات الاختبار تكون نقاط ما شافهاش الموديل قبل كده."
  },
  {
   "id": "L7-29",
   "slide": 26,
   "type": "mcq",
   "stem": "Choosing the right evaluation metric:",
   "options": [
    "is the same for every problem",
    "is crucial and often depends on the problem being solved",
    "is decided by the dataset size only",
    "does not affect the conclusion"
   ],
   "answer": 1,
   "why": "الشريحة بتقول إن الموديلات بتتقاس بمقاييس كتير، لكن اختيار المقياس الصح بيعتمد على طبيعة المشكلة."
  },
  {
   "id": "L7-30",
   "slide": 27,
   "type": "mcq",
   "stem": "A confusion matrix demonstrates:",
   "options": [
    "the number of test cases correctly and incorrectly classified",
    "the number of features",
    "the value of K",
    "the size of the margin"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: مصفوفة بتوضح الصح والغلط في التصنيف، ومنها بتطلع المقاييس."
  },
  {
   "id": "L7-31",
   "slide": 30,
   "type": "mcq",
   "stem": "Precision asks:",
   "options": [
    "how many rows the model stored",
    "how wide the margin is",
    "of all patients who actually have the disease, how many were found",
    "of all patients predicted to have the disease, how many actually have it"
   ],
   "answer": 3,
   "why": "الشريحة بتسميها Exactness: نسبة اللي اتقال عليه إيجابي وكان إيجابي فعلًا."
  },
  {
   "id": "L7-32",
   "slide": 30,
   "type": "mcq",
   "stem": "Recall asks:",
   "options": [
    "of all patients who actually have the disease, how many the model identified correctly",
    "the total accuracy",
    "how many negatives were predicted",
    "of all positive predictions, how many were right"
   ],
   "answer": 0,
   "why": "الشريحة بتسميها Completeness: القدرة على لقاء كل الحالات الإيجابية الحقيقية."
  },
  {
   "id": "L7-33",
   "slide": 31,
   "type": "mcq",
   "stem": "Accuracy in the classifier metrics is computed as:",
   "options": [
    "(TP + FP) / All",
    "TP / P",
    "(TP + TN) / All",
    "TN / N"
   ],
   "answer": 2,
   "why": "الشريحة بتكتب المعادلة صريحة: نسبة tuples الاختبار اللي اتصنفت صح."
  },
  {
   "id": "L7-34",
   "slide": 31,
   "type": "mcq",
   "stem": "The error rate equals:",
   "options": [
    "accuracy divided by two",
    "TN / N",
    "1 minus accuracy, which is (FP + FN) / All",
    "TP / P"
   ],
   "answer": 2,
   "why": "الشريحة بتكتب الاتنين: error rate = 1 – accuracy، وهي نفسها (FP+FN)/All."
  },
  {
   "id": "L7-35",
   "slide": 31,
   "type": "mcq",
   "stem": "The F measure (F1 score) is:",
   "options": [
    "the harmonic mean of precision and recall",
    "accuracy minus error rate",
    "the arithmetic mean of precision and recall",
    "the product of precision and recall"
   ],
   "answer": 0,
   "why": "الشريحة بتعرّفه كـ harmonic mean للـ precision والـ recall، يعني بيوازن بينهم في رقم واحد."
  },
  {
   "id": "L7-36",
   "slide": 32,
   "type": "mcq",
   "stem": "The class imbalance problem appears when:",
   "options": [
    "the margin is too wide",
    "the dataset has too many features",
    "one class is rare, such as fraud or HIV-positive cases",
    "K is too large"
   ],
   "answer": 2,
   "why": "الشريحة بتقول إن فيه فئة نادرة والأغلبية من الفئة السالبة، وده اللي بيخلي الدقة مضللة."
  },
  {
   "id": "L7-37",
   "slide": 32,
   "type": "mcq",
   "stem": "Sensitivity is:",
   "options": [
    "(TP + TN) / All",
    "the true negative recognition rate, TN / N",
    "TP / (TP + FP)",
    "the true positive recognition rate, TP / P"
   ],
   "answer": 3,
   "why": "الشريحة بتكتب Sensitivity = TP/P، وبتحط السؤال بصيغة: من كل المرضى اللي عندهم المرض فعلًا، كام واحد اتحدد صح."
  },
  {
   "id": "L7-38",
   "slide": 32,
   "type": "mcq",
   "stem": "Specificity is:",
   "options": [
    "the error rate",
    "the true negative recognition rate, TN / N",
    "the true positive rate",
    "precision"
   ],
   "answer": 1,
   "why": "الشريحة بتكتب Specificity = TN/N، يعني من كل اللي مش عندهم المرض، كام واحد اتحدد كسليم صح."
  },
  {
   "id": "L7-39",
   "slide": 33,
   "type": "mcq",
   "stem": "The accuracy paradox describes a case where accuracy rises from 98% to 98.5%:",
   "options": [
    "while the model has actually stopped working",
    "because K was reduced",
    "because the dataset got smaller",
    "because precision equals recall"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الرقم اتحسن لكن الموديل بطل يشتغل، فالتقييم بالدقة لوحدها مضلل."
  },
  {
   "id": "L7-40",
   "slide": 34,
   "type": "mcq",
   "stem": "The Cumulative Accuracy Profile (CAP) is used to:",
   "options": [
    "choose K",
    "train the model",
    "visualize the discriminative power of a model",
    "normalize the features"
   ],
   "answer": 2,
   "why": "الشريحة بتقول إنه بيرسم عدد النتائج الإيجابية التراكمي على المحور الرأسي مقابل العدد التراكمي لبارامتر التصنيف على الأفقي."
  },
  {
   "id": "L7-41",
   "slide": 2,
   "type": "tf",
   "stem": "KNN is a supervised learning algorithm.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتوصفه صريح كـ supervised، وبيصنّف الحالة الجديدة من فئات الجيران."
  },
  {
   "id": "L7-42",
   "slide": 3,
   "type": "tf",
   "stem": "Storing the labelled training instances is the first step of the KNN algorithm.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الخطوة الأولى على الشريحة هي تخزين أزواج (xi, yi)، وبعدها استقبال النقطة الجديدة وحساب المسافات."
  },
  {
   "id": "L7-43",
   "slide": 5,
   "type": "tf",
   "stem": "The KNN example calculates distances with Euclidean distance.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول suppose we use Euclidean distance، وبعدها بتعرض جدول المسافات مع الفئة الفعلية."
  },
  {
   "id": "L7-44",
   "slide": 6,
   "type": "tf",
   "stem": "The choice of distance metric has little effect on how KNN behaves.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتعنونها Critical Choice: الأداء والسلوك الهندسي للخوارزمية بيعتمدوا بشكل كبير على مقياس المسافة."
  },
  {
   "id": "L7-45",
   "slide": 7,
   "type": "tf",
   "stem": "K is a hyperparameter representing the number of nearest neighbours considered.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تعريفها على الشريحة، واختيارها من أهم قرارات KNN."
  },
  {
   "id": "L7-46",
   "slide": 8,
   "type": "tf",
   "stem": "Prediction with KNN is cheap on large datasets.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: التنبؤ ممكن يكون مكلّف حسابيًا، ولازم تخزين بيانات التدريب كلها."
  },
  {
   "id": "L7-47",
   "slide": 9,
   "type": "tf",
   "stem": "As the number of dimensions increases, the concept of proximity becomes less informative.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، وهو سبب مشكلة curse of dimensionality في KNN."
  },
  {
   "id": "L7-48",
   "slide": 10,
   "type": "tf",
   "stem": "Feature scaling matters in KNN because distance calculations are directly affected by the magnitude of feature values.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، وعلشان كده لازم الخصائص تتطبع قبل حساب المسافات."
  },
  {
   "id": "L7-49",
   "slide": 11,
   "type": "tf",
   "stem": "Distance-weighted KNN gives every neighbour exactly one vote, just like plain KNN.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الوزن بيخلي القريب تأثيره أكبر، بدل الصوت الواحد المتساوي لكل جار."
  },
  {
   "id": "L7-50",
   "slide": 12,
   "type": "tf",
   "stem": "SVM can handle regression as well as classification, through SVR.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنه للتصنيف والانحدار عن طريق SVR."
  },
  {
   "id": "L7-51",
   "slide": 13,
   "type": "tf",
   "stem": "SVM picks the separating hyperplane that is farthest from the closest points of each class.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده اللي بيفرّقه عن أي حد فاصل تاني، ومنه جاي اسم maximum margin."
  },
  {
   "id": "L7-52",
   "slide": 16,
   "type": "tf",
   "stem": "The maximum-margin principle is described as the most important concept in SVM.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتكتبها صريح: This is the most important concept in SVM."
  },
  {
   "id": "L7-53",
   "slide": 18,
   "type": "tf",
   "stem": "Support vectors are the training examples that lie closest to the decision boundary.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتسميهم الأمثلة الحرجة، وهم أقرب النقاط للحد الفاصل."
  },
  {
   "id": "L7-54",
   "slide": 18,
   "type": "tf",
   "stem": "If all training examples other than the support vectors are removed and training is repeated, the same separating hyperplane is found.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، وهو اللي بيخلي عدد الـ support vectors هو اللي بيحدد تعقيد المصنّف."
  },
  {
   "id": "L7-55",
   "slide": 20,
   "type": "tf",
   "stem": "The kernel trick computes dot products in a high-dimensional space without explicitly going to that space.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتوصف الـ kernel كـ dot product في مساحة الخصائص بيتحسب من غير دخولها."
  },
  {
   "id": "L7-56",
   "slide": 24,
   "type": "tf",
   "stem": "In SVM, classification depends on the neighbouring observations around the new point.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "ده وصف KNN. SVM بيعتمد على الحد الفاصل اللي اتعلمه من الـ support vectors."
  },
  {
   "id": "L7-57",
   "slide": 26,
   "type": "tf",
   "stem": "Test data consists of data points the model has not seen before.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده شرط التقييم على الشريحة، وإلا القياس بيبقى على داتا الموديل شافها."
  },
  {
   "id": "L7-58",
   "slide": 31,
   "type": "tf",
   "stem": "The F measure is the arithmetic mean of precision and recall.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتقول harmonic mean، مش المتوسط الحسابي، وده اللي بيخلي الرقم يتأثر بالقيمة الأضعف."
  },
  {
   "id": "L7-59",
   "slide": 32,
   "type": "tf",
   "stem": "Specificity is the true negative recognition rate, TN / N.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، ومعاها المثال: من كل اللي مش عندهم المرض، كام واحد اتصنف سليم صح."
  },
  {
   "id": "L7-60",
   "slide": 34,
   "type": "tf",
   "stem": "CAP is used to visualize the discriminative power of a model.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول كده صريح، وبترسم النتائج الإيجابية التراكمية مقابل بارامتر التصنيف التراكمي."
  }
 ]
};

window.REVISION_BANK = {
 "lec": 6,
 "title": "Supervised Learning: Classification",
 "questions": [
  {
   "id": "L6-01",
   "slide": 2,
   "type": "mcq",
   "stem": "The General View slide splits machine learning algorithms by one question:",
   "options": [
    "whether the target labels are known or not",
    "whether the data is numeric",
    "whether the algorithm is fast",
    "whether the model is linear"
   ],
   "answer": 0,
   "why": "الشريحة بتقسم الخوارزميات لـ supervised لو الـ target labels معروفة، و unsupervised لو مش معروفة، وده الفرق الوحيد اللي بتقيسه."
  },
  {
   "id": "L6-02",
   "slide": 24,
   "type": "mcq",
   "stem": "Step 3 of the ID3 walkthrough says to:",
   "options": [
    "choose the attribute with the largest information gain as the decision node and divide the dataset by its branches",
    "choose the attribute with the smallest gain and keep it for later",
    "average the gains of all attributes",
    "stop when the dataset is empty"
   ],
   "answer": 0,
   "why": "الشريحة بتقول اختار الخاصية بأكبر information gain وخليها decision node، وبعدها اقسم الداتا على فروعها."
  },
  {
   "id": "L6-03",
   "slide": 2,
   "type": "mcq",
   "stem": "Customer segmentation and market basket analysis are given as examples of:",
   "options": [
    "clustering and association, under unsupervised learning",
    "classification and regression",
    "encoding and normalization",
    "filter and wrapper selection"
   ],
   "answer": 0,
   "why": "الشريحة بتحط clustering و association تحت الـ unsupervised، وأمثلتها تقسيم العملاء وتحليل سلة السوق."
  },
  {
   "id": "L6-04",
   "slide": 4,
   "type": "mcq",
   "stem": "The key difference between supervised and unsupervised learning on the comparison slide is:",
   "options": [
    "whether the input data is labelled",
    "the number of rows",
    "the programming language",
    "the size of the model"
   ],
   "answer": 0,
   "why": "الجدول بيقارن: supervised داتا متسمّية وبتستخدم للتنبؤ، unsupervised داتا غير متسمّية وبتستخدم للتحليل."
  },
  {
   "id": "L6-05",
   "slide": 4,
   "type": "mcq",
   "stem": "In unsupervised learning, the number of classes is:",
   "options": [
    "unknown",
    "known in advance",
    "always two",
    "always equal to the number of rows"
   ],
   "answer": 0,
   "why": "من صفوف المقارنة: supervised عنده عدد فئات معروف، و unsupervised العدد مجهول، وده اللي بيخلي التجميع مفتوح."
  },
  {
   "id": "L6-06",
   "slide": 6,
   "type": "mcq",
   "stem": "In classification the output variable is categorical, meaning:",
   "options": [
    "the target is one of two or more classes",
    "the target is a real number",
    "the target is always missing",
    "the target is a probability only"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الـ target في التصنيف واحد من فئتين أو أكتر، زي spam أو مش spam، وده اللي بيفرقه عن الـ regression."
  },
  {
   "id": "L6-07",
   "slide": 6,
   "type": "mcq",
   "stem": "Predicting the value of a house or a student's mark is given as an example of:",
   "options": [
    "regression",
    "classification",
    "clustering",
    "association"
   ],
   "answer": 0,
   "why": "القيم دي continuous، فبتقع تحت الـ regression، ومعاها خوارزميات زي linear و polynomial regression."
  },
  {
   "id": "L6-08",
   "slide": 7,
   "type": "mcq",
   "stem": "In the classification definition, a record is characterised by a tuple (x, y) where:",
   "options": [
    "x is the attribute set and y is the class label",
    "x is the class label and y is the attribute set",
    "x is the row id and y is the column",
    "both are class labels"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: x هي مجموعة الخصائص، و y هي الـ class label اللي عايزين نتوقعها."
  },
  {
   "id": "L6-09",
   "slide": 7,
   "type": "mcq",
   "stem": "Which set of names refers to the attribute set x?",
   "options": [
    "attribute, predictor, independent variable, input",
    "class, response, target, output",
    "label, class, dependent variable",
    "mean, median, mode"
   ],
   "answer": 0,
   "why": "الشريحة بتجمع الأسماء دي تحت x، والـ y ليها أسماء تانية: class، response، dependent variable، target، output."
  },
  {
   "id": "L6-10",
   "slide": 7,
   "type": "mcq",
   "stem": "The task of classification, as stated on the slide, is to:",
   "options": [
    "learn a model that maps each attribute set x into one of the predefined class labels y",
    "find frequent itemsets",
    "reduce the number of dimensions",
    "cluster the records"
   ],
   "answer": 0,
   "why": "ده نص المهمة على الشريحة: موديل بياخد أي x ويحطه في فئة من الفئات المعرفة مقدمًا."
  },
  {
   "id": "L6-11",
   "slide": 10,
   "type": "mcq",
   "stem": "Model construction, the first step of the two-step process, uses:",
   "options": [
    "the training set, where each tuple belongs to a predefined class",
    "the test set only",
    "unlabelled data",
    "the outliers"
   ],
   "answer": 0,
   "why": "البناء بيستخدم الـ training set، وكل tuple فيه تابع لفئة محددة بالـ class label، وده اللي بيتعلم منه."
  },
  {
   "id": "L6-12",
   "slide": 10,
   "type": "mcq",
   "stem": "A classification model can be represented as:",
   "options": [
    "classification rules, decision trees, or mathematical formulae",
    "only a decision tree",
    "only a neural network",
    "only a table"
   ],
   "answer": 0,
   "why": "الشريحة بتعدّد التمثيلات التلاتة دي، وكلها أشكال لنفس الموديل اللي اتعلم من الداتا."
  },
  {
   "id": "L6-13",
   "slide": 10,
   "type": "mcq",
   "stem": "The accuracy rate of a model is:",
   "options": [
    "the percentage of test set samples that are correctly classified",
    "the number of training rows",
    "the time taken to train",
    "the number of attributes"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: نسبة عينات الاختبار اللي الموديل صنّفها صح، ودي اللي بنحكم بيها على الموديل."
  },
  {
   "id": "L6-14",
   "slide": 10,
   "type": "mcq",
   "stem": "Why must the test set be independent of the training set?",
   "options": [
    "otherwise the accuracy measures memorisation, which is overfitting",
    "otherwise the model cannot be trained",
    "otherwise the labels are missing",
    "otherwise the data is categorical"
   ],
   "answer": 0,
   "why": "لو استخدمنا نفس الداتا، إحنا بنقيس حفظ الموديل مش قدرته على التعميم، وده الـ overfitting اللي الشريحة بتحذّر منه."
  },
  {
   "id": "L6-15",
   "slide": 13,
   "type": "mcq",
   "stem": "Which category of classification algorithms recursively splits data based on feature values?",
   "options": [
    "tree-based",
    "probabilistic",
    "distance-based",
    "ensemble-based"
   ],
   "answer": 0,
   "why": "الجدول على الشريحة بيقول إن الـ tree-based بتقسم البيانات بشكل متكرر على قيم الخصائص، وأمثلتها ID3 و C4.5 و CART."
  },
  {
   "id": "L6-16",
   "slide": 13,
   "type": "mcq",
   "stem": "Naive Bayes belongs to which category in the table?",
   "options": [
    "probabilistic",
    "tree-based",
    "distance-based",
    "boundary-based"
   ],
   "answer": 0,
   "why": "الـ probabilistic بيحسب احتمال انتماء الحالة لكل فئة، و Naive Bayes هو المثال المذكور."
  },
  {
   "id": "L6-17",
   "slide": 13,
   "type": "mcq",
   "stem": "Which category classifies an instance based on similarity to known instances?",
   "options": [
    "distance-based",
    "probabilistic",
    "ensemble-based",
    "boundary-based"
   ],
   "answer": 0,
   "why": "ده وصف الـ distance-based في الجدول، ومثاله k-NN، لأنه بيقيس القرب من الأمثلة المعروفة."
  },
  {
   "id": "L6-18",
   "slide": 13,
   "type": "mcq",
   "stem": "SVM is listed in the table under:",
   "options": [
    "boundary-based",
    "tree-based",
    "neural network-based",
    "probabilistic"
   ],
   "answer": 0,
   "why": "الـ boundary-based بيدور على حد فاصل بين الفئات، ومثالها SVM و logistic regression."
  },
  {
   "id": "L6-19",
   "slide": 13,
   "type": "mcq",
   "stem": "Random Forest, AdaBoost and Gradient Boosting appear in the table as:",
   "options": [
    "ensemble-based methods that combine multiple classifiers",
    "tree-based only",
    "distance-based",
    "probabilistic"
   ],
   "answer": 0,
   "why": "الـ ensemble بيجمع أكتر من مصنّف عشان يحسّن التنبؤ، والجدول بيحط التلاتة تحت الخانة دي."
  },
  {
   "id": "L6-20",
   "slide": 14,
   "type": "mcq",
   "stem": "The lecture stresses that the categories of classification algorithms are:",
   "options": [
    "not completely mutually exclusive, and best understood as methodological perspectives",
    "a strict taxonomy with no overlap",
    "only four in number",
    "unrelated to the algorithms"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن التقسيمة مش صارمة، وبتدي أمثلة على التداخل زي Random Forest اللي tree و ensemble في نفس الوقت."
  },
  {
   "id": "L6-21",
   "slide": 15,
   "type": "mcq",
   "stem": "A decision tree is described as:",
   "options": [
    "a tree-like structure used as a model for classifying data",
    "a table of probabilities",
    "a distance matrix",
    "a linear equation only"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: هيكل شجري بيستخدم كموديل للتصنيف، وبيقسم الداتا لفروع صغيرة تحت بعض."
  },
  {
   "id": "L6-22",
   "slide": 15,
   "type": "mcq",
   "stem": "Which node type has two or more branches?",
   "options": [
    "decision node",
    "leaf node",
    "root node only",
    "none of them"
   ],
   "answer": 0,
   "why": "الشريحة بتفرّق: الـ decision nodes ليها فرعين أو أكتر، والـ leaf هي النهاية، والـ root هو decision node في أعلى مستوى."
  },
  {
   "id": "L6-23",
   "slide": 15,
   "type": "mcq",
   "stem": "A decision tree can be used for:",
   "options": [
    "both classification and regression",
    "classification only",
    "regression only",
    "clustering only"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنها بتشتغل في الحالتين، ولو الهدف رقمي بتتسمى Regression Tree."
  },
  {
   "id": "L6-24",
   "slide": 16,
   "type": "mcq",
   "stem": "Entropy is a measure of:",
   "options": [
    "impurity of a node, meaning the heterogeneity at that node",
    "the size of the dataset",
    "the number of attributes",
    "the accuracy of the model"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: مقياس عدم النقاء، يعني قد إيه اللي جوه الـ node مختلفين عن بعض."
  },
  {
   "id": "L6-25",
   "slide": 16,
   "type": "mcq",
   "stem": "An entropy of zero implies:",
   "options": [
    "a pure class, where all members are of the same category",
    "maximum heterogeneity",
    "a missing value",
    "a categorical attribute"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الصفر معناه نقي تمامًا، وكل ما الرقم يعلى النقاء يقل والخلط يزيد."
  },
  {
   "id": "L6-26",
   "slide": 17,
   "type": "mcq",
   "stem": "Information gain measures:",
   "options": [
    "the reduction in entropy by splitting a dataset on a given attribute",
    "the number of branches",
    "the depth of the tree",
    "the size of the training set"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: مقدار الانخفاض في الـ entropy لما نقسم الداتا على قيمة خاصية معينة."
  },
  {
   "id": "L6-27",
   "slide": 17,
   "type": "mcq",
   "stem": "Building a decision tree is about finding the attribute that returns:",
   "options": [
    "the highest information gain, i.e. the most homogeneous branches",
    "the lowest information gain",
    "the most branches",
    "the fewest leaves"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن البناء كله قايم على السؤال ده: أنهي خاصية بتطلع أنضف فروع."
  },
  {
   "id": "L6-28",
   "slide": 18,
   "type": "mcq",
   "stem": "The basic decision tree algorithm is described as greedy, which means:",
   "options": [
    "it makes the choice that looks best at the moment, with no backtracking",
    "it uses all attributes at once",
    "it always finds the global optimum",
    "it never splits"
   ],
   "answer": 0,
   "why": "الشريحة بتوصفه كـ greedy بيبني من فوق لتحت، وبياخد أحسن قرار قدامه في كل خطوة من غير رجوع."
  },
  {
   "id": "L6-29",
   "slide": 18,
   "type": "mcq",
   "stem": "Attributes used for splitting must be categorical; continuous ones are:",
   "options": [
    "discretized in advance",
    "dropped",
    "converted to class labels",
    "used without change"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الخاصية المستمرة لازم تتحول لقيم متقطعة قبل ما تدخل في التقسيم."
  },
  {
   "id": "L6-30",
   "slide": 18,
   "type": "mcq",
   "stem": "Which of these is a stopping condition for partitioning?",
   "options": [
    "all samples for a given node belong to the same class",
    "the tree has more than ten nodes",
    "the dataset has more than two attributes",
    "the accuracy is above zero"
   ],
   "answer": 0,
   "why": "الشريحة بتعدّد تلات شروط: كل العينات نفس الفئة، أو خلصت الخصائص، أو مفيش عينات فضلت."
  },
  {
   "id": "L6-31",
   "slide": 19,
   "type": "mcq",
   "stem": "ID3 builds decision trees using:",
   "options": [
    "a top-down greedy search with no backtracking",
    "a bottom-up search",
    "random splits",
    "a distance matrix"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنه بيبني الشجرة من فوق لتحت، greedy، ومن غير رجوع لورا."
  },
  {
   "id": "L6-32",
   "slide": 19,
   "type": "mcq",
   "stem": "In the ID3 steps, after computing entropy for the dataset you:",
   "options": [
    "compute entropy and information gain for each attribute, then split on the maximum gain",
    "split immediately on the first attribute",
    "delete the attribute with the lowest gain",
    "stop the algorithm"
   ],
   "answer": 0,
   "why": "الخطوات على الشريحة: entropy للداتا، وبعدها لكل خاصية entropy و gain، والتقسيم على أعلى gain، والتكرار."
  },
  {
   "id": "L6-33",
   "slide": 20,
   "type": "mcq",
   "stem": "The ID3 example dataset on the slide predicts:",
   "options": [
    "whether to play golf, from outlook, temperature, humidity and wind",
    "the price of a house",
    "the customer's income",
    "the student's grade"
   ],
   "answer": 0,
   "why": "الجدول فيه أربع predictors والهدف play golf، وهو نفس المثال اللي بيتكرر في خطوات ID3."
  },
  {
   "id": "L6-34",
   "slide": 28,
   "type": "mcq",
   "stem": "Bayesian classification is described as:",
   "options": [
    "a statistical classifier that predicts class membership probabilities",
    "a distance-based classifier",
    "a tree-based classifier",
    "a clustering method"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنه إحصائي وبيطلع احتمالات انتماء الحالة لكل فئة، مش فئة واحدة وبس."
  },
  {
   "id": "L6-35",
   "slide": 28,
   "type": "mcq",
   "stem": "One advantage of the Bayesian approach named on the slide is that it is:",
   "options": [
    "incremental, so each training example can increase or decrease a hypothesis's probability",
    "always more accurate than every other method",
    "free of assumptions",
    "unable to use prior knowledge"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن كل مثال تدريب بيعدّل الاحتمال، فالمعرفة السابقة بتتدمج مع اللي بنشوفه."
  },
  {
   "id": "L6-36",
   "slide": 29,
   "type": "mcq",
   "stem": "Bayes' rule lets you go from P(B|A) to:",
   "options": [
    "P(A|B), the reverse conditional probability",
    "P(A) only",
    "P(B) only",
    "the joint probability"
   ],
   "answer": 0,
   "why": "قاعدة Bayes بتقلب الشرط: لو عارفين P(B|A) مع احتمالات الطرفين، بنطلع P(A|B) اللي اسمها posterior."
  },
  {
   "id": "L6-37",
   "slide": 30,
   "type": "mcq",
   "stem": "In the 1000-person example, the point of the calculation is to show that:",
   "options": [
    "the same evidence gives different probabilities depending on the class you condition on",
    "the sample size does not matter",
    "Bayes' rule cannot be applied",
    "probabilities are always equal"
   ],
   "answer": 0,
   "why": "الحساب بيتعمل للذكور وللإناث وبيطلع أرقام مختلفة، وده اللي بيخلي قاعدة Bayes أساس للتصنيف."
  },
  {
   "id": "L6-38",
   "slide": 31,
   "type": "mcq",
   "stem": "Classification by maximum posteriori means choosing the class that maximises:",
   "options": [
    "P(Ci|X)",
    "P(X)",
    "P(X|Ci) alone",
    "the number of attributes"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن المطلوب نلاقي الفئة اللي ليها أعلى posterior، وبعدها بتوضح إن P(X) ثابتة فبتتشال من المقارنة."
  },
  {
   "id": "L6-39",
   "slide": 35,
   "type": "mcq",
   "stem": "In the default example, the posterior probability is computed as:",
   "options": [
    "likelihood multiplied by the prior, divided by the marginal likelihood",
    "prior divided by the likelihood",
    "the sum of the priors",
    "the marginal likelihood alone"
   ],
   "answer": 0,
   "why": "الشريحة بتكتب العملية بالأرقام: 0.25 × 0.33 مقسومة على 0.21 وتطلع 0.39."
  },
  {
   "id": "L6-40",
   "slide": 39,
   "type": "mcq",
   "stem": "The zero-probability problem in Naive Bayes is solved by:",
   "options": [
    "Laplacian correction, adding 1 to each case before dividing",
    "deleting the attribute",
    "using a decision tree",
    "ignoring the class"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن أي احتمال شرطي بصفر بيمسح الناتج، والحل إضافة واحد لكل حالة، فالأرقام تفضل قريبة من الأصلية."
  },
  {
   "id": "L6-41",
   "slide": 4,
   "type": "tf",
   "stem": "Supervised learning uses labelled input data and is used for prediction.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص المقارنة على الشريحة: متسمّية وبتستخدم للتنبؤ، عكس الـ unsupervised اللي للتحليل."
  },
  {
   "id": "L6-42",
   "slide": 6,
   "type": "tf",
   "stem": "In regression the output variable is categorical and discrete.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: الـ regression هدفها قيمة continuous، والـ categorical هي بتاعة الـ classification."
  },
  {
   "id": "L6-43",
   "slide": 25,
   "type": "tf",
   "stem": "A branch whose entropy is zero is a leaf node.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص خطوة 4.a: الفرع اللي الـ entropy بتاعه صفر بيبقى leaf، يعني التقسيم وقف عنده."
  },
  {
   "id": "L6-44",
   "slide": 10,
   "type": "tf",
   "stem": "The test set may be the same as the training set without affecting the measured accuracy.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتحذّر إن الـ test لازم يكون مستقل، وإلا الدقة بتقيس الحفظ وتظهر overfitting."
  },
  {
   "id": "L6-45",
   "slide": 10,
   "type": "tf",
   "stem": "Model usage is the step where the model classifies unknown objects whose label is hidden.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده الفرق بين البناء والاستخدام على الشريحة: في الاستخدام التسمية مستخبية وبنستخدم اللي اتعلمناه."
  },
  {
   "id": "L6-46",
   "slide": 14,
   "type": "tf",
   "stem": "Random Forest is both tree-based and ensemble-based.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده المثال اللي الشريحة بتديه على إن الفئات مش منفصلة تمامًا عن بعض."
  },
  {
   "id": "L6-47",
   "slide": 15,
   "type": "tf",
   "stem": "Leaf nodes are the lowest nodes of the tree and represent a decision.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تعريفها على الشريحة، وهي النهاية اللي بتوصلنا للقرار."
  },
  {
   "id": "L6-48",
   "slide": 16,
   "type": "tf",
   "stem": "The higher the entropy, the lower the purity of the node.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول كده، والـ entropy = 0 معناها نقي تمامًا."
  },
  {
   "id": "L6-49",
   "slide": 26,
   "type": "tf",
   "stem": "A branch whose entropy is more than zero needs further splitting.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص خطوة 4.b: الفرع اللي لسه فيه خلط محتاج تقسيم تاني، وده اللي بيبني الشجرة بالتكرار."
  },
  {
   "id": "L6-50",
   "slide": 18,
   "type": "tf",
   "stem": "At the start of the algorithm all training instances are at the root.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، وبعدها التقسيم بيوزعهم على الفروع بشكل recursive."
  },
  {
   "id": "L6-51",
   "slide": 19,
   "type": "tf",
   "stem": "ID3 can go back and undo a split it already made.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتقول إنه greedy ومن غير backtracking، فالقرار اللي اتاخد مش بيتراجع عنه."
  },
  {
   "id": "L6-52",
   "slide": 28,
   "type": "tf",
   "stem": "Naive Bayes is described as having comparable performance with decision trees in many cases.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن أداءه قريب من الـ decision tree وبعض الشبكات العصبية، وده اللي بيخليه خيار عملي."
  },
  {
   "id": "L6-53",
   "slide": 29,
   "type": "tf",
   "stem": "P(A|B) is called the posterior probability because it is computed after B is known to have happened.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تعريف الشريحة، ومعاه مثال الطالب وساعات المذاكرة."
  },
  {
   "id": "L6-54",
   "slide": 31,
   "type": "tf",
   "stem": "Because P(X) is the same for all classes, it can be dropped when comparing posteriors.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول كده، فالمقارنة بتتم على البسط: likelihood الفئة مضروب في الـ prior."
  },
  {
   "id": "L6-55",
   "slide": 36,
   "type": "tf",
   "stem": "The final step of the Naive Bayes example is to take the class with the higher probability.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقارن الاحتمالين، والنتيجة إن النقطة الجديدة بتتصنف non-default لأن احتمالها أعلى."
  },
  {
   "id": "L6-56",
   "slide": 37,
   "type": "tf",
   "stem": "In Bayesian classification, training means learning and storing the prior and likelihood probabilities.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده ملخص الشريحة: التدريب تخزين الاحتمالات، والتنبؤ استخدامها في حساب الـ posteriors."
  },
  {
   "id": "L6-57",
   "slide": 40,
   "type": "tf",
   "stem": "The class conditional independence assumption can cost accuracy when the variables are in fact dependent.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "من العيوب على الشريحة: الافتراض ده بيقلل الدقة لو فيه تبعية حقيقية بين المتغيّرات."
  },
  {
   "id": "L6-58",
   "slide": 41,
   "type": "tf",
   "stem": "Naive Bayes assumes that the features are independent in general, not only given the class.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الشريحة بتوضح إن الاستقلال شرطي بشرط الفئة، مش استقلال عام بين الخصائص."
  },
  {
   "id": "L6-59",
   "slide": 41,
   "type": "tf",
   "stem": "Without the conditional independence assumption, we would need the joint probability of every combination of feature values.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول كده، وبالافتراض بنحسب احتمال كل خصيصة لوحدها ونضربهم، وده اللي بيخلي الطريقة عملية."
  },
  {
   "id": "L6-60",
   "slide": 39,
   "type": "tf",
   "stem": "If a conditional probability is zero, the predicted probability for that class becomes zero unless it is corrected.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الضرب في صفر بيمسح الناتج، وعلشان كده بنستخدم Laplacian correction قبل الحساب."
  }
 ]
};

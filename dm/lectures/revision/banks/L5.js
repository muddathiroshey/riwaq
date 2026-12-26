window.REVISION_BANK = {
 "lec": 5,
 "title": "Data Preprocessing III",
 "questions": [
  {
   "id": "L5-01",
   "slide": 4,
   "type": "mcq",
   "stem": "The curse of dimensionality says that as dimensionality increases:",
   "options": [
    "the target becomes known",
    "data becomes denser and easier to cluster",
    "data becomes increasingly sparse, so density and distance between points become less meaningful",
    "the number of rows grows"
   ],
   "answer": 2,
   "why": "الشريحة بتقول إن الأبعاد لما تزيد البيانات بتبقى متفرقة، والكثافة والمسافات اللي التجميع والـ outlier analysis بيعتمدوا عليها بتفقد معناها."
  },
  {
   "id": "L5-02",
   "slide": 5,
   "type": "mcq",
   "stem": "Feature extraction is:",
   "options": [
    "transforming raw data into a new set of features, often reducing dimensionality while preserving essential information",
    "normalizing numeric columns",
    "encoding categorical columns",
    "deleting rows with missing values"
   ],
   "answer": 0,
   "why": "التعريف على الشريحة: تحويل البيانات الخام لمجموعة خصائص جديدة، غالبًا بأبعاد أقل، مع الحفاظ على المعلومة الأساسية."
  },
  {
   "id": "L5-03",
   "slide": 6,
   "type": "mcq",
   "stem": "PCA transforms high-dimensional data into lower dimensions while:",
   "options": [
    "keeping every original feature",
    "retaining as much information as possible",
    "losing all variance",
    "labelling the classes"
   ],
   "answer": 1,
   "why": "هدف PCA إننا نقلل الأبعاد ونحافظ على أكبر قدر من المعلومة، والمعلومة هنا بتتقاس بالتباين."
  },
  {
   "id": "L5-04",
   "slide": 7,
   "type": "mcq",
   "stem": "The height example is there to show that:",
   "options": [
    "variance is information, because a feature with wide spread distinguishes the people",
    "people cannot be compared",
    "height is not a feature",
    "all features are equal"
   ],
   "answer": 0,
   "why": "الشريحة بتسميها Variance is information: الخصيصة اللي فيها اختلاف كبير بتفرّق بين الحالات، واللي تباينها صغير مش بتضيف."
  },
  {
   "id": "L5-05",
   "slide": 9,
   "type": "mcq",
   "stem": "In the height and weight round, adding weight does not help much because:",
   "options": [
    "the weight differences are very small, so the variance is small",
    "height was removed",
    "weight is always missing",
    "weight is categorical"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن فروق الوزن صغيرة جدًا، يعني variance صغير، فالخصيصة دي مش هتضيف قدرة على التمييز."
  },
  {
   "id": "L5-06",
   "slide": 11,
   "type": "mcq",
   "stem": "Principal components are:",
   "options": [
    "new variables built as linear combinations or mixtures of the original variables",
    "random samples",
    "the class labels",
    "the original variables reordered"
   ],
   "answer": 0,
   "why": "الشريحة بتعرّفها كمتغيّرات جديدة ناتجة من خلط خطي للمتغيّرات الأصلية، والخصائص الجديدة دي غير مرتبطة ببعض."
  },
  {
   "id": "L5-07",
   "slide": 11,
   "type": "mcq",
   "stem": "The new variables produced by PCA are:",
   "options": [
    "the target variable",
    "fully correlated with each other",
    "uncorrelated, and they hold most of the information in the data",
    "the original variables duplicated"
   ],
   "answer": 2,
   "why": "عدم الارتباط ده هو اللي بيخلي المكونات تحمل معلومة غير مكررة، فبنقدر نستخدم عدد أقل منهم."
  },
  {
   "id": "L5-08",
   "slide": 12,
   "type": "mcq",
   "stem": "PCA is described as an effective dimension reduction technique when:",
   "options": [
    "predictors are linearly correlated",
    "there are no rows",
    "predictors are categorical",
    "the data has no variance"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنها فعّالة لما الخصائص مرتبطة خطيًا، لأن ساعتها ممكن نلخصها في مكونات أقل."
  },
  {
   "id": "L5-09",
   "slide": 13,
   "type": "mcq",
   "stem": "ICA differs from PCA in that ICA aims to:",
   "options": [
    "keep all original features",
    "label the classes",
    "maximize the statistical independence of the components",
    "maximize the correlation between components"
   ],
   "answer": 2,
   "why": "الاتنين بيعملوا خلط خطي، لكن ICA هدفها الاستقلال الإحصائي، بينما PCA هدفها التباين وعدم الارتباط."
  },
  {
   "id": "L5-10",
   "slide": 14,
   "type": "mcq",
   "stem": "LDA projects data onto axes that:",
   "options": [
    "remove the labels",
    "maximize the total variance only",
    "minimize the number of rows",
    "maximize the separation between classes"
   ],
   "answer": 3,
   "why": "LDA supervised: بتدور على اتجاهات تفرّق الفئات، بزيادة التباين بين الفئات وتقليل التباين جواها."
  },
  {
   "id": "L5-11",
   "slide": 14,
   "type": "mcq",
   "stem": "LDA maximizes the between-class variance while:",
   "options": [
    "minimizing the between-class variance",
    "minimizing the within-class variance",
    "ignoring the classes",
    "keeping the raw features"
   ],
   "answer": 1,
   "why": "ده معيار LDA على الشريحة، وده اللي بيفرّقها عن PCA اللي مش بتشوف الفئات أصلًا."
  },
  {
   "id": "L5-12",
   "slide": 16,
   "type": "mcq",
   "stem": "Besides extraction, another way to reduce dimensionality is to remove:",
   "options": [
    "all numeric attributes",
    "the class labels",
    "the target variable",
    "redundant attributes that duplicate information held in other attributes"
   ],
   "answer": 3,
   "why": "الشريحة بتقول إن إزالة الخصائص المكررة طريقة تانية، زي سعر الشراء والضريبة لما بيحملوا نفس المعلومة."
  },
  {
   "id": "L5-13",
   "slide": 18,
   "type": "mcq",
   "stem": "Feature selection is needed because some transformations, like basis expansions:",
   "options": [
    "delete rows",
    "remove the target",
    "encode categories",
    "generate more predictors than the original data"
   ],
   "answer": 3,
   "why": "الشريحة بتفرّق بين طرق بتقلل الأبعاد وطرق زي basis expansion بتولّد خصائص أكتر، وبعدها لازم نختار منها."
  },
  {
   "id": "L5-14",
   "slide": 19,
   "type": "mcq",
   "stem": "The three feature selection methodologies named are:",
   "options": [
    "numeric, nominal and ordinal",
    "cleaning, integration and reduction",
    "intrinsic, filter and wrapper methods",
    "PCA, ICA and LDA"
   ],
   "answer": 2,
   "why": "التقسيمة على الشريحة: intrinsic (ضمنية)، filter (فلترة)، wrapper (بتلف حوالين الموديل)، وكل واحدة ليها أدواتها."
  },
  {
   "id": "L5-15",
   "slide": 19,
   "type": "mcq",
   "stem": "Which of these is given as an example of a filter method?",
   "options": [
    "RFE",
    "decision trees",
    "correlation and mutual information",
    "Lasso"
   ],
   "answer": 2,
   "why": "الفلترة بتشتغل على الخصائص نفسها قبل الموديل، زي الارتباط والمعلومات المتبادلة، وده اللي بيميزها."
  },
  {
   "id": "L5-16",
   "slide": 19,
   "type": "mcq",
   "stem": "Which of these is given as an example of a wrapper method?",
   "options": [
    "mutual information",
    "Lasso",
    "correlation",
    "RFE and forward selection"
   ],
   "answer": 3,
   "why": "الـ wrapper بيلف حوالين موديل معين ويستخدم أداءه كمعيار، زي RFE والاختيار الأمامي."
  },
  {
   "id": "L5-17",
   "slide": 20,
   "type": "mcq",
   "stem": "Intrinsic methods are described as:",
   "options": [
    "the most seamless and important of the three classes for reducing features",
    "a kind of normalization",
    "only usable on text",
    "the slowest of the three"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الطرق الضمنية هي الأكثر سلاسة وأهمية، لأن الموديل نفسه بيختار الخصائص أثناء التدريب."
  },
  {
   "id": "L5-18",
   "slide": 20,
   "type": "mcq",
   "stem": "Tree- and rule-based models reduce features by:",
   "options": [
    "normalizing the data",
    "removing all numeric columns",
    "splitting the data on predictors that create more homogeneous partitions",
    "ranking rows"
   ],
   "answer": 2,
   "why": "الشجرة بتختار الخصيصة اللي بتعمل تقسيم أنضف، فالخصائص اللي مش بتظهر في الشجرة بتتشال ضمنيًا."
  },
  {
   "id": "L5-19",
   "slide": 21,
   "type": "mcq",
   "stem": "Lasso regression is a linear regression that uses:",
   "options": [
    "a decision tree",
    "L1 regularization, which helps in both feature selection and regularization",
    "no regularization",
    "L2 regularization only"
   ],
   "answer": 1,
   "why": "الشريحة بتقول إن Lasso بيستخدم L1، وده اللي بيخلي بعض المعاملات تبقى صفر، فبيشتغل كاختيار خصائص."
  },
  {
   "id": "L5-20",
   "slide": 22,
   "type": "mcq",
   "stem": "As lambda increases in Lasso:",
   "options": [
    "the number of rows grows",
    "the target changes",
    "coefficients grow",
    "coefficients shrink towards zero, and some become exactly zero, removing those features"
   ],
   "answer": 3,
   "why": "الشريحة بتشرح أثر lambda: صغير بيخلي كل المعاملات غير صفرية، وكبير بيخلي بعضها صفر تمامًا، فبتتشال الخصيصة."
  },
  {
   "id": "L5-21",
   "slide": 23,
   "type": "mcq",
   "stem": "Filter methods work by:",
   "options": [
    "removing rows with missing values",
    "doing an initial supervised analysis of the predictors and passing only the important ones to the model",
    "normalizing the predictors",
    "wrapping a model and using its performance"
   ],
   "answer": 1,
   "why": "الفلترة بتحلل الخصائص لوحدها الأول، وبعدها بتدّي الموديل الخصائص المهمة بس، فبتوفّر وقت التدريب."
  },
  {
   "id": "L5-22",
   "slide": 24,
   "type": "mcq",
   "stem": "A wrapper method is different because it:",
   "options": [
    "only works on text",
    "wraps itself around a specific model and uses the model's performance to pick the best subset",
    "looks at every feature in isolation",
    "never uses a model"
   ],
   "answer": 1,
   "why": "الشريحة بتقول إن الـ wrapper مش بيبص للخصائص لوحدها، لكن بيقيس أداء الموديل نفسه على كل مجموعة مرشحة."
  },
  {
   "id": "L5-23",
   "slide": 25,
   "type": "mcq",
   "stem": "Stepwise forward selection starts with:",
   "options": [
    "only the target",
    "the full set of attributes",
    "an empty set of attributes",
    "a random subset"
   ],
   "answer": 2,
   "why": "الاختيار الأمامي بيبدأ من لا شيء، وبيضيف أفضل خصيصة في كل خطوة، لحد ما يتحقق الشرط."
  },
  {
   "id": "L5-24",
   "slide": 26,
   "type": "mcq",
   "stem": "Stepwise backward elimination starts with:",
   "options": [
    "an empty set and adds features",
    "the full set of attributes and removes the worst one at each step",
    "a random half",
    "the target only"
   ],
   "answer": 1,
   "why": "العكس هنا: بيبدأ بالمجموعة الكاملة، وبيشيل أسوأ خصيصة في كل خطوة."
  },
  {
   "id": "L5-25",
   "slide": 27,
   "type": "mcq",
   "stem": "Combining forward selection and backward elimination means that at each step the procedure:",
   "options": [
    "stops immediately",
    "adds every attribute",
    "removes all attributes",
    "selects the best attribute and removes the worst one"
   ],
   "answer": 3,
   "why": "الشريحة بتقول إن الطريقتين ممكن يتجمعوا: في كل خطوة بنختار الأحسن ونشيل الأسوأ، وده بيوازن بين الإضافة والإزالة."
  },
  {
   "id": "L5-26",
   "slide": 28,
   "type": "mcq",
   "stem": "Hybrid feature selection methods:",
   "options": [
    "use only filter methods",
    "combine the strengths of filter and wrapper approaches, usually in a two-step process",
    "ignore the model",
    "use only wrapper methods"
   ],
   "answer": 1,
   "why": "الهدف من الـ hybrid إنه يوازن بين سرعة الفلترة ودقة الـ wrapper، فبيشتغل على مرحلتين."
  },
  {
   "id": "L5-27",
   "slide": 5,
   "type": "mcq",
   "stem": "Which of these techniques is listed under feature extraction?",
   "options": [
    "One hot encoding",
    "Principal Component Analysis",
    "Binning",
    "Min-max normalization"
   ],
   "answer": 1,
   "why": "الشريحة بتحط PCA و ICA و LDA تحت الـ feature extraction، لأنها بتحوّل البيانات لمجموعة خصائص جديدة أقل."
  },
  {
   "id": "L5-28",
   "slide": 4,
   "type": "mcq",
   "stem": "Why is sparsity a problem when dimensionality grows?",
   "options": [
    "because the rows disappear",
    "because the target becomes unknown",
    "because the columns become categorical",
    "because density and distance become less meaningful, and clustering and outlier analysis depend on them"
   ],
   "answer": 3,
   "why": "لما كل نقطة تبقى بعيدة عن التانية، مفهوم القرب نفسه بيفقد معناه، والطرق اللي بتعتمد على المسافة بتضعف."
  },
  {
   "id": "L5-29",
   "slide": 6,
   "type": "mcq",
   "stem": "In the height guessing example, the people can be told apart because:",
   "options": [
    "the feature is categorical",
    "their names are known",
    "they are in a fixed order",
    "their heights differ enough that the feature carries information"
   ],
   "answer": 3,
   "why": "الفرق الكبير في الطول هو اللي بيخلي الخصيصة مفيدة، وده معنى إن التباين نفسه معلومة."
  },
  {
   "id": "L5-30",
   "slide": 10,
   "type": "mcq",
   "stem": "The question raised about two features with the same variance is:",
   "options": [
    "whether the target is known",
    "whether the data has rows",
    "whether the features are categorical",
    "whether dimensionality can still be reduced"
   ],
   "answer": 3,
   "why": "الشريحة بتسأل السؤال ده عشان توضح إن التقليل مش بس على أساس التباين، لكن كمان على أساس الارتباط بين الخصائص."
  },
  {
   "id": "L5-31",
   "slide": 16,
   "type": "mcq",
   "stem": "The example of redundant attributes on the slide is:",
   "options": [
    "the purchase price of a product and the tax paid on it",
    "two unrelated products",
    "the customer name and the order date",
    "the row id and the column name"
   ],
   "answer": 0,
   "why": "الضريبة بتشتق من السعر، فمعلومتها مكررة جزئيًا، وإزالة واحدة منهم بتقلل الأبعاد من غير ما نخسر معلومة."
  },
  {
   "id": "L5-32",
   "slide": 18,
   "type": "mcq",
   "stem": "The lecture contrasts feature extraction with transformations that:",
   "options": [
    "delete the target",
    "normalize the data",
    "generate more predictors than the original data",
    "remove all categorical columns"
   ],
   "answer": 2,
   "why": "الـ basis expansion مثلًا بتولّد خصائص أكتر، وساعتها محتاجين feature selection نختار منها."
  },
  {
   "id": "L5-33",
   "slide": 21,
   "type": "mcq",
   "stem": "Lasso is short for:",
   "options": [
    "Least Average Squared Selection Output",
    "Least Absolute Shrinkage and Selection Operator",
    "Linear Absolute Sum Selection Operation",
    "Linear Shrinkage and Sorting Operator"
   ],
   "answer": 1,
   "why": "الشريحة بتفك الاختصار كده، وده بيفسّر الجزء بتاع selection اللي في الاسم."
  },
  {
   "id": "L5-34",
   "slide": 22,
   "type": "mcq",
   "stem": "With a small lambda in Lasso:",
   "options": [
    "all features retain nonzero coefficients",
    "the model becomes a tree",
    "the target is removed",
    "all coefficients become zero"
   ],
   "answer": 0,
   "why": "الشريحة بتقول: lambda صغير = كل الخصائص باقية بمعاملات غير صفرية، والعقوبة بتزيد مع زيادة lambda."
  },
  {
   "id": "L5-35",
   "slide": 23,
   "type": "mcq",
   "stem": "Which is another example of a filter method named on the slide?",
   "options": [
    "Lasso",
    "RFE",
    "forward selection",
    "mutual information"
   ],
   "answer": 3,
   "why": "الفلترة بتشمل الارتباط والمعلومات المتبادلة، والاتنين بيقيسوا علاقة كل خصيصة بالهدف قبل الموديل."
  },
  {
   "id": "L5-36",
   "slide": 24,
   "type": "mcq",
   "stem": "The cost of a wrapper method is that it:",
   "options": [
    "must train the model many times, once for each candidate subset",
    "removes the target",
    "needs no data",
    "cannot use numeric data"
   ],
   "answer": 0,
   "why": "لأنه بيعتمد على أداء الموديل، فكل مجموعة مرشحة معناها تدريب جديد، وده اللي بيخليه أغلى من الفلترة."
  },
  {
   "id": "L5-37",
   "slide": 25,
   "type": "mcq",
   "stem": "In forward selection, at each subsequent step the procedure picks:",
   "options": [
    "a random feature",
    "the best of the remaining features to add to the set",
    "all remaining features",
    "the worst feature to remove"
   ],
   "answer": 1,
   "why": "كل خطوة بتضيف أحسن خصيصة من الباقي، والمجموعة بتكبر لحد ما الأداء ما يتحسنش."
  },
  {
   "id": "L5-38",
   "slide": 31,
   "type": "mcq",
   "stem": "The regression line in the extra slides is the best fitting line that:",
   "options": [
    "achieves the minimum sum of squares and starts from the intercept",
    "passes through every point",
    "has the largest slope",
    "ignores the residuals"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إن الخط الأمثل هو اللي بيقلل مجموع المربعات، والفرق بين القيمة الفعلية والمتوقعة هو الـ residual."
  },
  {
   "id": "L5-39",
   "slide": 32,
   "type": "mcq",
   "stem": "Linear regression differs from multiple regression in that linear regression has:",
   "options": [
    "no residuals",
    "no dependent variable",
    "only one independent variable",
    "no intercept"
   ],
   "answer": 2,
   "why": "الشريحة بتفرّق بينهم: واحدة بمتغيّر مستقل واحد وخط مستقيم، والتانية بعدة متغيّرات مستقلة."
  },
  {
   "id": "L5-40",
   "slide": 20,
   "type": "mcq",
   "stem": "Why are intrinsic methods called seamless?",
   "options": [
    "because they need a separate model",
    "because they only work on text",
    "because the model does the selection itself while it trains, with no extra step",
    "because they remove the target"
   ],
   "answer": 2,
   "why": "الشجرة أو الـ Lasso بيختاروا الخصائص أثناء التدريب، فمفيش مرحلة اختيار منفصلة زي الفلترة أو الـ wrapper."
  },
  {
   "id": "L5-41",
   "slide": 4,
   "type": "tf",
   "stem": "The curse of dimensionality means that as dimensions increase the data becomes sparser.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، ومعاه إن الكثافة والمسافة بين النقط بيفقدوا معناهم."
  },
  {
   "id": "L5-42",
   "slide": 5,
   "type": "tf",
   "stem": "Feature extraction transforms the raw data into a new set of features, often with fewer dimensions.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تعريفها على الشريحة، والهدف الحفاظ على المعلومة الأساسية."
  },
  {
   "id": "L5-43",
   "slide": 6,
   "type": "tf",
   "stem": "PCA reduces dimensions while trying to lose as much information as possible.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: بتحافظ على أكبر قدر من المعلومة، والمعلومة هنا التباين اللي في البيانات."
  },
  {
   "id": "L5-44",
   "slide": 7,
   "type": "tf",
   "stem": "The lecture calls variance 'information'.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "العنوان على الشريحة Variance is information، والمثال بيوضح إن الخصيصة اللي فيها اختلاف هي اللي بتفرّق."
  },
  {
   "id": "L5-45",
   "slide": 11,
   "type": "tf",
   "stem": "Principal components are new variables built as linear combinations of the original variables.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده تعريفها على الشريحة، ومعاه إن المكونات الجديدة غير مرتبطة وفيها معظم المعلومة."
  },
  {
   "id": "L5-46",
   "slide": 12,
   "type": "tf",
   "stem": "PCA is most effective when the predictors are linearly correlated.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنها فعّالة في الحالة دي، لأن الخصائص المترابطة خطيًا ممكن تتلخص في عدد أقل من المكونات."
  },
  {
   "id": "L5-47",
   "slide": 13,
   "type": "tf",
   "stem": "ICA maximizes the statistical independence of the components, unlike PCA which maximizes variance.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده الفرق الأساسي على الشريحة: ICA هدفها الاستقلال، و PCA هدفها التباين وعدم الارتباط."
  },
  {
   "id": "L5-48",
   "slide": 14,
   "type": "tf",
   "stem": "LDA is a supervised method that looks for axes separating the classes.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتكتب for supervised learning، لأنها بتستخدم الفئات نفسها عشان تلاقي الاتجاهات الفاصلة."
  },
  {
   "id": "L5-49",
   "slide": 16,
   "type": "tf",
   "stem": "Removing redundant attributes is one way to reduce dimensionality.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "من الطرق على الشريحة، ومثالها سعر الشراء والضريبة اللي بيحملوا نفس المعلومة."
  },
  {
   "id": "L5-50",
   "slide": 19,
   "type": "tf",
   "stem": "Intrinsic, filter and wrapper are the three feature selection methodologies.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده التقسيم على الشريحة، وكل واحدة بتشتغل بمنطق مختلف في اختيار الخصائص."
  },
  {
   "id": "L5-51",
   "slide": 19,
   "type": "tf",
   "stem": "Correlation and mutual information are examples of wrapper methods.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "الاتنين من طرق الفلترة، لأنهم بيقيسوا علاقة الخصيصة بالهدف قبل الموديل، مش بيلفوا حوالين موديل."
  },
  {
   "id": "L5-52",
   "slide": 20,
   "type": "tf",
   "stem": "Intrinsic methods are described as the most seamless of the three classes.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول كده، لأن الموديل نفسه بيعمل الاختيار أثناء التدريب."
  },
  {
   "id": "L5-53",
   "slide": 21,
   "type": "tf",
   "stem": "Lasso uses L1 regularization and can set some coefficients exactly to zero.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده اللي بيخلي Lasso أداة اختيار خصائص، مش مجرد تنظيم، لأن الخصيصة اللي معاملها صفر بتخرج من الموديل."
  },
  {
   "id": "L5-54",
   "slide": 23,
   "type": "tf",
   "stem": "Filter methods give only the important predictors to the model after an initial analysis.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده وصفها على الشريحة، والتحليل الأول supervised، وبعدها الموديل بيتبني على المختار بس."
  },
  {
   "id": "L5-55",
   "slide": 24,
   "type": "tf",
   "stem": "A wrapper method evaluates features in isolation, without a model.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: الـ wrapper بيلف حوالين موديل معين وبيستخدم أداءه كمعيار للاختيار."
  },
  {
   "id": "L5-56",
   "slide": 25,
   "type": "tf",
   "stem": "Forward selection starts from an empty set and adds the best feature at each step.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده نص الشريحة، والخطوة الأولى بتختار أفضل خصيصة واحدة."
  },
  {
   "id": "L5-57",
   "slide": 26,
   "type": "tf",
   "stem": "Backward elimination starts with the full set and removes the worst attribute at each step.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده وصفها على الشريحة، وهي عكس الاختيار الأمامي في نقطة البداية."
  },
  {
   "id": "L5-58",
   "slide": 28,
   "type": "tf",
   "stem": "Hybrid methods combine filter and wrapper strengths in a two-step process.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "الشريحة بتقول إنهم بيجمعوا مزايا الاتنين، وبيشتغلوا على مرحلتين عشان يوازنوا الكفاءة والدقة."
  },
  {
   "id": "L5-59",
   "slide": 22,
   "type": "tf",
   "stem": "With a large lambda in Lasso, every coefficient stays nonzero.",
   "options": [
    "True",
    "False"
   ],
   "answer": 1,
   "why": "العكس: lambda كبيرة بتخلي بعض المعاملات صفر تمامًا، فالخصائص دي بتتشال من الموديل."
  },
  {
   "id": "L5-60",
   "slide": 31,
   "type": "tf",
   "stem": "In regression, the residual is the difference between the actual and the predicted value.",
   "options": [
    "True",
    "False"
   ],
   "answer": 0,
   "why": "ده اللي بيوضحه الرسم على الشريحة، والخط الأمثل هو اللي بيقلل مجموع مربعات الفروق دي."
  }
 ]
};

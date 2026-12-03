import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const courses = [
  {
    slug: "sql-for-data-analysis",
    categoryKey: "databases",
    categoryAr: "قواعد البيانات والاستعلامات",
    categoryEn: "Databases & SQL",
    levelKey: "beginner",
    levelAr: "مبتدئ",
    levelEn: "Beginner",
    titleAr: "SQL لتحليل البيانات",
    titleEn: "SQL for Data Analysis",
    summaryAr:
      "تعلّم كتابة استعلامات SQL احترافية لاستخراج البيانات وتلخيصها وربط الجداول وبناء تقارير تحليلية دقيقة.",
    summaryEn:
      "Learn to write practical SQL queries to extract, aggregate, join tables, and build accurate analytical reports.",
    targetAudienceAr:
      "المبتدئون في تحليل البيانات، محللو الأعمال، والموظفون الراغبون في التعامل المباشر مع قواعد البيانات.",
    targetAudienceEn:
      "Beginners in data analytics, business analysts, and professionals who want to query relational databases directly.",
    prerequisitesAr:
      "لا يشترط خبرة برمجية مسبقة؛ يكفي الإلمام الأساسي بجداول البيانات.",
    prerequisitesEn:
      "No prior programming experience required; basic familiarity with spreadsheets is sufficient.",
    objectivesAr: JSON.stringify([
      "فهم بنية قواعد البيانات العلائقية والمفاتيح الأساسية والأجنبية",
      "كتابة استعلامات التصفية والفرز والتجميع باستخدام SELECT وGROUP BY",
      "ربط الجداول المتعددة باستخدام JOINs ومعالجة القيم المفقودة",
      "استخدام دوال النوافذ (Window Functions) والاستعلامات الفرعية",
    ]),
    objectivesEn: JSON.stringify([
      "Understand relational database schemas, primary keys, and foreign keys",
      "Write filtering, sorting, and aggregation queries using SELECT and GROUP BY",
      "Combine multiple tables with JOINs and handle missing values",
      "Use Window Functions and subqueries for analytical comparisons",
    ]),
    syllabusAr: JSON.stringify([
      "مقدمة إلى قواعد البيانات العلائقية وبيئة العمل",
      "التصفية والفرز والتعبيرات الشرطية (WHERE, CASE)",
      "التجميع والإحصاءات الوصفية (COUNT, SUM, AVG, HAVING)",
      "ربط الجداول (INNER, LEFT, RIGHT JOIN) وتحليل العلاقات",
      "الاستعلامات الفرعية وCTEs ودوال النوافذ",
      "تطبيق عملي: مشروع تحليل الفواتير والمبيعات",
    ]),
    syllabusEn: JSON.stringify([
      "Introduction to relational databases and query workspace",
      "Filtering, sorting, and conditional logic (WHERE, CASE)",
      "Aggregations and summary metrics (COUNT, SUM, AVG, HAVING)",
      "Joining tables (INNER, LEFT, RIGHT JOIN) and relationship analysis",
      "Subqueries, CTEs, and Window Functions",
      "Capstone: Invoices and sales analysis project",
    ]),
    durationAr: "4 أسابيع (24 ساعة تدريبية)",
    durationEn: "4 weeks (24 training hours)",
    deliveryAr: "حضوري أو عن بُعد (تفاعلي مباشر)",
    deliveryEn: "In-person or live online",
    scheduleAr: "يُعلن الموعد لاحقًا",
    scheduleEn: "Schedule to be announced",
    feeAr: "استفسر عن الرسوم",
    feeEn: "Inquire for fees",
    projectTitleAr: "مشروع تحليل الفواتير والمبيعات",
    projectTitleEn: "Invoices & Sales Analysis Project",
    projectDescAr:
      "تحليل قاعدة بيانات فواتير ومبيعات باستخدام الاستعلامات والربط بين الجداول لاستخراج أداء المنتجات والعملاء والاتجاهات الشهرية.",
    projectDescEn:
      "Analyze an invoices and sales database using queries and table joins to uncover product performance, customer segments, and monthly trends.",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    sortOrder: 1,
  },
  {
    slug: "power-bi-from-prep-to-dashboard",
    categoryKey: "bi",
    categoryAr: "ذكاء الأعمال ولوحات المؤشرات",
    categoryEn: "Business Intelligence",
    levelKey: "beginner-intermediate",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to Intermediate",
    titleAr: "Power BI من إعداد البيانات إلى لوحة المؤشرات",
    titleEn: "Power BI: From Data Prep to Dashboard",
    summaryAr:
      "إتقان دورة العمل الكاملة في Power BI بدءًا من تنظيف البيانات عبر Power Query وحتى بناء نماذج البيانات ومؤشرات DAX ولوحات تفاعلية.",
    summaryEn:
      "Master the end-to-end Power BI workflow from Power Query data preparation to data modeling, DAX measures, and interactive dashboards.",
    targetAudienceAr:
      "محللو التقارير، مسؤولو المبيعات والمالية، وكل من يبني تقارير دورية في Excel ويرغب بالانتقال إلى لوحات تفاعلية.",
    targetAudienceEn:
      "Reporting analysts, finance and sales professionals, and Excel users looking to build interactive executive dashboards.",
    prerequisitesAr:
      "إجادة استخدام Excel الأساسية وفهم الجداول المحورية.",
    prerequisitesEn:
      "Basic Excel proficiency and familiarity with pivot tables.",
    objectivesAr: JSON.stringify([
      "استيراد وتنظيف ودمج مصادر البيانات المتعددة باستخدام Power Query",
      "تصميم نموذج بيانات نجمي (Star Schema) فعّال",
      "كتابة مقاييس DAX لحساب النمو والمقارنات الزمنية",
      "تصميم لوحة مؤشرات واضحة وقابلة للتفاعل لصنّاع القرار",
    ]),
    objectivesEn: JSON.stringify([
      "Import, clean, and merge multiple data sources with Power Query",
      "Design an efficient Star Schema data model",
      "Write DAX measures for growth rates and time intelligence",
      "Design clear, interactive dashboards tailored for decision-makers",
    ]),
    syllabusAr: JSON.stringify([
      "الربط بمصادر البيانات وتحويلها في Power Query",
      "نمذجة البيانات والعلاقات وجدول التقويم",
      "أساسيات DAX والمقاييس المحسوبة (CALCULATE, Time Intelligence)",
      "اختيار الرسوم البيانية وتصميم تجربة المستخدم في اللوحات",
      "النشر والمشاركة وتحديث البيانات",
      "تطبيق عملي: بناء لوحة مبيعات متكاملة",
    ]),
    syllabusEn: JSON.stringify([
      "Connecting and transforming data in Power Query",
      "Data modeling, relationships, and date tables",
      "DAX fundamentals and calculated measures (CALCULATE, Time Intelligence)",
      "Visual selection and dashboard UX design",
      "Publishing, sharing, and scheduled refresh",
      "Capstone: End-to-end sales dashboard",
    ]),
    durationAr: "5 أسابيع (30 ساعة تدريبية)",
    durationEn: "5 weeks (30 training hours)",
    deliveryAr: "حضوري أو عن بُعد (تفاعلي مباشر)",
    deliveryEn: "In-person or live online",
    scheduleAr: "يُعلن الموعد لاحقًا",
    scheduleEn: "Schedule to be announced",
    feeAr: "استفسر عن الرسوم",
    feeEn: "Inquire for fees",
    projectTitleAr: "مشروع بناء لوحة مبيعات تفاعلية",
    projectTitleEn: "Interactive Sales Dashboard Project",
    projectDescAr:
      "بناء لوحة مبيعات متكاملة باستخدام Power Query لتنظيف البيانات والنمذجة العلائقية وكتابة مقاييس DAX لمتابعة الإيرادات والربحية.",
    projectDescEn:
      "Build a complete sales dashboard using Power Query for data prep, relational modeling, and DAX measures to track revenue and profitability.",
    imageUrl:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    sortOrder: 2,
  },
  {
    slug: "python-for-data-analysis",
    categoryKey: "python",
    categoryAr: "البرمجة وتحليل البيانات",
    categoryEn: "Programming & Data Analysis",
    levelKey: "beginner-intermediate",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to Intermediate",
    titleAr: "تحليل البيانات باستخدام Python",
    titleEn: "Data Analysis with Python",
    summaryAr:
      "استخدم Python ومكتبات Pandas وMatplotlib/Seaborn لتنظيف البيانات الكبيرة واستكشافها وتحليلها وعرض نتائجها بصريًا.",
    summaryEn:
      "Use Python with Pandas and Matplotlib/Seaborn to clean, explore, analyze, and visualize real-world datasets.",
    targetAudienceAr:
      "محللو البيانات، خريجو التخصصات الكمية والتقنية، والراغبون في أتمتة التحليل باستخدام البرمجة.",
    targetAudienceEn:
      "Data analysts, quantitative and tech graduates, and professionals aiming to automate analysis with Python.",
    prerequisitesAr:
      "فهم أساسي لمفاهيم البيانات؛ لا يشترط خبرة متقدمة في Python.",
    prerequisitesEn:
      "Basic understanding of data concepts; no advanced Python experience required.",
    objectivesAr: JSON.stringify([
      "كتابة أساسيات Python للتعامل مع القوائم والقواميس والدوال",
      "تنظيف البيانات ومعالجة القيم الشاذة والمفقودة باستخدام Pandas",
      "إجراء التحليل الاستكشافي (EDA) واستخراج الإحصاءات",
      "إنشاء رسوم بيانية واضحة لعرض النتائج والتوصيات",
    ]),
    objectivesEn: JSON.stringify([
      "Apply Python fundamentals including lists, dictionaries, and functions",
      "Clean datasets and handle missing or anomalous values with Pandas",
      "Perform exploratory data analysis (EDA) and summary statistics",
      "Create clear visualizations to communicate findings and recommendations",
    ]),
    syllabusAr: JSON.stringify([
      "أساسيات Python وبيئة Jupyter Notebook",
      "التعامل مع الجداول عبر Pandas (تصفية، دمج، تجميع)",
      "تنظيف البيانات ومعالجة النصوص والتواريخ",
      "التحليل الاستكشافي للبيانات (EDA)",
      "التصوير البياني باستخدام Matplotlib وSeaborn",
      "تطبيق عملي: مشروع تنظيف وتحليل وعرض البيانات",
    ]),
    syllabusEn: JSON.stringify([
      "Python fundamentals and Jupyter Notebook workflow",
      "Working with DataFrames in Pandas (filtering, merging, grouping)",
      "Data cleaning, string manipulation, and datetime handling",
      "Exploratory Data Analysis (EDA)",
      "Data visualization with Matplotlib and Seaborn",
      "Capstone: Data cleaning, analysis, and visualization project",
    ]),
    durationAr: "6 أسابيع (36 ساعة تدريبية)",
    durationEn: "6 weeks (36 training hours)",
    deliveryAr: "حضوري أو عن بُعد (تفاعلي مباشر)",
    deliveryEn: "In-person or live online",
    scheduleAr: "يُعلن الموعد لاحقًا",
    scheduleEn: "Schedule to be announced",
    feeAr: "استفسر عن الرسوم",
    feeEn: "Inquire for fees",
    projectTitleAr: "مشروع تنظيف البيانات وتحليلها وعرض نتائجها بصريًا",
    projectTitleEn: "Data Cleaning, Analysis & Visualization Project",
    projectDescAr:
      "معالجة مجموعة بيانات خام تحتوي على أخطاء وقيم مفقودة، ثم تحليلها واستخلاص مؤشراتها وعرضها في تقرير بصري متكامل.",
    projectDescEn:
      "Process a raw dataset with inconsistencies and missing values, perform exploratory analysis, and present findings in a visual report.",
    imageUrl:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    sortOrder: 3,
  },
  {
    slug: "introduction-to-machine-learning",
    categoryKey: "ai-ml",
    categoryAr: "تعلّم الآلة والذكاء الاصطناعي",
    categoryEn: "Machine Learning & AI",
    levelKey: "intermediate",
    levelAr: "متوسط",
    levelEn: "Intermediate",
    titleAr: "مقدمة في تعلّم الآلة",
    titleEn: "Introduction to Machine Learning",
    summaryAr:
      "فهم خوارزميات التعلّم الموجّه وغير الموجّه وتدريب النماذج وتقييم أدائها عمليًا باستخدام Scikit-learn.",
    summaryEn:
      "Understand supervised and unsupervised learning algorithms, train models, and evaluate performance practically with Scikit-learn.",
    targetAudienceAr:
      "محللو البيانات الذين يجيدون أساسيات Python ويرغبون في الانتقال إلى بناء النماذج التنبؤية.",
    targetAudienceEn:
      "Data analysts with foundational Python skills looking to build and evaluate predictive models.",
    prerequisitesAr:
      "إجادة أساسيات Python وPandas ومفاهيم الإحصاء الوصفي.",
    prerequisitesEn:
      "Working knowledge of Python, Pandas, and descriptive statistics.",
    objectivesAr: JSON.stringify([
      "التمييز بين مشكلات التصنيف والانحدار والتجميع",
      "تجهيز البيانات وتقسيمها وهندسة الخصائص الأساسية",
      "تدريب نماذج Scikit-learn وضبط معاملاتها",
      "تقييم أداء النماذج باستخدام المقاييس المناسبة وتجنب فرط التخصيص",
    ]),
    objectivesEn: JSON.stringify([
      "Distinguish between classification, regression, and clustering problems",
      "Prepare datasets, split data properly, and engineer baseline features",
      "Train Scikit-learn models and tune key hyperparameters",
      "Evaluate model performance with appropriate metrics and prevent overfitting",
    ]),
    syllabusAr: JSON.stringify([
      "مفاهيم تعلّم الآلة وسير عمل المشروع التنبؤي",
      "تجهيز البيانات وتقسيم التدريب والاختبار",
      "نماذج الانحدار والتقييم (MAE, RMSE, R2)",
      "نماذج التصنيف ومصفوفة الالتباس (Precision, Recall, F1)",
      "التحقق المتقاطع وضبط المعاملات",
      "تطبيق عملي: تدريب نموذج وتقييم أدائه على بيانات تجريبية",
    ]),
    syllabusEn: JSON.stringify([
      "Machine learning concepts and predictive workflow",
      "Data preparation and train/test splitting",
      "Regression models and metrics (MAE, RMSE, R2)",
      "Classification models and confusion matrix (Precision, Recall, F1)",
      "Cross-validation and hyperparameter tuning",
      "Capstone: Model training and evaluation on synthetic data",
    ]),
    durationAr: "6 أسابيع (36 ساعة تدريبية)",
    durationEn: "6 weeks (36 training hours)",
    deliveryAr: "حضوري أو عن بُعد (تفاعلي مباشر)",
    deliveryEn: "In-person or live online",
    scheduleAr: "يُعلن الموعد لاحقًا",
    scheduleEn: "Schedule to be announced",
    feeAr: "استفسر عن الرسوم",
    feeEn: "Inquire for fees",
    projectTitleAr: "مشروع تدريب نموذج وتقييم أدائه على بيانات تجريبية",
    projectTitleEn: "Model Training & Evaluation Project",
    projectDescAr:
      "بناء خط أنابيب متكامل لتدريب نموذج تنبؤي على بيانات تجريبية، ومقارنة الخوارزميات، وتفسير مقاييس الأداء.",
    projectDescEn:
      "Build an end-to-end pipeline to train a predictive model on synthetic data, compare algorithms, and interpret evaluation metrics.",
    imageUrl:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    sortOrder: 4,
  },
  {
    slug: "generative-ai-for-data-analysts",
    categoryKey: "ai-ml",
    categoryAr: "تعلّم الآلة والذكاء الاصطناعي",
    categoryEn: "Machine Learning & AI",
    levelKey: "beginner",
    levelAr: "مبتدئ",
    levelEn: "Beginner",
    titleAr: "الذكاء الاصطناعي التوليدي لمحللي البيانات",
    titleEn: "Generative AI for Data Analysts",
    summaryAr:
      "توظيف أدوات الذكاء الاصطناعي التوليدي بمسؤولية لتسريع كتابة الاستعلامات وتلخيص النتائج والتحقق من دقة المخرجات التحليلية.",
    summaryEn:
      "Use generative AI responsibly to accelerate query drafting, summarize insights, and rigorously verify analytical outputs.",
    targetAudienceAr:
      "محللو البيانات والأعمال والمديرون الراغبون في دمج الذكاء الاصطناعي التوليدي في عملهم اليومي بأمان.",
    targetAudienceEn:
      "Data and business analysts and managers looking to integrate generative AI safely into daily analytical workflows.",
    prerequisitesAr:
      "خبرة أساسية في قراءة التقارير أو التعامل مع الجداول؛ لا يشترط خبرة برمجية.",
    prerequisitesEn:
      "Basic experience reading reports or working with spreadsheets; no coding required.",
    objectivesAr: JSON.stringify([
      "صياغة أوامر (Prompts) دقيقة لمهام تحليل البيانات",
      "توليد ومراجعة استعلامات SQL وصيغ التحليل",
      "اكتشاف الأخطاء والهلوسة والتحقق من صحة المخرجات بالأرقام",
      "تطبيق ضوابط الخصوصية وحماية البيانات الحساسة",
    ]),
    objectivesEn: JSON.stringify([
      "Craft precise prompts for data analysis tasks",
      "Draft and review SQL queries and analytical formulas",
      "Detect hallucinations and verify outputs against source numbers",
      "Apply data privacy safeguards when working with sensitive data",
    ]),
    syllabusAr: JSON.stringify([
      "كيف تعمل النماذج اللغوية الكبيرة وحدودها في التحليل",
      "هندسة الأوامر لمحللي البيانات",
      "المساعدة في SQL وExcel وتلخيص الجداول",
      "منهجية التحقق من المخرجات واكتشاف الأخطاء",
      "سياسات الخصوصية وعدم مشاركة البيانات السرية",
      "تطبيق عملي: إعداد تقرير تحليلي والتحقق من مخرجاته",
    ]),
    syllabusEn: JSON.stringify([
      "How LLMs work and their limits in quantitative analysis",
      "Prompt engineering for data analysts",
      "Assisting with SQL, Excel formulas, and table summaries",
      "Output verification and error-detection workflows",
      "Privacy practices and avoiding sensitive data exposure",
      "Capstone: Analytical report drafting and output verification",
    ]),
    durationAr: "3 أسابيع (15 ساعة تدريبية)",
    durationEn: "3 weeks (15 training hours)",
    deliveryAr: "حضوري أو عن بُعد (تفاعلي مباشر)",
    deliveryEn: "In-person or live online",
    scheduleAr: "يُعلن الموعد لاحقًا",
    scheduleEn: "Schedule to be announced",
    feeAr: "استفسر عن الرسوم",
    feeEn: "Inquire for fees",
    projectTitleAr: "مشروع إعداد تقرير تحليلي والتحقق من مخرجاته",
    projectTitleEn: "Analytical Report & Output Verification Project",
    projectDescAr:
      "إعداد تقرير تحليلي متكامل بمساعدة الذكاء الاصطناعي التوليدي مع توثيق خطوات التحقق الرقمي والمنطقي من كل مخرج.",
    projectDescEn:
      "Produce an analytical report assisted by generative AI while documenting numerical and logical verification of every output.",
    imageUrl:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    sortOrder: 5,
  },
];

const services = [
  {
    slug: "data-quality-assessment",
    titleAr: "تقييم جودة البيانات",
    titleEn: "Data Quality Assessment",
    summaryAr:
      "فحص شامل لمصادر البيانات الحالية لاكتشاف الثغرات والتكرار والتعارضات ووضع خطة عملية لرفع موثوقية التقارير.",
    summaryEn:
      "Comprehensive audit of existing data sources to uncover gaps, duplicates, and inconsistencies with an actionable remediation plan.",
    deliverableAr: "تقرير بالفجوات وقواعد التحقق وأولويات المعالجة.",
    deliverableEn:
      "Gap analysis report, validation rules, and prioritized remediation roadmap.",
    detailsAr:
      "نراجع بنية الجداول وحقول الإدخال ومعدلات الاكتمال والدقة، ونصمم قواعد تحقق آلية قابلة للتطبيق فورًا.",
    detailsEn:
      "We review table schemas, input fields, completeness, and accuracy rates, and define automated validation rules ready for immediate adoption.",
    iconName: "ShieldCheck",
    featured: true,
    sortOrder: 1,
  },
  {
    slug: "dashboard-design",
    titleAr: "تصميم لوحات المؤشرات",
    titleEn: "Dashboard Design",
    summaryAr:
      "بناء لوحات مؤشرات تنفيذية وتشغيلية واضحة تساعد القيادات والفرق على متابعة الأداء واتخاذ القرار بسرعة.",
    summaryEn:
      "Design clear executive and operational dashboards that help leadership and teams track performance and act quickly.",
    deliverableAr: "لوحة Power BI مع تعريف المؤشرات ومصادر البيانات.",
    deliverableEn:
      "Power BI dashboard with KPI definitions and documented data sources.",
    detailsAr:
      "نربط المؤشرات بأهداف العمل، ونوحّد تعريفاتها في قاموس بيانات واضح، ونصمم واجهة سهلة القراءة على مختلف الشاشات.",
    detailsEn:
      "We align KPIs with business goals, standardize definitions in a clear data dictionary, and craft an intuitive visual layout.",
    iconName: "BarChart3",
    featured: true,
    sortOrder: 2,
  },
  {
    slug: "reporting-automation",
    titleAr: "أتمتة التقارير الدورية",
    titleEn: "Periodic Reporting Automation",
    summaryAr:
      "تقليل العمل اليدوي المتكرر في إعداد التقارير الأسبوعية والشهرية عبر مسارات تحديث موثوقة وقابلة للتتبع.",
    summaryEn:
      "Eliminate repetitive manual work in weekly and monthly reporting through reliable, traceable refresh pipelines.",
    deliverableAr: "آلية لتحديث التقارير ودليل لتشغيلها.",
    deliverableEn: "Automated reporting pipeline and an operations runbook.",
    detailsAr:
      "نحوّل ملفات Excel المتفرقة إلى تدفق بيانات منظم يحدّث التقارير دوريًا مع تنبيهات واضحة عند أي خلل.",
    detailsEn:
      "We transform fragmented spreadsheets into a structured data workflow with scheduled refreshes and clear failure alerts.",
    iconName: "Workflow",
    featured: true,
    sortOrder: 3,
  },
  {
    slug: "ai-opportunity-assessment",
    titleAr: "تقييم فرص استخدام الذكاء الاصطناعي",
    titleEn: "AI Opportunity Assessment",
    summaryAr:
      "تقييم موضوعي لحالات استخدام الذكاء الاصطناعي داخل المؤسسة بناءً على جاهزية البيانات والأثر المتوقع.",
    summaryEn:
      "Objective evaluation of AI use cases across your organization based on data readiness and expected business impact.",
    deliverableAr: "تقرير عن جدوى حالات الاستخدام ومتطلبات تنفيذها.",
    deliverableEn:
      "Feasibility report covering prioritized use cases and implementation requirements.",
    detailsAr:
      "نساعدكم على تجنب الاستثمارات غير المجدية عبر ترتيب الأولويات وتحديد المتطلبات التقنية والتنظيمية لكل حالة.",
    detailsEn:
      "We help you avoid low-impact investments by ranking use cases and specifying technical and governance requirements.",
    iconName: "Sparkles",
    featured: true,
    sortOrder: 4,
  },
  {
    slug: "team-training",
    titleAr: "تدريب الفرق",
    titleEn: "Team Training",
    summaryAr:
      "برامج تدريبية مخصصة لرفع كفاءة فرق العمل في SQL وPower BI وPython والذكاء الاصطناعي التوليدي.",
    summaryEn:
      "Tailored training programs to upskill teams in SQL, Power BI, Python, and generative AI.",
    deliverableAr: "خطة تدريب مبنية على أدوار الموظفين ومهاراتهم.",
    deliverableEn:
      "Role-based training plan tailored to employee skills and workflows.",
    detailsAr:
      "نصمم المسار التدريبي بناءً على تقييم مستوى الفريق وأدواته الحالية، مع تطبيقات عملية قريبة من طبيعة عملكم.",
    detailsEn:
      "We design the curriculum around your team's current skill levels and tools, using practical exercises aligned with your domain.",
    iconName: "Users",
    featured: false,
    sortOrder: 5,
  },
];

const projects = [
  {
    slug: "sales-performance-dashboard",
    titleAr: "لوحة متابعة أداء المبيعات والربحية",
    titleEn: "Sales & Profitability Performance Dashboard",
    domainAr: "ذكاء الأعمال والتجزئة",
    domainEn: "Business Intelligence & Retail",
    analyticalQuestionAr:
      "ما المنتجات والفروع التي تقود نمو الإيرادات، وأين تتآكل الهوامش الربحية؟",
    analyticalQuestionEn:
      "Which products and branches drive revenue growth, and where are profit margins eroding?",
    toolAr: "Power BI + Power Query + DAX",
    toolEn: "Power BI + Power Query + DAX",
    deliverableAr:
      "لوحة مؤشرات تفاعلية من 3 صفحات مع مقاييس النمو السنوي وتحليل سلة المشتريات.",
    deliverableEn:
      "3-page interactive dashboard with YoY growth metrics and basket analysis.",
    summaryAr:
      "نموذج تطبيقي يوضح كيف تتحول بيانات الفواتير اليومية إلى رؤية واضحة لأداء الفروع والمنتجات.",
    summaryEn:
      "A practical showcase demonstrating how daily invoice records transform into clear branch and product performance visibility.",
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    sortOrder: 1,
  },
  {
    slug: "budget-execution-analysis",
    titleAr: "تحليل تنفيذ الموازنة والانحرافات المالية",
    titleEn: "Budget Execution & Variance Analysis",
    domainAr: "التحليل المالي",
    domainEn: "Financial Analytics",
    analyticalQuestionAr:
      "ما بنود المصروفات الأكثر انحرافًا عن الموازنة المعتمدة خلال الربعين الأول والثاني؟",
    analyticalQuestionEn:
      "Which expense categories show the highest variance against the approved budget in Q1 and Q2?",
    toolAr: "Python (Pandas & Matplotlib) + SQL",
    toolEn: "Python (Pandas & Matplotlib) + SQL",
    deliverableAr:
      "تقرير تحليلي آلي يحدد نسب الصرف والانحرافات الشهرية حسب الإدارة.",
    deliverableEn:
      "Automated analytical report detailing burn rates and monthly variances by department.",
    summaryAr:
      "تطبيق عملي لربط بيانات الموازنة التقديرية بالصرف الفعلي واكتشاف الانحرافات مبكرًا.",
    summaryEn:
      "A practical workflow connecting planned budgets with actuals to surface spending variances early.",
    imageUrl:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
    sortOrder: 2,
  },
  {
    slug: "data-quality-audit-showcase",
    titleAr: "تقييم جودة بيانات العملاء والطلبات",
    titleEn: "Customer & Order Data Quality Assessment",
    domainAr: "حوكمة وجودة البيانات",
    domainEn: "Data Governance & Quality",
    analyticalQuestionAr:
      "ما نسبة السجلات المكررة والناقصة التي تؤثر على دقة تقارير الاحتفاظ بالعملاء؟",
    analyticalQuestionEn:
      "What share of duplicate and incomplete records distorts customer retention reporting?",
    toolAr: "SQL + Python Data Profiling",
    toolEn: "SQL + Python Data Profiling",
    deliverableAr:
      "تقرير فحص جودة البيانات وقائمة قواعد التحقق المقترحة قبل الترحيل.",
    deliverableEn:
      "Data quality scorecard and recommended validation rules prior to migration.",
    summaryAr:
      "عرض تطبيقي لكيفية قياس جودة البيانات كميًا قبل بناء اللوحات أو النماذج التنبؤية.",
    summaryEn:
      "A practical demonstration of quantifying data quality before building dashboards or predictive models.",
    imageUrl:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80",
    sortOrder: 3,
  },
];

async function main() {
  for (const course of courses) {
    await prisma.course.upsert({
      where: { slug: course.slug },
      update: course,
      create: course,
    });
  }

  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      update: service,
      create: service,
    });
  }

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }

  console.log("Seeded Data insights database successfully.");
}

main()
  .catch((e) => {
    console.error("Seed error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

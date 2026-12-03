export type Locale = "ar" | "en";

export const locales: Locale[] = ["ar", "en"];
export const defaultLocale: Locale = "ar";

export function isValidLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

export function getDirection(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export const dictionary = {
  ar: {
    brand: "Data insights",
    langName: "العربية",
    switchLangLabel: "English",
    nav: {
      home: "الرئيسية",
      courses: "الدورات",
      consulting: "الاستشارات",
      projects: "المشاريع التطبيقية",
      about: "عن المركز",
      contact: "تواصل معنا",
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة",
    },
    home: {
      heroBadge: "مركز تدريب واستشارات في تحليل البيانات والذكاء الاصطناعي",
      heroTitle: "تعلّم تحليل البيانات وطبّقه على مشكلات حقيقية",
      heroSubtitle:
        "في Data insights نؤهّل الأفراد وفرق العمل عبر دورات عملية قائمة على المشاريع، ونساعد الشركات والمؤسسات على بناء لوحات المؤشرات، أتمتة التقارير، وتقييم فرص الذكاء الاصطناعي.",
      ctaExploreCourses: "استكشف الدورات",
      ctaRequestConsultation: "اطلب استشارة",
      ctaTeamTraining: "اطلب تدريبًا لفريقك",
      featuredCoursesTitle: "دوراتنا المختارة",
      featuredCoursesSubtitle:
        "مسارات عملية مركّزة تبدأ من الأساسيات وتنتهي بمشروع تطبيقي قابل للعرض.",
      viewAllCourses: "عرض جميع الدورات",
      consultingTitle: "خدمات الاستشارات والمؤسسات",
      consultingSubtitle:
        "حلول عملية مصممة لرفع جودة البيانات، تسريع التقارير، وتوجيه قرارات الذكاء الاصطناعي.",
      viewAllServices: "استكشف جميع الخدمات",
      howWeWorkTitle: "كيف نعمل في Data insights",
      howWeWorkSubtitle:
        "نجمع بين التطبيق العملي المباشر والوضوح المنهجي في التدريب والاستشارات.",
      howWeWorkSteps: [
        {
          title: "تعلّم بالممارسة",
          desc: "كل دورة ترتبط بمشروع تطبيقي يحاكي بيانات ومشكلات واقعية في بيئة العمل.",
        },
        {
          title: "مخرجات واضحة للمؤسسات",
          desc: "نحدد النطاق والمخرج المتوقع منذ البداية، من قواعد التحقق إلى لوحات المؤشرات.",
        },
        {
          title: "نقل المعرفة للفريق",
          desc: "نسلّم الحلول مع توثيق عملي وتدريب يمكّن فريقك من التشغيل والتطوير ذاتيًا.",
        },
      ],
    },
    courses: {
      pageTitle: "الدورات التدريبية",
      pageDescription:
        "تصفّح دورات Data insights العملية في SQL وPower BI وPython وتعلّم الآلة والذكاء الاصطناعي التوليدي.",
      searchPlaceholder: "ابحث باسم الدورة أو المهارة...",
      allCategories: "جميع المجالات",
      allLevels: "جميع المستويات",
      filterLabel: "تصفية الدورات",
      noResults: "لا توجد دورات مطابقة لخيارات البحث الحالية.",
      resetFilters: "إعادة ضبط الفلاتر",
      viewDetails: "تفاصيل الدورة",
      targetAudience: "الفئة المستهدفة",
      prerequisites: "المتطلبات المسبقة",
      objectives: "أهداف الدورة",
      syllabus: "محاور الدورة",
      duration: "المدة",
      delivery: "طريقة التقديم",
      schedule: "الموعد",
      fee: "الرسوم",
      capstoneProject: "المشروع التطبيقي",
      registerInterest: "سجّل اهتمامك",
      backToCourses: "العودة إلى الدورات",
      interestFormTitle: "سجّل اهتمامك بالدورة",
      interestFormSubtitle:
        "أدخل بياناتك وسيتواصل معك فريقنا عند فتح باب التسجيل أو لتنسيق التدريب.",
      selectedCourse: "الدورة المختارة",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      submitInterest: "إرسال التسجيل",
      submitting: "جارٍ الإرسال...",
      interestSuccess:
        "تم تسجيل اهتمامك بنجاح في قاعدة البيانات. سيتواصل معك فريق Data insights قريبًا.",
    },
    consulting: {
      pageTitle: "الاستشارات وخدمات المؤسسات",
      pageDescription:
        "خدمات استشارية متخصصة في تقييم جودة البيانات، تصميم لوحات المؤشرات، أتمتة التقارير، وتدريب الفرق.",
      expectedDeliverable: "المخرج المتوقع",
      workStagesTitle: "مراحل العمل الأربع",
      workStagesSubtitle:
        "منهجية واضحة تضمن توافق المخرجات مع احتياجات العمل الفعلية.",
      stages: [
        {
          step: "01",
          title: "فهم الاحتياج",
          desc: "جلسة استكشافية لفهم التحديات الحالية، مصادر البيانات، وأهداف الفريق.",
        },
        {
          step: "02",
          title: "تحديد النطاق والمخرجات",
          desc: "الاتفاق على خطة عمل واضحة، المخرجات المتوقعة، والجدول الزمني.",
        },
        {
          step: "03",
          title: "التنفيذ",
          desc: "بناء الحلول أو تنفيذ التقييم أو تقديم التدريب التفاعلي مع مراجعات دورية.",
        },
        {
          step: "04",
          title: "التسليم",
          desc: "تسليم المخرجات النهائية، التوثيق، ونقل المعرفة لضمان الاستدامة.",
        },
      ],
      formTitle: "اطلب استشارة أو تدريبًا لفريقك",
      formSubtitle:
        "شاركنا احتياج مؤسستك باختصار. يرجى وصف المشكلة دون إدخال أي بيانات سرية أو حساسة.",
      fullName: "الاسم الكامل",
      organization: "الجهة / الشركة",
      email: "البريد الإلكتروني المهني",
      service: "الخدمة المطلوبة",
      selectService: "اختر الخدمة",
      needDescription: "وصف مختصر للاحتياج",
      needPlaceholder:
        "صف التحدي أو الهدف باختصار دون إدخال بيانات سرية أو أرقام خاصة...",
      privacyNote: "تنبيه: يرجى وصف المشكلة دون إدخال بيانات سرية.",
      submitRequest: "إرسال الطلب",
      requestSuccess:
        "تم استلام طلب الاستشارة وحفظه بنجاح. سيتواصل معك مستشارنا قريبًا.",
      ctaTeamTraining: "اطلب تدريبًا لفريقك",
    },
    projects: {
      pageTitle: "المشاريع التطبيقية",
      pageDescription:
        "نماذج تطبيقية توضّح أسلوب Data insights في تحويل الأسئلة التحليلية إلى مخرجات عملية.",
      demoBadge: "مشروع توضيحي ببيانات افتراضية",
      analyticalQuestion: "السؤال التحليلي",
      toolUsed: "الأداة المستخدمة",
      deliverable: "المخرج",
    },
    about: {
      pageTitle: "عن المركز",
      pageDescription:
        "تعرّف على رسالة Data insights وأسلوبه العملي في التدريب والاستشارات.",
      missionTitle: "رسالتنا",
      missionText:
        "تمكين الأفراد والفرق والمؤسسات من توظيف تحليل البيانات والذكاء الاصطناعي لحل مشكلات العمل الحقيقية بأسلوب عملي، واضح، وقابل للتطبيق المباشر.",
      approachTitle: "أسلوبنا في التدريب والاستشارات",
      approachPoints: [
        "التركيز على المهارات المطلوبة فعليًا في سوق العمل دون حشو نظري.",
        "ربط كل مسار تدريبي بمشروع تطبيقي يعكس تحديات واقعية.",
        "تقديم استشارات تبدأ بفهم المشكلة وتنتهي بمخرج موثق وقابل للتشغيل.",
      ],
      teamNoticeTitle: "المدربون والشركاء والاعتمادات",
      teamNoticeText:
        "يعمل المركز مع نخبة من الممارسين في تحليل البيانات وذكاء الأعمال وهندسة التقارير. تُنشر أسماء المدربين والشركاء والاعتمادات الرسمية هنا فور توثيقها وتأكيدها.",
    },
    contact: {
      pageTitle: "تواصل معنا",
      pageDescription:
        "تواصل مع فريق Data insights للاستفسار عن الدورات أو طلب استشارة أو تدريب للفرق.",
      formTitle: "أرسل رسالة",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      subject: "الموضوع",
      message: "الرسالة",
      sendMessage: "إرسال الرسالة",
      contactSuccess: "تم إرسال رسالتك وحفظها بنجاح. شكرًا لتواصلك معنا.",
      infoTitle: "بيانات التواصل",
      emailLabel: "البريد الإلكتروني",
      phoneLabel: "الهاتف",
      locationLabel: "الموقع",
      hoursLabel: "ساعات العمل",
      socialsTitle: "المنصات الاجتماعية",
    },
    forms: {
      demoModeBadge: "نموذج تجريبي — الحفظ في قاعدة البيانات معطّل في بيئة المعاينة",
      demoModeSuccess:
        "تم التحقق من البيانات بنجاح (نموذج تجريبي: الحفظ الفعلي في قاعدة البيانات معطّل في بيئة المعاينة).",
      validationError: "يرجى التحقق من الحقول المطلوبة وإدخال بيانات صحيحة.",
      serverError: "حدث خطأ غير متوقع أثناء إرسال الطلب. يرجى المحاولة لاحقًا.",
    },
    footer: {
      tagline:
        "مركز تدريب واستشارات عملي في تحليل البيانات والذكاء الاصطناعي للأفراد والشركات.",
      quickLinks: "روابط سريعة",
      contactUs: "تواصل معنا",
      rights: "جميع الحقوق محفوظة.",
    },
  },
  en: {
    brand: "Data insights",
    langName: "English",
    switchLangLabel: "العربية",
    nav: {
      home: "Home",
      courses: "Courses",
      consulting: "Consulting",
      projects: "Projects",
      about: "About",
      contact: "Contact",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    home: {
      heroBadge: "Practical Data Analytics & AI Training & Consulting Center",
      heroTitle: "Learn data analytics by solving real-world problems",
      heroSubtitle:
        "At Data insights, we equip individuals and teams through hands-on, project-based courses, and help organizations build dashboards, automate reporting, and evaluate AI opportunities.",
      ctaExploreCourses: "Explore Courses",
      ctaRequestConsultation: "Request a Consultation",
      ctaTeamTraining: "Request Team Training",
      featuredCoursesTitle: "Featured Courses",
      featuredCoursesSubtitle:
        "Focused, practical tracks that start from fundamentals and end with a portfolio-ready capstone project.",
      viewAllCourses: "View All Courses",
      consultingTitle: "Consulting & Enterprise Services",
      consultingSubtitle:
        "Practical engagements designed to improve data quality, accelerate reporting, and guide AI adoption.",
      viewAllServices: "Explore All Services",
      howWeWorkTitle: "How We Work at Data insights",
      howWeWorkSubtitle:
        "We combine hands-on practice with structured methodology across training and consulting.",
      howWeWorkSteps: [
        {
          title: "Learn by Doing",
          desc: "Every course is anchored in a practical project modeled on real workplace data and questions.",
        },
        {
          title: "Clear Enterprise Deliverables",
          desc: "We define scope and expected outputs upfront—from validation rules to executive dashboards.",
        },
        {
          title: "Knowledge Transfer",
          desc: "We hand over solutions with clear documentation and training so your team can run them independently.",
        },
      ],
    },
    courses: {
      pageTitle: "Training Courses",
      pageDescription:
        "Explore Data insights hands-on courses in SQL, Power BI, Python, Machine Learning, and Generative AI.",
      searchPlaceholder: "Search by course title or skill...",
      allCategories: "All Categories",
      allLevels: "All Levels",
      filterLabel: "Filter courses",
      noResults: "No courses match your current search or filter criteria.",
      resetFilters: "Reset Filters",
      viewDetails: "Course Details",
      targetAudience: "Target Audience",
      prerequisites: "Prerequisites",
      objectives: "Learning Objectives",
      syllabus: "Course Syllabus",
      duration: "Duration",
      delivery: "Delivery Format",
      schedule: "Schedule",
      fee: "Tuition Fee",
      capstoneProject: "Capstone Project",
      registerInterest: "Register Your Interest",
      backToCourses: "Back to Courses",
      interestFormTitle: "Register Your Interest",
      interestFormSubtitle:
        "Leave your details and our team will reach out when enrollment opens or to arrange team training.",
      selectedCourse: "Selected Course",
      fullName: "Full Name",
      email: "Email Address",
      submitInterest: "Submit Registration",
      submitting: "Submitting...",
      interestSuccess:
        "Your interest has been saved to our database. The Data insights team will contact you soon.",
    },
    consulting: {
      pageTitle: "Consulting & Enterprise Services",
      pageDescription:
        "Specialized consulting in data quality assessment, dashboard design, reporting automation, AI readiness, and team training.",
      expectedDeliverable: "Expected Deliverable",
      workStagesTitle: "Our Four-Stage Process",
      workStagesSubtitle:
        "A clear methodology ensuring deliverables match real business needs.",
      stages: [
        {
          step: "01",
          title: "Understand the Need",
          desc: "Discovery session to understand current challenges, data sources, and team goals.",
        },
        {
          step: "02",
          title: "Define Scope & Deliverables",
          desc: "Align on a clear work plan, expected deliverables, and timeline.",
        },
        {
          step: "03",
          title: "Execute",
          desc: "Build the solution, conduct the assessment, or deliver interactive training with regular check-ins.",
        },
        {
          step: "04",
          title: "Deliver & Handover",
          desc: "Hand over final deliverables, documentation, and knowledge transfer for long-term sustainability.",
        },
      ],
      formTitle: "Request a Consultation or Team Training",
      formSubtitle:
        "Share your organization's needs briefly. Please describe the problem without entering confidential data.",
      fullName: "Full Name",
      organization: "Organization / Company",
      email: "Work Email",
      service: "Requested Service",
      selectService: "Select a service",
      needDescription: "Brief Description of Your Need",
      needPlaceholder:
        "Describe the challenge or goal briefly without entering confidential or sensitive data...",
      privacyNote:
        "Note: Please describe the problem without entering confidential data.",
      submitRequest: "Submit Request",
      requestSuccess:
        "Your consultation request has been saved. Our consultant will reach out shortly.",
      ctaTeamTraining: "Request Team Training",
    },
    projects: {
      pageTitle: "Applied Projects",
      pageDescription:
        "Practical showcases illustrating how Data insights turns analytical questions into actionable deliverables.",
      demoBadge: "Demo project using synthetic data",
      analyticalQuestion: "Analytical Question",
      toolUsed: "Tool Used",
      deliverable: "Deliverable",
    },
    about: {
      pageTitle: "About Us",
      pageDescription:
        "Learn about Data insights' mission and practical approach to training and consulting.",
      missionTitle: "Our Mission",
      missionText:
        "Empowering individuals, teams, and organizations to apply data analytics and AI to real-world business problems in a practical, clear, and immediately actionable way.",
      approachTitle: "Our Training & Consulting Approach",
      approachPoints: [
        "Focus on practical skills demanded by the market without unnecessary theory.",
        "Anchor every training track in an applied project reflecting real-world challenges.",
        "Deliver consulting engagements that start with problem discovery and end with documented, operable outputs.",
      ],
      teamNoticeTitle: "Instructors, Partners & Accreditations",
      teamNoticeText:
        "Data insights collaborates with experienced practitioners in data analytics, business intelligence, and reporting engineering. Verified instructor profiles, partners, and accreditations are published here once confirmed.",
    },
    contact: {
      pageTitle: "Contact Us",
      pageDescription:
        "Get in touch with the Data insights team for course inquiries, consulting, or team training.",
      formTitle: "Send a Message",
      fullName: "Full Name",
      email: "Email Address",
      subject: "Subject",
      message: "Message",
      sendMessage: "Send Message",
      contactSuccess:
        "Your message has been sent and saved. Thank you for reaching out.",
      infoTitle: "Contact Information",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      hoursLabel: "Working Hours",
      socialsTitle: "Social Channels",
    },
    forms: {
      demoModeBadge: "Demo Form — Database writes are disabled in preview mode",
      demoModeSuccess:
        "Validated successfully (Demo form: database persistence is disabled in preview mode).",
      validationError: "Please check the required fields and enter valid details.",
      serverError:
        "An unexpected error occurred while submitting. Please try again later.",
    },
    footer: {
      tagline:
        "Practical data analytics and AI training and consulting center for individuals and enterprises.",
      quickLinks: "Quick Links",
      contactUs: "Contact Us",
      rights: "All rights reserved.",
    },
  },
} as const;

export function getDictionary(locale: Locale) {
  return dictionary[locale];
}

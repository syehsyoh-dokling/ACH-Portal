(function () {
  const body = document.body;
  const html = document.documentElement;
  const config = window.portalConfig || JSON.parse(body.dataset.portalConfig || "{}");
  const apiBase = (config.api_base || "api").replace(/\/+$/, "");

  const translations = {
    en: {
      "nav.solutions": "Solutions",
      "nav.features": "Features",
      "nav.pricing": "Pricing",
      "nav.support": "Support",
      "nav.activation": "Activation",
      "buttons.requestAccess": "Request Demo",
      "buttons.login": "Login",
      "buttons.downloadInstaller": "Download Installer ZIP",
      "buttons.downloadProductSheet": "Start Registration",
      "buttons.learnMoreLibrary": "Explore Incident Workflow",
      "buttons.submitActivation": "Submit Activation Request",
      "buttons.submitRegistration": "Submit Registration",
      "buttons.continueDownload": "Continue to Download",
      "buttons.downloadManualInstaller": "Download Manual Installer",
      "buttons.back": "Back",
      "hero.badge": "Healthcare Policy, Compliance & Quality Management Platform",
      "hero.title": "<span class=\"hero-line\">Healthcare Policy,</span><span class=\"hero-line\">Compliance, and</span><span class=\"hero-line\">Quality Management</span><span class=\"hero-line\">for Hospitals and Clinics</span>",
      "hero.standardsTitle": "Supports operational alignment with",
      "hero.nationalStandards": "National Healthcare Standards",
      "hero.pill1": "Policy Governance",
      "hero.pill2": "Audit Readiness",
      "hero.pill3": "Executive Visibility",
      "hero.regionNote": "Designed in alignment with national healthcare compliance expectations across Arab countries and accreditation-driven care environments.",
      "hero.summary1": "Arab Compliance Hub centralizes policies, controls, audits, incidents, reporting, and quality workflows in one structured platform built for hospitals, clinics, and healthcare quality teams.",
      "hero.summary2": "Designed to support policy governance, audit readiness, executive visibility, accreditation preparation, and standards-based operational compliance.",
      "hero.metric1": "policy access",
      "hero.metric2": "approval flow",
      "hero.metric3": "ready structure",
      "solutions.item1Title": "Streamline",
      "solutions.item1Text": "Intelligent document control and workflow management software automates policy access, review, approval, and attestation.",
      "solutions.item2Title": "Simplify",
      "solutions.item2Text": "Intuitive, searchable, bilingual interfaces give teams fast access to policies, standards, tasks, evidence, and dashboards.",
      "solutions.item3Title": "Regulate",
      "solutions.item3Text": "Automated tracking, audit trails, controlled versioning, and policy acknowledgment help maintain regulatory readiness.",
      "library.kicker": "Incident Reporting",
      "library.title": "Capture, investigate, and track incidents in one controlled workflow",
      "library.item1": "Centralized incident capture for quality and safety events",
      "library.item2": "Structured investigation and follow-up workflow",
      "library.item3": "Priority, status, and ownership tracking",
      "library.item4": "Integrated corrective and preventive action visibility",
      "library.item5": "Real-time activity history and audit evidence",
      "library.item6": "Role-based actions for view, edit, investigate, and archive",
      "library.item7": "Faster escalation and operational response",
      "library.item8": "Aligned with broader governance and compliance workflows",
      "library.summary": "Arab Compliance Hub gives healthcare teams one place to report incidents, investigate root causes, monitor action status, and keep every step visible for audit and quality review.",
      "capabilities.kicker": "Product Features",
      "capabilities.title": "Policy manager product features for healthcare governance",
      "capabilities.panel1Title": "Policy Management",
      "capabilities.pm1": "Approval Process Control",
      "capabilities.pm2": "Attestation",
      "capabilities.pm3": "Audit Trails",
      "capabilities.pm4": "Policy Creation",
      "capabilities.pm5": "Policy Library",
      "capabilities.pm6": "Policy Metadata Management",
      "capabilities.pm7": "Policy Training",
      "capabilities.pm8": "Reporting and Analytics",
      "capabilities.pm9": "Workflow Management",
      "capabilities.pm10": "Version Control",
      "capabilities.panel2Title": "Create & Import Policies",
      "capabilities.ci1": "Easily create new policies",
      "capabilities.ci2": "Import existing policies",
      "capabilities.ci3": "Dedicated account manager",
      "capabilities.ci4": "One-click policy distribution",
      "capabilities.panel3Title": "Automatic Versioning",
      "capabilities.av1": "Policy version history",
      "capabilities.av2": "Track each employee policy version",
      "capabilities.av3": "Check who is not up to date with the latest policy release",
      "capabilities.panel4Title": "Digital Signatures",
      "capabilities.ds1": "Signature notifications",
      "capabilities.ds2": "Signature reporting and exports",
      "capabilities.ds3": "Saved employee signatures for future policies",
      "capabilities.ds4": "Signature version tracking",
      "capabilities.panel5Title": "Security & Privacy Compliance",
      "capabilities.sp1": "Role-based access and controlled privileges",
      "capabilities.sp2": "Enterprise-grade security and service levels",
      "capabilities.sp3": "Customer-managed deployment options",
      "ratings.kicker": "Reporting Center",
      "ratings.title": "Operational and executive reporting built from live compliance data",
      "ratings.featuresTitle": "Reporting Workflows",
      "ratings.searchPlaceholder": "Generate, review, print, and export reports",
      "ratings.f1Title": "Quick Report Generator",
      "ratings.f1Text": "Create reports by type, time period, and format from one guided workflow.",
      "ratings.f2Title": "Scheduled Reporting Views",
      "ratings.f2Text": "Track recurring compliance and controls reports in one organized workspace.",
      "ratings.f3Title": "Print and Download Actions",
      "ratings.f3Text": "View, print, and download reports directly from the reporting center.",
      "ratings.f4Title": "Department-Level Visibility",
      "ratings.f4Text": "Support leadership review with consolidated snapshots across standards and departments.",
      "ratings.f5Title": "Multiple Output Formats",
      "ratings.f5Text": "Prepare reports for operational review, presentation, printing, or export workflows.",
      "ratings.f6Title": "Live Operational Reporting",
      "ratings.f6Text": "Keep reporting tied to actual tasks, controls, incidents, and audit-related activities.",
      "ratings.review1Label": "Features",
      "ratings.review1Text": "Based on structured product reviews",
      "ratings.priceLabel": "Pricing",
      "ratings.priceValue": "Available by proposal",
      "ratings.priceText": "Deployment scope, modules, and rollout model can be aligned to healthcare organization size.",
      "ratings.review2Label": "Value for money",
      "ratings.review2Text": "Strong alignment between policy control, audit readiness, and executive reporting.",
      "support.kicker": "Support, customer service and training options",
      "support.title": "Designed for guided deployment, onboarding, and operational adoption",
      "support.supportTitle": "Support",
      "support.s1": "Email and help desk",
      "support.s2": "FAQs and knowledge base",
      "support.s3": "Documentation",
      "support.s4": "Phone coordination when arranged",
      "support.trainingTitle": "Training",
      "support.t1": "In person or live online",
      "support.t2": "Webinars",
      "support.t3": "Documentation and guided sessions",
      "support.t4": "Video walkthroughs",
      "support.deploymentTitle": "Deployment",
      "support.d1": "Web-based access",
      "support.d2": "Online and offline customer environments",
      "support.d3": "Installer-based or manual DevOps setup",
      "support.d4": "Customer-managed local infrastructure",
      "support.usersTitle": "Typical users",
      "support.u1": "Hospitals",
      "support.u2": "Clinics",
      "support.u3": "Quality departments",
      "support.u4": "Compliance and accreditation programs",
      "support.reviewLabel": "Customer service",
      "support.reviewText": "Optimized for implementation coordination, rollout support, and staged activation.",
      "activation.kicker": "Request Activation",
      "activation.title": "Submit your installation code after running the installer",
      "activation.text": "Use this after the installer generates the device or installation code on the customer server or device. The activation workflow links the registration email, deployment mode, and generated code for controlled provisioning.",
      "deploy.kicker": "Deployment Summary",
      "deploy.title": "Everything needed for controlled delivery",
      "deploy.item1": "Registration and deployment preference capture",
      "deploy.item2": "Installer download by operating system",
      "deploy.item3": "Activation request linked to registration email and unique code",
      "deploy.item4": "SMTP-based notification to the vendor team",
      "deploy.item5": "Draft .env and activation.json generation for review",
      "deploy.item6": "Suitable for online, hybrid, and local server delivery models",
      "footer.text": "Arab Compliance Hub helps healthcare organizations improve policy governance, compliance visibility, audit readiness, and quality operations through one structured platform.",
      "login.title": "Portal Login",
      "login.text": "Use your registered account to sign in to the vendor portal.",
      "login.email": "Email",
      "login.emailPlaceholder": "your registered email",
      "login.password": "Password",
      "login.passwordPlaceholder": "Enter your password",
      "login.submit": "Sign In",
      "modal.registerTitle": "Register Before Download",
      "modal.registerText": "Fill out this form first. After successful submission, the portal will continue to operating system and install location selection.",
      "modal.downloadTitle": "Choose Operating System and Deployment Reference",
      "modal.downloadText": "Select the operating system and the intended deployment reference. The installer package is accredicore-installer-final.zip. After download completes, move it to the folder you want, then extract it. The extracted folder will be named Arab-Compaliance-Hub-Installer.",
      "form.registrationEmail": "Registration Email",
      "form.registrationEmailPlaceholder": "same email used during registration",
      "form.institutionName": "Institution Name",
      "form.institutionNamePlaceholder": "Hospital or clinic name",
      "form.uniqueCode": "Unique App Code",
      "form.uniqueCodePlaceholder": "e.g. ACH-OFFLINE-72KQ-91PL",
      "form.deploymentMode": "Deployment Mode",
      "form.selectDeploymentMode": "Select deployment mode",
      "form.technicalNotes": "Technical Notes",
      "form.technicalNotesPlaceholder": "Optional machine, hostname, or support notes",
      "form.email": "Email",
      "form.country": "Country",
      "form.picName": "PIC Name",
      "form.whatsapp": "WhatsApp Number",
      "form.deploymentType": "Deployment Type",
      "form.selectDeploymentType": "Select deployment type",
      "form.city": "City / Region",
      "form.technicalNotesRegisterPlaceholder": "Optional hosting, server, or rollout notes",
      "form.operatingSystem": "Operating System",
      "form.selectOperatingSystem": "Select operating system",
      "form.preferredLocation": "Preferred Target Folder",
      "form.chooseLocation": "Choose location",
      "countries.ksa": "Saudi Arabia (KSA)",
      "countries.uae": "United Arab Emirates",
      "countries.qatar": "Qatar",
      "countries.kuwait": "Kuwait",
      "countries.bahrain": "Bahrain",
      "countries.oman": "Oman",
      "demo.title": "Schedule a Demo",
      "demo.subtitle": "Explore how our software can integrate with your process for an effective, secure solution.",
      "demo.firstName": "First name*",
      "demo.lastName": "Last name*",
      "demo.businessEmail": "Business email*",
      "demo.phone": "Phone number*",
      "demo.companyName": "Company name*",
      "demo.jobTitle": "Job title*",
      "demo.companyState": "Company state*",
      "demo.demoDateTime": "Date/time demo to schedule*",
      "demo.comments": "Comments / Additional Requests",
      "demo.submit": "Schedule Demo",
      "deployment.localOffline": "Local Server - Offline",
      "deployment.localOnline": "Local Server - Online",
      "modes.offline": "Offline",
      "modes.online": "Online",
      "modes.hybrid": "Hybrid",
      "os.windows": "Windows",
      "os.macos": "macOS",
      "os.linux": "Linux",
      "messages.downloadChooseOs": "Choose an operating system to continue.",
      "messages.downloadNotConfigured": "Installer URL for this operating system is not configured yet. Registration data is still saved and sent to admin.",
      "messages.downloadReady": "Attention!!: You are downloading accredicore-installer-final.zip. After the download completes, move it to your preferred folder, then extract it first. Open the extracted folder Arab-Compaliance-Hub-Installer and run the launcher for your OS: Start-Installer-for-windows.bat, Start-Installer-for-linux.sh, or Start-Installer-for-macos.command. index.html is only a start guide, not the real installer.",
      "messages.downloadPreview": "Attention!!: You are downloading accredicore-installer-final.zip. After the download completes, move it to your preferred folder, then extract it first. Open the extracted folder Arab-Compaliance-Hub-Installer and run the launcher for your OS: Start-Installer-for-windows.bat, Start-Installer-for-linux.sh, or Start-Installer-for-macos.command. index.html is only a start guide, not the real installer.",
      "messages.registrationSubmitting": "Submitting registration...",
      "messages.registrationSuccess": "Registration submitted successfully.",
      "messages.downloadSubmitting": "Saving download preference...",
      "messages.downloadSuccess": "Your personalized installer ZIP is downloading now. It already includes accredicore-installer-preference.json, so you only need this one ZIP file.",
      "messages.downloadFallback": "If your browser blocks the download, click the button below:",
      "messages.downloadFallbackReady": "Manual download button is ready. Click it if the ZIP did not download automatically.",
      "links.installerZip": "Download Personalized Installer ZIP",
      "messages.activationSubmitting": "Submitting activation request...",
      "messages.activationSuccess": "Activation request submitted successfully. Download both files, then return to the installer and import them in Step 6.",
      "messages.activationDownloadsReady": "Activation files are ready. Download both files, then return to the installer and import them.",
      "links.envFile": "Download .env",
      "links.activationJson": "Download activation.json",
      "messages.demoSubmitting": "Submitting demo request...",
      "messages.demoSuccess": "Demo request submitted successfully."
    },
    ar: {
      "nav.solutions": "الحلول",
      "nav.features": "المزايا",
      "nav.pricing": "التقارير",
      "nav.support": "الدعم",
      "nav.activation": "التفعيل",
      "buttons.requestAccess": "طلب عرض تجريبي",
      "buttons.login": "تسجيل الدخول",
      "buttons.downloadInstaller": "تنزيل ملف ZIP للمثبت",
      "buttons.downloadProductSheet": "ابدأ التسجيل",
      "buttons.learnMoreLibrary": "استكشف سير عمل الحوادث",
      "buttons.submitActivation": "إرسال طلب التفعيل",
      "buttons.submitRegistration": "إرسال التسجيل",
      "buttons.continueDownload": "المتابعة إلى التنزيل",
      "buttons.downloadManualInstaller": "تنزيل دليل التثبيت اليدوي",
      "buttons.back": "رجوع",
      "hero.badge": "منصة إدارة السياسات والامتثال والجودة للرعاية الصحية",
      "hero.title": "<span class=\"hero-line\">إدارة السياسات والامتثال</span><span class=\"hero-line\">والجودة</span><span class=\"hero-line\">للمستشفيات</span><span class=\"hero-line\">والعيادات</span>",
      "hero.standardsTitle": "تدعم التوافق التشغيلي مع",
      "hero.nationalStandards": "المعايير الصحية الوطنية",
      "hero.pill1": "حوكمة السياسات",
      "hero.pill2": "الجاهزية للتدقيق",
      "hero.pill3": "الرؤية التنفيذية",
      "hero.regionNote": "مصمم بما يتوافق مع متطلبات الامتثال الصحي الوطني في دول المنطقة العربية وبيئات الاعتماد الصحي.",
      "hero.summary1": "تجمع منصة عرب كومبلاينس هب السياسات والضوابط وعمليات التدقيق والحوادث والتقارير ومسارات الجودة في منصة واحدة منظمة للمستشفيات والعيادات وفرق الجودة الصحية.",
      "hero.summary2": "صُممت لدعم حوكمة السياسات والجاهزية للتدقيق والرؤية التنفيذية والاستعداد للاعتماد والامتثال التشغيلي المبني على المعايير.",
      "hero.metric1": "وصول إلى السياسات",
      "hero.metric2": "مسار الموافقات",
      "hero.metric3": "هيكل جاهز للتدقيق",
      "solutions.item1Title": "تبسيط العمل",
      "solutions.item1Text": "أتمتة الوصول إلى السياسات والمراجعة والموافقة والإقرار ضمن مسار عمل منظم وواضح.",
      "solutions.item2Title": "سهولة الاستخدام",
      "solutions.item2Text": "واجهات ثنائية اللغة وسهلة البحث تمنح الفرق وصولًا سريعًا إلى السياسات والمعايير والمهام ولوحات المتابعة.",
      "solutions.item3Title": "امتثال منظم",
      "solutions.item3Text": "التتبع الآلي وسجلات التدقيق والتحكم في الإصدارات والإقرارات يساعد على الحفاظ على الجاهزية التنظيمية.",
      "library.kicker": "نظام الإبلاغ عن الحوادث",
      "library.title": "التقاط الحوادث والتحقيق فيها ومتابعتها ضمن سير عمل منضبط",
      "library.item1": "تسجيل مركزي للحوادث المتعلقة بالجودة والسلامة",
      "library.item2": "سير عمل منظم للتحقيق والمتابعة",
      "library.item3": "تتبع الأولوية والحالة والمسؤولية",
      "library.item4": "رؤية أوضح للإجراءات التصحيحية والوقائية",
      "library.item5": "سجل نشاط حي وأدلة تدقيق لكل حالة",
      "library.item6": "إجراءات حسب الدور للعرض والتحرير والتحقيق والأرشفة",
      "library.item7": "تسريع التصعيد والاستجابة التشغيلية",
      "library.item8": "متوافق مع الحوكمة العامة ومسارات الامتثال",
      "library.summary": "تمنح عرب كومبلاينس هب فرق الرعاية الصحية مكانًا واحدًا للإبلاغ عن الحوادث والتحقيق في الأسباب الجذرية ومتابعة الإجراءات مع إبقاء كل خطوة مرئية للمراجعة والتدقيق.",
      "capabilities.kicker": "مزايا المنتج",
      "capabilities.title": "قدرات عملية لإدارة السياسات والحوكمة الصحية",
      "capabilities.panel1Title": "إدارة السياسات",
      "capabilities.pm1": "التحكم في عملية الموافقة",
      "capabilities.pm2": "الإقرار",
      "capabilities.pm3": "سجلات التدقيق",
      "capabilities.pm4": "إنشاء السياسات",
      "capabilities.pm5": "مكتبة السياسات",
      "capabilities.pm6": "إدارة البيانات الوصفية للسياسات",
      "capabilities.pm7": "تدريب السياسات",
      "capabilities.pm8": "التقارير والتحليلات",
      "capabilities.pm9": "إدارة سير العمل",
      "capabilities.pm10": "التحكم في الإصدارات",
      "capabilities.panel2Title": "إنشاء واستيراد السياسات",
      "capabilities.ci1": "إنشاء سياسات جديدة بسهولة",
      "capabilities.ci2": "استيراد السياسات الحالية",
      "capabilities.ci3": "إدارة منظمة للمحتوى",
      "capabilities.ci4": "توزيع السياسات بنقرة واحدة",
      "capabilities.panel3Title": "إدارة الإصدارات تلقائيًا",
      "capabilities.av1": "سجل إصدارات السياسات",
      "capabilities.av2": "تتبع إصدار السياسة لكل موظف",
      "capabilities.av3": "معرفة من لم يطّلع على أحدث إصدار",
      "capabilities.panel4Title": "التوقيعات الرقمية",
      "capabilities.ds1": "إشعارات التوقيع",
      "capabilities.ds2": "تقارير وتصدير التوقيعات",
      "capabilities.ds3": "حفظ تواقيع الموظفين للاستخدام لاحقًا",
      "capabilities.ds4": "تتبع إصدارات التوقيع",
      "capabilities.panel5Title": "الخصوصية وأمن الامتثال",
      "capabilities.sp1": "صلاحيات مبنية على الأدوار وتحكم منظم",
      "capabilities.sp2": "مستويات أمان وخدمة مؤسسية",
      "capabilities.sp3": "خيارات نشر يديرها العميل",
      "ratings.kicker": "مركز التقارير",
      "ratings.title": "تقارير تشغيلية وتنفيذية مبنية على بيانات الامتثال الحية",
      "ratings.featuresTitle": "مسارات إعداد التقارير",
      "ratings.searchPlaceholder": "إنشاء التقارير ومراجعتها وطباعتها وتصديرها",
      "ratings.f1Title": "مولد التقارير السريع",
      "ratings.f1Text": "إنشاء التقارير حسب النوع والفترة الزمنية والصيغة من خلال مسار موجه.",
      "ratings.f2Title": "عروض التقارير المجدولة",
      "ratings.f2Text": "متابعة تقارير الامتثال والضوابط الدورية ضمن مساحة عمل منظمة.",
      "ratings.f3Title": "العرض والطباعة والتنزيل",
      "ratings.f3Text": "عرض التقارير وطباعتها وتنزيلها مباشرة من مركز التقارير.",
      "ratings.f4Title": "رؤية على مستوى الأقسام",
      "ratings.f4Text": "دعم مراجعة الإدارة من خلال لقطات موحدة عبر المعايير والأقسام.",
      "ratings.f5Title": "صيغ إخراج متعددة",
      "ratings.f5Text": "تهيئة التقارير للمراجعة التشغيلية أو العرض أو الطباعة أو التصدير.",
      "ratings.f6Title": "تقارير تشغيلية حية",
      "ratings.f6Text": "ربط التقارير بالمهام والضوابط والحوادث والأنشطة المرتبطة بالتدقيق فعليًا.",
      "ratings.review1Label": "المزايا",
      "ratings.review1Text": "مبنية على احتياجات تشغيلية حقيقية",
      "ratings.priceLabel": "النشر",
      "ratings.priceValue": "وفق نطاق المشروع",
      "ratings.priceText": "يمكن مواءمة الوحدات وخطة الإطلاق بحسب حجم المنشأة الصحية واحتياجاتها.",
      "ratings.review2Label": "القيمة التشغيلية",
      "ratings.review2Text": "مواءمة قوية بين التحكم في السياسات والجاهزية للتدقيق والتقارير التنفيذية.",
      "support.kicker": "خيارات الدعم وخدمة العملاء والتدريب",
      "support.title": "مصمم للتنفيذ الموجّه والتأهيل واعتماد الاستخدام التشغيلي",
      "support.supportTitle": "الدعم",
      "support.s1": "البريد الإلكتروني ومكتب المساعدة",
      "support.s2": "الأسئلة الشائعة وقاعدة المعرفة",
      "support.s3": "التوثيق",
      "support.s4": "تنسيق هاتفي عند الحاجة",
      "support.trainingTitle": "التدريب",
      "support.t1": "حضوري أو عبر الإنترنت مباشرة",
      "support.t2": "ندوات عبر الإنترنت",
      "support.t3": "توثيق وجلسات إرشادية",
      "support.t4": "فيديوهات شرح",
      "support.deploymentTitle": "النشر",
      "support.d1": "وصول عبر الويب",
      "support.d2": "بيئات عميل متصلة وغير متصلة",
      "support.d3": "إعداد عبر المثبت أو عبر DevOps يدويًا",
      "support.d4": "بنية محلية يديرها العميل",
      "support.usersTitle": "المستخدمون المعتادون",
      "support.u1": "المستشفيات",
      "support.u2": "العيادات",
      "support.u3": "أقسام الجودة",
      "support.u4": "برامج الامتثال والاعتماد",
      "support.reviewLabel": "خدمة العملاء",
      "support.reviewText": "مهيأة لتنسيق التنفيذ ودعم الإطلاق والتفعيل المرحلي.",
      "activation.kicker": "طلب التفعيل",
      "activation.title": "أرسل رمز التثبيت بعد تشغيل المثبت",
      "activation.text": "استخدم هذا النموذج بعد أن يقوم المثبت بإنشاء رمز الجهاز أو رمز التثبيت على خادم العميل أو جهازه. يربط مسار التفعيل بين بريد التسجيل ونمط النشر والرمز المُنشأ للتجهيز المنظم.",
      "deploy.kicker": "ملخص النشر",
      "deploy.title": "كل ما يلزم للتسليم المنظم",
      "deploy.item1": "التقاط بيانات التسجيل وتفضيلات النشر",
      "deploy.item2": "تنزيل المثبت حسب نظام التشغيل",
      "deploy.item3": "ربط طلب التفعيل ببريد التسجيل والرمز الفريد",
      "deploy.item4": "إشعارات عبر SMTP إلى فريق المورد",
      "deploy.item5": "إنشاء ملفات env و activation.json للمراجعة",
      "deploy.item6": "مناسب للنشر المتصل والهجين والمحلي على الخادم",
      "footer.text": "تساعد منصة عرب كومبلاينس هب المؤسسات الصحية على تحسين حوكمة السياسات ورؤية الامتثال والجاهزية للتدقيق وعمليات الجودة من خلال منصة واحدة منظمة.",
      "login.title": "تسجيل الدخول إلى البوابة",
      "login.text": "استخدم حسابك المسجل لتسجيل الدخول إلى بوابة المورد.",
      "login.email": "البريد الإلكتروني",
      "login.emailPlaceholder": "بريدك الإلكتروني المسجل",
      "login.password": "كلمة المرور",
      "login.passwordPlaceholder": "أدخل كلمة المرور",
      "login.submit": "دخول",
      "modal.registerTitle": "سجّل قبل التنزيل",
      "modal.registerText": "قم بتعبئة هذا النموذج أولًا. بعد نجاح الإرسال ستنتقل البوابة إلى اختيار نظام التشغيل وموقع التثبيت.",
      "modal.downloadTitle": "اختر نظام التشغيل ومرجع مجلد التثبيت",
      "modal.downloadText": "اختر نظام التشغيل ومرجع مجلد التثبيت المقصود. اسم حزمة التثبيت هو accredicore-installer-final.zip. بعد اكتمال التنزيل يجب نقلها إلى المجلد المطلوب ثم فك ضغطها. سيكون اسم المجلد الناتج Arab-Compaliance-Hub-Installer.",
      "form.registrationEmail": "بريد التسجيل الإلكتروني",
      "form.registrationEmailPlaceholder": "نفس البريد المستخدم أثناء التسجيل",
      "form.institutionName": "اسم المؤسسة",
      "form.institutionNamePlaceholder": "اسم المستشفى أو العيادة",
      "form.uniqueCode": "رمز التطبيق الفريد",
      "form.uniqueCodePlaceholder": "مثال: ACH-OFFLINE-72KQ-91PL",
      "form.deploymentMode": "نمط النشر",
      "form.selectDeploymentMode": "اختر نمط النشر",
      "form.technicalNotes": "ملاحظات تقنية",
      "form.technicalNotesPlaceholder": "ملاحظات اختيارية حول الجهاز أو اسم المضيف أو الدعم",
      "form.email": "البريد الإلكتروني",
      "form.country": "الدولة",
      "form.picName": "اسم الشخص المسؤول",
      "form.whatsapp": "رقم واتساب",
      "form.deploymentType": "نوع النشر",
      "form.selectDeploymentType": "اختر نوع النشر",
      "form.city": "المدينة / المنطقة",
      "form.technicalNotesRegisterPlaceholder": "ملاحظات اختيارية حول الاستضافة أو الخادم أو خطة الإطلاق",
      "form.operatingSystem": "نظام التشغيل",
      "form.selectOperatingSystem": "اختر نظام التشغيل",
      "form.preferredLocation": "مجلد التثبيت المقصود",
      "form.chooseLocation": "اختر موقع التثبيت",
      "countries.ksa": "المملكة العربية السعودية",
      "countries.uae": "الإمارات العربية المتحدة",
      "countries.qatar": "قطر",
      "countries.kuwait": "الكويت",
      "countries.bahrain": "البحرين",
      "countries.oman": "عُمان",
      "demo.title": "احجز عرضًا تجريبيًا",
      "demo.subtitle": "اكتشف كيف يمكن للنظام أن يتكامل مع إجراءاتك لتقديم حل فعال وآمن.",
      "demo.firstName": "الاسم الأول*",
      "demo.lastName": "اسم العائلة*",
      "demo.businessEmail": "البريد الإلكتروني للعمل*",
      "demo.phone": "رقم الهاتف*",
      "demo.companyName": "اسم الشركة*",
      "demo.jobTitle": "المسمى الوظيفي*",
      "demo.companyState": "المدينة أو المنطقة*",
      "demo.demoDateTime": "تاريخ ووقت العرض التجريبي*",
      "demo.comments": "ملاحظات أو طلبات إضافية",
      "demo.submit": "حجز العرض التجريبي",
      "deployment.localOffline": "خادم محلي - غير متصل",
      "deployment.localOnline": "خادم محلي - متصل",
      "modes.offline": "غير متصل",
      "modes.online": "متصل",
      "modes.hybrid": "هجين",
      "os.windows": "ويندوز",
      "os.macos": "ماك",
      "os.linux": "لينكس",
      "messages.downloadChooseOs": "اختر نظام التشغيل للمتابعة.",
      "messages.downloadNotConfigured": "رابط المثبت لهذا النظام غير مهيأ بعد. سيظل حفظ بيانات التسجيل وإرسالها للمسؤولين قائمًا.",
      "messages.downloadReady": "تنبيه مهم!!: سيتم تنزيل الملف باسم accredicore-installer-final.zip. بعد اكتمال التنزيل انقله إلى المجلد المطلوب ثم فك الضغط أولاً. افتح المجلد الناتج Arab-Compaliance-Hub-Installer وشغّل ملف التشغيل المناسب: Start-Installer-for-windows.bat أو Start-Installer-for-linux.sh أو Start-Installer-for-macos.command. ملف index.html هو دليل بداية فقط وليس المثبت الحقيقي.",
      "messages.downloadPreview": "تنبيه مهم!!: سيتم تنزيل الملف باسم accredicore-installer-final.zip. بعد اكتمال التنزيل انقله إلى المجلد المطلوب ثم فك الضغط أولاً. افتح المجلد الناتج Arab-Compaliance-Hub-Installer وشغّل ملف التشغيل المناسب: Start-Installer-for-windows.bat أو Start-Installer-for-linux.sh أو Start-Installer-for-macos.command. ملف index.html هو دليل بداية فقط وليس المثبت الحقيقي.",
      "messages.registrationSubmitting": "يتم إرسال التسجيل...",
      "messages.registrationSuccess": "تم إرسال التسجيل بنجاح.",
      "messages.downloadSubmitting": "يتم حفظ تفضيل التنزيل...",
      "messages.downloadSuccess": "يتم الآن تنزيل ملف ZIP مخصص لك. يحتوي هذا الملف مسبقاً على accredicore-installer-preference.json، لذلك تحتاج إلى تنزيل ملف ZIP واحد فقط.",
      "messages.downloadFallback": "إذا منع المتصفح التنزيل، اضغط الزر أدناه:",
      "messages.downloadFallbackReady": "زر التنزيل اليدوي جاهز. اضغطه إذا لم يبدأ تنزيل ملف ZIP تلقائياً.",
      "links.installerZip": "تنزيل ملف ZIP المخصص للمثبت",
      "messages.activationSubmitting": "يتم إرسال طلب التفعيل...",
      "messages.activationSuccess": "تم إرسال طلب التفعيل بنجاح. قم بتنزيل الملفين ثم ارجع إلى المثبت واستوردهما في الخطوة 6.",
      "messages.activationDownloadsReady": "ملفات التفعيل جاهزة. قم بتنزيل الملفين ثم ارجع إلى المثبت واستوردهما.",
      "links.envFile": "تنزيل ملف .env",
      "links.activationJson": "تنزيل activation.json",
      "messages.demoSubmitting": "يتم إرسال طلب العرض التجريبي...",
      "messages.demoSuccess": "تم إرسال طلب العرض التجريبي بنجاح."
    }
  };

  const registrationModal = document.getElementById("registration-modal");
  const loginModal = document.getElementById("login-modal");
  const demoModal = document.getElementById("demo-modal");
  const registrationStep = document.getElementById("registration-step");
  const downloadStep = document.getElementById("download-step");
  const registrationForm = document.getElementById("registration-form");
  const downloadForm = document.getElementById("download-form");
  const activationForm = document.getElementById("activation-form");
  const activationDownloadLinks = document.getElementById("activation-download-links");
  const loginForm = document.getElementById("login-form");
  const demoForm = document.getElementById("demo-form");
  const operatingSystem = document.getElementById("operating-system");
  const preferredLocation = document.getElementById("preferred-location");
  const downloadNote = document.getElementById("download-note");
  const backToRegistration = document.getElementById("back-to-registration");
  const siteNav = document.getElementById("site-nav");
  const langButtons = document.querySelectorAll("[data-lang]");
  const revealNodes = document.querySelectorAll("[data-reveal]");
  const deploymentTypeSelect = document.getElementById("deployment-type-select");
  const deploymentModeSelect = document.getElementById("deployment-mode-select");
  const registrationCountry = document.getElementById("registration-country");
  const registrationWhatsapp = document.getElementById("registration-whatsapp");
  const downloadLinks = document.getElementById("download-links");

  let currentLanguage = "en";

  function t(key) {
    return translations[currentLanguage][key] || translations.en[key] || key;
  }

  function setMessage(targetId, text, type) {
    const el = document.getElementById(targetId);
    if (!el) return;
    el.textContent = text || "";
    el.className = "form-message" + (type ? " " + type : "");
  }

  function triggerDownload(url, filename) {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename || "";
    anchor.target = "_blank";
    anchor.rel = "noopener";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  }

  function renderDownloadFallback(zipUrl, filename) {
    if (!downloadLinks) return;
    downloadLinks.classList.remove("hidden");
    downloadLinks.innerHTML = "";

    const label = document.createElement("span");
    label.textContent = t("messages.downloadFallbackReady");
    downloadLinks.appendChild(label);

    const zipButton = document.createElement("button");
    zipButton.type = "button";
    zipButton.className = "download-link-button";
    zipButton.textContent = t("links.installerZip");
    zipButton.addEventListener("click", function () {
      triggerDownload(zipUrl, filename || "arab-compliance-hub-installer.zip");
    });
    downloadLinks.appendChild(zipButton);
  }

  function renderActivationDownloads(downloads) {
    if (!activationDownloadLinks || !downloads || !downloads.env_url || !downloads.activation_json_url) return;
    activationDownloadLinks.classList.remove("hidden");
    activationDownloadLinks.innerHTML = "";

    const label = document.createElement("span");
    label.textContent = t("messages.activationDownloadsReady");
    activationDownloadLinks.appendChild(label);

    const envButton = document.createElement("button");
    envButton.type = "button";
    envButton.className = "download-link-button";
    envButton.textContent = t("links.envFile");
    envButton.addEventListener("click", function () {
      triggerDownload(downloads.env_url, downloads.env_filename || ".env");
    });
    activationDownloadLinks.appendChild(envButton);

    const jsonButton = document.createElement("button");
    jsonButton.type = "button";
    jsonButton.className = "download-link-button";
    jsonButton.textContent = t("links.activationJson");
    jsonButton.addEventListener("click", function () {
      triggerDownload(downloads.activation_json_url, downloads.activation_json_filename || "activation.json");
    });
    activationDownloadLinks.appendChild(jsonButton);
  }

  function toggleModal(open) {
    registrationModal.classList.toggle("hidden", !open);
    registrationModal.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }

  function toggleLoginModal(open) {
    loginModal.classList.toggle("hidden", !open);
    loginModal.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }

  function toggleDemoModal(open) {
    demoModal.classList.toggle("hidden", !open);
    demoModal.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
  }

  function showStep(step) {
    registrationStep.classList.toggle("hidden", step !== "registration");
    downloadStep.classList.toggle("hidden", step !== "download");
  }

  function optionLabel(item) {
    return currentLanguage === "ar" ? (item.arLabel || item.label) : item.label;
  }

  function populateLocations(osKey) {
    preferredLocation.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = t("form.chooseLocation");
    preferredLocation.appendChild(placeholder);

    const options = (config.locations && config.locations[osKey]) || [];
    options.forEach(function (item) {
      const option = document.createElement("option");
      option.value = item.value;
      option.textContent = optionLabel(item);
      preferredLocation.appendChild(option);
    });
  }

  function updateDownloadNote() {
    const osKey = operatingSystem.value;
    const download = config.downloads && config.downloads[osKey];

    if (!osKey) {
      downloadNote.textContent = t("messages.downloadChooseOs");
      return;
    }

    if (!download || !download.url) {
      downloadNote.textContent = t("messages.downloadNotConfigured");
      return;
    }

    downloadNote.textContent = download.ready ? t("messages.downloadReady") : t("messages.downloadPreview");
  }

  function updateSelectOptions() {
    if (deploymentTypeSelect) {
      deploymentTypeSelect.options[0].textContent = t("form.selectDeploymentType");
      deploymentTypeSelect.options[1].textContent = t("deployment.localOffline");
      deploymentTypeSelect.options[2].textContent = t("deployment.localOnline");
      deploymentTypeSelect.options[3].textContent = t("modes.hybrid");
    }

    if (deploymentModeSelect) {
      deploymentModeSelect.options[0].textContent = t("form.selectDeploymentMode");
      deploymentModeSelect.options[1].textContent = t("modes.offline");
      deploymentModeSelect.options[2].textContent = t("modes.online");
      deploymentModeSelect.options[3].textContent = t("modes.hybrid");
    }

    if (operatingSystem) {
      operatingSystem.options[0].textContent = t("form.selectOperatingSystem");
      operatingSystem.options[1].textContent = t("os.windows");
      operatingSystem.options[2].textContent = t("os.macos");
      operatingSystem.options[3].textContent = t("os.linux");
    }

    if (registrationCountry) {
      Array.from(registrationCountry.options).forEach(function (option) {
        if (option.dataset.i18n) {
          option.textContent = t(option.dataset.i18n);
        }
      });
    }
  }

  function currentCountryCode() {
    if (!registrationCountry) return "+966";
    const selected = registrationCountry.options[registrationCountry.selectedIndex];
    return selected ? selected.dataset.code || "+966" : "+966";
  }

  function updateWhatsAppPrefix(force) {
    if (!registrationWhatsapp) return;
    const nextCode = currentCountryCode();
    const knownCodes = ["+966", "+971", "+974", "+965", "+973", "+968"];
    const current = registrationWhatsapp.value.trim();
    const hasKnownCode = knownCodes.some(function (code) {
      return current === code || current.startsWith(code + " ");
    });

    if (force || current === "" || hasKnownCode) {
      registrationWhatsapp.value = nextCode + " ";
    }
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(function (node) {
      node.innerHTML = t(node.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (node) {
      node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
    });

    updateSelectOptions();
    populateLocations(operatingSystem.value);
    updateDownloadNote();
    html.lang = currentLanguage === "ar" ? "ar" : "en";
    html.dir = currentLanguage === "ar" ? "rtl" : "ltr";

    langButtons.forEach(function (button) {
      button.classList.toggle("active", button.dataset.lang === currentLanguage);
    });
  }

  async function postJson(url, payload) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    if (!response.ok || !data.success) {
      throw new Error(data.message || "Request failed.");
    }

    return data;
  }

  function initReveals() {
    revealNodes.forEach(function (node) {
      const delay = node.getAttribute("data-reveal-delay");
      if (delay) {
        node.style.setProperty("--reveal-delay", delay + "ms");
      }
    });

    if (!("IntersectionObserver" in window)) {
      revealNodes.forEach(function (node) {
        node.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px"
    });

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  document.querySelectorAll("[data-open-modal]").forEach(function (button) {
    button.addEventListener("click", function () {
      const target = button.getAttribute("data-open-modal");
      toggleLoginModal(false);
      toggleDemoModal(false);
      toggleModal(false);

      if (target === "demo-modal") {
        toggleDemoModal(true);
        setMessage("demo-message", "", "");
        return;
      }

      toggleModal(true);
      showStep("registration");
      updateWhatsAppPrefix(false);
      setMessage("registration-message", "", "");
      setMessage("download-message", "", "");
      if (downloadLinks) {
        downloadLinks.classList.add("hidden");
        downloadLinks.innerHTML = "";
      }
    });
  });

  document.querySelectorAll("[data-open-login]").forEach(function (button) {
    button.addEventListener("click", function () {
      toggleModal(false);
      toggleDemoModal(false);
      toggleLoginModal(true);
      setMessage("login-message", "", "");
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach(function (button) {
    button.addEventListener("click", function () {
      const target = button.getAttribute("data-close-modal");
      if (target === "login-modal") {
        toggleLoginModal(false);
      } else if (target === "demo-modal") {
        toggleDemoModal(false);
      } else {
        toggleModal(false);
      }
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !registrationModal.classList.contains("hidden")) {
      toggleModal(false);
    }
    if (event.key === "Escape" && !loginModal.classList.contains("hidden")) {
      toggleLoginModal(false);
    }
    if (event.key === "Escape" && !demoModal.classList.contains("hidden")) {
      toggleDemoModal(false);
    }
  });

  backToRegistration.addEventListener("click", function () {
    showStep("registration");
  });

  operatingSystem.addEventListener("change", function () {
    populateLocations(operatingSystem.value);
    updateDownloadNote();
  });

  registrationCountry.addEventListener("change", function () {
    updateWhatsAppPrefix(true);
  });

  langButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      currentLanguage = button.dataset.lang === "ar" ? "ar" : "en";
      applyTranslations();
    });
  });

  registrationForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    setMessage("registration-message", t("messages.registrationSubmitting"), "success");

    const payload = Object.fromEntries(new FormData(registrationForm).entries());

    try {
      const result = await postJson(apiBase + "/register.php", payload);
      document.getElementById("download-registration-id").value = result.registration.id;
      document.getElementById("download-email").value = result.registration.email;
      setMessage("registration-message", result.message || t("messages.registrationSuccess"), "success");
      showStep("download");
    } catch (error) {
      setMessage("registration-message", error.message, "error");
    }
  });

  downloadForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    setMessage("download-message", t("messages.downloadSubmitting"), "success");

    const payload = Object.fromEntries(new FormData(downloadForm).entries());
    try {
      const result = await postJson(apiBase + "/download-intent.php", payload);
      setMessage("download-message", result.message || t("messages.downloadSuccess"), "success");

      if (result.download_url) {
        const filename = result.download_filename || "arab-compliance-hub-installer.zip";
        triggerDownload(result.download_url, filename);
        renderDownloadFallback(result.download_url, filename);
        setMessage("download-message", t("messages.downloadSuccess"), "success");
      }
    } catch (error) {
      setMessage("download-message", error.message, "error");
    }
  });

  activationForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    setMessage("activation-message", t("messages.activationSubmitting"), "success");

    const payload = Object.fromEntries(new FormData(activationForm).entries());
    try {
      const result = await postJson(apiBase + "/request-activation.php", payload);
      setMessage("activation-message", result.message || t("messages.activationSuccess"), "success");
      renderActivationDownloads(result.downloads);
      activationForm.reset();
      updateSelectOptions();
    } catch (error) {
      setMessage("activation-message", error.message, "error");
    }
  });

  demoForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    setMessage("demo-message", t("messages.demoSubmitting"), "success");

    const payload = Object.fromEntries(new FormData(demoForm).entries());
    try {
      const result = await postJson(apiBase + "/request-demo.php", payload);
      setMessage("demo-message", result.message || t("messages.demoSuccess"), "success");
      demoForm.reset();
    } catch (error) {
      setMessage("demo-message", error.message, "error");
    }
  });

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    setMessage("login-message", currentLanguage === "ar"
      ? "نموذج تسجيل الدخول جاهز بصريًا ويمكن ربطه لاحقًا بنظام دخول فعلي."
      : "The login form is ready visually and can be connected to a real authentication flow later.", "success");
  });

  applyTranslations();
  updateWhatsAppPrefix(false);
  initReveals();
})();



/* =============================================================
   Kodevia — Mohamed Ahmed Portfolio Scripts
   1. 3D Voxel Sword-Logo Intro Preloader
   2. Hero Organic Blueprint Cursor Lens + Kinetic Letters
   3. Bilingual EN / العربية RTL Switcher & Dark Mode
   4. Custom Interactive Cursor + Scroll Progress & Spotlights
   5. Sticky Isometric 4-Layer Expertise Sync
   6. Work Mega-Text Scroll Parallax & Project Details Modal
   7. Lab Before/After Slider, Architecture Toggles, Terminal
   8. Tools Word-Wall Category Filter
   9. Mad-Libs Contact (Email + WhatsApp + GitHub Icon Actions)
   ============================================================= */

const CONTACT = {
  get email() {
    return ['mohamedahmed1218', 'icloud.com'].join('@');
  },
  get whatsapp() {
    return ['2011', '4863', '7555'].join('');
  },
  get github() {
    return ['https://github.com', 'lilmenvm'].join('/');
  },
  get instagram() {
    return 'https://www.instagram.com/lil_menvm?dmpr=d3FxdTIwcjdkdjZr&utm_source=qr';
  },
};

function openContactChannel(channel) {
  if (channel === 'email') {
    const subject = encodeURIComponent(
      currentLang === 'ar' ? 'تواصل عبر موقع Kodevia' : 'Project inquiry via Kodevia'
    );
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}`;
  } else if (channel === 'whatsapp') {
    window.open(`https://wa.me/${CONTACT.whatsapp}`, '_blank', 'noopener,noreferrer');
  } else if (channel === 'github') {
    window.open(CONTACT.github, '_blank', 'noopener,noreferrer');
  } else if (channel === 'instagram') {
    window.open(CONTACT.instagram, '_blank', 'noopener,noreferrer');
  }
}

const I18N = {
  en: {
    intro_skip: 'Skip intro',
    nav_about: 'About',
    nav_expertise: 'Expertise',
    nav_work: 'Work',
    nav_lab: 'Lab',
    nav_contact: 'Contact',
    nav_cta: 'Get in touch',
    hero_role: 'Software Developer',
    hero_tagline: 'I turn ideas into real-world web apps and smart digital experiences with clean code and modern design.',
    hero_hint: 'Hover the portrait to reveal robot scan',
    hero_cta_work: 'See my work',
    about_headline: 'I’m Mohamed, a developer and AI student at Benha University who turns ideas into real-world projects. I learn fast, solve problems creatively, and build things that <span class="accent">matter.</span>',
    about_full_bio: 'I am a student at the Faculty of Computers and Artificial Intelligence at Benha University, with a keen interest in programming, software development, and the creation of web and mobile applications. I possess a solid foundation in programming and am constantly striving to enhance my practical and technical skills. I am passionate about learning modern technologies and artificial intelligence, and I enjoy transforming ideas into real-world projects and applications. I am characterized by my ability to learn quickly, a spirit of exploration, creative thinking, strong problem-solving skills, and a commitment to continuous self-development.',
    meta_edu_l: 'Education',
    meta_edu_v: 'Faculty of Computers & AI, Benha University',
    meta_focus_l: 'Focus',
    meta_focus_v: 'Web & software development',
    meta_stack_l: 'Core stack',
    meta_stack_v: 'HTML5, CSS3, JavaScript, C++, Python',
    meta_brand_l: 'Brand',
    meta_brand_v: 'Kodevia · Continuous learner',
    exp_title: 'From an idea<br />down to the code',
    exp_1_cat: '01 · Core Craft',
    exp_1_title: 'Web development',
    exp_1_desc: 'Designing and building modern, mobile-responsive websites and interfaces using HTML, CSS, and JavaScript with a sharp focus on clean UI/UX.',
    exp_1_tools: 'Modern layouts, CSS animations, Chrome DevTools',
    exp_2_cat: '02 · Problem Solving',
    exp_2_title: 'Programming',
    exp_2_desc: 'Solid programming fundamentals with C++ and Python, writing structured code, solving algorithmic challenges, and building strong logical thinking in VS Code.',
    exp_2_tools: 'Visual Studio Code, Git & GitHub, structured logic',
    exp_3_cat: '03 · Digital Products',
    exp_3_title: 'Project development',
    exp_3_desc: 'Transforming ideas into creative, interactive digital projects powered by JavaScript and local client-side storage for fast, offline-ready experiences.',
    exp_3_tools: 'Idea to prototype, client-side databases, modular architecture',
    exp_4_cat: '04 · Future Tech',
    exp_4_title: 'AI & technology',
    exp_4_desc: 'Exploring artificial intelligence concepts and practical tools, researching modern technical solutions, and continuously leveling up with emerging tech.',
    exp_4_tools: 'Benha FCAI foundation, automation curiosity, fast learning',
    work_banner: 'WORK',
    selected_work: 'Selected work',
    selected_work_note: 'Concept & student projects crafted to showcase my web, programming, storage, and AI skills.',
    btn_details: 'Work details',
    p1_title: 'Kodevia TaskFlow',
    p1_cat: 'Web App · IndexedDB',
    p1_desc: 'Offline-first study & task planner built for university students with IndexedDB persistence, smart filters, and instant theme switching.',
    p2_title: 'AlgoViz Studio',
    p2_cat: 'Algorithms · Interactive',
    p2_desc: 'Visual playground for sorting and pathfinding algorithms inspired by C++ and Python coursework, with speed controls and live step counters.',
    p3_title: 'Benha NoteVault',
    p3_cat: 'Local Storage · Productivity',
    p3_desc: 'Fast browser-based code snippet and lecture note vault powered by Local Storage & IndexedDB with tagging and instant keyboard search.',
    p4_title: 'PromptLab AI Hub',
    p4_cat: 'AI & Technology',
    p4_desc: 'Smart prompt library and AI learning workbench designed to organize study prompts, coding helpers, and one-click workflow templates.',
    p5_title: 'PySolve CLI Kit',
    p5_cat: 'Python & C++',
    p5_desc: 'Curated toolkit of C++ and Python problem-solving templates, quick math utilities, and automated edge-case checks built in VS Code.',
    p6_title: 'PixelMotion Landing',
    p6_cat: 'UI/UX · CSS Animations',
    p6_desc: 'Modern creative landing page showcase highlighting fluid responsive grids, scroll choreography, micro-interactions, and clean typography.',
    lab_title: 'Try the work yourself',
    lab_refactor_title: 'Code & UI refactor',
    lab_refactor_sub: 'Slide across the canvas to see messy code become clean Kodevia architecture.',
    lab_before: 'Before',
    lab_after: 'After',
    lab_arch_title: 'App architecture',
    lab_arch_sub: 'Toggle each layer on and off and watch how data flows through the app.',
    lab_t1: 'Enable IndexedDB offline caching',
    lab_t2: 'Route smart prompts to AI layer',
    arch_status_default: 'Offline-first mode active. Enable AI layer to unlock smart suggestions.',
    arch_status_both: 'Full stack active: fast offline IndexedDB caching + smart AI assistant layer.',
    arch_status_ai: 'AI suggestions active (online mode). Enable IndexedDB for offline resilience.',
    arch_status_none: 'Basic DOM mode only. Toggle layers on to power up the app.',
    term_title: 'Terminal',
    term_sub: 'Type a command, or press one below.',
    srv_title: 'What I can do for you',
    srv_c1_title: 'Web & UI development',
    srv_c1_1: 'Responsive websites and modern landing pages',
    srv_c1_2: 'Interactive web apps using HTML5, CSS3 & JavaScript',
    srv_c1_3: 'UI/UX improvements and smooth CSS animations',
    srv_c1_4: 'Offline-ready features with IndexedDB & Local Storage',
    srv_c2_title: 'Programming & AI',
    srv_c2_1: 'Problem solving and clean code in C++ & Python',
    srv_c2_2: 'Algorithms and logical architecture foundations',
    srv_c2_3: 'Turning creative ideas into working digital prototypes',
    srv_c2_4: 'Exploring AI tools and modern developer workflows',
    tools_title: 'Tools and technologies',
    tf_all: 'All',
    tf_lang: 'Languages',
    tf_web: 'Web dev',
    tf_dev: 'Dev tools',
    tf_stor: 'Storage',
    tf_ai: 'Design & AI',
    tools_note: 'Note: This list reflects the tools and technologies from my projects and studies — some represent solid fundamentals or active areas of learning.',
    contact_title: 'Tell me what you need',
    ml_hi: 'Hi Mohamed, I’m',
    ml_name_ph: 'your name',
    ml_need: 'I need help with',
    ml_opt_1: 'a responsive website',
    ml_opt_2: 'a JavaScript web app',
    ml_opt_3: 'UI/UX & animation upgrades',
    ml_opt_4: 'a C++ / Python project',
    ml_opt_5: 'an AI-powered idea',
    ml_opt_6: 'collaboration & learning',
    ml_details_label: 'Details (optional)',
    ml_details_ph: 'Tell me briefly about your idea or timeline...',
    btn_send_email: 'Send by email',
    btn_whatsapp: 'Send via WhatsApp',
    btn_copy: 'Copy message',
    contact_note: 'Nothing is stored here. Your message opens as a draft so you choose when to send it.',
    download_logo: 'Download Logo SVG',
    back_top: 'Back to top ↑',
    modal_highlights: 'Key highlights',
    modal_github: 'View GitHub',
    modal_discuss: 'Build something similar',
    lang_btn: 'العربية',
    toast_copied: 'Message copied to clipboard!',
    label_email: 'Email',
    label_whatsapp: 'WhatsApp',
    label_github: 'GitHub',
    page_title: 'Kodevia — Mohamed Ahmed | Developer',
  },
  ar: {
    intro_skip: 'تخطي المقدمة',
    nav_about: 'عني',
    nav_expertise: 'المهارات',
    nav_work: 'المشاريع',
    nav_lab: 'المختبر',
    nav_contact: 'تواصل',
    nav_cta: 'تواصل معي',
    hero_role: 'مطور برمجيات',
    hero_tagline: 'أحوّل الأفكار إلى مواقع ويب حقيقية وتجارب رقمية ذكية بكود نظيف وتصميم عصري.',
    hero_hint: 'مرر الماوس فوق الصورة للمسح الضوئي (روبوت)',
    hero_cta_work: 'شاهد أعمالي',
    about_headline: 'أنا محمد، مطور وطالب بكلية الحاسبات والذكاء الاصطناعي جامعة بنها، أحوّل الأفكار إلى مشاريع واقعية. أتعلم بسرعة، أحل المشكلات بإبداع، وأبني أشياء <span class="accent">تُحدث فرقاً.</span>',
    about_full_bio: 'طالب بكلية الحاسبات والذكاء الاصطناعي في جامعة بنها، مهتم بالبرمجة وتطوير البرمجيات وبناء تطبيقات الويب والموبايل. أمتلك أساساً قوياً في البرمجة وأسعى باستمرار لتطوير مهاراتي العملية والتقنية. شغوف بتعلم التقنيات الحديثة والذكاء الاصطناعي، وأستمتع بتحويل الأفكار إلى مشاريع وتطبيقات حقيقية. أتميز بسرعة التعلم وروح الاستكشاف والتفكير الإبداعي وحل المشكلات والتطوير الذاتي المستمر.',
    meta_edu_l: 'التعليم',
    meta_edu_v: 'كلية الحاسبات والذكاء الاصطناعي، جامعة بنها',
    meta_focus_l: 'التركيز',
    meta_focus_v: 'تطوير الويب والبرمجيات',
    meta_stack_l: 'الأساسيات',
    meta_stack_v: 'HTML5, CSS3, JavaScript, C++, Python',
    meta_brand_l: 'العلامة',
    meta_brand_v: 'Kodevia · تعلم وتطور مستمر',
    exp_title: 'من الفكرة<br />حتى الكود',
    exp_1_cat: '01 · تطوير الويب',
    exp_1_title: 'Web Development',
    exp_1_desc: 'تصميم وتطوير صفحات ومواقع ويب عصرية ومتجاوبة مع الموبايل باستخدام HTML وCSS وJavaScript مع تحسين تجربة المستخدم (UI/UX).',
    exp_1_tools: 'واجهات عصرية، أنيميشن CSS، أدوات Chrome DevTools',
    exp_2_cat: '02 · البرمجة',
    exp_2_title: 'Programming',
    exp_2_desc: 'أساسيات قوية في البرمجة باستخدام C++ وPython، كتابة الأكواد وحل المشكلات البرمجية وتطوير التفكير المنطقي والخوارزميات في VS Code.',
    exp_2_tools: 'Visual Studio Code، Git & GitHub، التفكير الخوارزمي',
    exp_3_cat: '03 · تطوير المشاريع',
    exp_3_title: 'Project Development',
    exp_3_desc: 'تحويل الأفكار إلى مشاريع رقمية تفاعلية باستخدام JavaScript والتعامل مع قواعد البيانات المحلية والتخزين داخل المتصفح.',
    exp_3_tools: 'تحويل الأفكار لنماذج، IndexedDB، Local Storage',
    exp_4_cat: '04 · الذكاء الاصطناعي والتكنولوجيا',
    exp_4_title: 'AI & Technology',
    exp_4_desc: 'الاهتمام بتقنيات الذكاء الاصطناعي وتطبيقاتها، استكشاف الأدوات الحديثة، والبحث عن حلول تقنية مع التعلم المستمر.',
    exp_4_tools: 'أساسيات حاسبات بنها، أدوات الذكاء الاصطناعي، تعلم سريع',
    work_banner: 'الأعمال',
    selected_work: 'مشاريع مختارة',
    selected_work_note: 'نماذج ومشاريع طلابية تعكس مهاراتي في الويب والبرمجة والتخزين المحلي والذكاء الاصطناعي.',
    btn_details: 'تفاصيل المشروع',
    p1_title: 'Kodevia TaskFlow',
    p1_cat: 'تطبيق ويب · IndexedDB',
    p1_desc: 'منظم مهام ودراسة يعمل بدون إنترنت للطلاب مع حفظ البيانات عبر IndexedDB وفلاتر ذكية ودعم الوضع الليلي.',
    p2_title: 'AlgoViz Studio',
    p2_cat: 'خوارزميات · تفاعلي',
    p2_desc: 'أداة تفاعلية لشرح خوارزميات الترتيب والبحث مستوحاة من دراسة C++ وPython مع تحكم في السرعة وعداد خطوات.',
    p3_title: 'Benha NoteVault',
    p3_cat: 'Local Storage · إنتاجية',
    p3_desc: 'مخزن سريع لمقتطفات الكود وملاحظات المحاضرات باستخدام Local Storage وIndexedDB مع بحث فوري ووسوم.',
    p4_title: 'PromptLab AI Hub',
    p4_cat: 'الذكاء الاصطناعي',
    p4_desc: 'مكتبة أوامر وتنظيم مهام للذكاء الاصطناعي تساعد الطلاب والمطورين على حفظ القوالب وإعادة استخدامها بنقرة واحدة.',
    p5_title: 'PySolve CLI Kit',
    p5_cat: 'Python & C++',
    p5_desc: 'مجموعة قوالب وحلول لمسائل البرمجة التنافسية بلغة C++ وPython مع اختبارات سريعة من داخل VS Code.',
    p6_title: 'PixelMotion Landing',
    p6_cat: 'UI/UX · CSS Animations',
    p6_desc: 'صفحة هبوط إبداعية تستعرض التصميم المتجاوب وتأثيرات التمرير والحركات الدقيقة وتنسيق الخطوط العصري.',
    lab_title: 'جرّب الشغل بنفسك',
    lab_refactor_title: 'تنظيم الكود والواجهة',
    lab_refactor_sub: 'اسحب الشريط يميناً ويساراً لترى تحوّل الكود الفوضوي إلى معمارية Kodevia نظيفة.',
    lab_before: 'قبل',
    lab_after: 'بعد',
    lab_arch_title: 'معمارية التطبيق',
    lab_arch_sub: 'شغّل أو أوقف كل طبقة لتشاهد تدفق البيانات داخل التطبيق.',
    lab_t1: 'تفعيل التخزين المحلي IndexedDB',
    lab_t2: 'تفعيل طبقة الذكاء الاصطناعي',
    arch_status_default: 'وضع العمل بدون إنترنت مفعّل. فعّل طبقة الذكاء الاصطناعي للاقتراحات الذكية.',
    arch_status_both: 'الوضع الكامل مفعّل: حفظ سريع عبر IndexedDB مع مساعد ذكاء اصطناعي.',
    arch_status_ai: 'الذكاء الاصطناعي مفعّل (أونلاين). فعّل IndexedDB للحفظ المحلي.',
    arch_status_none: 'وضع DOM الأساسي فقط. فعّل الطبقات لإطلاق قدرات التطبيق.',
    term_title: 'الطرفية (Terminal)',
    term_sub: 'اكتب أمراً أو اضغط على أحد الأزرار بالأسفل.',
    srv_title: 'ماذا أستطيع أن أقدم لك',
    srv_c1_title: 'تطوير الويب والواجهات',
    srv_c1_1: 'مواقع متجاوبة وصفحات هبوط عصرية',
    srv_c1_2: 'تطبيقات ويب تفاعلية بـ HTML5 وCSS3 وJavaScript',
    srv_c1_3: 'تحسين تجربة المستخدم UI/UX وتأثيرات CSS',
    srv_c1_4: 'ميزات العمل بدون إنترنت بـ IndexedDB وLocal Storage',
    srv_c2_title: 'البرمجة والذكاء الاصطناعي',
    srv_c2_1: 'حل المشكلات البرمجية وكتابة كود منظم بـ C++ وPython',
    srv_c2_2: 'أساسيات الخوارزميات والتفكير المنطقي',
    srv_c2_3: 'تحويل الأفكار الإبداعية إلى نماذج رقمية قابلة للتجربة',
    srv_c2_4: 'استكشاف وتوظيف أدوات الذكاء الاصطناعي الحديثة',
    tools_title: 'الأدوات والتقنيات',
    tf_all: 'الكل',
    tf_lang: 'لغات البرمجة',
    tf_web: 'تطوير الويب',
    tf_dev: 'أدوات التطوير',
    tf_stor: 'قواعد البيانات',
    tf_ai: 'التصميم والذكاء',
    tools_note: 'ملاحظة: تعكس هذه القائمة الأدوات والتقنيات من مشاريعي وتعلمي، وبعضها يمثل أساسيات أو مجالات اهتمام أطورها باستمرار.',
    contact_title: 'أخبرني بما تحتاجه',
    ml_hi: 'أهلاً محمد، أنا',
    ml_name_ph: 'اسمك',
    ml_need: 'وأحتاج مساعدة في',
    ml_opt_1: 'موقع ويب متجاوب',
    ml_opt_2: 'تطبيق ويب بـ JavaScript',
    ml_opt_3: 'تحسين واجهات وأنيميشن',
    ml_opt_4: 'مشروع C++ أو Python',
    ml_opt_5: 'فكرة مرتبطة بالذكاء الاصطناعي',
    ml_opt_6: 'تعاون أو تعلم مشترك',
    ml_details_label: 'تفاصيل (اختياري)',
    ml_details_ph: 'احكي لي بإيجاز عن فكرتك أو الوقت المطلوب...',
    btn_send_email: 'إرسال عبر الإيميل',
    btn_whatsapp: 'إرسال عبر واتساب',
    btn_copy: 'نسخ الرسالة',
    contact_note: 'لا يتم حفظ أي بيانات هنا. رسالتك تفتح كمسودة لتختار متى ترسلها.',
    download_logo: 'تحميل اللوجو SVG',
    back_top: 'العودة للأعلى ↑',
    modal_highlights: 'أبرز المميزات',
    modal_github: 'عرض GitHub',
    modal_discuss: 'اصنع شيئاً مشابهاً',
    lang_btn: 'EN',
    toast_copied: 'تم نسخ الرسالة بنجاح!',
    label_email: 'البريد الإلكتروني',
    label_whatsapp: 'واتساب',
    label_github: 'GitHub',
    page_title: 'Kodevia — محمد أحمد | مطور برمجيات',
  }
};

const PROJECTS = {
  taskflow: {
    cat: { en: 'Web App · IndexedDB', ar: 'تطبيق ويب · IndexedDB' },
    title: { en: 'Kodevia TaskFlow', ar: 'Kodevia TaskFlow' },
    desc: {
      en: 'A lightweight, offline-first study & task board designed for computer science students. All tasks, priorities, and themes live locally in IndexedDB with zero backend lag.',
      ar: 'لوحة مهام ودراسة خفيفة تعمل بدون إنترنت لطلاب علوم الحاسب. يتم حفظ كل المهام والأولويات محلياً عبر IndexedDB بسرعة فائقة.'
    },
    features: {
      en: [
        'Instant CRUD operations stored locally via IndexedDB',
        'Smart filtering by status, subject, and priority',
        'Responsive mobile-first layout with dark & light themes',
        'Smooth CSS transitions and keyboard-friendly UX'
      ],
      ar: [
        'عمليات إضافة وتعديل وحذف فورية عبر IndexedDB',
        'تصفية ذكية حسب الحالة والمادة والأولوية',
        'تصميم متجاوب بالكامل مع وضعين ليلي ونهاري',
        'تأثيرات حركة ناعمة وتجربة استخدام سريعة'
      ]
    },
    stack: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'IndexedDB', 'UI/UX']
  },
  algoviz: {
    cat: { en: 'Algorithms · Interactive', ar: 'خوارزميات · تفاعلي' },
    title: { en: 'AlgoViz Studio', ar: 'AlgoViz Studio' },
    desc: {
      en: 'An interactive visualization tool inspired by C++ & Python algorithm studies, turning abstract sorting and searching steps into crisp animated bars and live comparisons.',
      ar: 'أداة تفاعلية مستوحاة من دراسة الخوارزميات في C++ وPython، تحول خطوات الترتيب والبحث إلى رسوم متحركة واضحة وممتعة.'
    },
    features: {
      en: [
        'Visualizes Bubble, Selection, Insertion & Merge sorting logic',
        'Live speed slider and comparison counter',
        'Clean modular JavaScript ES6+ state machine',
        'Side-by-side Big-O complexity reference notes'
      ],
      ar: [
        'تمثيل بصري لخوارزميات الترتيب الأساسية والمتقدمة',
        'تحكم في سرعة الحركة وعداد للمقارنات',
        'بنية JavaScript ES6+ منظمة ونظيفة',
        'ملاحظات مقارنة للتعقيد الزمني Big-O'
      ]
    },
    stack: ['JavaScript', 'C++ Logic', 'Python', 'CSS Animations']
  },
  notevault: {
    cat: { en: 'Local Storage · Productivity', ar: 'Local Storage · إنتاجية' },
    title: { en: 'Benha NoteVault', ar: 'Benha NoteVault' },
    desc: {
      en: 'Fast offline snippet and lecture note manager for FCAI Benha students. Organize C++, Python, and web notes with tags and instant client-side search.',
      ar: 'أداة سريعة لحفظ مقتطفات الكود وملاحظات المحاضرات بدون إنترنت، مع تنظيم بالوسوم وبحث فوري داخل المتصفح.'
    },
    features: {
      en: [
        'Dual persistence strategy using Local Storage & IndexedDB',
        'Tag-based instant filtering and quick copy buttons',
        'Clean distraction-free typography for reading notes',
        'Works 100% offline directly in the browser'
      ],
      ar: [
        'تخزين محلي مرن باستخدام Local Storage وIndexedDB',
        'بحث وتصفية فورية بالوسوم مع زر نسخ سريع',
        'تصميم هادئ ومريح لقراءة الملاحظات والكود',
        'يعمل بدون إنترنت بالكامل داخل المتصفح'
      ]
    },
    stack: ['HTML5', 'CSS3', 'Local Storage', 'IndexedDB', 'JavaScript']
  },
  promptlab: {
    cat: { en: 'AI & Technology', ar: 'الذكاء الاصطناعي' },
    title: { en: 'PromptLab AI Hub', ar: 'PromptLab AI Hub' },
    desc: {
      en: 'A personal AI productivity hub that categorizes study, coding, debugging, and UI prompts with one-click copy and editable placeholder fields.',
      ar: 'مركز شخصي لتنظيم أوامر الذكاء الاصطناعي الخاصة بالدراسة والبرمجة وتصحيح الأخطاء وتصميم الواجهات.'
    },
    features: {
      en: [
        'Categorized prompt templates for coding & studying',
        'One-click clipboard copy with instant toast notification',
        'Custom prompt creation saved in Local Storage',
        'Explores practical AI workflows for student developers'
      ],
      ar: [
        'قوالب مصنفة للبرمجة والدراسة وحل المشكلات',
        'نسخ فوري بضغطة زر مع إشعار تأكيد',
        'إضافة قوالب مخصصة تُحفظ في Local Storage',
        'تطبيق عملي لأدوات الذكاء الاصطناعي الحديثة'
      ]
    },
    stack: ['AI Tools', 'JavaScript', 'Local Storage', 'UI/UX Basics']
  },
  pysolve: {
    cat: { en: 'Python & C++', ar: 'Python & C++' },
    title: { en: 'PySolve CLI Kit', ar: 'PySolve CLI Kit' },
    desc: {
      en: 'Organized repository of clean C++ and Python problem-solving templates, helper functions, and test checklists developed inside Visual Studio Code.',
      ar: 'مجموعة منظمة من قوالب حل المشكلات بلغة C++ وPython ودوال مساعدة مطورة داخل Visual Studio Code.'
    },
    features: {
      en: [
        'Reusable templates for arrays, strings, recursion & graphs',
        'Structured debugging and edge-case testing checklist',
        'Clean Git & GitHub commit workflow practice',
        'Focused on readable logic and algorithmic thinking'
      ],
      ar: [
        'قوالب جاهزة للمصفوفات والنصوص والتكرار والرسوم البيانية',
        'قائمة تحقق لاختبار الحالات الحدية وتصحيح الأخطاء',
        'إدارة منظمة للكود عبر Git وGitHub',
        'تركيز على وضوح المنطق البرمجي'
      ]
    },
    stack: ['C++', 'Python', 'VS Code', 'Git & GitHub']
  },
  pixelmotion: {
    cat: { en: 'UI/UX · CSS Animations', ar: 'UI/UX · CSS Animations' },
    title: { en: 'PixelMotion Landing', ar: 'PixelMotion Landing' },
    desc: {
      en: 'A creative front-end showcase exploring responsive layouts, crisp typographic hierarchy, and silky GPU-friendly CSS animations and micro-interactions.',
      ar: 'واجهة إبداعية تستعرض قوة التصميم المتجاوب وتنسيق الخطوط والأنيميشن الناعم المتوافق مع جميع الشاشات.'
    },
    features: {
      en: [
        'Mobile-first responsive CSS Grid & Flexbox architecture',
        'Hardware-accelerated scroll reveals and hover transitions',
        'Accessible contrast in both light and dark modes',
        'Performance checked using Chrome Developer Tools'
      ],
      ar: [
        'تخطيط متجاوب يبدأ من الموبايل بـ CSS Grid وFlexbox',
        'حركات وتفاعلات سريعة وسلسة بمعدل 60fps',
        'تباين لوني مريح في الوضعين الفاتح والداكن',
        'فحص الأداء والاستجابة عبر Chrome DevTools'
      ]
    },
    stack: ['HTML5', 'CSS3', 'CSS Animations', 'Responsive Design', 'Chrome DevTools']
  }
};

let currentLang = localStorage.getItem('kodevia-lang') || localStorage.getItem('corex-lang') || 'en';
let currentTheme = localStorage.getItem('kodevia-theme') || localStorage.getItem('corex-theme') || 'dark';

/* ================= 1. CINEMATIC KODEVIA INTRO PRELOADER ================= */
(function initIntro() {
  const overlay = document.getElementById('intro-overlay');
  const canvas = document.getElementById('intro-canvas');
  const skipBtn = document.getElementById('skip-intro');
  const loaderBar = document.getElementById('intro-loader-bar');
  const percentEl = document.getElementById('intro-percent');
  if (!overlay || !canvas) return;

  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = null;
  let finished = false;
  let w = window.innerWidth;
  let h = window.innerHeight;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // Floating constellation dust + diagonal sword slash sparks
  const particleCount = Math.min(72, Math.max(36, Math.floor(w / 22)));
  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.45,
    vy: (Math.random() - 0.5) * 0.45,
    r: 1 + Math.random() * 2,
    alpha: 0.25 + Math.random() * 0.55,
    hue: Math.random() > 0.35 ? '56, 189, 248' : '0, 102, 255',
  }));

  const sparks = Array.from({ length: 28 }, (_, idx) => {
    const spread = (idx / 28) * 1.4 - 0.7;
    const angle = -0.9 + (Math.random() - 0.5) * 0.7;
    const speed = 1.6 + Math.random() * 4.2;
    return {
      x: w * 0.5 + spread * 140,
      y: h * 0.46 - spread * 110,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 1.5 + Math.random() * 2.5,
      life: 1,
      decay: 0.014 + Math.random() * 0.018,
    };
  });

  const startTime = performance.now();
  const totalDuration = prefersReduced ? 650 : 2350;

  function draw(now) {
    if (finished) return;
    const elapsedMs = now - startTime;
    const elapsed = elapsedMs / 1000;
    const rawPct = Math.min(1, elapsedMs / totalDuration);
    const easedPct = 1 - Math.pow(1 - rawPct, 2.2);

    ctx.clearRect(0, 0, w, h);

    // Subtle expanding radar rings around emblem
    const cx = w * 0.5;
    const cy = h * 0.46;
    for (let ring = 0; ring < 3; ring++) {
      const rp = (elapsed * 0.48 + ring * 0.33) % 1;
      const rr = 65 + rp * Math.min(w, h) * 0.42;
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - rp) * 0.14})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Drifting ambient particles with soft connections
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10;
      if (p.y > h + 10) p.y = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 12000) {
          const lineA = (1 - distSq / 12000) * 0.11;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${lineA})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Sword slash spark burst starting at 0.55s
    if (elapsed > 0.55) {
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        if (s.life <= 0) continue;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.97;
        s.vy *= 0.97;
        s.life -= s.decay;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * Math.max(0, s.life), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(224, 242, 254, ${Math.max(0, s.life) * 0.9})`;
        ctx.fill();
      }
    }

    // Update loader bar & numeric percentage
    const displayPct = Math.round(easedPct * 100);
    if (loaderBar) loaderBar.style.width = `${(easedPct * 100).toFixed(1)}%`;
    if (percentEl) percentEl.textContent = `${String(displayPct).padStart(2, '0')}%`;

    if (elapsedMs < totalDuration) {
      rafId = requestAnimationFrame(draw);
    } else {
      if (loaderBar) loaderBar.style.width = '100%';
      if (percentEl) percentEl.textContent = '100%';
      setTimeout(endIntro, 140);
    }
  }

  function onKey(e) {
    if (e.key === 'Escape') endIntro();
  }

  function endIntro() {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    overlay.classList.add('is-hidden');
    overlay.setAttribute('aria-hidden', 'true');
    window.removeEventListener('resize', resize);
    window.removeEventListener('keydown', onKey);
  }

  skipBtn?.addEventListener('click', endIntro);
  window.addEventListener('keydown', onKey);
  rafId = requestAnimationFrame(draw);
})();

/* ================= 2. HERO SPLIT LETTERS & BLUEPRINT LENS ================= */
(function initHero() {
  // Split display names into interactive hoverable letters with neighbor wave
  ['name-left', 'name-right'].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const text = el.dataset.text || el.textContent.trim();
    el.innerHTML = text
      .split('')
      .map((ch) => `<span class="ch">${ch}</span>`)
      .join('');
    const chars = Array.from(el.querySelectorAll('.ch'));
    chars.forEach((chEl, idx) => {
      chEl.addEventListener('pointerenter', () => {
        chEl.classList.add('is-lit');
        if (chars[idx - 1]) chars[idx - 1].classList.add('is-lit');
        if (chars[idx + 1]) chars[idx + 1].classList.add('is-lit');
      });
      chEl.addEventListener('pointerleave', () => {
        chEl.classList.remove('is-lit');
        if (chars[idx - 1]) chars[idx - 1].classList.remove('is-lit');
        if (chars[idx + 1]) chars[idx + 1].classList.remove('is-lit');
      });
    });
  });

  const wrap = document.getElementById('portrait-wrap');
  const layer = document.getElementById('blueprint-layer');
  const ringPath = document.getElementById('lens-ring-path');
  if (!wrap || !layer || !ringPath) return;

  const W = 446, H = 770;
  let targetX = 0.52, targetY = 0.34;
  let curX = 0.52, curY = 0.34;
  let targetR = 0, curR = 0;
  let active = false;
  let autoDemo = true;
  let t = 0;

  // Brief automatic robot scan preview after intro curtain lifts
  setTimeout(() => {
    if (!active) {
      targetR = 128;
    }
  }, 3100);
  setTimeout(() => {
    if (!active) {
      autoDemo = false;
      targetR = 0;
    }
  }, 5300);

  function buildWavyPolygon(cx, cy, baseR, time) {
    const pts = [];
    const steps = 28;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const wobble =
        Math.sin(a * 4 + time * 3.1) * 8 +
        Math.cos(a * 6 - time * 2.2) * 5;
      const r = Math.max(0, baseR + wobble);
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    return pts;
  }

  function animateLens() {
    t += 0.032;
    if (autoDemo && !active && targetR > 0) {
      targetX = 0.54 + Math.sin(t * 0.9) * 0.14;
      targetY = 0.28 + Math.cos(t * 0.7) * 0.1;
    }

    curX += (targetX - curX) * 0.15;
    curY += (targetY - curY) * 0.15;
    curR += (targetR - curR) * 0.14;

    if (curR > 2) {
      const rect = wrap.getBoundingClientRect();
      const px = curX * rect.width;
      const py = curY * rect.height;
      const scaledR = (curR / 420) * rect.width;

      const clipPts = buildWavyPolygon(px, py, scaledR, t)
        .map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`)
        .join(', ');
      layer.style.clipPath = `polygon(${clipPts})`;

      // Matching SVG glowing electric blue rim
      const svgPts = buildWavyPolygon(curX * W, curY * H, (curR / 420) * W, t);
      const d = svgPts
        .map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`)
        .join(' ') + ' Z';
      ringPath.setAttribute('d', d);
      ringPath.setAttribute('opacity', Math.min(1, curR / 55).toFixed(2));
    } else {
      layer.style.clipPath = 'circle(0px at 50% 35%)';
      ringPath.setAttribute('opacity', '0');
    }
    requestAnimationFrame(animateLens);
  }
  requestAnimationFrame(animateLens);

  function updateFromEvent(clientX, clientY) {
    const rect = wrap.getBoundingClientRect();
    targetX = Math.max(0.05, Math.min(0.95, (clientX - rect.left) / rect.width));
    targetY = Math.max(0.04, Math.min(0.96, (clientY - rect.top) / rect.height));
    targetR = 128;
  }

  wrap.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'touch') return;
    active = true;
    autoDemo = false;
    targetR = 128;
  });

  wrap.addEventListener('pointerdown', (e) => {
    active = true;
    autoDemo = false;
    updateFromEvent(e.clientX, e.clientY);
    if (wrap.setPointerCapture) {
      try { wrap.setPointerCapture(e.pointerId); } catch (_) {}
    }
  });

  wrap.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' && !active) return;
    active = true;
    autoDemo = false;
    updateFromEvent(e.clientX, e.clientY);
  });

  function stopLens() {
    active = false;
    targetR = 0;
  }

  wrap.addEventListener('pointerup', stopLens);
  wrap.addEventListener('pointercancel', stopLens);
  wrap.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'touch') return;
    stopLens();
  });

  // Ensure smooth finger dragging on mobile browsers without scrolling the page
  wrap.addEventListener('touchstart', (e) => {
    if (!e.touches.length) return;
    active = true;
    autoDemo = false;
    updateFromEvent(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  wrap.addEventListener('touchmove', (e) => {
    if (!active || !e.touches.length) return;
    e.preventDefault();
    updateFromEvent(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });

  wrap.addEventListener('touchend', stopLens);
  wrap.addEventListener('touchcancel', stopLens);
})();

/* ================= 3. THEME & BILINGUAL EN/AR SWITCHER ================= */
const toggleCache = document.getElementById('toggle-cache');
const toggleAI = document.getElementById('toggle-ai');
const pathCache = document.getElementById('path-cache');
const pathAI = document.getElementById('path-ai');
const nodeCache = document.getElementById('node-cache');
const nodeAI = document.getElementById('node-ai');
const archStatus = document.getElementById('arch-status');

function updateArchStatus() {
  if (!toggleCache || !toggleAI || !archStatus) return;
  const c = toggleCache.checked;
  const a = toggleAI.checked;
  pathCache?.classList.toggle('is-off', !c);
  pathAI?.classList.toggle('is-off', !a);
  nodeCache?.classList.toggle('is-active', c);
  nodeAI?.classList.toggle('is-active', a);

  const d = I18N[currentLang];
  if (c && a) archStatus.textContent = d.arch_status_both;
  else if (c && !a) archStatus.textContent = d.arch_status_default;
  else if (!c && a) archStatus.textContent = d.arch_status_ai;
  else archStatus.textContent = d.arch_status_none;
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('kodevia-theme', theme);
}

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  localStorage.setItem('kodevia-lang', lang);
  if (dict.page_title) document.title = dict.page_title;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.dataset.i18nAria;
    if (dict[key] !== undefined) {
      el.setAttribute('aria-label', dict[key]);
      el.setAttribute('title', dict[key]);
    }
  });

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) langBtn.textContent = dict.lang_btn;

  updateArchStatus();
}

applyTheme(currentTheme);
applyLang(currentLang);

document.getElementById('theme-toggle')?.addEventListener('click', () => {
  applyTheme(currentTheme === 'light' ? 'dark' : 'light');
});

document.getElementById('lang-toggle')?.addEventListener('click', () => {
  applyLang(currentLang === 'en' ? 'ar' : 'en');
});

// Mobile menu drawer
const menuBtn = document.getElementById('mobile-menu-btn');
const drawer = document.getElementById('mobile-drawer');
menuBtn?.addEventListener('click', () => {
  const open = drawer.classList.toggle('is-open');
  menuBtn.setAttribute('aria-expanded', String(open));
  drawer.setAttribute('aria-hidden', String(!open));
});
drawer?.querySelectorAll('a').forEach((a) => {
  a.addEventListener('click', () => {
    drawer.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

/* ================= 4. SCROLL REVEAL & NAV HIGHLIGHT ================= */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-nav]'));
const sectionSpy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.nav === id);
        });
      }
    });
  },
  { rootMargin: '-38% 0px -52% 0px' }
);
['about', 'expertise', 'work', 'lab', 'contact'].forEach((id) => {
  const sec = document.getElementById(id);
  if (sec) sectionSpy.observe(sec);
});

// Kinetic WORK banner subtle scroll scale
const workMega = document.getElementById('work-mega-text');
window.addEventListener('scroll', () => {
  if (!workMega) return;
  const rect = workMega.getBoundingClientRect();
  const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
  const scale = 0.88 + progress * 0.18;
  workMega.style.transform = `scale(${scale.toFixed(3)})`;
}, { passive: true });

/* ================= 5. STICKY ISOMETRIC EXPERTISE STACK ================= */
(function initExpertise() {
  const items = Array.from(document.querySelectorAll('.exp-item'));
  const layers = Array.from(document.querySelectorAll('.iso-layer'));
  if (!items.length || !layers.length) return;

  function setActive(index) {
    items.forEach((item) => item.classList.toggle('is-active', Number(item.dataset.layer) === index));
    layers.forEach((layer) => layer.classList.toggle('is-active', Number(layer.dataset.layer) === index));
  }

  items.forEach((item) => {
    item.addEventListener('click', () => setActive(Number(item.dataset.layer)));
    item.addEventListener('mouseenter', () => setActive(Number(item.dataset.layer)));
    item.addEventListener('focus', () => setActive(Number(item.dataset.layer)));
  });

  const expObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(Number(entry.target.dataset.layer));
      });
    },
    { rootMargin: '-40% 0px -45% 0px' }
  );
  items.forEach((item) => expObs.observe(item));
})();

/* ================= 6. PROJECT DETAILS MODAL ================= */
(function initModal() {
  const modal = document.getElementById('project-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close');
  const discussBtn = document.getElementById('modal-discuss');
  if (!modal) return;

  const catEl = document.getElementById('modal-cat');
  const titleEl = document.getElementById('modal-title');
  const descEl = document.getElementById('modal-desc');
  const featuresEl = document.getElementById('modal-features');
  const stackEl = document.getElementById('modal-stack');

  function openProject(key) {
    const p = PROJECTS[key];
    if (!p) return;
    catEl.textContent = p.cat[currentLang];
    titleEl.textContent = p.title[currentLang];
    descEl.textContent = p.desc[currentLang];
    featuresEl.innerHTML = p.features[currentLang].map((f) => `<li>${f}</li>`).join('');
    stackEl.innerHTML = p.stack.map((s) => `<span>${s}</span>`).join('');
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-project').forEach((btn) => {
    btn.addEventListener('click', () => openProject(btn.dataset.project));
  });
  backdrop?.addEventListener('click', closeModal);
  closeBtn?.addEventListener('click', closeModal);
  discussBtn?.addEventListener('click', closeModal);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });
})();

/* ================= 7. LAB: BEFORE / AFTER SLIDER ================= */
(function initSlider() {
  const slider = document.getElementById('ba-slider');
  const after = document.getElementById('ba-after');
  const handle = document.getElementById('ba-handle');
  if (!slider || !after || !handle) return;

  let dragging = false;

  function setPct(pct) {
    const clamped = Math.max(4, Math.min(96, pct));
    after.style.clipPath = `inset(0 0 0 ${clamped}%)`;
    handle.style.left = `${clamped}%`;
    handle.setAttribute('aria-valuenow', String(Math.round(clamped)));
  }

  function update(clientX) {
    const rect = slider.getBoundingClientRect();
    setPct(((clientX - rect.left) / rect.width) * 100);
  }

  slider.addEventListener('pointerdown', (e) => {
    dragging = true;
    slider.setPointerCapture(e.pointerId);
    update(e.clientX);
  });
  slider.addEventListener('pointermove', (e) => {
    if (dragging) update(e.clientX);
  });
  slider.addEventListener('pointerup', () => (dragging = false));
  slider.addEventListener('pointercancel', () => (dragging = false));

  handle.addEventListener('keydown', (e) => {
    const cur = Number(handle.getAttribute('aria-valuenow')) || 52;
    if (e.key === 'ArrowLeft') setPct(cur - 5);
    if (e.key === 'ArrowRight') setPct(cur + 5);
  });
})();

/* ================= 8. LAB: ARCHITECTURE TOGGLES ================= */
toggleCache?.addEventListener('change', updateArchStatus);
toggleAI?.addEventListener('change', updateArchStatus);
updateArchStatus();

/* ================= 9. LAB: INTERACTIVE TERMINAL ================= */
(function initTerminal() {
  const form = document.getElementById('term-form');
  const input = document.getElementById('term-input');
  const output = document.getElementById('term-output');
  const screen = document.getElementById('term-screen');
  if (!form || !input || !output || !screen) return;

  const COMMANDS = {
    help: () => [
      'Available commands:',
      '  about    — Who is Mohamed Ahmed (Kodevia)',
      '  skills   — Core skills & capabilities',
      '  work     — Selected portfolio projects',
      '  tools    — Languages, tools & storage stack',
      '  github   — Open GitHub profile',
      '  contact  — How to reach Mohamed',
      '  sword    — Display the Kodevia ASCII sword emblem',
      '  clear    — Clear terminal output',
    ].join('\n'),
    about: () => 'Mohamed Ahmed (Kodevia) — Developer & student at the Faculty of Computers & AI, Benha University. Fast learner, problem solver, building modern web apps & exploring AI.',
    skills: () => [
      'Web Development: HTML5, CSS3, JavaScript, Responsive Design, UI/UX',
      'Programming: C++, Python, Algorithms, Problem Solving',
      'Project Dev: Interactive JS apps, IndexedDB, Local Storage',
      'AI & Tech: AI tools, modern developer workflows, continuous learning'
    ].join('\n'),
    work: () => [
      '1  Kodevia TaskFlow      [IndexedDB · Offline Web App]',
      '2  AlgoViz Studio        [Algorithms · Interactive]',
      '3  Benha NoteVault       [Local Storage · Productivity]',
      '4  PromptLab AI Hub      [AI & Technology]',
      '5  PySolve CLI Kit       [Python & C++]',
      '6  PixelMotion Landing   [UI/UX · CSS Animations]'
    ].join('\n'),
    tools: () => 'C++ · Python · JavaScript · HTML5 · CSS3 · ES6+ · VS Code · Git · GitHub · Chrome DevTools · IndexedDB · Local Storage · UI/UX · AI Tools',
    github: () => 'Opening GitHub profile in a new tab...',
    contact: () => 'Direct links are hidden for privacy — use the Email, WhatsApp, or GitHub icon buttons on the page to reach out directly.',
    sword: () => [
      '          /|',
      '  M=====[{:::>   Kodevia · Mohamed Ahmed',
      '          \\|     "Sharp code. Real impact."'
    ].join('\n'),
  };

  function print(text, cls = '') {
    const div = document.createElement('div');
    div.className = `term-line ${cls}`;
    div.textContent = text;
    output.appendChild(div);
    screen.scrollTop = screen.scrollHeight;
  }

  function runCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    print(`visitor@kodevia:~$ ${cmd}`, 'cmd');
    if (cmd === 'clear') {
      output.innerHTML = '';
      return;
    }
    if (COMMANDS[cmd]) {
      print(COMMANDS[cmd](), cmd === 'sword' ? 'accent' : '');
      if (cmd === 'github') {
        window.open(CONTACT.github, '_blank', 'noopener,noreferrer');
      }
    } else {
      print(`Command not found: "${cmd}". Type "help" for available commands.`, 'muted');
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = '';
  });

  document.querySelectorAll('.term-pills button[data-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => runCommand(btn.dataset.cmd));
  });

  screen.addEventListener('click', () => input.focus());
})();

/* ================= 10. TOOLS WORD WALL FILTER ================= */
(function initTools() {
  const buttons = Array.from(document.querySelectorAll('.tf-btn'));
  const words = Array.from(document.querySelectorAll('.tool-word'));
  if (!buttons.length || !words.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.toggle('is-active', b === btn));

      words.forEach((w) => {
        if (filter === 'all') {
          w.classList.remove('is-dimmed', 'is-highlighted');
        } else {
          const cats = (w.dataset.cats || '').split(' ');
          const match = cats.includes(filter);
          w.classList.toggle('is-highlighted', match);
          w.classList.toggle('is-dimmed', !match);
        }
      });
    });
  });
})();

/* ================= 11. CONTACT MAD-LIBS FORM ================= */
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-show');
  setTimeout(() => toast.classList.remove('is-show'), 2500);
}

function buildMessage() {
  const name = (document.getElementById('ml-name')?.value || '').trim() || (currentLang === 'ar' ? 'صديق' : 'a visitor');
  const topicSelect = document.getElementById('ml-topic');
  const topic = topicSelect?.options[topicSelect.selectedIndex]?.text || 'a project';
  const details = (document.getElementById('ml-details')?.value || '').trim();

  if (currentLang === 'ar') {
    return `أهلاً محمد، أنا ${name} وأحتاج مساعدة في ${topic}.${details ? `\n\nالتفاصيل:\n${details}` : ''}`;
  }
  return `Hi Mohamed, I'm ${name} and I need help with ${topic}.${details ? `\n\nDetails:\n${details}` : ''}`;
}

document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const body = encodeURIComponent(buildMessage());
  const subject = encodeURIComponent(currentLang === 'ar' ? 'تواصل عبر موقع Kodevia' : 'Project inquiry via Kodevia');
  window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
});

document.getElementById('btn-whatsapp')?.addEventListener('click', () => {
  const text = encodeURIComponent(buildMessage());
  window.open(`https://wa.me/${CONTACT.whatsapp}?text=${text}`, '_blank', 'noopener,noreferrer');
});

// Wire all icon-only / hidden-link contact buttons across the site
document.querySelectorAll('[data-contact]').forEach((btn) => {
  btn.addEventListener('click', () => openContactChannel(btn.dataset.contact));
});

document.getElementById('btn-copy-msg')?.addEventListener('click', async () => {
  const msg = buildMessage();
  try {
    await navigator.clipboard.writeText(msg);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = msg;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  showToast(I18N[currentLang].toast_copied);
});

/* ================= 12. CUSTOM INTERACTIVE CURSOR ================= */
(function initCustomCursor() {
  const supportsFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  const label = document.getElementById('cursor-label');
  if (!supportsFine || !dot || !ring) return;

  document.body.classList.add('has-custom-cursor');

  let mx = -100, my = -100;
  let rx = -100, ry = -100;
  let visible = false;

  const hoverSelector = 'a, button, .exp-item, .tf-btn, .tool-word, .toggle-row, .stack-card .btn-outline-light, .stack-card .btn-outline-dark';
  const textSelector = 'input, textarea, select, .term-screen';

  function updateState(target) {
    if (!target || !target.closest) return;
    const onBlue = Boolean(target.closest('#contact'));
    const onPortrait = Boolean(target.closest('#portrait-wrap'));
    const onSlider = Boolean(target.closest('#ba-slider'));
    const onText = Boolean(target.closest(textSelector));
    const onHover = Boolean(target.closest(hoverSelector));

    document.body.classList.toggle('cursor-on-blue', onBlue);
    document.body.classList.toggle('cursor-scan', onPortrait);
    document.body.classList.toggle('cursor-drag', !onPortrait && onSlider);
    document.body.classList.toggle('cursor-text', !onPortrait && !onSlider && onText);
    document.body.classList.toggle('cursor-hover', !onPortrait && !onSlider && !onText && onHover);

    if (label) {
      if (onPortrait) label.textContent = currentLang === 'ar' ? 'مسح' : 'SCAN';
      else if (onSlider) label.textContent = '⇄';
      else label.textContent = '';
    }
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    mx = e.clientX;
    my = e.clientY;
    if (!visible) {
      visible = true;
      rx = mx;
      ry = my;
      document.body.classList.add('cursor-visible');
    }
    dot.style.translate = `${mx}px ${my}px`;
    updateState(e.target);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    visible = false;
    document.body.classList.remove('cursor-visible');
  });

  document.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
    document.body.classList.add('cursor-down');
    const ripple = document.createElement('span');
    ripple.className = 'cursor-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 520);
  });

  document.addEventListener('pointerup', () => {
    document.body.classList.remove('cursor-down');
  });

  function renderRing() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    requestAnimationFrame(renderRing);
  }
  requestAnimationFrame(renderRing);
})();

/* ================= 13. SCROLL PROGRESS, HEADER & SPOTLIGHTS ================= */
(function initPolishEffects() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const header = document.getElementById('site-header');

  function onScroll() {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 40);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Subtle ambient cursor spotlight inside Lab cards
  document.querySelectorAll('.lab-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
})();

/* ================= 14. MOUSE-REACTIVE HERO CONTOURS & RINGS ================= */
(function initHeroContours() {
  const hero = document.getElementById('hero');
  const svg = document.getElementById('hero-contours');
  const glow = document.getElementById('hero-mouse-glow');
  if (!hero || !svg) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const layers = Array.from(svg.querySelectorAll('.contour-layer')).map((el) => ({
    el,
    depth: parseFloat(el.dataset.depth || '20'),
    wave: parseFloat(el.dataset.wave || '0'),
    tilt: parseFloat(el.dataset.tilt || '0'),
    orbit: parseFloat(el.dataset.orbit || '0'),
  }));

  let targetNx = 0, targetNy = 0; // normalized -1..1 relative to hero center
  let curNx = 0, curNy = 0;
  let glowX = 50, glowY = 42;
  let tGlowX = 50, tGlowY = 42;
  let t = 0;

  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    targetNx = (rx - 0.5) * 2;
    targetNy = (ry - 0.5) * 2;
    tGlowX = rx * 100;
    tGlowY = ry * 100;
    hero.classList.add('is-pointer-active');
  }, { passive: true });

  hero.addEventListener('pointerleave', () => {
    targetNx = 0;
    targetNy = 0;
    hero.classList.remove('is-pointer-active');
  });

  if (prefersReduced) return;

  function animateContours() {
    t += 0.012;
    curNx += (targetNx - curNx) * 0.08;
    curNy += (targetNy - curNy) * 0.08;

    if (glow) {
      glowX += (tGlowX - glowX) * 0.1;
      glowY += (tGlowY - glowY) * 0.1;
      glow.style.setProperty('--hgx', `${glowX.toFixed(2)}%`);
      glow.style.setProperty('--hgy', `${glowY.toFixed(2)}%`);
    }

    for (let i = 0; i < layers.length; i++) {
      const L = layers[i];
      const floatX = Math.sin(t + L.wave) * 8;
      const floatY = Math.cos(t * 0.85 + L.wave) * 10;
      const tx = curNx * L.depth + floatX;
      const ty = curNy * (L.depth * 0.72) + floatY;

      let extra = '';
      if (L.orbit !== 0) {
        const rot = (curNx * 14 + t * 18) * L.orbit;
        const sc = 1 + Math.sin(t * 0.7 + L.wave) * 0.02 + Math.abs(curNx) * 0.025;
        extra = ` rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      } else if (L.tilt !== 0) {
        const rot = curNx * L.tilt + Math.sin(t * 0.6 + L.wave) * 2.5;
        extra = ` rotate(${rot.toFixed(2)}deg)`;
      }

      L.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)${extra}`;
    }

    requestAnimationFrame(animateContours);
  }
  requestAnimationFrame(animateContours);
})();

/* ================= 15. MAGNETIC BUTTONS ================= */
(function initMagneticButtons() {
  const supportsFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!supportsFine || prefersReduced) return;

  const magneticSelectors = [
    '.btn-solid',
    '.social-icon-btn',
    '.direct-icon-btn',
    '.btn-dark-solid',
    '.btn-outline-dark-blue',
    '.btn-outline-light',
    '.btn-outline-dark',
    '.btn-pill-ghost',
    '.nav-pill-btn',
    '.nav-icon-btn',
    '.tf-btn',
    '.term-pills button',
    '.intro-skip',
    '.modal-close',
  ].join(', ');

  document.querySelectorAll(magneticSelectors).forEach((btn) => {
    btn.classList.add('is-magnetic');

    const isCircleIcon = btn.matches('.social-icon-btn, .nav-icon-btn, .modal-close');
    const strength = isCircleIcon ? 0.36 : 0.24;
    const maxPullX = isCircleIcon ? 11 : 12;
    const maxPullY = isCircleIcon ? 11 : 8;

    btn.addEventListener('pointerenter', () => {
      btn.classList.add('is-magnet-active');
    });

    btn.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const rect = btn.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      const dx = Math.max(-maxPullX, Math.min(maxPullX, relX * strength));
      const dy = Math.max(-maxPullY, Math.min(maxPullY, relY * strength));
      btn.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
    });

    btn.addEventListener('pointerleave', () => {
      btn.classList.remove('is-magnet-active');
      btn.style.translate = '0px 0px';
    });
  });
})();
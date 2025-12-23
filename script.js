// تبديل بين الوضع الفاتح والداكن (بسيط عبر إضافة/إزالة كلاس على الـ body)
const themeToggleBtn = document.getElementById("themeToggle");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll('.nav a[href^="#"]');
const menuToggleBtn = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const langToggleBtn = document.getElementById("langToggle");
const i18nElements = document.querySelectorAll("[data-i18n]");

// إعداد النصوص باللغات المختلفة
const translations = {
  ar: {
    "logo.text": "الذكاء الاصطناعي",
    "nav.home": "الرئيسية",
    "nav.whatIsAi": "ما هو الذكاء الاصطناعي؟",
    "nav.apps": "التطبيقات",
    "nav.advRisks": "المزايا والتحديات",
    "nav.future": "مستقبل AI",
    "nav.about": "من نحن؟",
    "hero.title": "اكتشف عالم الذكاء الاصطناعي",
    "hero.text":
      "الذكاء الاصطناعي لم يعد مجرد فكرة خيالية في الأفلام، بل أصبح جزءًا من حياتنا اليومية؛ من الهواتف الذكية إلى السيارات الذاتية القيادة.",
    "hero.cta1": "ابدأ من هنا",
    "hero.cta2": "استكشف التطبيقات",
    "what.title": "ما هو الذكاء الاصطناعي؟",
    "what.text":
      "الذكاء الاصطناعي هو فرع من علوم الحاسوب يهدف إلى إنشاء أنظمة قادرة على أداء مهام تتطلب عادةً ذكاءً بشريًا، مثل الفهم والتعلّم واتخاذ القرار.",
    "what.card1.title": "قدرات تشبه الإنسان",
    "what.card1.text":
      "تهدف أنظمة الذكاء الاصطناعي إلى محاكاة قدرات البشر مثل التعرّف على الصور والأصوات، وفهم اللغة الطبيعية، والتعلّم من التجربة.",
    "what.card2.title": "أنواع الذكاء الاصطناعي",
    "what.card2.li1":
      "الذكاء الاصطناعي الضيق (Narrow AI): مخصص لمهمة محددة مثل الترجمة أو التعرّف على الوجوه.",
    "what.card2.li2":
      "الذكاء العام (AGI): مستوى نظري يستطيع أداء أي مهمة عقلية يستطيع الإنسان القيام بها.",
    "what.card2.li3":
      "الذكاء الفائق (Super AI): يتفوّق على البشر في جميع المجالات، وهو ما يزال محل نقاش وبحث.",
    "apps.title": "أهم تطبيقات الذكاء الاصطناعي",
    "apps.text":
      "يستخدم الذكاء الاصطناعي اليوم في مجالات واسعة، وغالبًا دون أن نلاحظ ذلك بشكل مباشر.",
    "apps.card1.title": "الصحة",
    "apps.card1.text":
      "مساعدة الأطباء في تشخيص الأمراض، تحليل الصور الطبية، التنبؤ بالمضاعفات، وتطوير أدوية جديدة بسرعة أكبر.",
    "apps.card2.title": "النقل",
    "apps.card2.text":
      "السيارات ذاتية القيادة، أنظمة الملاحة الذكية، وتحسين حركة المرور باستخدام تحليل البيانات في الوقت الحقيقي.",
    "apps.card3.title": "الأعمال والتجارة",
    "apps.card3.text":
      "روبوتات الدردشة لخدمة العملاء، التوصيات في المتاجر الإلكترونية، تحليل سلوك المستهلك، وأتمتة العمليات المتكررة.",
    "apps.card4.title": "التعليم",
    "apps.card4.text":
      "أنظمة تعليمية ذكية تكيف المحتوى مع مستوى الطالب، تقييم تلقائي، ومساعدة في اكتشاف نقاط الضعف والقوة.",
    "apps.card5.title": "الترفيه",
    "apps.card5.text":
      "أنظمة التوصية في المنصات مثل الفيديو والموسيقى، توليد محتوى جديد، وألعاب فيديو تتكيّف مع أسلوب اللاعب.",
    "apps.card6.title": "الأمن السيبراني",
    "apps.card6.text":
      "كشف محاولات الاختراق، تحليل الأنماط غير الطبيعية، والتعامل مع التهديدات بشكل أسرع من الطرق التقليدية.",
    "how.title": "كيف يعمل الذكاء الاصطناعي؟",
    "how.text":
      "تعتمد أنظمة الذكاء الاصطناعي في الأساس على البيانات والخوارزميات؛ كلما كانت البيانات أوضح وأكثر تنوعًا، كان بإمكان النموذج التعلّم واتخاذ قرارات أفضل.",
    "how.card1.title": "البيانات (Data)",
    "how.card1.text":
      "يتعلّم الذكاء الاصطناعي من أمثلة كثيرة، مثل صور، نصوص، أو تسجيلات صوتية. يتم استخدام هذه البيانات لتدريب النموذج حتى يتعرّف على الأنماط والاختلافات.",
    "how.card2.title": "الخوارزميات (Algorithms)",
    "how.card2.text":
      "الخوارزمية هي مجموعة من الخطوات الرياضية والمنطقية تخبر النظام كيف يعالج البيانات، مثل خوارزميات التعلّم الآلي والشبكات العصبية.",
    "how.card3.title": "أنواع التعلّم",
    "how.card3.li1":
      "تعلّم تحت الإشراف: نزوّد النظام بأمثلة ومعها الإجابات الصحيحة.",
    "how.card3.li2":
      "تعلّم بدون إشراف: يكتشف النظام الأنماط في البيانات دون وجود إجابات جاهزة.",
    "how.card3.li3":
      "تعلّم مع التعزيز: يتعلّم النظام عبر التجربة والخطأ والحصول على مكافآت أو عقوبات.",
    "adv.title": "المزايا والتحديات",
    "adv.card1.title": "المزايا",
    "adv.card1.li1": "زيادة الكفاءة والإنتاجية في مختلف القطاعات.",
    "adv.card1.li2": "إمكانية تحليل كميات ضخمة من البيانات بسرعة.",
    "adv.card1.li3": "تقليل الأخطاء البشرية في العمليات المتكررة.",
    "adv.card1.li4": "فتح مجالات جديدة للبحث والابتكار.",
    "adv.card2.title": "التحديات والمخاطر",
    "adv.card2.li1": "فقدان بعض الوظائف بسبب الأتمتة.",
    "adv.card2.li2": "قضايا الخصوصية وحماية البيانات الشخصية.",
    "adv.card2.li3": "التحيّز في الخوارزميات إذا كانت البيانات غير عادلة.",
    "adv.card2.li4": "أسئلة أخلاقية حول حدود استخدام الذكاء الاصطناعي.",
    "future.title": "مستقبل الذكاء الاصطناعي",
    "future.text":
      "من المتوقع أن يستمر الذكاء الاصطناعي في النمو والتطور بسرعة، مع تأثير متزايد على الاقتصاد والمجتمع والحياة اليومية.",
    "future.card1.title": "فرص جديدة",
    "future.card1.text":
      "سيوفّر الذكاء الاصطناعي وظائف جديدة في مجالات تطوير النظم، تحليل البيانات، وأخلاقيات التقنية، بالإضافة إلى حلول مبتكرة للتحديات العالمية مثل التغيّر المناخي والرعاية الصحية.",
    "future.card2.title": "مسؤولية مشتركة",
    "future.card2.text":
      "يتطلب استخدام الذكاء الاصطناعي بشكل آمن وأخلاقي تعاونًا بين الحكومات، الشركات، الباحثين، والأفراد لوضع قوانين وضوابط واضحة.",
    "hero.galleryCta": "معرض صور AI",
    "gallery.title": "معرض صور الذكاء الاصطناعي",
    "gallery.text":
      "مجموعة من الصور التوضيحية المستوحاة من تطبيقات الذكاء الاصطناعي، يمكنك استخدامها كأفكار أو استبدالها بصور خاصة بمشروعك.",
    "gallery.item1":
      "روبوت تفاعلي يعتمد على الذكاء الاصطناعي للتواصل مع البشر.",
    "gallery.item2":
      "لوحة بيانات توضح كيف تحلل الأنظمة الذكية كميات ضخمة من المعلومات.",
    "gallery.item3":
      "تصوير تخيلي للشبكات العصبية التي تشبه طريقة عمل الدماغ البشري.",
    "gallery.item4":
      "استخدام الذكاء الاصطناعي في الحياة اليومية مثل المنازل الذكية والمساعدات الصوتية.",
    "about.title": "من نحن؟",
    "about.text":
      "نحن فريق طلابي مكوّن من ثلاثة أفراد يعمل على هذا المشروع ضمن متطلبات مادة تكنولوجيا المعلومات.",
    "about.teamTitle": "أعضاء الفريق",
    "about.projectTitle": "عن المشروع",
    "about.member1": "1- أحمد بكّار",
    "about.member2": "2- محمد عبد السميع",
    "about.projectBody":
      "هذا الموقع هو مشروع لمادة تكنولوجيا المعلومات، يهدف إلى تقديم شرح مبسّط حول مفهوم الذكاء الاصطناعي وتطبيقاته ومزاياه وتحدياته، مع أمثلة وصور توضيحية.",
    "footer.title": "موقع تعريفي بسيط عن الذكاء الاصطناعي (AI)",
    "footer.text":
      "يمكنك تعديل هذا الموقع وتطويره ليتناسب مع مشروعك أو بحثك الدراسي.",
  },
  en: {
    "logo.text": "Artificial Intelligence",
    "nav.home": "Home",
    "nav.whatIsAi": "What is AI?",
    "nav.apps": "Applications",
    "nav.advRisks": "Benefits & Challenges",
    "nav.future": "Future of AI",
    "nav.about": "About us",
    "hero.title": "Discover the world of Artificial Intelligence",
    "hero.text":
      "AI is no longer just science fiction; it has become part of our daily lives, from smartphones to self-driving cars.",
    "hero.cta1": "Start here",
    "hero.cta2": "Explore applications",
    "what.title": "What is Artificial Intelligence?",
    "what.text":
      "Artificial Intelligence is a field of computer science that aims to build systems capable of performing tasks that usually require human intelligence, such as understanding, learning, and decision‑making.",
    "what.card1.title": "Human‑like capabilities",
    "what.card1.text":
      "AI systems aim to mimic human abilities such as image and speech recognition, understanding natural language, and learning from experience.",
    "what.card2.title": "Types of AI",
    "what.card2.li1":
      "Narrow AI: Designed for a specific task such as translation or face recognition.",
    "what.card2.li2":
      "Artificial General Intelligence (AGI): A theoretical level that can perform any intellectual task a human can do.",
    "what.card2.li3":
      "Super AI: Surpasses humans in all fields; still a subject of research and debate.",
    "apps.title": "Key Applications of AI",
    "apps.text":
      "AI is used today in many fields, often without us even noticing it directly.",
    "apps.card1.title": "Healthcare",
    "apps.card1.text":
      "Helping doctors diagnose diseases, analyze medical images, predict complications, and develop new drugs faster.",
    "apps.card2.title": "Transportation",
    "apps.card2.text":
      "Self‑driving cars, smart navigation systems, and improved traffic using real‑time data analysis.",
    "apps.card3.title": "Business & Commerce",
    "apps.card3.text":
      "Chatbots for customer support, online store recommendations, consumer behavior analysis, and process automation.",
    "apps.card4.title": "Education",
    "apps.card4.text":
      "Intelligent tutoring systems that adapt content to the learner’s level, automatic assessment, and support in finding strengths and weaknesses.",
    "apps.card5.title": "Entertainment",
    "apps.card5.text":
      "Recommendation systems in video and music platforms, content generation, and games that adapt to the player’s style.",
    "apps.card6.title": "Cybersecurity",
    "apps.card6.text":
      "Detecting attacks, analyzing abnormal patterns, and responding to threats faster than traditional methods.",
    "how.title": "How does AI work?",
    "how.text":
      "AI systems mainly rely on data and algorithms; the clearer and more diverse the data is, the better the model can learn and make decisions.",
    "how.card1.title": "Data",
    "how.card1.text":
      "AI learns from many examples such as images, text, or audio. These datasets are used to train the model so it can recognize patterns and differences.",
    "how.card2.title": "Algorithms",
    "how.card2.text":
      "An algorithm is a set of mathematical and logical steps that tells the system how to process data, such as machine learning algorithms and neural networks.",
    "how.card3.title": "Types of learning",
    "how.card3.li1":
      "Supervised learning: we provide the system with examples and the correct answers.",
    "how.card3.li2":
      "Unsupervised learning: the system discovers patterns in data without having predefined labels.",
    "how.card3.li3":
      "Reinforcement learning: the system learns through trial and error, receiving rewards or penalties.",
    "adv.title": "Benefits and Challenges",
    "adv.card1.title": "Benefits",
    "adv.card1.li1": "Higher efficiency and productivity across sectors.",
    "adv.card1.li2": "Ability to analyze huge amounts of data quickly.",
    "adv.card1.li3": "Reducing human errors in repetitive tasks.",
    "adv.card1.li4": "Opening new fields for research and innovation.",
    "adv.card2.title": "Challenges & Risks",
    "adv.card2.li1": "Loss of some jobs due to automation.",
    "adv.card2.li2": "Privacy and personal data protection issues.",
    "adv.card2.li3":
      "Bias in algorithms when the underlying data is unfair or unbalanced.",
    "adv.card2.li4":
      "Ethical questions about the limits and control of AI systems.",
    "future.title": "The Future of Artificial Intelligence",
    "future.text":
      "AI is expected to keep growing and evolving rapidly, with increasing impact on the economy, society, and everyday life.",
    "future.card1.title": "New Opportunities",
    "future.card1.text":
      "AI will create new jobs in system development, data analysis, and AI ethics, as well as innovative solutions to global challenges such as climate change and healthcare.",
    "future.card2.title": "Shared Responsibility",
    "future.card2.text":
      "Safe and ethical use of AI requires cooperation between governments, companies, researchers, and individuals to set clear regulations and guidelines.",
    "hero.galleryCta": "AI image gallery",
    "gallery.title": "AI Image Gallery",
    "gallery.text":
      "A small gallery of illustrative AI‑related images that you can use for inspiration or replace with your own project images.",
    "gallery.item1":
      "An interactive robot powered by AI to communicate with humans.",
    "gallery.item2":
      "A data dashboard showing how smart systems analyze large volumes of information.",
    "gallery.item3":
      "A conceptual visualization of neural networks inspired by the human brain.",
    "gallery.item4":
      "Everyday uses of AI such as smart homes and voice assistants.",
    "about.title": "About us",
    "about.text":
      "We are a student team of two members working on this project as part of the Information Technology course requirements.",
    "about.teamTitle": "Team members",
    "about.projectTitle": "About the project",
    "about.member1": "1- Ahmed Bakkar",
    "about.member2": "2- Mohamed Abdelsamia",
    "about.projectBody":
      "This website is a project for the Information Technology course. It aims to give a simple introduction to artificial intelligence, its applications, benefits and challenges, with illustrative examples and images.",
    "footer.title": "A simple informational site about Artificial Intelligence (AI)",
    "footer.text":
      "You can edit and extend this site to fit your project or school research.",
  },
  fr: {
    "logo.text": "Intelligence Artificielle",
    "nav.home": "Accueil",
    "nav.whatIsAi": "Qu’est‑ce que l’IA ?",
    "nav.apps": "Applications",
    "nav.advRisks": "Avantages & Défis",
    "nav.future": "Futur de l’IA",
    "nav.about": "À propos",
    "hero.title": "Découvrez le monde de l’intelligence artificielle",
    "hero.text":
      "L’IA n’est plus seulement de la science‑fiction : elle fait déjà partie de notre quotidien, des smartphones aux voitures autonomes.",
    "hero.cta1": "Commencer ici",
    "hero.cta2": "Explorer les applications",
    "what.title": "Qu’est‑ce que l’intelligence artificielle ?",
    "what.text":
      "L’intelligence artificielle est un domaine de l’informatique qui vise à créer des systèmes capables d’effectuer des tâches nécessitant habituellement l’intelligence humaine, comme la compréhension, l’apprentissage et la prise de décision.",
    "what.card1.title": "Capacités proches de l’humain",
    "what.card1.text":
      "Les systèmes d’IA cherchent à imiter des capacités humaines comme la reconnaissance d’images et de voix, la compréhension du langage naturel et l’apprentissage à partir de l’expérience.",
    "what.card2.title": "Types d’IA",
    "what.card2.li1":
      "IA étroite (Narrow AI) : conçue pour une tâche spécifique comme la traduction ou la reconnaissance faciale.",
    "what.card2.li2":
      "Intelligence générale artificielle (AGI) : niveau théorique capable d’effectuer toute tâche intellectuelle qu’un humain peut réaliser.",
    "what.card2.li3":
      "Super‑IA : dépasse les humains dans tous les domaines ; reste un sujet de recherche et de débat.",
    "apps.title": "Principales applications de l’IA",
    "apps.text":
      "Aujourd’hui, l’IA est utilisée dans de nombreux domaines, souvent sans que nous nous en rendions compte.",
    "apps.card1.title": "Santé",
    "apps.card1.text":
      "Aider les médecins à diagnostiquer les maladies, analyser les images médicales, prédire les complications et développer plus rapidement de nouveaux médicaments.",
    "apps.card2.title": "Transport",
    "apps.card2.text":
      "Voitures autonomes, systèmes de navigation intelligents et amélioration du trafic grâce à l’analyse de données en temps réel.",
    "apps.card3.title": "Business & Commerce",
    "apps.card3.text":
      "Chatbots pour le support client, recommandations dans les boutiques en ligne, analyse du comportement des consommateurs et automatisation des tâches répétitives.",
    "apps.card4.title": "Éducation",
    "apps.card4.text":
      "Systèmes d’apprentissage intelligents adaptant le contenu au niveau de l’élève, évaluation automatique et aide à repérer forces et faiblesses.",
    "apps.card5.title": "Divertissement",
    "apps.card5.text":
      "Systèmes de recommandation sur les plateformes de vidéo et de musique, génération de contenu et jeux qui s’adaptent au style du joueur.",
    "apps.card6.title": "Cybersécurité",
    "apps.card6.text":
      "Détection des attaques, analyse des comportements anormaux et réponse plus rapide aux menaces.",
    "how.title": "Comment fonctionne l’IA ?",
    "how.text":
      "Les systèmes d’IA reposent principalement sur les données et les algorithmes ; plus les données sont claires et variées, mieux le modèle peut apprendre et prendre des décisions.",
    "how.card1.title": "Les données",
    "how.card1.text":
      "L’IA apprend à partir de nombreux exemples comme des images, des textes ou des enregistrements audio. Ces données servent à entraîner le modèle pour qu’il reconnaisse les motifs et les différences.",
    "how.card2.title": "Les algorithmes",
    "how.card2.text":
      "Un algorithme est une suite d’étapes mathématiques et logiques indiquant au système comment traiter les données, par exemple les algorithmes d’apprentissage automatique et les réseaux de neurones.",
    "how.card3.title": "Types d’apprentissage",
    "how.card3.li1":
      "Apprentissage supervisé : le système reçoit des exemples accompagnés des bonnes réponses.",
    "how.card3.li2":
      "Apprentissage non supervisé : le système découvre lui‑même des structures dans les données sans étiquettes prédéfinies.",
    "how.card3.li3":
      "Apprentissage par renforcement : le système apprend par essais et erreurs en recevant des récompenses ou des pénalités.",
    "adv.title": "Avantages et défis",
    "adv.card1.title": "Avantages",
    "adv.card1.li1":
      "Augmentation de l’efficacité et de la productivité dans de nombreux secteurs.",
    "adv.card1.li2":
      "Capacité à analyser de très grands volumes de données rapidement.",
    "adv.card1.li3":
      "Réduction des erreurs humaines dans les tâches répétitives.",
    "adv.card1.li4":
      "Ouverture de nouveaux domaines de recherche et d’innovation.",
    "adv.card2.title": "Défis & Risques",
    "adv.card2.li1":
      "Perte de certains emplois à cause de l’automatisation.",
    "adv.card2.li2":
      "Problèmes de confidentialité et de protection des données personnelles.",
    "adv.card2.li3":
      "Biais dans les algorithmes lorsque les données d’entraînement sont injustes ou déséquilibrées.",
    "adv.card2.li4":
      "Questions éthiques concernant les limites et le contrôle des systèmes d’IA.",
    "future.title": "L’avenir de l’intelligence artificielle",
    "future.text":
      "On s’attend à ce que l’IA continue de croître et d’évoluer rapidement, avec un impact grandissant sur l’économie, la société et la vie quotidienne.",
    "future.card1.title": "Nouvelles opportunités",
    "future.card1.text":
      "L’IA créera de nouveaux emplois dans le développement de systèmes, l’analyse de données et l’éthique de la technologie, ainsi que des solutions innovantes aux défis mondiaux comme le climat et la santé.",
    "future.card2.title": "Responsabilité partagée",
    "future.card2.text":
      "L’utilisation sûre et éthique de l’IA nécessite une coopération entre gouvernements, entreprises, chercheurs et citoyens pour définir des règles claires.",
    "hero.galleryCta": "Galerie d’images IA",
    "gallery.title": "Galerie d’images d’intelligence artificielle",
    "gallery.text":
      "Une petite galerie d’illustrations liées à l’IA que vous pouvez utiliser comme source d’inspiration ou remplacer par vos propres images.",
    "gallery.item1":
      "Un robot interactif utilisant l’IA pour communiquer avec les humains.",
    "gallery.item2":
      "Un tableau de bord de données montrant comment les systèmes intelligents analysent de grands volumes d’informations.",
    "gallery.item3":
      "Une visualisation conceptuelle de réseaux de neurones inspirés du cerveau humain.",
    "gallery.item4":
      "Des usages quotidiens de l’IA comme les maisons intelligentes et les assistants vocaux.",
    "about.title": "Qui sommes‑nous ?",
    "about.text":
      "Nous sommes une équipe d’étudiants composée de deux membres, et ce projet est réalisé dans le cadre du cours de technologies de l’information.",
    "about.teamTitle": "Membres de l’équipe",
    "about.projectTitle": "À propos du projet",
    "about.member1": "1- Ahmed Bakkar",
    "about.member2": "2- Mohamed Abdelsamia",
    "about.projectBody":
      "Ce site web est un projet pour le cours de technologies de l’information. Il vise à présenter de manière simple l’intelligence artificielle, ses applications, ses avantages et ses défis, avec des exemples et des illustrations.",
    "footer.title":
      "Un site simple de présentation de l’intelligence artificielle (IA)",
    "footer.text":
      "Vous pouvez adapter et enrichir ce site pour votre projet ou vos travaux scolaires.",
  },
  es: {
    "logo.text": "Inteligencia Artificial",
    "nav.home": "Inicio",
    "nav.whatIsAi": "¿Qué es la IA?",
    "nav.apps": "Aplicaciones",
    "nav.advRisks": "Ventajas y retos",
    "nav.future": "Futuro de la IA",
    "nav.about": "Quiénes somos",
    "hero.title": "Descubre el mundo de la inteligencia artificial",
    "hero.text":
      "La IA ya no es solo ciencia ficción; forma parte de nuestra vida diaria, desde los smartphones hasta los coches autónomos.",
    "hero.cta1": "Empezar aquí",
    "hero.cta2": "Explorar aplicaciones",
    "what.title": "¿Qué es la inteligencia artificial?",
    "what.text":
      "La inteligencia artificial es un campo de la informática que busca crear sistemas capaces de realizar tareas que normalmente requieren inteligencia humana, como comprender, aprender y tomar decisiones.",
    "what.card1.title": "Capacidades similares a las humanas",
    "what.card1.text":
      "Los sistemas de IA intentan imitar capacidades humanas como el reconocimiento de imágenes y voz, la comprensión del lenguaje natural y el aprendizaje a partir de la experiencia.",
    "what.card2.title": "Tipos de IA",
    "what.card2.li1":
      "IA estrecha (Narrow AI): diseñada para una tarea específica como la traducción o el reconocimiento facial.",
    "what.card2.li2":
      "Inteligencia general artificial (AGI): nivel teórico capaz de realizar cualquier tarea intelectual que puede hacer una persona.",
    "what.card2.li3":
      "Súper IA: supera a los humanos en todos los campos; sigue siendo un tema de investigación y debate.",
    "apps.title": "Principales aplicaciones de la IA",
    "apps.text":
      "Hoy en día la IA se utiliza en muchos ámbitos, a menudo sin que nos demos cuenta.",
    "apps.card1.title": "Salud",
    "apps.card1.text":
      "Ayuda a los médicos a diagnosticar enfermedades, analizar imágenes médicas, predecir complicaciones y desarrollar nuevos medicamentos más rápido.",
    "apps.card2.title": "Transporte",
    "apps.card2.text":
      "Coches autónomos, sistemas de navegación inteligentes y mejora del tráfico mediante análisis de datos en tiempo real.",
    "apps.card3.title": "Negocios y comercio",
    "apps.card3.text":
      "Chatbots para atención al cliente, recomendaciones en tiendas en línea, análisis del comportamiento del consumidor y automatización de tareas repetitivas.",
    "apps.card4.title": "Educación",
    "apps.card4.text":
      "Sistemas educativos inteligentes que adaptan el contenido al nivel del estudiante, evaluación automática y apoyo para detectar puntos fuertes y débiles.",
    "apps.card5.title": "Entretenimiento",
    "apps.card5.text":
      "Sistemas de recomendación en plataformas de vídeo y música, generación de contenido y videojuegos que se adaptan al estilo del jugador.",
    "apps.card6.title": "Ciberseguridad",
    "apps.card6.text":
      "Detección de ataques, análisis de patrones anómalos y respuesta más rápida a las amenazas que los métodos tradicionales.",
    "how.title": "¿Cómo funciona la IA?",
    "how.text":
      "Los sistemas de IA se basan principalmente en los datos y los algoritmos; cuanto más claros y variados sean los datos, mejor podrá aprender el modelo y tomar decisiones.",
    "how.card1.title": "Datos",
    "how.card1.text":
      "La IA aprende a partir de muchos ejemplos como imágenes, textos o grabaciones de audio. Estos datos se utilizan para entrenar el modelo y que reconozca patrones y diferencias.",
    "how.card2.title": "Algoritmos",
    "how.card2.text":
      "Un algoritmo es un conjunto de pasos matemáticos y lógicos que indican al sistema cómo procesar los datos, como los algoritmos de aprendizaje automático y las redes neuronales.",
    "how.card3.title": "Tipos de aprendizaje",
    "how.card3.li1":
      "Aprendizaje supervisado: el sistema recibe ejemplos con las respuestas correctas.",
    "how.card3.li2":
      "Aprendizaje no supervisado: el sistema descubre patrones en los datos sin etiquetas previas.",
    "how.card3.li3":
      "Aprendizaje por refuerzo: el sistema aprende mediante prueba y error recibiendo recompensas o castigos.",
    "adv.title": "Ventajas y retos",
    "adv.card1.title": "Ventajas",
    "adv.card1.li1":
      "Mayor eficiencia y productividad en diferentes sectores.",
    "adv.card1.li2":
      "Capacidad de analizar grandes volúmenes de datos rápidamente.",
    "adv.card1.li3":
      "Reducción de errores humanos en tareas repetitivas.",
    "adv.card1.li4":
      "Apertura de nuevos campos de investigación e innovación.",
    "adv.card2.title": "Retos y riesgos",
    "adv.card2.li1":
      "Pérdida de algunos empleos debido a la automatización.",
    "adv.card2.li2":
      "Problemas de privacidad y protección de datos personales.",
    "adv.card2.li3":
      "Sesgos en los algoritmos cuando los datos de entrenamiento no son justos ni equilibrados.",
    "adv.card2.li4":
      "Preguntas éticas sobre los límites y el control de los sistemas de IA.",
    "future.title": "El futuro de la inteligencia artificial",
    "future.text":
      "Se espera que la IA siga creciendo y evolucionando rápidamente, con un impacto cada vez mayor en la economía, la sociedad y la vida cotidiana.",
    "future.card1.title": "Nuevas oportunidades",
    "future.card1.text":
      "La IA creará nuevos empleos en desarrollo de sistemas, análisis de datos y ética tecnológica, además de soluciones innovadoras para retos globales como el clima y la salud.",
    "future.card2.title": "Responsabilidad compartida",
    "future.card2.text":
      "El uso seguro y ético de la IA requiere la cooperación de gobiernos, empresas, investigadores y personas para definir normas claras.",
    "hero.galleryCta": "Galería de imágenes de IA",
    "gallery.title": "Galería de imágenes de inteligencia artificial",
    "gallery.text":
      "Una pequeña galería de imágenes ilustrativas relacionadas con la IA que puedes usar como inspiración o sustituir por tus propias imágenes.",
    "gallery.item1":
      "Un robot interactivo impulsado por IA que se comunica con las personas.",
    "gallery.item2":
      "Un panel de datos que muestra cómo los sistemas inteligentes analizan grandes volúmenes de información.",
    "gallery.item3":
      "Una visualización conceptual de redes neuronales inspiradas en el cerebro humano.",
    "gallery.item4":
      "Usos cotidianos de la IA como hogares inteligentes y asistentes de voz.",
    "about.title": "Quiénes somos",
    "about.text":
      "Somos un equipo de estudiantes formado por dos miembros y este proyecto forma parte de los requisitos de la asignatura de Tecnología de la Información.",
    "about.teamTitle": "Miembros del equipo",
    "about.projectTitle": "Sobre el proyecto",
    "about.member1": "1- Ahmed Bakkar",
    "about.member2": "2- Mohamed Abdelsamia",
    "about.projectBody":
      "Este sitio web es un proyecto de la asignatura de Tecnología de la Información. Su objetivo es presentar de forma sencilla qué es la inteligencia artificial, sus aplicaciones, ventajas y retos, con ejemplos e imágenes ilustrativas.",
    "footer.title":
      "Un sitio sencillo de información sobre la inteligencia artificial (IA)",
    "footer.text":
      "Puedes modificar y ampliar este sitio para adaptarlo a tu proyecto o trabajo escolar.",
  },
};

let currentLang = "ar";

function applyTranslations(lang) {
  const dict = translations[lang];
  if (!dict) return;

  i18nElements.forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key && dict[key]) {
      el.textContent = dict[key];
    }
  });

  // تحديث اتجاه الصفحة
  const html = document.documentElement;
  if (lang === "ar") {
    html.lang = "ar";
    html.dir = "rtl";
  } else {
    html.lang = lang;
    html.dir = "ltr";
  }

// تحسينات نهائية: حركات ظهور سلسة + تحميل كسول للصور
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lazy-load all images (fallback for older markup)
  const initLazyImages = () => {
    document.querySelectorAll('img').forEach((img) => {
      if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
      // عند اكتمال تحميل صور المعرض، أضف كلاس loaded لإخفاء الوميض
      img.addEventListener('load', () => {
        const card = img.closest('.gallery-card');
        if (card) card.classList.add('loaded');
      }, { once: true });
    });
  };

  // Reveal-on-scroll animations
  const initRevealAnimations = () => {
    if (prefersReduced) return; // احترام تفضيل تقليل الحركة
    const targets = document.querySelectorAll(
      '.hero-text, .section-title, .section-intro, .card, .gallery-card, .footer-content'
    );
    targets.forEach((el) => el.classList.add('reveal'));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.15 }
    );

    targets.forEach((el) => io.observe(el));
  };

  // Initialize after DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initLazyImages();
      initRevealAnimations();
    });
  } else {
    initLazyImages();
    initRevealAnimations();
  }
})();

  // تحديث نص زر اللغة
  if (langToggleBtn) {
    const label = { ar: "AR", en: "EN", fr: "FR", es: "ES" }[lang] || "AR";
    langToggleBtn.textContent = label;
  }
}

// تبديل اللغة بين 4 لغات
if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    const order = ["ar", "en", "fr", "es"];
    const idx = order.indexOf(currentLang);
    currentLang = order[(idx + 1) % order.length];
    applyTranslations(currentLang);
  });
}

// تمرير ناعم لأقسام الصفحة عند الضغط على روابط القائمة أو أزرار الهيرو
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href").substring(1);
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// تبديل الثيم
if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeToggleBtn.textContent = isLight ? "☀️" : "🌙";
  });
}

// تحديث حالة الروابط في القائمة + إظهار زر العودة للأعلى عند التمرير لأسفل
const handleScroll = () => {
  // تحديد القسم الحالي الظاهر على الشاشة
  let currentId = "";
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const inView = rect.top <= 120 && rect.bottom >= 120;
    if (inView) currentId = section.id;
  });

  // تفعيل الرابط المرتبط بالقسم
  navLinks.forEach((link) => {
    const targetId = link.getAttribute("href").substring(1);
    link.classList.toggle("active", targetId === currentId);
  });

  // زر العودة للأعلى
  if (window.scrollY > 250) {
    scrollTopBtn?.classList.add("visible");
  } else {
    scrollTopBtn?.classList.remove("visible");
  }
};

window.addEventListener("scroll", handleScroll);

// عند الضغط على زر العودة للأعلى
scrollTopBtn?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// استدعاء مبكّر لتحديث الحالة عند فتح الصفحة
handleScroll();

// قائمة الجوال: فتح/إغلاق
if (menuToggleBtn && primaryNav) {
  const closeMenu = () => {
    primaryNav.classList.remove("open");
    menuToggleBtn.setAttribute("aria-expanded", "false");
  };

  const openMenu = () => {
    primaryNav.classList.add("open");
    menuToggleBtn.setAttribute("aria-expanded", "true");
  };

  menuToggleBtn.addEventListener("click", () => {
    const isOpen = primaryNav.classList.contains("open");
    if (isOpen) closeMenu();
    else openMenu();
  });

  // إغلاق القائمة عند اختيار رابط
  primaryNav.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  // إغلاق عند تغيير المقاس إلى سطح المكتب
  window.addEventListener("resize", () => {
    if (window.innerWidth > 992) {
      closeMenu();
    }
  });
}

// عرض الصور في مودال في صفحة المعرض
const imageModal = document.getElementById("imageModal");
const imageModalImg = document.getElementById("imageModalImg");
const imageModalClose = document.getElementById("imageModalClose");
const openImageButtons = document.querySelectorAll(".open-image");

if (imageModal && imageModalImg && imageModalClose && openImageButtons.length) {
  const openModal = (src, alt) => {
    imageModalImg.src = src;
    imageModalImg.alt = alt || "";
    imageModal.classList.add("open");
  };

  const closeModal = () => {
    imageModal.classList.remove("open");
    imageModalImg.src = "";
  };

  openImageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const src = btn.getAttribute("data-img");
      const alt =
        btn.closest(".gallery-card")?.querySelector("img")?.getAttribute("alt") ||
        "";
      if (src) openModal(src, alt);
    });
  });

  imageModalClose.addEventListener("click", closeModal);

  imageModal.addEventListener("click", (e) => {
    if (e.target === imageModal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  });
}


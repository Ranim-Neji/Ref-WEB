const translations = {
  en: {
    skip: 'Skip to content', languageLabel: 'Choose language',
    nav: { about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience', contact: 'Contact', cta: 'Let’s talk' },
    hero: { eyebrow: 'HELLO, I’M RANIM NEJI', title: 'Building digital solutions through code & creativity.', lede: 'Software development student at ESSECT, exploring the intersection of web technologies, mobile applications, databases and artificial intelligence.', primary: 'Explore my work', cv: 'Download my CV', availability: 'Open to PFE internship opportunities — 2027' },
    about: { kicker: 'A little context', title: 'Curious about how systems come alive.', lead: 'I’m a third-year Information Systems student at ESSECT, building websites, dashboards and digital products across software engineering, web development and AI-assisted workflows.', body: 'My projects move between web, desktop and mobile environments — often with a shared backend, a clear business logic, and a collaborative Agile mindset. I’m especially interested in how thoughtful systems and AI-assisted features can make everyday work more useful.', link: 'Let’s build something useful', statProjects: 'software & web projects', statEnvs: 'development environments', statYears: 'years of university training', statLanguages: 'languages practiced', postLabel: 'FROM MY LINKEDIN', postTitle: 'What I study — and what Informatique de gestion really means.', postBody: 'I shared a simple explanation of my field: where business understanding meets software, systems and digital problem-solving.', postCta: 'Read the post' },
    identity: { label: 'LINKEDIN ID', headline: 'Business Computing Student', location: 'Le Bardo, Tunis, Tunisia', cta: 'View LinkedIn profile' },
    skills: { kicker: 'The toolkit', title: 'Tools I use to turn ideas into systems.', note: 'No arbitrary percentages — just the technologies I’ve worked with in real coursework, projects and team environments.', featureTitle: 'Build the logic.<br><em>Then make it feel simple.</em>', featureBody: 'From MVC structure to secure database access, I like understanding what happens behind the interface.' },
    projects: { kicker: 'Selected work', title: 'Projects with a point of view.', note: 'A mix of team-built products, platform logic, and experiments with intelligent features.' },
    github: { kicker: 'From GitHub', title: 'More work, straight from the source.', note: 'Selected public repositories from my GitHub profile, each with its own project cover and source link.', agri: 'Smart agriculture intelligence interface for field monitoring, detection and support.', laravel: 'A presentation and guided learning resource for Laravel fundamentals and CRUD workflows.', sparkle: 'An interactive, animated learning experience covering MVC, CRUD, installation and simulations.', marketplace: 'Multi-vendor Laravel 11 e-commerce platform with roles, recommendations, messaging and order flows.', telemed: 'A polished project presentation for a telemedicine concept, built as an interactive slide experience.', f1: 'Supervised machine learning on Formula 1 data from 2010–2024, with predictive modeling for podium finishes.', open: 'Open repository' },
    media: { kicker: 'From LinkedIn', title: 'See the projects in motion.', note: 'Short demos published on my LinkedIn activity, from marketplace architecture to secure PHP platforms.', marketplaceTitle: 'Marketplace Pro', marketplaceBody: 'Multi-vendor Laravel 11 marketplace with Gemini recommendations, RBAC and protected tenant boundaries.', laravelTitle: 'Laravel CRUD resource', laravelBody: 'A structured learning resource explaining Laravel fundamentals and CRUD operations.', gamifyTitle: 'Gamify', gamifyBody: 'Neon gaming gear store combining a full-stack build, async APIs and product-focused pitching.', challengeTitle: 'ChallengeHub', challengeBody: 'MVC social platform demo with service-layer business logic, security controls and ranking features.', watch: 'Watch on LinkedIn' },
    design: { kicker: 'Graphic design', title: 'Small visuals. <em>Growing ideas.</em>', note: 'Dated work follows the event dates shown; pieces without a visible date follow.', undated: 'DATE NOT SHOWN', bakingType: 'PRODUCT TEASER', bakingTitle: 'Baking Soon teaser', bakingDescription: 'A warm-toned pre-launch visual for Brama Homemade Sweets, featuring an 80% progress-bar concept.', kickOffType: 'EVENT POSTER', kickOffTitle: 'Hackathon Kick-Off', kickOffDescription: 'Promotional artwork for Hackathon Mart Ether Tunisia\u2013Algeria, with the event date and details.', gamingType: 'TOURNAMENT PROMOTION', gamingTitle: 'Gaming tournament poster', gamingDescription: 'A bold tournament poster pairing the schedule with neon gaming imagery.', acquisitionType: 'CAMPAIGN POSTER', acquisitionTitle: 'The AI Acquisition System', acquisitionDescription: 'A promotional visual for an e-commerce and AI-powered client acquisition event.' },
    experience: { kicker: 'Beyond the code', title: 'Learning by showing up.', clubDate: 'SEP 2024 — PRESENT', clubLabel: 'STUDENT ORGANIZATION', clubTitle: 'Infolab ESSECT Tech Club', clubRole: 'Design Department', clubOne: 'Created visual content for the club.', clubTwo: 'Participated in club activities and collaborative initiatives.', clubThree: 'Contributed to organizing “Freelance Now: The AI Era”.', marketingDate: '2020', marketingLabel: 'STUDENT ORGANIZATION', marketingTitle: 'Tunivisions LPM', marketingRole: 'Member · VP Marketing', marketingOne: 'Contributed to a student organization through marketing and communication initiatives.', marketingTwo: 'Connected creative communication work with digital project thinking.', recognitionLabel: 'RECOGNITION', recognitionTitle: 'Member of the Month · Infolab ESSECT', recognitionBody: 'Recognized for consistent contribution and involvement in the student tech community.', recognitionCta: 'View profile', hackDate: '72 HOURS', hackLabel: 'INTERNATIONAL HACKATHON', hackTitle: 'Smart2Gether — العساس', hackRole: 'Intelligent security system for agricultural fields', hackOne: 'Built a real-time concept for detecting fire risks, human intrusions and animal threats.', hackTwo: 'Worked with a five-person international team across Tunisia and Algeria.', postLabel: 'FROM MY LINKEDIN', postTitle: '72 hours. 5 strangers. 1 idea that could protect thousands of farmers.', postBody: 'At the Smart2Gether ESSECTXEHEC Hackathon, my team and I created “العساس” — an intelligent security system for agricultural fields.', postCta: 'Read the LinkedIn post' },
    education: { kicker: 'The foundation', title: 'Information systems, in practice.', inProgress: 'IN PROGRESS', degree: 'Licence Nationale en Informatique de Gestion', school: 'ESSECT — Université de Tunis', course1: 'Software engineering', course2: 'Web programming', course3: 'Databases & data warehouses', course4: 'Information systems (ERP, CRM)', course5: 'UML', bac: 'Baccalauréat Sciences Expérimentales', highSchool: 'Lycée Pilote Manouba' },
    learning: { kicker: 'Keep learning', title: 'Certifications? Only when verified.', note: 'Four verified certificates and course-completion records, read from my shared certificate folder.', verified: 'VERIFIED FROM SHARED FOLDER', view: 'View certificate', date: 'Date', issuer: 'Issuer', noteLabel: 'Note', linkedinLabel: 'FROM MY LINKEDIN', linkedinTitle: 'Certificate milestones I shared publicly', linkedinBody: 'I also shared the Smart2Gether GLINT Hackathon selection and the Excellentia International Institute training journey on LinkedIn.', linkedinCta: 'View LinkedIn activity ↗' },
    contact: { kicker: 'Start a conversation', title: 'Have a project in mind? Let’s build something together.', body: 'Looking for a PFE internship where I can learn fast, contribute thoughtfully, and ship useful software.', location: 'Tunis, Tunisia', name: 'Full name', email: 'Email', subject: 'Subject', message: 'Message', send: 'Open email draft', note: 'This opens your email app with a prefilled message.' },
    footer: { role: 'Software Developer · Tunis, Tunisia', copy: '© 2026 Ranim Neji. All rights reserved.' },
    dialog: { stack: 'STACK', details: 'DETAILS', github: 'Open GitHub profile ↗', noRepo: 'Project repository link not provided.' },
    ui: { viewDetails: 'View details', expand: 'Expand visual' },
    categories: { languages: 'Programming languages', web: 'Web development', mobile: 'Mobile & cloud', data: 'Databases & security', tools: 'Tools & methodologies', ai: 'Data & AI' },
    form: { missing: 'Please complete every field before opening your email app.' }
  },
  fr: {
    skip: 'Aller au contenu', languageLabel: 'Choisir la langue',
    nav: { about: 'À propos', skills: 'Compétences', projects: 'Projets', experience: 'Parcours', contact: 'Contact', cta: 'Parlons-en' },
    hero: { eyebrow: 'BONJOUR, JE SUIS RANIM NEJI', title: 'Je crée des solutions digitales avec le code et la créativité.', lede: 'Étudiante en développement logiciel à l’ESSECT, j’explore le croisement entre technologies web, applications mobiles, bases de données et intelligence artificielle.', primary: 'Voir mes projets', cv: 'Télécharger mon CV', availability: 'Disponible pour un stage PFE — 2027' },
    about: { kicker: 'Quelques repères', title: 'Curieuse de voir les systèmes prendre vie.', lead: 'Je suis étudiante en troisième année d’Informatique de Gestion à l’ESSECT, et je construis des sites, des dashboards et des produits digitaux entre logiciel, web et IA.', body: 'Mes projets passent par le web, le desktop et le mobile — souvent avec un backend partagé, une logique métier claire et une approche collaborative Agile. Je m’intéresse particulièrement aux systèmes bien pensés et aux fonctionnalités assistées par l’IA.', link: 'Construisons quelque chose d’utile', statProjects: 'projets logiciels & web', statEnvs: 'environnements de développement', statYears: 'années de formation universitaire', statLanguages: 'langues pratiquées', postLabel: 'DEPUIS MON LINKEDIN', postTitle: 'Ce que j’étudie — et ce que signifie vraiment l’informatique de gestion.', postBody: 'J’ai partagé une explication simple de mon domaine : là où la compréhension métier rencontre le logiciel, les systèmes et la résolution de problèmes digitaux.', postCta: 'Lire la publication' },
    identity: { label: 'IDENTITÉ LINKEDIN', headline: 'Étudiante en informatique de gestion', location: 'Le Bardo, Tunis, Tunisie', cta: 'Voir le profil LinkedIn' },
    skills: { kicker: 'La boîte à outils', title: 'Les outils pour transformer une idée en système.', note: 'Pas de pourcentages arbitraires : seulement les technologies utilisées en cours, dans mes projets et en équipe.', featureTitle: 'Construire la logique.<br><em>Puis la rendre simple.</em>', featureBody: 'De l’architecture MVC à l’accès sécurisé aux données, j’aime comprendre ce qui se passe derrière l’interface.' },
    projects: { kicker: 'Projets sélectionnés', title: 'Des projets avec un point de vue.', note: 'Des produits en équipe, de la logique de plateforme et des expérimentations autour de fonctionnalités intelligentes.' },
    github: { kicker: 'Depuis GitHub', title: 'Plus de projets, directement depuis la source.', note: 'Une sélection de dépôts publics de mon profil GitHub, chacun avec sa propre couverture et son lien source.', agri: 'Interface d’intelligence agricole pour le suivi, la détection et l’assistance sur le terrain.', laravel: 'Ressource de présentation et d’apprentissage guidé des fondamentaux Laravel et des workflows CRUD.', sparkle: 'Expérience interactive et animée autour de MVC, CRUD, installation et simulations.', marketplace: 'Plateforme e-commerce multi-vendeurs Laravel 11 avec rôles, recommandations, messagerie et commandes.', telemed: 'Présentation soignée d’un concept de télémédecine sous forme de diaporama interactif.', f1: 'Projet de machine learning supervisé sur des données historiques de Formule 1 (2010–2024), avec prédiction des arrivées sur le podium.', open: 'Ouvrir le dépôt' },
    media: { kicker: 'Depuis LinkedIn', title: 'Voir les projets en mouvement.', note: 'De courtes démonstrations publiées sur mon activité LinkedIn, de l’architecture marketplace aux plateformes PHP sécurisées.', marketplaceTitle: 'Marketplace Pro', marketplaceBody: 'Marketplace Laravel 11 multi-vendeurs avec recommandations Gemini, RBAC et isolation des données.', laravelTitle: 'Ressource Laravel CRUD', laravelBody: 'Une ressource structurée qui explique les fondamentaux de Laravel et les opérations CRUD.', gamifyTitle: 'Gamify', gamifyBody: 'Boutique gaming néon combinant full-stack, APIs asynchrones et présentation produit.', challengeTitle: 'ChallengeHub', challengeBody: 'Plateforme sociale MVC avec couche de services, contrôles de sécurité et classement.', watch: 'Voir sur LinkedIn' },
    design: { kicker: 'Design graphique', title: 'Des visuels, des id\u00e9es <em>qui \u00e9voluent.</em>', note: 'Les cr\u00e9ations dat\u00e9es suivent les dates d\u2019\u00e9v\u00e9nement affich\u00e9es; les visuels sans date visible viennent ensuite.', undated: 'DATE NON INDIQU\u00c9E', bakingType: 'VISUEL TEASER', bakingTitle: 'Visuel \u00ab Baking Soon \u00bb', bakingDescription: 'Visuel de pr\u00e9-lancement pour Brama Homemade Sweets, autour d\u2019une barre de progression \u00e0 80 %.', kickOffType: 'AFFICHE \u00c9V\u00c9NEMENTIELLE', kickOffTitle: 'Affiche du Hackathon Kick-Off', kickOffDescription: 'Visuel promotionnel du Hackathon Mart Ether Tunisie\u2013Alg\u00e9rie, avec la date et les informations pratiques.', gamingType: 'PROMOTION DE TOURNOI', gamingTitle: 'Affiche de tournoi gaming', gamingDescription: 'Une affiche dynamique qui associe le programme du tournoi \u00e0 un univers gaming n\u00e9on.', acquisitionType: 'AFFICHE DE CAMPAGNE', acquisitionTitle: 'The AI Acquisition System', acquisitionDescription: 'Visuel promotionnel pour un \u00e9v\u00e9nement autour du e-commerce et de l\u2019acquisition client par l\u2019IA.' },
    experience: { kicker: 'Au-delà du code', title: 'Apprendre en s’impliquant.', clubDate: 'SEPT. 2024 — AUJOURD’HUI', clubLabel: 'ASSOCIATION ÉTUDIANTE', clubTitle: 'Infolab ESSECT Tech Club', clubRole: 'Département Design', clubOne: 'Création de contenus visuels pour le club.', clubTwo: 'Participation aux activités et initiatives collectives.', clubThree: 'Contribution à l’organisation de « Freelance Now: The AI Era ».', marketingDate: '2020', marketingLabel: 'ASSOCIATION ÉTUDIANTE', marketingTitle: 'Tunivisions LPM', marketingRole: 'Membre · VP Marketing', marketingOne: 'Contribution aux initiatives marketing et de communication de l’association.', marketingTwo: 'Lien entre communication créative et réflexion autour des projets digitaux.', recognitionLabel: 'RECONNAISSANCE', recognitionTitle: 'Membre du mois · Infolab ESSECT', recognitionBody: 'Distinction obtenue pour une contribution régulière et une implication dans la communauté tech étudiante.', recognitionCta: 'Voir le profil', hackDate: '72 HEURES', hackLabel: 'HACKATHON INTERNATIONAL', hackTitle: 'Smart2Gether — العساس', hackRole: 'Système intelligent de sécurité pour les champs agricoles', hackOne: 'Création d’un concept en temps réel pour détecter les risques d’incendie, les intrusions humaines et les menaces animales.', hackTwo: 'Travail avec une équipe internationale de cinq personnes en Tunisie et en Algérie.', postLabel: 'DEPUIS MON LINKEDIN', postTitle: '72 heures. 5 inconnus. Une idée pour protéger des milliers d’agriculteurs.', postBody: 'Lors du Smart2Gether ESSECTXEHEC Hackathon, mon équipe et moi avons créé « العساس », un système intelligent de sécurité pour les champs agricoles.', postCta: 'Lire la publication LinkedIn' },
    education: { kicker: 'Les fondations', title: 'L’informatique de gestion, en pratique.', inProgress: 'EN COURS', degree: 'Licence Nationale en Informatique de Gestion', school: 'ESSECT — Université de Tunis', course1: 'Génie logiciel', course2: 'Programmation web', course3: 'Bases de données & entrepôts de données', course4: 'Systèmes d’information (ERP, CRM)', course5: 'UML', bac: 'Baccalauréat Sciences Expérimentales', highSchool: 'Lycée Pilote Manouba' },
    learning: { kicker: 'Continuer à apprendre', title: 'Certifications ? Seulement si elles sont vérifiées.', note: 'Quatre certificats et attestations vérifiés, lus depuis mon dossier partagé de certificats.', verified: 'VÉRIFIÉ DEPUIS LE DOSSIER PARTAGÉ', view: 'Voir le certificat', date: 'Date', issuer: 'Organisme', noteLabel: 'Note', linkedinLabel: 'DEPUIS MON LINKEDIN', linkedinTitle: 'Des étapes de certification partagées publiquement', linkedinBody: 'J’ai également partagé sur LinkedIn ma sélection au hackathon GLINT Smart2Gether et mon parcours de formation avec Excellentia International Institute.', linkedinCta: 'Voir mon activité LinkedIn ↗' },
    contact: { kicker: 'Démarrons une conversation', title: 'Un projet en tête ? Construisons quelque chose ensemble.', body: 'Je recherche un stage PFE pour apprendre vite, contribuer avec sérieux et livrer des logiciels utiles.', location: 'Tunis, Tunisie', name: 'Nom complet', email: 'Email', subject: 'Objet', message: 'Message', send: 'Ouvrir un brouillon email', note: 'Votre application email s’ouvrira avec un message prérempli.' },
    footer: { role: 'Développeuse logiciel · Tunis, Tunisie', copy: '© 2026 Ranim Neji. Tous droits réservés.' },
    dialog: { stack: 'STACK', details: 'DÉTAILS', github: 'Ouvrir le profil GitHub ↗', noRepo: 'Le lien du dépôt n’a pas été fourni.' },
    ui: { viewDetails: 'Voir les détails', expand: 'Agrandir le visuel' },
    categories: { languages: 'Langages de programmation', web: 'Développement web', mobile: 'Mobile & cloud', data: 'Bases de données & sécurité', tools: 'Outils & méthodes', ai: 'Data & IA' },
    form: { missing: 'Veuillez remplir tous les champs avant d’ouvrir votre application email.' }
  },
  ar: {
    skip: 'الانتقال إلى المحتوى', languageLabel: 'اختيار اللغة',
    nav: { about: 'نبذة', skills: 'المهارات', projects: 'المشاريع', experience: 'المسار', contact: 'اتصل بي', cta: 'لنتحدث' },
    hero: { eyebrow: 'مرحباً، أنا رنيم ناجي', title: 'أبني حلولاً رقمية بالكود والإبداع.', lede: 'طالبة تطوير برمجيات في المدرسة العليا للعلوم الاقتصادية والتجارية بتونس، أستكشف تقاطع تقنيات الويب وتطبيقات الهاتف وقواعد البيانات والذكاء الاصطناعي.', primary: 'اكتشف أعمالي', cv: 'تحميل سيرتي الذاتية', availability: 'متاحة لتربص ختم الدراسة — 2027' },
    about: { kicker: 'نبذة سريعة', title: 'فضول لفهم كيف تنبض الأنظمة بالحياة.', lead: 'أنا طالبة في السنة الثالثة اختصاص إعلامية التصرف في ESSECT، وأبني أساساً عملياً في هندسة البرمجيات وتطوير الويب والمنتجات الرقمية.', body: 'تتنقل مشاريعي بين الويب وتطبيقات سطح المكتب والهاتف، غالباً مع خلفية مشتركة ومنطق أعمال واضح وروح عمل جماعي رشيق. يهمني خصوصاً كيف يمكن للأنظمة المدروسة والميزات المدعومة بالذكاء الاصطناعي أن تجعل العمل اليومي أكثر فائدة.', link: 'لنبنِ شيئاً مفيداً', statProjects: 'مشاريع برمجية وويب', statEnvs: 'بيئات تطوير', statYears: 'سنوات من التكوين الجامعي', statLanguages: 'لغات قيد التطوير', postLabel: 'من حسابي على LinkedIn', postTitle: 'ما أدرسه — وما معنى إعلامية التصرف فعلاً.', postBody: 'شاركت شرحاً مبسطاً لاختصاصي: حيث تلتقي معرفة الأعمال بالبرمجيات والأنظمة وحل المشاكل الرقمية.', postCta: 'اقرأ المنشور' },
    identity: { label: 'هويتي على LinkedIn', headline: 'طالبة إعلامية التصرف', location: 'الباردو، تونس، تونس', cta: 'عرض ملف LinkedIn' },
    skills: { kicker: 'الأدوات', title: 'أدوات أحوّل بها الأفكار إلى أنظمة.', note: 'لا توجد نسب عشوائية، بل تقنيات استخدمتها في الدراسة والمشاريع والعمل الجماعي.', featureTitle: 'نبني المنطق.<br><em>ثم نجعله بسيطاً.</em>', featureBody: 'من بنية MVC إلى الوصول الآمن للبيانات، أحب فهم ما يحدث خلف الواجهة.' },
    projects: { kicker: 'أعمال مختارة', title: 'مشاريع برؤية واضحة.', note: 'منتجات جماعية، منطق منصات، وتجارب مع ميزات ذكية.' },
    github: { kicker: 'من GitHub', title: 'أعمال إضافية، مباشرة من المصدر.', note: 'مجموعة من المستودعات العامة في حسابي على GitHub، لكل منها غلاف ورابط للمصدر.', agri: 'واجهة للذكاء الزراعي لمتابعة الحقول والكشف وتقديم الدعم.', laravel: 'مورد للعرض والتعلّم الموجّه حول أساسيات Laravel ومسارات CRUD.', sparkle: 'تجربة تفاعلية ومتحركة تشرح MVC وCRUD والتثبيت والمحاكاة.', marketplace: 'منصة تجارة إلكترونية متعددة البائعين بـ Laravel 11 مع الأدوار والتوصيات والرسائل والطلبات.', telemed: 'عرض متكامل لمفهوم الطب عن بعد في شكل شرائح تفاعلية.', f1: 'مشروع تعلّم آلي مُراقَب على بيانات سباقات الفورمولا 1 من 2010 إلى 2024، مع نماذج للتنبؤ ببلوغ منصة التتويج.', open: 'فتح المستودع' },
    media: { kicker: 'من LinkedIn', title: 'شاهد المشاريع وهي تعمل.', note: 'عروض قصيرة نشرتها على LinkedIn، من هندسة منصات التجارة إلى منصات PHP الآمنة.', marketplaceTitle: 'Marketplace Pro', marketplaceBody: 'منصة Laravel 11 متعددة البائعين مع توصيات Gemini وصلاحيات RBAC وعزل للبيانات.', laravelTitle: 'مورد Laravel CRUD', laravelBody: 'مورد تعليمي منظم يشرح أساسيات Laravel وعمليات CRUD.', gamifyTitle: 'Gamify', gamifyBody: 'متجر معدات ألعاب بتصميم نيون يجمع بين full-stack وواجهات API والعرض التجاري.', challengeTitle: 'ChallengeHub', challengeBody: 'منصة اجتماعية ببنية MVC وطبقة خدمات وضوابط أمان وترتيب للمستخدمين.', watch: 'شاهد على LinkedIn' },
    design: { kicker: '\u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u062c\u0631\u0627\u0641\u064a\u0643\u064a', title: '\u062a\u0635\u0627\u0645\u064a\u0645 \u0648\u0623\u0641\u0643\u0627\u0631 <em>\u062a\u062a\u0637\u0648\u0631.</em>', note: '\u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0645\u0624\u0631\u062e\u0629 \u0645\u0631\u062a\u0628\u0629 \u062d\u0633\u0628 \u062a\u0648\u0627\u0631\u064a\u062e \u0627\u0644\u0641\u0639\u0627\u0644\u064a\u0627\u062a \u0627\u0644\u0638\u0627\u0647\u0631\u0629\u060c \u0648\u062a\u0644\u064a\u0647\u0627 \u0627\u0644\u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u062a\u064a \u0644\u0627 \u064a\u0638\u0647\u0631 \u062a\u0627\u0631\u064a\u062e\u0647\u0627.', undated: '\u0627\u0644\u062a\u0627\u0631\u064a\u062e \u063a\u064a\u0631 \u0645\u0630\u0643\u0648\u0631', bakingType: '\u062a\u0635\u0645\u064a\u0645 \u062a\u0634\u0648\u064a\u0642\u064a', bakingTitle: 'Baking Soon', bakingDescription: '\u062a\u0635\u0645\u064a\u0645 \u0642\u0628\u0644 \u0627\u0644\u0625\u0637\u0644\u0627\u0642 \u0644\u0640 Brama Homemade Sweets\u060c \u0645\u0639 \u0634\u0631\u064a\u0637 \u062a\u0642\u062f\u0645 \u0639\u0646\u062f 80\u066a.', kickOffType: '\u0645\u0644\u0635\u0642 \u0641\u0639\u0627\u0644\u064a\u0629', kickOffTitle: '\u0645\u0644\u0635\u0642 \u0627\u0646\u0637\u0644\u0627\u0642 \u0627\u0644\u0647\u0627\u0643\u0627\u062b\u0648\u0646', kickOffDescription: '\u062a\u0635\u0645\u064a\u0645 \u062a\u0631\u0648\u064a\u062c\u064a \u0644\u0641\u0639\u0627\u0644\u064a\u0629 Hackathon Mart Ether \u062a\u0648\u0646\u0633\u2013\u0627\u0644\u062c\u0632\u0627\u0626\u0631 \u0645\u0639 \u0627\u0644\u062a\u0627\u0631\u064a\u062e \u0648\u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644.', gamingType: '\u062a\u0631\u0648\u064a\u062c \u0628\u0637\u0648\u0644\u0629', gamingTitle: '\u0645\u0644\u0635\u0642 \u0628\u0637\u0648\u0644\u0629 \u0623\u0644\u0639\u0627\u0628', gamingDescription: '\u0645\u0644\u0635\u0642 \u062d\u064a\u0648\u064a \u064a\u062c\u0645\u0639 \u0628\u0631\u0646\u0627\u0645\u062c \u0627\u0644\u0628\u0637\u0648\u0644\u0629 \u0645\u0639 \u0623\u062c\u0648\u0627\u0621 \u0623\u0644\u0639\u0627\u0628 \u0646\u064a\u0648\u0646.', acquisitionType: '\u0645\u0644\u0635\u0642 \u062d\u0645\u0644\u0629', acquisitionTitle: 'The AI Acquisition System', acquisitionDescription: '\u062a\u0635\u0645\u064a\u0645 \u062a\u0631\u0648\u064a\u062c\u064a \u0644\u0641\u0639\u0627\u0644\u064a\u0629 \u062d\u0648\u0644 \u0627\u0644\u062a\u062c\u0627\u0631\u0629 \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a\u0629 \u0648\u0627\u0643\u062a\u0633\u0627\u0628 \u0627\u0644\u0639\u0645\u0644\u0627\u0621 \u0628\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a.' },
    experience: { kicker: 'ما وراء الكود', title: 'التعلّم عبر المشاركة.', clubDate: 'سبتمبر 2024 — الآن', clubLabel: 'نادي طلابي', clubTitle: 'نادي Infolab ESSECT التقني', clubRole: 'قسم التصميم', clubOne: 'إنشاء محتوى بصري للنادي.', clubTwo: 'المشاركة في أنشطة النادي والمبادرات الجماعية.', clubThree: 'المساهمة في تنظيم فعالية «Freelance Now: The AI Era».', marketingDate: '2020', marketingLabel: 'نادي طلابي', marketingTitle: 'Tunivisions LPM', marketingRole: 'عضوة · نائبة رئيسة التسويق', marketingOne: 'المساهمة في مبادرات التسويق والاتصال داخل النادي.', marketingTwo: 'الربط بين التواصل الإبداعي والتفكير في المشاريع الرقمية.', recognitionLabel: 'تقدير', recognitionTitle: 'عضوة الشهر · Infolab ESSECT', recognitionBody: 'تقدير للمساهمة المستمرة والانخراط في مجتمع التكنولوجيا الطلابي.', recognitionCta: 'عرض الملف', hackDate: '72 ساعة', hackLabel: 'هاكاثون دولي', hackTitle: 'Smart2Gether — العساس', hackRole: 'نظام ذكي لحماية الحقول الزراعية', hackOne: 'بناء مفهوم يعمل في الوقت الحقيقي لاكتشاف مخاطر الحرائق وتسلل الأشخاص وتهديدات الحيوانات.', hackTwo: 'العمل مع فريق دولي من خمسة أشخاص من تونس والجزائر.', postLabel: 'منشور LinkedIn', postTitle: '72 ساعة، 5 أشخاص لا يعرفون بعضهم، وفكرة تحمي آلاف الفلاحين.', postBody: 'خلال Smart2Gether ESSECTXEHEC Hackathon، أنشأت مع فريقي «العساس»، وهو نظام ذكي لحماية الحقول الزراعية.', postCta: 'اقرأ منشور LinkedIn' },
    education: { kicker: 'الأساس', title: 'إعلامية التصرف، في التطبيق.', inProgress: 'قيد الدراسة', degree: 'الإجازة الوطنية في إعلامية التصرف', school: 'ESSECT — جامعة تونس', course1: 'هندسة البرمجيات', course2: 'برمجة الويب', course3: 'قواعد البيانات ومستودعات البيانات', course4: 'نظم المعلومات (ERP، CRM)', course5: 'UML', bac: 'بكالوريا علوم تجريبية', highSchool: 'المعهد النموذجي بمنوبة' },
    learning: { kicker: 'التعلّم المستمر', title: 'الشهادات؟ فقط عند التثبّت.', note: 'أربع شهادات ووثائق إتمام تم التثبت منها وقراءتها من مجلد الشهادات المشترك.', verified: 'تم التثبت من المجلد المشترك', view: 'عرض الشهادة', date: 'التاريخ', issuer: 'الجهة المانحة', noteLabel: 'ملاحظة', linkedinLabel: 'من LinkedIn', linkedinTitle: 'محطات شهادات شاركتها علناً', linkedinBody: 'شاركت أيضاً على LinkedIn اختياري في هاكاثون GLINT Smart2Gether ومسار التكوين مع Excellentia International Institute.', linkedinCta: 'عرض نشاط LinkedIn ↗' },
    contact: { kicker: 'لنبدأ حواراً', title: 'لديك فكرة مشروع؟ لنبنِ شيئاً معاً.', body: 'أبحث عن تربص ختم الدراسة لأتعلّم بسرعة، أساهم بجدية، وأطوّر برمجيات مفيدة.', location: 'تونس، تونس', name: 'الاسم الكامل', email: 'البريد الإلكتروني', subject: 'الموضوع', message: 'الرسالة', send: 'فتح مسودة بريد', note: 'سيتم فتح تطبيق البريد برسالة معدّة مسبقاً.' },
    footer: { role: 'مطوّرة برمجيات · تونس، تونس', copy: '© 2026 رنيم ناجي. جميع الحقوق محفوظة.' },
    dialog: { stack: 'التقنيات', details: 'التفاصيل', github: 'فتح ملف GitHub ↗', noRepo: 'لم يتم توفير رابط المستودع.' },
    ui: { viewDetails: 'عرض التفاصيل', expand: 'تكبير الصورة' },
    categories: { languages: 'لغات البرمجة', web: 'تطوير الويب', mobile: 'الهاتف والسحابة', data: 'قواعد البيانات والأمان', tools: 'الأدوات والمنهجيات', ai: 'البيانات والذكاء الاصطناعي' },
    form: { missing: 'يرجى إكمال جميع الحقول قبل فتح تطبيق البريد.' }
  }
};

const skillCategories = [
  ['languages', ['PHP', 'Java', 'JavaScript', 'SQL', 'Dart', 'C', 'C#']],
  ['web', ['Laravel', 'Blade', 'PHP Native', 'HTML5', 'CSS3', 'Tailwind CSS', 'Alpine.js', 'AJAX', 'REST APIs', 'MVC', 'OOP']],
  ['mobile', ['Flutter', 'Dart', 'Firebase', 'Token auth']],
  ['data', ['MySQL', 'PDO', 'DAO', 'Relational modeling', 'bcrypt', 'CSRF', 'Prepared statements']],
  ['tools', ['Git', 'GitHub', 'Jira', 'Scrum', 'Composer', 'VS Code', 'UML', 'PlantUML']],
  ['ai', ['Power BI / DAX', 'AI-assisted development', 'AI integration']]
];

const certificates = [
  { title: 'Project Management Training', titleFr: 'Formation en gestion de projet', titleAr: 'تكوين في إدارة المشاريع', issuer: 'Infolab ESSECT', issuerFr: 'Infolab ESSECT', issuerAr: 'Infolab ESSECT', date: 'Date not shown on certificate', dateFr: 'Date non indiquée sur le certificat', dateAr: 'التاريخ غير ظاهر على الشهادة', image: '/assets/certificates/infolab-project-management-training.png', link: 'https://drive.google.com/file/d/1Q4Hhb_6vehqPTOKAilwI79aRQB_e1py_/view?usp=sharing' },
  { title: 'Internal Sponsorship Training', titleFr: 'Formation interne au sponsoring', titleAr: 'التكوين الداخلي في الرعاية', issuer: 'Infolab ESSECT', issuerFr: 'Infolab ESSECT', issuerAr: 'Infolab ESSECT', date: '19 October 2024', dateFr: '19 octobre 2024', dateAr: '19 أكتوبر 2024', image: '/assets/certificates/infolab-internal-sponsorship-training.png', link: 'https://drive.google.com/file/d/1ANTH6eFIPqfM6k_3uKGhx1k4gyGKGa8I/view?usp=sharing' },
  { title: "PMI's Project Management Course", titleFr: 'Cours de gestion de projet du PMI', titleAr: 'دورة معهد إدارة المشاريع PMI', issuer: 'INJAZ Tunisia · INJAZ Al-Arab · Educational Foundation / PMI', issuerFr: 'INJAZ Tunisia · INJAZ Al-Arab · Educational Foundation / PMI', issuerAr: 'إنجاز تونس · إنجاز العرب · المؤسسة التعليمية / PMI', date: '21 November 2024', dateFr: '21 novembre 2024', dateAr: '21 نوفمبر 2024', image: '/assets/certificates/injaz-pmi-project-management-course.png', link: 'https://drive.google.com/file/d/1QprL_keR6voUb-AfVUQzVP94S4ydVOXB/view?usp=sharing' },
  { title: 'Power BI for Beginners', titleFr: 'Power BI pour débutants', titleAr: 'Power BI للمبتدئين', issuer: 'Simplilearn · SkillUp (powered by Microsoft)', issuerFr: 'Simplilearn · SkillUp (propulsé par Microsoft)', issuerAr: 'Simplilearn · SkillUp (مدعوم من Microsoft)', date: '17 February 2026', dateFr: '17 février 2026', dateAr: '17 فبراير 2026', image: '/assets/certificates/power-bi-for-beginners.png', note: 'The certificate states that it is not an official Microsoft certification.', noteFr: 'Le certificat précise qu’il ne s’agit pas d’une certification officielle Microsoft.', noteAr: 'توضح الشهادة أنها ليست شهادة رسمية من Microsoft.', link: 'https://drive.google.com/file/d/1qdgJu2YxG6JEh81OU0gxQ7kAD-Jt4yBZ/view?usp=sharing' }
];

const projects = [
  { id: 'campussave', number: '01', type: { en: 'TEAM PROJECT / MOBILE', fr: 'PROJET D’ÉQUIPE / MOBILE', ar: 'مشروع جماعي / هاتف' }, title: 'CampusSave', subtitle: { en: 'University Marketplace', fr: 'Marketplace universitaire', ar: 'سوق جامعي' }, description: { en: 'A connected university marketplace linking students and merchants through an integrated digital experience.', fr: 'Une marketplace universitaire reliant étudiants et commerçants à travers une expérience digitale intégrée.', ar: 'منصة جامعية تربط بين الطلبة والتجار عبر تجربة رقمية متكاملة.' }, role: { en: 'Mobile contribution · Scrum Master', fr: 'Contribution mobile · Scrum Master', ar: 'مساهمة في الهاتف · Scrum Master' }, stack: ['Flutter', 'Dart', 'Firebase', 'REST API', 'React', 'Node.js'], features: { en: ['Contributed to the Flutter mobile application.', 'Integrated a shared REST API and Firebase backend with the web platform.', 'Worked on token authentication and session management.', 'Coordinated sprints, planning, reviews and retrospectives in Jira.'], fr: ['Participation au développement de l’application mobile Flutter.', 'Intégration à une API REST et à un backend Firebase partagé avec la plateforme web.', 'Travail sur l’authentification par jeton et la gestion des sessions.', 'Coordination des sprints, plannings, revues et rétrospectives sous Jira.'], ar: ['المساهمة في تطوير تطبيق الهاتف Flutter.', 'الربط بواجهة REST وخلفية Firebase مشتركة مع منصة الويب.', 'العمل على المصادقة بالرموز وإدارة الجلسات.', 'تنسيق السبرنتات والتخطيط والمراجعات عبر Jira.'] }, image: '/assets/campussave.svg' },
  { id: 'marketplace', number: '02', type: { en: 'WEB PLATFORM / MVC', fr: 'PLATEFORME WEB / MVC', ar: 'منصة ويب / MVC' }, title: 'Marketplace Pro', subtitle: { en: 'Multi-vendor e-commerce platform', fr: 'Plateforme e-commerce multi-vendeurs', ar: 'منصة تجارة إلكترونية متعددة البائعين' }, description: { en: 'A four-developer, three-month Laravel 11 marketplace built around multi-tenant access boundaries, role-based management and a clear product journey.', fr: 'Une marketplace Laravel 11 développée par quatre personnes en trois mois, pensée autour de l’isolation des données, des rôles et d’un parcours produit clair.', ar: 'منصة تجارة إلكترونية بـ Laravel 11 طوّرها أربعة مطورين خلال ثلاثة أشهر، مع عزل للبيانات وإدارة للأدوار ومسار منتج واضح.' }, role: { en: 'Architecture · security · AI recommendations', fr: 'Architecture · sécurité · recommandations IA', ar: 'الهندسة · الأمان · توصيات الذكاء الاصطناعي' }, stack: ['Laravel 11', 'PHP', 'MySQL', 'Gemini API', 'Tailwind CSS', 'PHPUnit'], features: { en: ['Admin, vendor and buyer roles with personalized dashboards.', 'AI-powered buyer recommendations through the Gemini API.', 'Real-time buyer-vendor chat, notifications and full order lifecycle.', 'Protected data isolation through route, policy and query-level checks, with PHPUnit permission tests.'], fr: ['Rôles administrateur, vendeur et acheteur avec tableaux de bord personnalisés.', 'Recommandations acheteur assistées par IA via l’API Gemini.', 'Chat en temps réel, notifications et cycle complet de commande.', 'Isolation des données protégée par des contrôles de routes, policies et requêtes, avec tests PHPUnit des permissions.'], ar: ['أدوار المدير والبائع والمشتري مع لوحات تحكم مخصصة.', 'توصيات للمشتري مدعومة بالذكاء الاصطناعي عبر Gemini API.', 'دردشة فورية وإشعارات ودورة طلب كاملة.', 'عزل البيانات عبر التحقق من المسارات والسياسات والاستعلامات مع اختبارات PHPUnit للصلاحيات.'] }, image: '/assets/github-covers/Marketplace-Pro.png' },
  { id: 'challengehub', number: '03', type: { en: 'SOCIAL PLATFORM / PHP', fr: 'PLATEFORME SOCIALE / PHP', ar: 'منصة اجتماعية / PHP' }, title: 'ChallengeHub', subtitle: { en: 'Collaborative social challenges', fr: 'Défis sociaux collaboratifs', ar: 'تحديات اجتماعية تعاونية' }, description: { en: 'A social platform where users participate in collaborative challenges, with a custom MVC structure and secure data flows.', fr: 'Une plateforme sociale où les utilisateurs participent à des défis collaboratifs, avec une architecture MVC personnalisée et des flux sécurisés.', ar: 'منصة اجتماعية يشارك فيها المستخدمون في تحديات تعاونية مع بنية MVC مخصصة وتدفقات بيانات آمنة.' }, role: { en: 'Backend structure · security · interactions', fr: 'Structure backend · sécurité · interactions', ar: 'بنية الخلفية · الأمان · التفاعلات' }, stack: ['PHP Native', 'OOP', 'MySQL', 'PDO', 'AJAX', 'Composer'], features: { en: ['Create and join challenges with votes and comments.', 'Badges, notifications and AJAX pagination.', 'Custom MVC architecture.', 'Security with bcrypt, CSRF protection and prepared statements.'], fr: ['Création et participation à des défis avec votes et commentaires.', 'Badges, notifications et pagination AJAX.', 'Architecture MVC personnalisée.', 'Sécurisation avec bcrypt, CSRF et requêtes préparées.'], ar: ['إنشاء والمشاركة في التحديات مع التصويت والتعليقات.', 'شارات وإشعارات وترقيم صفحات AJAX.', 'هندسة MVC مخصصة.', 'تأمين باستخدام bcrypt وCSRF والاستعلامات المحضّرة.'] }, image: '/assets/project-covers/challengehub.jpg' },
  { id: 'jobyai', number: '04', type: { en: 'DESKTOP APP / AI', fr: 'APPLICATION DESKTOP / IA', ar: 'تطبيق سطح مكتب / ذكاء اصطناعي' }, title: 'Joby AI', subtitle: { en: 'AI-assisted recruitment desktop app', fr: 'Application desktop de recrutement assistée par IA', ar: 'تطبيق توظيف مكتبي مدعوم بالذكاء الاصطناعي' }, description: { en: 'A JavaFX recruitment application exploring intelligent support for CV analysis, candidate scoring and hiring workflows.', fr: 'Une application de recrutement JavaFX explorant l’assistance intelligente pour l’analyse de CV, le scoring et le processus de recrutement.', ar: 'تطبيق توظيف بـ JavaFX يستكشف المساعدة الذكية في تحليل السير الذاتية وتقييم المترشحين ومسار الانتداب.' }, role: { en: 'Desktop application · AI feature exploration', fr: 'Application desktop · exploration de fonctionnalités IA', ar: 'تطبيق سطح مكتب · استكشاف ميزات الذكاء الاصطناعي' }, stack: ['Java', 'JavaFX', 'Relational DB'], features: { en: ['CV analysis support.', 'Candidate scoring.', 'Support for the recruitment process.', 'Business application framing for AI-assisted features.'], fr: ['Support à l’analyse de CV.', 'Scoring des candidats.', 'Support au processus de recrutement.', 'Intégration de fonctionnalités assistées par IA dans une application métier.'], ar: ['المساعدة في تحليل السير الذاتية.', 'تقييم المترشحين.', 'دعم مسار الانتداب.', 'تأطير ميزات مدعومة بالذكاء الاصطناعي داخل تطبيق أعمال.'] }, image: '/assets/jobyai.svg' }
];

let currentLanguage = localStorage.getItem('ranim-language') || 'en';
let currentTheme = localStorage.getItem('ranim-theme') || 'dark';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function getText(path, language = currentLanguage) {
  return path.split('.').reduce((value, key) => value?.[key], translations[language]);
}

const designLabels = {
  en: {
    undated: 'DATE NOT SHOWN',
    note: 'Browse all 16 designs; dated pieces come first in event-date order.',
    gallery: 'Graphic design gallery',
    pieces: 'Graphic design pieces',
    previous: 'Previous designs',
    next: 'Next designs',
    position: (index, total, title) => `${index + 1} of ${total}: ${title}`,
    types: {
      apparel: 'APPAREL DESIGN', event: 'EVENT POSTER', awareness: 'AWARENESS POSTER',
      recruitment: 'RECRUITMENT POSTER', film: 'FILM POSTER', cultural: 'CULTURAL DESIGN',
      menu: 'FOOD MENU', product: 'PRODUCT DESIGN', teaser: 'PRODUCT TEASER'
    }
  },
  fr: {
    undated: 'DATE NON INDIQUÉE',
    note: 'Parcourez les 16 créations ; les pièces datées suivent l’ordre des événements.',
    gallery: 'Galerie de design graphique',
    pieces: 'Créations graphiques',
    previous: 'Créations précédentes',
    next: 'Créations suivantes',
    position: (index, total, title) => `${index + 1} sur ${total} : ${title}`,
    types: {
      apparel: 'DESIGN VESTIMENTAIRE', event: 'AFFICHE ÉVÉNEMENTIELLE', awareness: 'AFFICHE DE SENSIBILISATION',
      recruitment: 'AFFICHE DE RECRUTEMENT', film: 'AFFICHE DE FILM', cultural: 'DESIGN CULTUREL',
      menu: 'MENU', product: 'DESIGN PRODUIT', teaser: 'VISUEL TEASER'
    }
  },
  ar: {
    undated: 'التاريخ غير محدد',
    note: 'تصفح جميع التصاميم الـ16؛ الأعمال المؤرخة مرتبة حسب تواريخ الفعاليات.',
    gallery: 'معرض التصميم الجرافيكي',
    pieces: 'أعمال التصميم',
    previous: 'التصاميم السابقة',
    next: 'التصاميم التالية',
    position: (index, total, title) => `${index + 1} من ${total}: ${title}`,
    types: {
      apparel: 'تصميم ملابس', event: 'ملصق فعالية', awareness: 'ملصق توعوي',
      recruitment: 'ملصق انتداب', film: 'ملصق فيلم', cultural: 'تصميم ثقافي',
      menu: 'قائمة طعام', product: 'تصميم منتج', teaser: 'ملصق تشويقي'
    }
  }
};

const designItems = [
  { image: '/assets/design-work/science-2k24-hoodie.webp', date: '2024', sortDate: 20240101, type: 'apparel', title: { en: 'Science 2K24 hoodie', fr: 'Sweat à capuche Science 2K24', ar: 'تصميم هودي Science 2K24' } },
  { image: '/assets/design-work/kick-off-hackathon.webp', date: '06/02/2026', sortDate: 20260206, type: 'event', title: { en: 'Hackathon Mart Ether Kick-Off', fr: 'Kick-Off du Hackathon Mart Ether', ar: 'انطلاق هاكاثون Mart Ether' } },
  { image: '/assets/design-work/gaming-tournament.webp', date: '11/02/2026', sortDate: 20260211, type: 'event', title: { en: 'Gaming tournament', fr: 'Tournoi gaming', ar: 'بطولة الألعاب' } },
  { image: '/assets/design-work/ai-acquisition-system.webp', date: '26/11/2026', sortDate: 20261126, type: 'event', title: { en: 'The AI Acquisition System', fr: 'The AI Acquisition System', ar: 'نظام اكتساب العملاء بالذكاء الاصطناعي' } },
  { image: '/assets/design-work/infolab-recruitment.webp', type: 'recruitment', title: { en: 'Infolab ESSECT recruitment', fr: 'Recrutement Infolab ESSECT', ar: 'انتداب Infolab ESSECT' } },
  { image: '/assets/design-work/hogwarts-letter.webp', type: 'recruitment', title: { en: 'A Hogwarts acceptance letter', fr: 'Une lettre d’admission à Poudlard', ar: 'رسالة قبول في هوجورتس' } },
  { image: '/assets/design-work/tunivisions-recruitment.webp', type: 'recruitment', title: { en: 'Tunivisions club recruitment', fr: 'Recrutement du club Tunivisions', ar: 'انتداب نادي Tunivisions' } },
  { image: '/assets/design-work/cyberbullying-awareness.webp', type: 'awareness', title: { en: 'Cyberbullying awareness', fr: 'Sensibilisation au cyberharcèlement', ar: 'التوعية بالتنمر الإلكتروني' } },
  { image: '/assets/design-work/killer-film-poster.webp', type: 'film', title: { en: 'K!LLER — episode 2', fr: 'K!LLER — épisode 2', ar: 'K!LLER — الحلقة الثانية' } },
  { image: '/assets/design-work/martyrs-day-poster.webp', type: 'cultural', title: { en: 'Martyrs’ Day', fr: 'Fête des Martyrs', ar: 'عيد الشهداء' } },
  { image: '/assets/design-work/tasty-bites-menu.webp', type: 'menu', title: { en: 'Tasty Bites menu', fr: 'Menu Tasty Bites', ar: 'قائمة Tasty Bites' } },
  { image: '/assets/design-work/baking-soon-teaser.webp', type: 'teaser', title: { en: 'Baking Soon — Brama Homemade Sweets', fr: 'Bientôt — Brama Homemade Sweets', ar: 'قريباً — Brama Homemade Sweets' } },
  { image: '/assets/design-work/brama-classic-cookies.webp', type: 'product', title: { en: 'Brama cookies — Classic', fr: 'Cookies Brama — Classic', ar: 'كوكيز Brama — كلاسيك' } },
  { image: '/assets/design-work/brama-chocolate-cookies.webp', type: 'product', title: { en: 'Brama cookies — Chocolate', fr: 'Cookies Brama — Chocolate', ar: 'كوكيز Brama — شوكولاتة' } },
  { image: '/assets/design-work/brama-pistachio-cookies.webp', type: 'product', title: { en: 'Brama cookies — Pistachio', fr: 'Cookies Brama — Pistache', ar: 'كوكيز Brama — فستق' } },
  { image: '/assets/design-work/brama-mixed-cookies.webp', type: 'product', title: { en: 'Brama cookies — Mixed', fr: 'Cookies Brama — Assortiment', ar: 'كوكيز Brama — مشكّلة' } }
];

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  $('#language-select').value = currentLanguage;
  $$('[data-i18n]').forEach((element) => {
    const value = getText(element.dataset.i18n);
    if (value === undefined) return;
    if (value.includes('<')) element.innerHTML = value;
    else element.textContent = value;
  });
  renderDesignGallery();
  renderSkills();
  renderProjects();
  renderCertificates();
  updateThemeLabel();
}

function renderDesignGallery() {
  const grid = $('#design-grid');
  const labels = designLabels[currentLanguage];
  const items = [...designItems].sort((left, right) => (left.sortDate || Number.MAX_SAFE_INTEGER) - (right.sortDate || Number.MAX_SAFE_INTEGER));

  $('#design-carousel-note').textContent = labels.note;
  $('#design-carousel').setAttribute('aria-label', labels.gallery);
  grid.setAttribute('aria-label', labels.pieces);
  $('#design-prev').setAttribute('aria-label', labels.previous);
  $('#design-prev').firstElementChild.textContent = currentLanguage === 'ar' ? '›' : '‹';
  $('#design-next').setAttribute('aria-label', labels.next);
  $('#design-next').firstElementChild.textContent = currentLanguage === 'ar' ? '‹' : '›';

  grid.replaceChildren(...items.map((item, index) => {
    const article = document.createElement('article');
    article.className = 'design-card';
    article.setAttribute('role', 'group');
    article.setAttribute('aria-roledescription', 'slide');
    article.setAttribute('aria-label', labels.position(index, items.length, item.title[currentLanguage]));

    const meta = document.createElement('div');
    meta.className = 'design-card-meta';
    const date = document.createElement('span');
    date.textContent = item.date || labels.undated;
    const type = document.createElement('span');
    type.textContent = labels.types[item.type];
    meta.append(date, type);

    const artwork = document.createElement('a');
    artwork.className = 'design-artwork';
    artwork.href = item.image;
    artwork.target = '_blank';
    artwork.rel = 'noreferrer';
    const image = document.createElement('img');
    image.src = item.image;
    image.alt = `${item.title[currentLanguage]} — ${labels.types[item.type]}`;
    image.loading = 'lazy';
    image.decoding = 'async';
    artwork.append(image);

    const copy = document.createElement('div');
    copy.className = 'design-copy';
    const title = document.createElement('h3');
    title.textContent = item.title[currentLanguage];
    copy.append(title);

    article.append(meta, artwork, copy);
    return article;
  }));
}

function moveDesignCarousel(direction) {
  const isRtl = currentLanguage === 'ar';
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  $('#design-grid').scrollBy({ left: direction * $('#design-grid').clientWidth * (isRtl ? -1 : 1), behavior: motion });
}

function renderSkills() {
  $('#skill-categories').innerHTML = skillCategories.map(([key, items], index) => `<article class="skill-category"><span class="category-number">0${index + 1}</span><h3>${translations[currentLanguage].categories[key]}</h3><div class="category-items">${items.map(item => `<span>${item}</span>`).join('')}</div></article>`).join('');
}

function renderProjects() {
  $('#projects-grid').innerHTML = projects.map((project) => `<article class="project-card reveal"><div class="project-visual project-cover"><img src="${project.image}" alt="${project.title} project cover" loading="lazy"><button class="visual-expand" type="button" data-lightbox="${project.id}" aria-label="${translations[currentLanguage].ui.expand}">↗</button></div><div class="project-body"><div class="project-meta"><span class="project-type">${project.type[currentLanguage]}</span><span>${project.number} / 04</span></div><h3>${project.title}</h3><p>${project.description[currentLanguage]}</p><div class="project-stack">${project.stack.map(item => `<span>${item}</span>`).join('')}</div><div class="project-bottom"><span class="project-role">${project.role[currentLanguage]}</span><button class="project-open" type="button" data-project="${project.id}">${translations[currentLanguage].ui.viewDetails} <span>↗</span></button></div></div></article>`).join('');
  observeReveals();
}

function renderCertificates() {
  const labels = translations[currentLanguage].learning;
  $('#certificates-grid').innerHTML = certificates.map((certificate) => {
    const title = currentLanguage === 'fr' ? certificate.titleFr : currentLanguage === 'ar' ? certificate.titleAr : certificate.title;
    const issuer = currentLanguage === 'fr' ? certificate.issuerFr : currentLanguage === 'ar' ? certificate.issuerAr : certificate.issuer;
    const date = currentLanguage === 'fr' ? certificate.dateFr : currentLanguage === 'ar' ? certificate.dateAr : certificate.date;
    const note = currentLanguage === 'fr' ? certificate.noteFr : currentLanguage === 'ar' ? certificate.noteAr : certificate.note;
    return `<article class="certificate-card reveal"><a class="certificate-image" href="${certificate.link}" target="_blank" rel="noreferrer"><img src="${certificate.image}" alt="${title}" loading="lazy"><span>${labels.verified}</span></a><div class="certificate-body"><h3>${title}</h3><dl><div><dt>${labels.issuer}</dt><dd>${issuer}</dd></div><div><dt>${labels.date}</dt><dd>${date}</dd></div>${note ? `<div class="certificate-note"><dt>${labels.noteLabel}</dt><dd>${note}</dd></div>` : ''}</dl><a class="text-link" href="${certificate.link}" target="_blank" rel="noreferrer">${labels.view} <span>↗</span></a></div></article>`;
  }).join('');
  observeReveals();
}

function openProject(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  $('#dialog-label').textContent = project.type[currentLanguage];
  $('#dialog-title').textContent = project.title;
  $('#dialog-description').textContent = project.description[currentLanguage];
  $('#dialog-stack').innerHTML = project.stack.map(item => `<span>${item}</span>`).join('');
  $('#dialog-features').innerHTML = project.features[currentLanguage].map(item => `<li>${item}</li>`).join('');
  $('#dialog-visual').innerHTML = `<img src="${project.image}" alt="${project.title} abstract project visual">`;
  $('#project-dialog').showModal();
}

function openLightbox(id) {
  const project = projects.find(item => item.id === id);
  if (!project) return;
  $('#lightbox-content').innerHTML = `<img src="${project.image}" alt="${project.title} abstract project visual">`;
  $('#lightbox').showModal();
}

function updateThemeLabel() {
  document.documentElement.dataset.theme = currentTheme;
  const isDark = currentTheme === 'dark';
  $('#theme-toggle').setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  $('.theme-icon').textContent = isDark ? '◐' : '☼';
}

function observeReveals() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach(item => item.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); instance.unobserve(entry.target); } });
  }, { threshold: .1 });
  items.forEach(item => { if (!item.classList.contains('is-visible')) observer.observe(item); });
}

function closeOnBackdrop(dialog) {
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
}

$('#language-select').addEventListener('change', (event) => { currentLanguage = event.target.value; localStorage.setItem('ranim-language', currentLanguage); applyTranslations(); });
$('#theme-toggle').addEventListener('click', () => { currentTheme = currentTheme === 'dark' ? 'light' : 'dark'; localStorage.setItem('ranim-theme', currentTheme); updateThemeLabel(); });
$('#menu-toggle').addEventListener('click', () => { const menu = $('#mobile-menu'); const isOpen = menu.hidden; menu.hidden = !isOpen; $('#menu-toggle').setAttribute('aria-expanded', String(isOpen)); });
$$('#mobile-menu a').forEach(link => link.addEventListener('click', () => { $('#mobile-menu').hidden = true; $('#menu-toggle').setAttribute('aria-expanded', 'false'); }));
$('#design-prev').addEventListener('click', () => moveDesignCarousel(-1));
$('#design-next').addEventListener('click', () => moveDesignCarousel(1));
$('#projects-grid').addEventListener('click', (event) => { const projectButton = event.target.closest('[data-project]'); const lightboxButton = event.target.closest('[data-lightbox]'); if (projectButton) openProject(projectButton.dataset.project); if (lightboxButton) openLightbox(lightboxButton.dataset.lightbox); });
$('#dialog-close').addEventListener('click', () => $('#project-dialog').close());
$('#lightbox-close').addEventListener('click', () => $('#lightbox').close());
closeOnBackdrop($('#project-dialog')); closeOnBackdrop($('#lightbox'));

document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { $('#mobile-menu').hidden = true; $('#menu-toggle').setAttribute('aria-expanded', 'false'); } });

$('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const values = Object.fromEntries(form.entries());
  const status = $('#form-status');
  if (!values.name || !values.email || !values.subject || !values.message) { status.textContent = getText('form.missing'); return; }
  const body = `Hello Ranim,%0D%0A%0D%0AMy name is ${encodeURIComponent(values.name)} (${encodeURIComponent(values.email)}).%0D%0A%0D%0A${encodeURIComponent(values.message)}%0D%0A%0D%0A— Sent from your portfolio`;
  window.location.href = `mailto:ranimneji12@gmail.com?subject=${encodeURIComponent(values.subject)}&body=${body}`;
  status.textContent = currentLanguage === 'fr' ? 'Votre brouillon email est prêt.' : currentLanguage === 'ar' ? 'مسودة البريد جاهزة.' : 'Your email draft is ready.';
});

applyTranslations();
updateThemeLabel();
observeReveals();

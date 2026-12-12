(function () {
  "use strict";

  var STORE_KEY = "salim.bac.curriculum.progress.v1";
  var LANGUAGE_KEY = "salim.bac.curriculum.language";
  var I18N = {
    en: {
      nav:"Syllabus", eyebrow:"BAC · 3AS · TECHNIQUE MATHÉMATIQUE", title:"Your syllabus, one step at a time",
      subtitle:"Tick off each course as you study. Every tick updates your subject, chapter and overall progress instantly.",
      overall:"Overall progress", courses:"Courses completed", chapters:"Chapters completed", subjects:"Subjects",
      done:"completed", of:"of", course:"course", coursesWord:"courses", chapter:"chapter", chaptersWord:"chapters",
      markSubject:"Mark subject complete", markChapter:"Mark chapter complete", expand:"Open", collapse:"Close",
      optional:"Optional, depending on your school", core:"Core subjects", all:"All subjects", source:"Programme reference",
      sourceText:"Structured from the available Algerian 3AS Technique Mathématique / Génie civil progressions (2018–2023). School-year sequencing may be adjusted by the lycée; confirm any 2026–2027 updates with the teacher.",
      note:"Progress measures checked courses, not time spent. Your checkmarks stay on this device.",
      search:"Find a subject, chapter or course…", noResults:"No matching course found.",
      completed:"Completed", remaining:"Remaining", domain:"Area", allDone:"All courses in this subject are checked.",
      courseLabel:"Course", chapterLabel:"Chapter", programme:"Programme", completion:"Completion",
      inProgress:"In progress", notStarted:"Not started", complete:"Complete"
    },
    fr: {
      nav:"Programme", eyebrow:"BAC · 3AS · TECHNIQUE MATHÉMATIQUE", title:"Ton programme, étape par étape",
      subtitle:"Coche chaque cours au fur et à mesure de tes révisions. Chaque coche actualise immédiatement l’avancement de la matière, du chapitre et du programme.",
      overall:"Progression globale", courses:"Cours terminés", chapters:"Chapitres terminés", subjects:"Matières",
      done:"terminés", of:"sur", course:"cours", coursesWord:"cours", chapter:"chapitre", chaptersWord:"chapitres",
      markSubject:"Valider toute la matière", markChapter:"Valider tout le chapitre", expand:"Ouvrir", collapse:"Fermer",
      optional:"Optionnel selon le lycée", core:"Matières principales", all:"Toutes les matières", source:"Référence du programme",
      sourceText:"Structure établie à partir des progressions algériennes disponibles de 3AS Technique Mathématique / Génie civil (2018–2023). La répartition annuelle peut être ajustée par le lycée ; confirmer auprès de l’enseignant toute mise à jour 2026–2027.",
      note:"La progression mesure les cours cochés, pas le temps passé. Les coches restent enregistrées sur cet appareil.",
      search:"Rechercher une matière, un chapitre ou un cours…", noResults:"Aucun cours correspondant.",
      completed:"Terminés", remaining:"Restants", domain:"Domaine", allDone:"Tous les cours de cette matière sont cochés.",
      courseLabel:"Cours", chapterLabel:"Chapitre", programme:"Programme", completion:"Avancement",
      inProgress:"En cours", notStarted:"Pas commencé", complete:"Terminé"
    },
    ar: {
      nav:"البرنامج", eyebrow:"بكالوريا · السنة الثالثة · تقني رياضي", title:"برنامجك، خطوة بخطوة",
      subtitle:"ضع علامة على كل درس بعد مراجعته. يتحدّث تقدم المادة والفصل والبرنامج تلقائيا مع كل علامة.",
      overall:"التقدم الإجمالي", courses:"الدروس المكتملة", chapters:"الفصول المكتملة", subjects:"المواد",
      done:"مكتمل", of:"من", course:"درس", coursesWord:"دروس", chapter:"فصل", chaptersWord:"فصول",
      markSubject:"إكمال كل دروس المادة", markChapter:"إكمال كل دروس الفصل", expand:"فتح", collapse:"إغلاق",
      optional:"اختياري حسب الثانوية", core:"المواد الأساسية", all:"كل المواد", source:"مرجع البرنامج",
      sourceText:"تم تنظيم المحتوى بالاعتماد على التدرجات الجزائرية المتاحة للسنة الثالثة تقني رياضي / هندسة مدنية (2018–2023). قد تعدّل الثانوية التوزيع السنوي؛ يرجى تأكيد أي تحديثات لسنة 2026–2027 مع الأستاذ.",
      note:"يقيس التقدم الدروس التي تم تحديدها، وليس مدة الدراسة. تبقى العلامات محفوظة على هذا الجهاز.",
      search:"ابحث عن مادة أو فصل أو درس…", noResults:"لا توجد دروس مطابقة.",
      completed:"مكتمل", remaining:"متبقٍ", domain:"المجال", allDone:"تم تحديد جميع دروس هذه المادة.",
      courseLabel:"درس", chapterLabel:"فصل", programme:"البرنامج", completion:"نسبة الإنجاز",
      inProgress:"قيد الإنجاز", notStarted:"لم يبدأ", complete:"مكتمل"
    }
  };

  function C(id, title, area, lessons) {
    return { id:id, title:title, area:area, lessons:lessons.map(function (x, i) {
      return { id:id + "-c" + (i + 1), title:x };
    }) };
  }
  function S(id, title, short, chapters, optional) {
    return { id:id, title:title, short:short, chapters:chapters, optional:!!optional };
  }
  var DATA = [
    S("technology",["Civil engineering technology","Technologie – Génie civil","التكنولوجيا – هندسة مدنية"],"GC",[
      C("gc-components",["Building components","Éléments de construction","عناصر البناء"],"Construction",[
        ["Foundations and their main types","Les fondations et leurs principaux types","الأساسات وأنواعها الرئيسية"],
        ["Columns, posts and load-bearing walls","Poteaux, colonnes et murs porteurs","الأعمدة والجدران الحاملة"],
        ["Beams, floors and slabs","Poutres, planchers et dalles","الجسور والأرضيات والبلاطات"],
        ["Roofs, openings and building envelope","Couvertures, ouvertures et enveloppe du bâtiment","الأسقف والفتحات وغلاف المبنى"]
      ]),
      C("gc-stairs",["Stairs","Escaliers","السلالم"],"Construction",[
        ["Stair vocabulary and geometry","Terminologie et géométrie d’un escalier","مصطلحات السلم وهندسته"],
        ["Stair proportions and Blondel relation","Proportions et relation de Blondel","نسب السلم وعلاقة بلونديل"],
        ["Calcul and dimensioning of a straight stair","Calcul et dimensionnement d’un escalier droit","حساب وتصميم سلم مستقيم"]
      ]),
      C("gc-checks",["Setting out and site checks","Implantation et contrôles sur chantier","التوقيع والرقابة في الورشة"],"Construction",[
        ["Horizontal and vertical alignment","Contrôle de l’horizontalité et de la verticalité","التحقق من الأفقية والشاقولية"],
        ["Reading construction drawings","Lecture des plans de construction","قراءة مخططات البناء"],
        ["Setting-out principles","Principes d’implantation","مبادئ التوقيع"]
      ]),
      C("gc-topography",["Topography and land measurement","Topographie et mesure des terrains","الطبوغرافيا وقياس الأراضي"],"Construction",[
        ["Surveying vocabulary and instruments","Vocabulaire et instruments topographiques","مصطلحات وأجهزة الطبوغرافيا"],
        ["Coordinates, bearings and azimuths","Coordonnées, gisements et azimuts","الإحداثيات والاتجاهات والسموت"],
        ["Area calculation from coordinates","Calcul des surfaces à partir des coordonnées","حساب المساحات انطلاقا من الإحداثيات"]
      ]),
      C("gc-roads",["Road design","Tracé routier","تصميم الطرق"],"Construction",[
        ["Road classes and design constraints","Classification des routes et contraintes de tracé","تصنيف الطرق وقيود التصميم"],
        ["Horizontal alignment and plan view","Tracé en plan et alignement horizontal","المسار الأفقي والمخطط الأفقي"],
        ["Longitudinal profile","Profil en long","المقطع الطولي"],
        ["Cross-sections and earthworks","Profils en travers et terrassements","المقاطع العرضية والأشغال الترابية"]
      ]),
      C("gc-pavements",["Road pavements","Chaussées routières","طبقات الطريق"],"Construction",[
        ["Flexible and rigid pavements","Chaussées souples et chaussées rigides","الطرق المرنة والصلبة"],
        ["Pavement layers and their functions","Couches de chaussée et leurs fonctions","طبقات الطريق ووظائفها"],
        ["Road surfacing materials","Matériaux de revêtement","مواد التكسية"]
      ]),
      C("gc-bridges",["Bridges and civil engineering structures","Ponts et ouvrages d’art","الجسور والمنشآت الفنية"],"Construction",[
        ["Bridge types and classification","Types et classification des ponts","أنواع الجسور وتصنيفها"],
        ["Main and secondary bridge components","Éléments principaux et secondaires d’un pont","العناصر الرئيسية والثانوية للجسر"],
        ["Foundations and structural systems","Fondations et systèmes porteurs","الأساسات وأنظمة التحميل"]
      ]),
      C("gc-rdm",["Introduction to strength of materials","Introduction à la résistance des matériaux","مدخل إلى مقاومة المواد"],"Applied mechanics",[
        ["Purpose and assumptions of strength of materials","Objectifs et hypothèses de la RDM","أهداف وفرضيات مقاومة المواد"],
        ["External actions, supports and internal forces","Actions extérieures, appuis et efforts intérieurs","التأثيرات الخارجية والارتكازات والقوى الداخلية"],
        ["Normal force, shear force and bending moment","Effort normal, effort tranchant et moment fléchissant","القوة المحورية وقوة القص وعزم الانحناء"]
      ]),
      C("gc-traction",["Tension and compression","Traction et compression","الشد والضغط"],"Applied mechanics",[
        ["Axial loading and normal stress","Sollicitations axiales et contrainte normale","التحميل المحوري والإجهاد العادي"],
        ["Stress, strain and Hooke’s law","Contrainte, déformation et loi de Hooke","الإجهاد والتشوه وقانون هوك"],
        ["Resistance conditions in tension/compression","Conditions de résistance en traction et compression","شروط المقاومة في الشد والضغط"]
      ]),
      C("gc-shear",["Shear","Cisaillement","القص"],"Applied mechanics",[
        ["Shear force and shear stress","Effort tranchant et contrainte de cisaillement","قوة القص وإجهاد القص"],
        ["Simple shear model","Modèle de cisaillement simple","نموذج القص البسيط"],
        ["Resistance under shear","Résistance au cisaillement","المقاومة تحت تأثير القص"]
      ]),
      C("gc-trusses",["Triangulated structures","Systèmes triangulés","الأنظمة المثلثة"],"Applied mechanics",[
        ["Idealisation of a truss","Modélisation d’un système triangulé","نمذجة النظام المثلث"],
        ["Support reactions and node equilibrium","Réactions d’appui et équilibre des nœuds","ردود الأفعال وتوازن العقد"],
        ["Method of joints and member forces","Méthode des nœuds et efforts dans les barres","طريقة العقد والقوى في القضبان"]
      ]),
      C("gc-bending",["Simple bending","Flexion simple","الانحناء البسيط"],"Applied mechanics",[
        ["Support reactions for beams","Réactions d’appui des poutres","ردود أفعال ارتكاز العوارض"],
        ["Shear-force and bending-moment functions","Fonctions de l’effort tranchant et du moment fléchissant","دوال قوة القص وعزم الانحناء"],
        ["Shear-force and bending-moment diagrams","Diagrammes de l’effort tranchant et du moment fléchissant","مخططات قوة القص وعزم الانحناء"]
      ]),
      C("gc-sizing",["Structural member sizing","Dimensionnement des éléments","تصميم أبعاد العناصر"],"Applied mechanics",[
        ["Allowable stress and resistance condition","Contrainte admissible et condition de résistance","الإجهاد المسموح وشرط المقاومة"],
        ["Section properties and selection","Caractéristiques et choix des sections","خصائص المقاطع واختيارها"],
        ["Basic member dimensioning","Dimensionnement élémentaire des éléments","الحساب الأساسي لأبعاد العناصر"]
      ]),
      C("gc-concrete",["Reinforced concrete basics","Notions de béton armé","أساسيات الخرسانة المسلحة"],"Applied mechanics",[
        ["Properties of concrete and reinforcing steel","Propriétés du béton et de l’acier","خصائص الخرسانة وحديد التسليح"],
        ["Principles of reinforced concrete design","Principes de calcul du béton armé","مبادئ حساب الخرسانة المسلحة"],
        ["Ultimate and serviceability limit states (ELU/ELS)","États limites ultimes et de service (ELU/ELS)","حالات الحد الأقصى وحدود الخدمة"],
        ["Basic reinforced-concrete beam design","Dimensionnement élémentaire d’une poutre en béton armé","التصميم الأساسي لعارضة خرسانية مسلحة"]
      ]),
      C("gc-statics",["Statics and support reactions","Statique et réactions d’appui","الاستاتيكا وردود الأفعال"],"Supervised work",[
        ["Free-body diagrams","Schémas d’isolement","مخططات عزل الجسم"],
        ["Equilibrium equations","Équations d’équilibre","معادلات التوازن"],
        ["Calculation of support reactions","Calcul des réactions d’appui","حساب ردود الأفعال"]
      ]),
      C("gc-sections",["Centres of gravity and section properties","Centres de gravité et caractéristiques des sections","مراكز الثقل وخصائص المقاطع"],"Supervised work",[
        ["Centroid of simple and composite sections","Centre de gravité des sections simples et composées","مركز ثقل المقاطع البسيطة والمركبة"],
        ["First and second moments of area","Moments statiques et moments quadratiques","العزوم السكونية وعزوم المساحة"],
        ["Parallel-axis theorem","Théorème de Huygens","نظرية المحاور المتوازية"]
      ]),
      C("gc-tests",["Mechanical tests and material properties","Essais mécaniques et propriétés des matériaux","الاختبارات الميكانيكية وخصائص المواد"],"Supervised work",[
        ["Tensile and compression tests","Essais de traction et de compression","اختبارات الشد والضغط"],
        ["Shear and bending tests","Essais de cisaillement et de flexion","اختبارات القص والانحناء"],
        ["Young’s modulus and yield strength","Module de Young et limite d’élasticité","معامل يونغ وحد المرونة"]
      ]),
      C("gc-cad",["Technical drawing and CAD","Dessin technique et DAO","الرسم التقني والرسم بالحاسوب"],"Supervised work",[
        ["Reading plans, elevations and sections","Lecture des plans, façades et coupes","قراءة المخططات والواجهات والمقاطع"],
        ["Floor plans and vertical sections","Plans de distribution et coupes verticales","مخططات التوزيع والمقاطع العمودية"],
        ["Basic computer-aided drafting workflow","Initiation à la dessin assisté par ordinateur","مبادئ الرسم بمساعدة الحاسوب"]
      ])
    ]),
    S("maths",["Mathematics","Mathématiques","الرياضيات"],"MATH",[
      C("math-functions",["Numerical functions: continuity and differentiation","Fonctions numériques : continuité et dérivation","الدوال العددية: الاستمرارية والاشتقاق"],"",[
        ["Limits and continuity","Limites et continuité","النهايات والاستمرارية"],
        ["Derivative and differentiability","Dérivée et dérivabilité","المشتقة وقابلية الاشتقاق"],
        ["Tangent, variations and curve sketching","Tangente, variations et représentation graphique","المماس والتغيرات والتمثيل البياني"]
      ]),
      C("math-exp",["Exponential function","Fonction exponentielle","الدالة الأسية"],"",[
        ["Definition and properties of the exponential function","Définition et propriétés de la fonction exponentielle","تعريف وخصائص الدالة الأسية"],
        ["Exponential equations and inequalities","Équations et inéquations exponentielles","المعادلات والمتراجحات الأسية"],
        ["Exponential function studies","Études de fonctions avec exponentielle","دراسة الدوال الأسية"]
      ]),
      C("math-log",["Natural logarithm","Fonction logarithme népérien","الدالة اللوغاريتمية النيبيرية"],"",[
        ["Logarithm definition and properties","Définition et propriétés du logarithme","تعريف وخصائص اللوغاريتم"],
        ["Logarithmic equations and inequalities","Équations et inéquations logarithmiques","المعادلات والمتراجحات اللوغاريتمية"],
        ["Function studies involving logarithms","Études de fonctions avec logarithme","دراسة الدوال اللوغاريتمية"]
      ]),
      C("math-limits",["Limits and asymptotic behaviour","Limites et comportement asymptotique","النهايات والسلوك التقاربي"],"",[
        ["Finite and infinite limits","Limites finies et infinies","النهايات المنتهية وغير المنتهية"],
        ["Limits at domain boundaries","Limites aux bornes du domaine","النهايات عند حدود مجموعة التعريف"],
        ["Asymptotes and comparison of growth rates","Asymptotes et croissances comparées","المقاربـات ومقارنة معدلات النمو"]
      ]),
      C("math-sequences",["Numerical sequences","Suites numériques","المتتاليات العددية"],"",[
        ["Arithmetic and geometric sequences","Suites arithmétiques et géométriques","المتتاليات الحسابية والهندسية"],
        ["Proof by induction and recurrence","Raisonnement par récurrence","البرهان بالتراجع"],
        ["Sequence limits and convergence","Limites et convergence des suites","نهايات المتتاليات وتقاربها"]
      ]),
      C("math-integral",["Antiderivatives and definite integrals","Primitives et calcul intégral","الدوال الأصلية والحساب التكاملي"],"",[
        ["Antiderivatives and standard forms","Primitives et formes usuelles","الدوال الأصلية والصيغ الأساسية"],
        ["Definite integral and properties","Intégrale définie et propriétés","التكامل المحدد وخصائصه"],
        ["Area calculations using integrals","Calcul d’aires à l’aide des intégrales","حساب المساحات باستعمال التكامل"]
      ]),
      C("math-number",["Number theory","Arithmétique","الحسابيات"],"",[
        ["Divisibility and prime factorisation","Divisibilité et décomposition en facteurs premiers","القابلية للقسمة والتحليل إلى عوامل أولية"],
        ["Congruences","Congruences","الموافقات"],
        ["Bézout and Gauss theorems","Théorèmes de Bézout et de Gauss","مبرهنتا بيزو وغوص"]
      ]),
      C("math-prob",["Statistics and probability","Statistiques et probabilités","الإحصاء والاحتمالات"],"",[
        ["Random variables and probability laws","Variables aléatoires et lois de probabilité","المتغيرات العشوائية وقوانين الاحتمال"],
        ["Probability calculations","Calculs de probabilités","حساب الاحتمالات"],
        ["Statistical interpretation and simulation","Interprétation statistique et simulation","التفسير الإحصائي والمحاكاة"]
      ]),
      C("math-complex",["Complex numbers and transformations","Nombres complexes et transformations","الأعداد المركبة والتحويلات"],"",[
        ["Algebraic and trigonometric forms","Formes algébrique et trigonométrique","الشكلان الجبري والمثلثي"],
        ["Modulus, argument and operations","Module, argument et opérations","الطويلة والعمدة والعمليات"],
        ["Geometric transformations in the complex plane","Transformations géométriques dans le plan complexe","التحويلات الهندسية في المستوى المركب"]
      ]),
      C("math-space",["Geometry in space","Géométrie dans l’espace","الهندسة في الفضاء"],"",[
        ["Vectors and coordinates in space","Vecteurs et coordonnées dans l’espace","المتجهات والإحداثيات في الفضاء"],
        ["Lines and planes","Droites et plans","المستقيمات والمستويات"],
        ["Equations and relative positions","Équations et positions relatives","المعادلات والأوضاع النسبية"]
      ])
    ]),
    S("physics",["Physical sciences","Sciences physiques","العلوم الفيزيائية"],"PHY",[
      C("phy-kinetics",["Time evolution of a chemical system","Évolution temporelle d’un système chimique","التطور الزمني لجملة كيميائية"],"",[
        ["Reaction rate and kinetic monitoring","Vitesse de réaction et suivi cinétique","سرعة التفاعل والمتابعة الحركية"],
        ["Half-reaction time","Temps de demi-réaction","زمن نصف التفاعل"],
        ["Factors affecting reaction rate","Facteurs cinétiques","العوامل الحركية"]
      ]),
      C("phy-mechanics",["Mechanical systems","Systèmes mécaniques","الأنظمة الميكانيكية"],"",[
        ["Newton’s laws and equations of motion","Lois de Newton et équations du mouvement","قوانين نيوتن ومعادلات الحركة"],
        ["Projectile and free-fall motion","Mouvements de chute et de projectile","حركة السقوط والقذف"],
        ["Circular motion and Kepler’s laws","Mouvement circulaire et lois de Kepler","الحركة الدائرية وقوانين كبلر"]
      ]),
      C("phy-electric",["Electrical systems","Systèmes électriques","الأنظمة الكهربائية"],"",[
        ["Capacitors and RC circuits","Condensateurs et circuits RC","المكثفات ودوائر RC"],
        ["Inductors and RL circuits","Bobines et circuits RL","الوشائع ودوائر RL"],
        ["Time constants and stored energy","Constantes de temps et énergie stockée","الثوابت الزمنية والطاقة المخزنة"]
      ]),
      C("phy-nuclear",["Nuclear transformations","Transformations nucléaires","التحولات النووية"],"",[
        ["Radioactivity and nuclear decay","Radioactivité et désintégration nucléaire","النشاط الإشعاعي والتفكك النووي"],
        ["Decay law and half-life","Loi de décroissance et demi-vie","قانون التناقص ونصف العمر"],
        ["Carbon-14 dating and applications","Datation au carbone 14 et applications","التأريخ بالكربون 14 وتطبيقاته"]
      ]),
      C("phy-chemistry",["Chemical evolution and equilibrium","Évolution chimique et équilibre","التطور الكيميائي والتوازن"],"",[
        ["Chemical equilibrium and reaction quotient","Équilibre chimique et quotient de réaction","التوازن الكيميائي وحاصل التفاعل"],
        ["Acid–base transformations","Transformations acido-basiques","التحولات الحمضية القاعدية"],
        ["Esterification and reaction direction","Estérification et sens d’évolution","الأسترة واتجاه التطور"]
      ]),
      C("phy-oscillations",["Mechanical and electrical oscillations","Oscillations mécaniques et électriques","الاهتزازات الميكانيكية والكهربائية"],"",[
        ["Mass–spring and pendulum systems","Systèmes masse-ressort et pendule","أنظمة الكتلة والنابض والبندول"],
        ["Free oscillations, damping and resonance","Oscillations libres, amortissement et résonance","الاهتزازات الحرة والتخميد والرنين"],
        ["RLC circuits and differential equations","Circuits RLC et équations différentielles","دوائر RLC والمعادلات التفاضلية"]
      ])
    ]),
    S("history",["History","Histoire","التاريخ"],"HIS",[
      C("his-world",["The world after 1945","Le monde après 1945","العالم بعد 1945"],"",[
        ["The emergence of the bipolar world","La formation du monde bipolaire","تشكل العالم ثنائي القطبية"],
        ["The Cold War and international crises","La guerre froide et les crises internationales","الحرب الباردة والأزمات الدولية"],
        ["Peaceful coexistence, détente and the end of the Cold War","La coexistence pacifique, la détente et la fin de la guerre froide","التعايش السلمي والانفراج ونهاية الحرب الباردة"]
      ]),
      C("his-algeria",["The Algerian national movement","Le mouvement national algérien","الحركة الوطنية الجزائرية"],"",[
        ["National movement before 1945","Le mouvement national avant 1945","الحركة الوطنية قبل 1945"],
        ["The events of 8 May 1945","Les événements du 8 mai 1945","أحداث 8 ماي 1945"],
        ["Political movements and the path to independence","Les mouvements politiques et la voie vers l’indépendance","التنظيمات السياسية وطريق الاستقلال"]
      ]),
      C("his-revolution",["The Algerian Revolution 1954–1962","La Révolution algérienne de 1954 à 1962","الثورة الجزائرية 1954–1962"],"",[
        ["Causes and outbreak of 1 November 1954","Les causes et le déclenchement de la Révolution du 1er novembre 1954","أسباب واندلاع ثورة أول نوفمبر 1954"],
        ["Organisation and major stages of the Revolution","L’organisation et les grandes étapes de la Révolution","تنظيم الثورة ومراحلها الكبرى"],
        ["Internationalisation of the Algerian cause and negotiations","L’internationalisation de la cause algérienne et les négociations","تدويل القضية الجزائرية والمفاوضات"]
      ]),
      C("his-independence",["Independent Algeria","L’Algérie indépendante","الجزائر المستقلة"],"",[
        ["Independence and restoration of sovereignty","L’indépendance et le rétablissement de la souveraineté","الاستقلال واسترجاع السيادة"],
        ["Building state institutions after 1962","La construction des institutions de l’État après 1962","بناء مؤسسات الدولة بعد 1962"],
        ["Political and economic orientations","Les orientations politiques et économiques","التوجهات السياسية والاقتصادية"]
      ]),
      C("his-thirdworld",["The Third World and decolonisation","Le tiers-monde et la décolonisation","العالم الثالث وتصفية الاستعمار"],"",[
        ["Decolonisation movements","Les mouvements de libération et la décolonisation","حركات التحرر وتصفية الاستعمار"],
        ["The Non-Aligned Movement","Le mouvement des non-alignés","حركة عدم الانحياز"],
        ["Development challenges in the Third World","Les problèmes du développement dans le tiers-monde","مشكلات التنمية في العالم الثالث"]
      ])
    ]),
    S("geography",["Geography","Géographie","الجغرافيا"],"GEO",[
      C("geo-global",["The global economy","L’économie mondiale","الاقتصاد العالمي"],"",[
        ["Indicators of development and underdevelopment","Les indicateurs de développement et de sous-développement","مؤشرات التقدم والتخلف"],
        ["Global trade and economic flows","Le commerce mondial et les flux économiques","التجارة العالمية والتدفقات الاقتصادية"],
        ["Strategic energy and raw materials","L’énergie et les matières premières stratégiques","الطاقة والمواد الأولية الاستراتيجية"]
      ]),
      C("geo-power",["Major economic powers","Les grandes puissances économiques","القوى الاقتصادية الكبرى"],"",[
        ["The United States: factors of power and regions","Les États-Unis : facteurs de puissance et régions économiques","الولايات المتحدة: عوامل القوة والأقاليم الاقتصادية"],
        ["The European Union: integration, strengths and limits","L’Union européenne : intégration, atouts et limites","الاتحاد الأوروبي: الاندماج وعوامل القوة والحدود"],
        ["East and Southeast Asia: Japan, China and the Asian tigers","L’Asie orientale et du Sud-Est : Japon, Chine et dragons asiatiques","شرق وجنوب شرق آسيا: اليابان والصين والنمور الآسيوية"]
      ]),
      C("geo-south",["Development in the Global South","Le développement dans les pays du Sud","التنمية في دول الجنوب"],"",[
        ["Development paths and structural challenges","Les trajectoires de développement et les défis structurels","مسارات التنمية والتحديات الهيكلية"],
        ["India: population and development","L’Inde : population et développement","الهند: السكان والتنمية"],
        ["Brazil: population and development","Le Brésil : population et développement","البرازيل: السكان والتنمية"]
      ]),
      C("geo-algeria",["Algeria in the world economy","L’Algérie dans l’économie mondiale","الجزائر في الاقتصاد العالمي"],"",[
        ["Algerian economy and external trade","L’économie algérienne et le commerce extérieur","الاقتصاد الجزائري والتجارة الخارجية"],
        ["Trade balance and economic diversification","La balance commerciale et la diversification économique","الميزان التجاري والتنويع الاقتصادي"],
        ["Algeria in the Mediterranean region","L’Algérie dans le bassin méditerranéen","الجزائر في حوض البحر الأبيض المتوسط"]
      ])
    ]),
    S("philosophy",["Philosophy","Philosophie","الفلسفة"],"PHI",[
      C("phi-problem",["Philosophical thinking and the problem","La pensée philosophique et la problématique","التفكير الفلسفي والإشكالية"],"",[
        ["From a situation-problem to a philosophical question","De la situation-problème à la problématique philosophique","من الوضعية المشكلة إلى الإشكال الفلسفي"],
        ["Opinion, critical thinking and argumentation","L’opinion, la pensée critique et l’argumentation","الرأي والتفكير النقدي والحجاج"],
        ["Building a problem statement","La construction d’une problématique","بناء الإشكالية"]
      ]),
      C("phi-doctrines",["Philosophical doctrines","Les doctrines philosophiques","المذاهب الفلسفية"],"",[
        ["Pragmatism","Le pragmatisme","البراغماتية"],
        ["Existentialism","L’existentialisme","الوجودية"],
        ["Comparing philosophical positions","La comparaison des positions philosophiques","مقارنة المواقف الفلسفية"]
      ]),
      C("phi-sciences",["Philosophy of mathematics and experimental sciences","La philosophie des mathématiques et des sciences expérimentales","فلسفة الرياضيات والعلوم التجريبية"],"",[
        ["Origin and certainty of mathematical concepts","L’origine des concepts mathématiques et la certitude mathématique","أصل المفاهيم الرياضية واليقين الرياضي"],
        ["Observation, hypothesis, experiment and scientific law","L’observation, l’hypothèse, l’expérimentation et la loi scientifique","الملاحظة والفرضية والتجربة والقانون العلمي"],
        ["Reason, experience and scientific knowledge","La raison, l’expérience et la connaissance scientifique","العقل والتجربة والمعرفة العلمية"]
      ]),
      C("phi-human",["Philosophy of the human sciences","La philosophie des sciences humaines","فلسفة العلوم الإنسانية"],"",[
        ["Specificity of human phenomena","La spécificité du phénomène humain","خصوصية الظاهرة الإنسانية"],
        ["Methods of history, sociology and psychology","Les méthodes de l’histoire, de la sociologie et de la psychologie","مناهج التاريخ وعلم الاجتماع وعلم النفس"],
        ["Objectivity and limits of human sciences","L’objectivité et les limites des sciences humaines","الموضوعية وحدود العلوم الإنسانية"]
      ])
    ]),
    S("arabic",["Arabic language and literature","La langue et la littérature arabes","اللغة العربية وآدابها"],"AR",[
      C("ar-decline",["Literature of the age of decline","La littérature de l’époque de déclin","أدب عصر الضعف"],"",[
        ["Historical and literary context","Le contexte historique et littéraire","السياق التاريخي والأدبي"],
        ["Didactic poetry, wisdom and advice","La poésie didactique, la sagesse et les conseils","الشعر التعليمي والحكمة والنصح"],
        ["Scientific prose and argumentative texts","La prose scientifique et les textes argumentatifs","النثر العلمي والنصوص الحجاجية"]
      ]),
      C("ar-revival",["Modern and contemporary Arabic literature","La littérature arabe moderne et contemporaine","الأدب العربي الحديث والمعاصر"],"",[
        ["The Mahjar literary movement","La littérature du Mahjar","أدب المهجر"],
        ["Poetic revival and modern poetry","La renaissance poétique et la poésie moderne","نهضة الشعر والشعر الحديث"],
        ["Nationalist, revolutionary and committed poetry","La poésie nationaliste, révolutionnaire et engagée","الشعر الوطني والثوري والملتزم"]
      ]),
      C("ar-rhetoric",["Text analysis and rhetoric","L’analyse des textes et la rhétorique","تحليل النصوص والبلاغة"],"",[
        ["Text types and discourse organisation","Types de textes et organisation du discours","أنماط النصوص وبناء الخطاب"],
        ["Figures of speech and rhetorical devices","Images, figures de style et procédés rhétoriques","الصور البيانية والمحسنات البديعية"],
        ["Grammatical and stylistic analysis","Analyse grammaticale et stylistique","التحليل النحوي والأسلوبي"]
      ]),
      C("ar-writing",["Written expression","L’expression écrite","التعبير الكتابي"],"",[
        ["Summary and synthesis","Résumé et synthèse","التلخيص والتركيب"],
        ["Essay planning and paragraph structure","Planification de l’essai et structure des paragraphes","تخطيط المقال وبناء الفقرات"],
        ["Argumentative written production","Production d’un texte argumentatif","إنتاج نص حجاجي"]
      ])
    ]),
    S("french",["French","Français","اللغة الفرنسية"],"FR",[
      C("fr-history",["Project 1: texts and historical documents","Projet 1 : textes et documents d’histoire","المشروع الأول: النصوص والوثائق التاريخية"],"",[
        ["Inform objectively about a historical event","Informer objectivement sur un événement historique","الإخبار بموضوعية عن حدث تاريخي"],
        ["Analyse and compare historical documents","Analyser et comparer des documents historiques","تحليل ومقارنة الوثائق التاريخية"],
        ["Write a synthesis","Rédiger une synthèse","كتابة تركيب"]
      ]),
      C("fr-debate",["Project 2: debate of ideas","Projet 2 : le débat d’idées","المشروع الثاني: مناقشة الأفكار"],"",[
        ["Express and defend a point of view","Exprimer et défendre un point de vue","التعبير عن وجهة نظر والدفاع عنها"],
        ["Concede, refute and nuance an argument","Concéder, réfuter et nuancer un argument","التسليم والدحض وتدقيق الحجة"],
        ["Organise an argumentative text","Organiser un texte argumentatif","تنظيم نص حجاجي"]
      ]),
      C("fr-appeal",["Project 3: the appeal","Projet 3 : l’appel","المشروع الثالث: النداء"],"",[
        ["Identify the purpose and audience of an appeal","Identifier le but et le destinataire d’un appel","تحديد هدف النداء وجمهوره"],
        ["Use persuasive language and calls to action","Employer les procédés persuasifs et l’incitation à agir","استعمال أساليب الإقناع والدعوة إلى الفعل"],
        ["Produce a structured appeal","Rédiger un appel structuré","إنتاج نداء منظم"]
      ])
    ]),
    S("english",["English","Anglais","اللغة الإنجليزية"],"EN",[
      C("en-business",["Unit 1: Ill-Gotten Gains Never Prosper","Unit 1 : Ill-Gotten Gains Never Prosper","الوحدة 1: المكاسب غير المشروعة لا تدوم"],"",[
        ["Business ethics and corruption","Éthique des affaires et corruption","أخلاقيات الأعمال والفساد"],
        ["Fraud, bribery and dishonest practices","Fraude, pots-de-vin et pratiques malhonnêtes","الاحتيال والرشوة والممارسات غير النزيهة"],
        ["Expressing obligation, prohibition and advice","Exprimer l’obligation, l’interdiction et le conseil","التعبير عن الإلزام والمنع والنصيحة"]
      ]),
      C("en-safety",["Unit 2: Safety First","Unit 2 : Safety First","الوحدة 2: السلامة أولا"],"",[
        ["Advertising and consumer protection","Publicité et protection du consommateur","الإشهار وحماية المستهلك"],
        ["Product safety and consumer rights","Sécurité des produits et droits du consommateur","سلامة المنتجات وحقوق المستهلك"],
        ["Persuasion and warning language","Langage de persuasion et de mise en garde","لغة الإقناع والتحذير"]
      ]),
      C("en-space",["Unit 3: It’s a Giant Leap for Mankind","Unit 3 : It’s a Giant Leap for Mankind","الوحدة 3: قفزة عملاقة للبشرية"],"",[
        ["Space exploration and astronomy","Exploration spatiale et astronomie","استكشاف الفضاء وعلم الفلك"],
        ["The solar system and scientific discovery","Système solaire et découverte scientifique","النظام الشمسي والاكتشاف العلمي"],
        ["Scientific prediction and future forms","Prédiction scientifique et formes du futur","التنبؤ العلمي وصيغ المستقبل"]
      ]),
      C("en-family",["Unit 4: We Are a Family","Unit 4 : We Are a Family","الوحدة 4: نحن عائلة واحدة"],"",[
        ["Family, relationships and social bonds","Famille, relations et liens sociaux","العائلة والعلاقات والروابط الاجتماعية"],
        ["Feelings and emotions","Sentiments et émotions","المشاعر والعواطف"],
        ["Describing people and experiences","Décrire les personnes et les expériences","وصف الأشخاص والتجارب"]
      ])
    ]),
    S("islamic",["Islamic education","Éducation islamique","العلوم الإسلامية"],"ISL",[
      C("isl-faith",["Faith and its impact","La foi et ses effets","العقيدة وأثرها"],"",[
        ["Islamic creed and its impact on the individual and society","La foi islamique et ses effets sur l’individu et la société","العقيدة الإسلامية وأثرها على الفرد والمجتمع"],
        ["Qur’anic methods for strengthening faith","Les moyens coraniques de renforcer la foi","وسائل القرآن الكريم في تثبيت العقيدة"],
        ["Islam and previous divine messages","L’islam et les messages divins","الإسلام والرسالات السماوية"]
      ]),
      C("isl-sharia",["Objectives and sources of Islamic law","Les finalités et les sources du droit islamique","مقاصد الشريعة ومصادرها"],"",[
        ["Objectives of Islamic law","Les finalités de la loi islamique","مقاصد الشريعة الإسلامية"],
        ["Consensus (ijmaʿ)","Le consensus (ijmâʿ)","الإجماع"],
        ["Analogy (qiyas) and public interest","L’analogie (qiyâs) et l’intérêt général","القياس والمصالح المرسلة"]
      ]),
      C("isl-values",["Values and social conduct","Les valeurs et le comportement social","القيم والسلوك الاجتماعي"],"",[
        ["Values in the Qur’an","Les valeurs dans le Coran","القيم في القرآن الكريم"],
        ["Mental and physical health in Islam","La santé mentale et physique en islam","الصحة النفسية والجسمية في الإسلام"],
        ["Preventing deviance and crime","La méthode de l’islam contre la déviance et la criminalité","منهج الإسلام في محاربة الانحراف والجريمة"]
      ]),
      C("isl-rights",["Rights, freedom and relationships","Les droits, la liberté et les relations sociales","الحقوق والحرية والعلاقات"],"",[
        ["Equality before the law","L’égalité devant les règles de la loi islamique","المساواة أمام أحكام الشريعة"],
        ["Relations between Muslims and others","Les relations entre musulmans et non-musulmans","العلاقات بين المسلمين وغيرهم"],
        ["Personal freedom and others’ rights","La liberté individuelle et les droits d’autrui","الحرية الشخصية وحقوق الآخرين"]
      ]),
      C("isl-family",["Family and financial transactions","La famille et les transactions financières","الأسرة والمعاملات المالية"],"",[
        ["Family law, marriage and care of children","Le droit de la famille, le mariage et la prise en charge des enfants","أحكام الأسرة والزواج وكفالة الأطفال"],
        ["Inheritance and heirs","Les règles de l’héritage et les héritiers","علم الميراث والورثة"],
        ["Endowment (waqf) and financial transactions","Le waqf et les transactions financières","الوقف والمعاملات المالية"],
        ["Usury (riba) and the Farewell Sermon","L’usure (ribâ) et le sermon d’adieu","الربا وخطبة حجة الوداع"]
      ])
    ]),
    S("tamazight",["Tamazight","Tamazight","الأمازيغية"],"TAM",[
      C("tam-reading",["Reading and literary texts","Compréhension et textes littéraires","فهم النصوص والنصوص الأدبية"],"",[
        ["Reading comprehension","Compréhension de l’écrit","فهم المكتوب"],
        ["Text analysis","Analyse de texte","تحليل النص"]
      ]),
      C("tam-language",["Language study","Étude de la langue","دراسة اللغة"],"",[
        ["Grammar and syntax","Grammaire et syntaxe","القواعد والتركيب"],
        ["Vocabulary and spelling","Vocabulaire et orthographe","المفردات والإملاء"]
      ]),
      C("tam-writing",["Written expression","Expression écrite","التعبير الكتابي"],"",[
        ["Organising an idea and a paragraph","Organiser une idée et un paragraphe","تنظيم الفكرة والفقرة"],
        ["Written production","Production écrite","الإنتاج الكتابي"]
      ])
    ],true)
  ];

  var labels = {};
  function lang() {
    var select = document.getElementById("language-select");
    var v = select ? select.value : "";
    return (v === "fr" || v === "ar" || v === "en") ? v : (localStorage.getItem(LANGUAGE_KEY) || "en");
  }
  function t(key) { return I18N[lang()][key] || I18N.en[key] || key; }
  function tx(value) { return value[lang() === "fr" ? 1 : lang() === "ar" ? 2 : 0]; }
  function esc(s) {
    return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  }
  function readState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      if (parsed && typeof parsed === "object" && parsed.checked) return parsed;
    } catch (e) {}
    return { checked:{} };
  }
  var state = readState();
  var openSubjects = { technology:true };
  var openChapters = { "gc-components":true, "math-functions":true };
  var searchTerm = "";
  var active = false;

  function allLessons(subject) {
    var list = [];
    subject.chapters.forEach(function (chapter) {
      chapter.lessons.forEach(function (lesson) { list.push(lesson); });
    });
    return list;
  }
  function stats(items) {
    var total = items.length, done = 0;
    items.forEach(function (item) { if (state.checked[item.id]) done++; });
    return { total:total, done:done, pct:total ? Math.round(done * 100 / total) : 0 };
  }
  function chapterStats(chapter) { return stats(chapter.lessons); }
  function subjectStats(subject) { return stats(allLessons(subject)); }
  function overallStats() {
    var all = [];
    DATA.forEach(function (subject) { if (!subject.optional) all = all.concat(allLessons(subject)); });
    return stats(all);
  }
  function completedChapters() {
    var n = 0;
    DATA.forEach(function (subject) {
      if (!subject.optional) subject.chapters.forEach(function (chapter) {
        var s = chapterStats(chapter);
        if (s.total && s.done === s.total) n++;
      });
    });
    return n;
  }
  function subjectWordCount() { return DATA.filter(function (s) { return !s.optional; }).length; }
  function render() {
    if (!active) return;
    var root = document.getElementById("view-root");
    if (!root) return;
    var langCode = lang();
    root.setAttribute("lang", langCode);
    root.setAttribute("dir", langCode === "ar" ? "rtl" : "ltr");
    var total = overallStats();
    var totalChapters = 0;
    DATA.forEach(function (subject) { if (!subject.optional) totalChapters += subject.chapters.length; });
    var html = '<div class="curriculum-page">' +
      '<div class="page-heading"><div><div class="eyebrow">' + t("eyebrow") + '</div><h1 class="page-title">' + t("title") + '</h1><p class="page-subtitle">' + t("subtitle") + '</p></div>' +
      '<div class="cur-total-pill"><strong>' + total.pct + '%</strong><span>' + t("overall") + '</span></div></div>' +
      '<section class="cur-overview">' +
        '<div class="cur-overview-top"><div><span class="cur-kicker">' + t("programme") + '</span><h2>' + t("overall") + '</h2><p>' + total.done + ' ' + t("of") + ' ' + total.total + ' ' + t("coursesWord") + ' ' + t("done") + '</p></div>' +
        '<div class="cur-big-percent">' + total.pct + '<small>%</small></div></div>' +
        '<div class="cur-track cur-track-large"><span style="width:' + total.pct + '%"></span></div>' +
        '<div class="cur-overview-stats"><div><strong>' + total.done + '<small>/' + total.total + '</small></strong><span>' + t("courses") + '</span></div><div><strong>' + completedChapters() + '<small>/' + totalChapters + '</small></strong><span>' + t("chapters") + '</span></div><div><strong>' + subjectWordCount() + '</strong><span>' + t("subjects") + '</span></div></div>' +
      '</section>' +
      '<div class="cur-toolbar"><label class="cur-search"><span>⌕</span><input id="cur-search" type="search" value="' + esc(searchTerm) + '" placeholder="' + t("search") + '"></label><span class="cur-chip">' + t("core") + '</span></div>' +
      '<div class="cur-subject-grid" id="cur-subject-grid"></div>' +
      '<section class="cur-source"><strong>' + t("source") + '</strong><p>' + t("sourceText") + '</p><small>' + t("note") + '</small></section>' +
    '</div>';
    root.innerHTML = html;
    var grid = document.getElementById("cur-subject-grid");
    var required = DATA.filter(function (s) { return !s.optional; });
    var optional = DATA.filter(function (s) { return s.optional; });
    var list = required.concat(optional);
    var cards = "";
    list.forEach(function (subject) {
      var ss = subjectStats(subject);
      var subjectMatch = tx(subject.title).toLowerCase().indexOf(searchTerm.toLowerCase()) >= 0;
      var chaptersMarkup = "";
      subject.chapters.forEach(function (chapter) {
        var cs = chapterStats(chapter);
        var chapterMatch = tx(chapter.title).toLowerCase().indexOf(searchTerm.toLowerCase()) >= 0;
        var visibleLessons = chapter.lessons.filter(function (lesson) {
          return subjectMatch || chapterMatch || tx(lesson.title).toLowerCase().indexOf(searchTerm.toLowerCase()) >= 0;
        });
        if (searchTerm && !subjectMatch && !chapterMatch && visibleLessons.length === 0) return;
        var expanded = !!openChapters[chapter.id] || (!!searchTerm && visibleLessons.length > 0);
        var chapterLabel = tx(chapter.title);
        var lessonRows = visibleLessons.map(function (lesson) {
          return '<label class="cur-lesson' + (state.checked[lesson.id] ? ' is-done' : '') + '"><input type="checkbox" data-course="' + lesson.id + '"' + (state.checked[lesson.id] ? ' checked' : '') + '><span class="cur-box"></span><span class="cur-lesson-name">' + esc(tx(lesson.title)) + '</span></label>';
        }).join("");
        chaptersMarkup += '<section class="cur-chapter">' +
          '<div class="cur-chapter-head"><button type="button" class="cur-open" data-open-chapter="' + chapter.id + '" aria-expanded="' + expanded + '"><span class="cur-chevron">' + (expanded ? '⌄' : '›') + '</span><span class="cur-chapter-name">' + esc(chapterLabel) + '</span></button>' +
          '<label class="cur-chapter-check" title="' + t("markChapter") + '"><input type="checkbox" data-chapter="' + chapter.id + '"' + (cs.done === cs.total ? ' checked' : '') + '><span class="cur-box"></span><span>' + cs.done + '/' + cs.total + '</span></label></div>' +
          '<div class="cur-chapter-body"' + (expanded ? '' : ' hidden') + '>' + lessonRows + '</div>' +
          '<div class="cur-track cur-track-small"><span style="width:' + cs.pct + '%"></span></div>' +
        '</section>';
      });
      if (searchTerm && !subjectMatch && !chaptersMarkup) return;
      var subjectOpen = !!openSubjects[subject.id] || !!searchTerm;
      var allChecked = ss.total > 0 && ss.done === ss.total;
      cards += '<article class="cur-subject' + (subject.optional ? ' cur-optional' : '') + '">' +
        '<div class="cur-subject-head"><button class="cur-subject-open" type="button" data-open-subject="' + subject.id + '" aria-expanded="' + subjectOpen + '">' +
        '<span class="cur-subject-monogram">' + esc(subject.short) + '</span><span class="cur-subject-title"><strong>' + esc(tx(subject.title)) + '</strong><small>' + ss.done + ' ' + t("of") + ' ' + ss.total + ' ' + t("coursesWord") + '</small></span>' +
        '<span class="cur-subject-chevron">' + (subjectOpen ? '⌄' : '›') + '</span></button>' +
        '<label class="cur-subject-check" title="' + t("markSubject") + '"><input type="checkbox" data-subject="' + subject.id + '"' + (allChecked ? ' checked' : '') + '><span class="cur-box"></span></label></div>' +
        '<div class="cur-subject-progress"><div class="cur-track"><span style="width:' + ss.pct + '%"></span></div><strong>' + ss.pct + '%</strong></div>' +
        '<div class="cur-subject-body"' + (subjectOpen ? '' : ' hidden') + '>' + (subject.optional ? '<div class="cur-optional-note">' + t("optional") + '</div>' : '') + chaptersMarkup + '</div>' +
      '</article>';
    });
    grid.innerHTML = cards || '<div class="cur-empty">' + t("noResults") + '</div>';
    grid.querySelectorAll('input[data-subject]').forEach(function (input) {
      var sub = DATA.filter(function (s) { return s.id === input.getAttribute("data-subject"); })[0];
      if (sub) input.indeterminate = subjectStats(sub).done > 0 && subjectStats(sub).done < subjectStats(sub).total;
    });
    grid.querySelectorAll('input[data-chapter]').forEach(function (input) {
      var ch = null;
      DATA.forEach(function (s) { s.chapters.forEach(function (c) { if (c.id === input.getAttribute("data-chapter")) ch = c; }); });
      if (ch) input.indeterminate = chapterStats(ch).done > 0 && chapterStats(ch).done < chapterStats(ch).total;
    });
    var search = document.getElementById("cur-search");
    if (search) {
      search.addEventListener("input", function () {
        searchTerm = this.value;
        var pos = this.selectionStart;
        render();
        var next = document.getElementById("cur-search");
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (e) {} }
      });
    }
    grid.addEventListener("change", handleChecks);
    grid.addEventListener("click", handleOpens);
  }
  function persist() {
    state.updatedAt = new Date().toISOString();
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  }
  function findSubject(id) {
    for (var i=0;i<DATA.length;i++) if (DATA[i].id === id) return DATA[i];
    return null;
  }
  function findChapter(id) {
    for (var i=0;i<DATA.length;i++) for (var j=0;j<DATA[i].chapters.length;j++) if (DATA[i].chapters[j].id === id) return DATA[i].chapters[j];
    return null;
  }
  function setItems(items, checked) {
    items.forEach(function (item) { state.checked[item.id] = checked; });
  }
  function handleChecks(event) {
    var input = event.target;
    if (!input || input.type !== "checkbox") return;
    if (input.hasAttribute("data-course")) {
      state.checked[input.getAttribute("data-course")] = input.checked;
    } else if (input.hasAttribute("data-chapter")) {
      var chapter = findChapter(input.getAttribute("data-chapter"));
      if (chapter) setItems(chapter.lessons, input.checked);
    } else if (input.hasAttribute("data-subject")) {
      var subject = findSubject(input.getAttribute("data-subject"));
      if (subject) setItems(allLessons(subject), input.checked);
    } else return;
    persist();
    render();
  }
  function handleOpens(event) {
    var chapterButton = event.target.closest("[data-open-chapter]");
    if (chapterButton) {
      var chapterId = chapterButton.getAttribute("data-open-chapter");
      openChapters[chapterId] = !openChapters[chapterId];
      render();
      return;
    }
    var subjectButton = event.target.closest("[data-open-subject]");
    if (subjectButton) {
      var subjectId = subjectButton.getAttribute("data-open-subject");
      openSubjects[subjectId] = !openSubjects[subjectId];
      render();
    }
  }
  function setNavLabel() {
    var button = document.querySelector("[data-salim-curriculum]");
    if (button) button.querySelector(".cur-nav-label").textContent = t("nav");
  }
  function show() {
    active = true;
    var langCode = lang();
    var current = document.getElementById("current-section");
    if (current) current.textContent = t("nav");
    var nav = document.querySelector(".side-nav");
    if (nav) nav.querySelectorAll(".nav-item").forEach(function (b) { b.classList.remove("active"); });
    var custom = document.querySelector("[data-salim-curriculum]");
    if (custom) custom.classList.add("active");
    render();
    setNavLabel();
  }
  function hide() {
    active = false;
    var custom = document.querySelector("[data-salim-curriculum]");
    if (custom) custom.classList.remove("active");
  }
  function mount() {
    var nav = document.querySelector(".side-nav");
    var root = document.getElementById("view-root");
    if (!nav || !root || document.querySelector("[data-salim-curriculum]")) return;
    var button = document.createElement("button");
    button.type = "button";
    button.className = "nav-item";
    button.setAttribute("data-salim-curriculum", "true");
    button.innerHTML = '<span class="nav-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 5v13M8 7h8M8 11h7M8 15h5"/></svg></span><span class="cur-nav-label">' + t("nav") + '</span><span class="nav-arrow">›</span>';
    var anchor = nav.querySelector('[data-view="subjects"]');
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(button, anchor.nextSibling);
    else nav.appendChild(button);
    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      var custom = target.closest("[data-salim-curriculum]");
      if (custom) {
        event.preventDefault();
        event.stopPropagation();
        if (event.stopImmediatePropagation) event.stopImmediatePropagation();
        show();
        return;
      }
      var normalNav = target.closest(".side-nav [data-view]");
      if (normalNav) {
        hide();
        var current = document.getElementById("current-section");
        if (current) current.textContent = normalNav.querySelector("[data-i18n]") ? normalNav.querySelector("[data-i18n]").textContent : normalNav.textContent.trim();
      }
    }, true);
    var langSelect = document.getElementById("language-select");
    if (langSelect) langSelect.addEventListener("change", function () {
      localStorage.setItem(LANGUAGE_KEY, langSelect.value);
      setNavLabel();
      if (active) { var current = document.getElementById("current-section"); if (current) current.textContent = t("nav"); render(); }
    });
    setNavLabel();
  }

  function start() {
    mount();
    if (!document.querySelector("[data-salim-curriculum]")) {
      var observer = new MutationObserver(function () {
        mount();
        if (document.querySelector("[data-salim-curriculum]")) observer.disconnect();
      });
      observer.observe(document.body, { childList:true, subtree:true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
  window.addEventListener("pageshow", start);
})();
import { LanguageCode } from '../types';

export interface TranslationDictionary {
  common: {
    appName: string;
    demoBadge: string;
    simulatedTelemetry: string;
    demoAiAnalysis: string;
    loading: string;
    retry: string;
    cancel: string;
    confirm: string;
    save: string;
    submit: string;
    back: string;
    seeAll: string;
    all: string;
    searchPlaceholder: string;
    noResults: string;
    pullToRefresh: string;
  };
  tabs: {
    home: string;
    map: string;
    operations: string;
    reports: string;
    profile: string;
  };
  auth: {
    welcomeBack: string;
    signInSubtitle: string;
    createAccount: string;
    registerSubtitle: string;
    forgotPasswordTitle: string;
    forgotPasswordSubtitle: string;
    email: string;
    password: string;
    fullName: string;
    organization: string;
    signIn: string;
    signUp: string;
    sendResetLink: string;
    forgotPassword: string;
    noAccount: string;
    haveAccount: string;
    demoSignIn: string;
  };
  onboarding: {
    skip: string;
    next: string;
    getStarted: string;
    slide1Title: string;
    slide1Desc: string;
    slide2Title: string;
    slide2Desc: string;
    slide3Title: string;
    slide3Desc: string;
  };
  home: {
    greeting: string;
    overviewTitle: string;
    wasteCollected: string;
    activeDrones: string;
    pollutedAreas: string;
    completedMissions: string;
    liveMonitoring: string;
    openFullMap: string;
    aiInsights: string;
    viewAllInsights: string;
    fleetOverview: string;
    manageFleet: string;
    recentActivity: string;
    smartMaintenance: string;
  };
  map: {
    title: string;
    searchLocation: string;
    filterAll: string;
    filterMarine: string;
    filterAerial: string;
    filterPollution: string;
    filterMissions: string;
    legend: string;
    marineDrone: string;
    aerialDrone: string;
    pollutionZone: string;
    cleaningZone: string;
    userLocation: string;
    coordinates: string;
    lastUpdate: string;
    suggestedAction: string;
    estimatedArea: string;
    detectedAt: string;
    dispatchMission: string;
  };
  operations: {
    title: string;
    active: string;
    scheduled: string;
    completed: string;
    newMission: string;
    assignedDrone: string;
    progress: string;
    collectedWaste: string;
    missionTimeline: string;
    targetZone: string;
  };
  fleet: {
    title: string;
    marineDrones: string;
    aerialDrones: string;
    battery: string;
    health: string;
    missionHistory: string;
    maintenanceAlerts: string;
    operationalStats: string;
    telemetryNotice: string;
  };
  reports: {
    title: string;
    createReport: string;
    history: string;
    pending: string;
    underReview: string;
    confirmed: string;
    resolved: string;
    category: string;
    location: string;
    description: string;
    addPhoto: string;
    useCurrentLocation: string;
    submitReport: string;
  };
  intelligence: {
    title: string;
    overallAssessment: string;
    priorityRanking: string;
    recommendedActions: string;
    whyRecommended: string;
    demoBanner: string;
  };
  maintenance: {
    title: string;
    healthy: string;
    attention: string;
    critical: string;
    upcoming: string;
    recommendedAction: string;
    scheduleService: string;
  };
  profile: {
    title: string;
    organization: string;
    language: string;
    theme: string;
    notifications: string;
    privacy: string;
    about: string;
    logout: string;
    light: string;
    dark: string;
    system: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    common: {
      appName: 'AQUACLEAR',
      demoBadge: 'Demo Mode',
      simulatedTelemetry: 'Simulated Telemetry',
      demoAiAnalysis: 'Sample AI Analysis (Demo)',
      loading: 'Loading...',
      retry: 'Retry',
      cancel: 'Cancel',
      confirm: 'Confirm',
      save: 'Save',
      submit: 'Submit',
      back: 'Back',
      seeAll: 'See all',
      all: 'All',
      searchPlaceholder: 'Search...',
      noResults: 'No matching items found',
      pullToRefresh: 'Pull to refresh',
    },
    tabs: {
      home: 'Home',
      map: 'Map',
      operations: 'Operations',
      reports: 'Reports',
      profile: 'Profile',
    },
    auth: {
      welcomeBack: 'Welcome back',
      signInSubtitle: 'Sign in to monitor fleets and coordinate water cleaning',
      createAccount: 'Create account',
      registerSubtitle: 'Join AQUACLEAR environmental operations',
      forgotPasswordTitle: 'Reset password',
      forgotPasswordSubtitle: 'Enter your email to receive recovery instructions',
      email: 'Email address',
      password: 'Password',
      fullName: 'Full name',
      organization: 'Organization',
      signIn: 'Sign In',
      signUp: 'Create Account',
      sendResetLink: 'Send Reset Link',
      forgotPassword: 'Forgot password?',
      noAccount: "Don't have an account?",
      haveAccount: 'Already have an account?',
      demoSignIn: 'Continue with Demo Operator',
    },
    onboarding: {
      skip: 'Skip',
      next: 'Continue',
      getStarted: 'Get Started',
      slide1Title: 'Protect Our Waters',
      slide1Desc:
        'Deploy autonomous marine cleaning drones to collect floating plastic and restore coastal and inland waterways.',
      slide2Title: 'Smart Environmental Monitoring',
      slide2Desc:
        'Aerial detection drones and AI intelligence pinpoint pollution hotspots and prioritize high-impact zones.',
      slide3Title: 'Intelligent Cleaning Operations',
      slide3Desc:
        'Coordinate fleets, track live cleaning missions, and empower communities with instant pollution reporting.',
    },
    home: {
      greeting: 'Good afternoon',
      overviewTitle: 'Environmental Overview',
      wasteCollected: 'Waste Collected',
      activeDrones: 'Active Drones',
      pollutedAreas: 'Monitored Zones',
      completedMissions: 'Missions Done',
      liveMonitoring: 'Live Monitoring Preview',
      openFullMap: 'Full Map',
      aiInsights: 'AI Environmental Intelligence',
      viewAllInsights: 'Explore AI',
      fleetOverview: 'Fleet Overview',
      manageFleet: 'Manage Fleet',
      recentActivity: 'Recent Activity',
      smartMaintenance: 'Maintenance',
    },
    map: {
      title: 'Geographic Monitor',
      searchLocation: 'Search harbor, bay, or zone...',
      filterAll: 'All',
      filterMarine: 'Marine',
      filterAerial: 'Aerial',
      filterPollution: 'Pollution',
      filterMissions: 'Missions',
      legend: 'Map Legend',
      marineDrone: 'Marine Drone',
      aerialDrone: 'Aerial Drone',
      pollutionZone: 'Pollution Zone',
      cleaningZone: 'Cleaning Zone',
      userLocation: 'Your Location',
      coordinates: 'Coordinates',
      lastUpdate: 'Last sync',
      suggestedAction: 'Suggested action',
      estimatedArea: 'Estimated area',
      detectedAt: 'Detected',
      dispatchMission: 'Plan Cleaning Mission',
    },
    operations: {
      title: 'Cleaning Operations',
      active: 'Active',
      scheduled: 'Scheduled',
      completed: 'Completed',
      newMission: 'New Mission',
      assignedDrone: 'Assigned Drone',
      progress: 'Progress',
      collectedWaste: 'Collected Waste',
      missionTimeline: 'Mission Timeline',
      targetZone: 'Target Zone',
    },
    fleet: {
      title: 'Fleet Management',
      marineDrones: 'Marine Cleaning',
      aerialDrones: 'Aerial Detection',
      battery: 'Battery',
      health: 'Health',
      missionHistory: 'Mission History',
      maintenanceAlerts: 'Maintenance Alerts',
      operationalStats: 'Operational Statistics',
      telemetryNotice: 'Simulated telemetry — hardware link not connected',
    },
    reports: {
      title: 'Environmental Reports',
      createReport: 'New Report',
      history: 'Report History',
      pending: 'Pending',
      underReview: 'Under Review',
      confirmed: 'Confirmed',
      resolved: 'Resolved',
      category: 'Pollution Category',
      location: 'Location',
      description: 'Description',
      addPhoto: 'Add Photo Evidence',
      useCurrentLocation: 'Use Current GPS',
      submitReport: 'Submit Report',
    },
    intelligence: {
      title: 'AI Intelligence',
      overallAssessment: 'Overall Pollution Assessment',
      priorityRanking: 'Priority Cleaning Zones',
      recommendedActions: 'Recommended Actions',
      whyRecommended: 'AI Reasoning & Evidence',
      demoBanner: 'Demonstration AI insights — sample environmental analysis',
    },
    maintenance: {
      title: 'Smart Maintenance',
      healthy: 'Healthy',
      attention: 'Attention',
      critical: 'Critical',
      upcoming: 'Scheduled',
      recommendedAction: 'Recommended Action',
      scheduleService: 'Mark Scheduled',
    },
    profile: {
      title: 'Profile & Settings',
      organization: 'Organization',
      language: 'Language',
      theme: 'Appearance',
      notifications: 'Notifications',
      privacy: 'Privacy & Data',
      about: 'About AQUACLEAR',
      logout: 'Sign Out',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
  },
  fr: {
    common: {
      appName: 'AQUACLEAR',
      demoBadge: 'Mode Démo',
      simulatedTelemetry: 'Télémétrie Simulée',
      demoAiAnalysis: 'Analyse IA Exemple (Démo)',
      loading: 'Chargement...',
      retry: 'Réessayer',
      cancel: 'Annuler',
      confirm: 'Confirmer',
      save: 'Enregistrer',
      submit: 'Envoyer',
      back: 'Retour',
      seeAll: 'Tout voir',
      all: 'Tout',
      searchPlaceholder: 'Rechercher...',
      noResults: 'Aucun résultat trouvé',
      pullToRefresh: 'Tirer pour actualiser',
    },
    tabs: {
      home: 'Accueil',
      map: 'Carte',
      operations: 'Opérations',
      reports: 'Rapports',
      profile: 'Profil',
    },
    auth: {
      welcomeBack: 'Bon retour',
      signInSubtitle: 'Connectez-vous pour superviser la flotte et les nettoyages',
      createAccount: 'Créer un compte',
      registerSubtitle: 'Rejoignez les opérations AQUACLEAR',
      forgotPasswordTitle: 'Mot de passe oublié',
      forgotPasswordSubtitle: 'Entrez votre e-mail pour recevoir le lien de réinitialisation',
      email: 'Adresse e-mail',
      password: 'Mot de passe',
      fullName: 'Nom complet',
      organization: 'Organisation',
      signIn: 'Se connecter',
      signUp: "S'inscrire",
      sendResetLink: 'Envoyer le lien',
      forgotPassword: 'Mot de passe oublié ?',
      noAccount: 'Pas encore de compte ?',
      haveAccount: 'Déjà un compte ?',
      demoSignIn: 'Continuer en Mode Démo',
    },
    onboarding: {
      skip: 'Passer',
      next: 'Continuer',
      getStarted: 'Commencer',
      slide1Title: 'Protéger Nos Eaux',
      slide1Desc:
        'Déployez des drones marins autonomes pour collecter les plastiques flottants et préserver les littoraux.',
      slide2Title: 'Surveillance Intelligente',
      slide2Desc:
        'Les drones aériens et notre IA identifient les zones polluées et priorisent les interventions.',
      slide3Title: 'Opérations Coordonnées',
      slide3Desc:
        'Pilotez la flotte, suivez les missions en cours et facilitez les signalements citoyens.',
    },
    home: {
      greeting: 'Bonjour',
      overviewTitle: 'Aperçu Environnemental',
      wasteCollected: 'Déchets Collectés',
      activeDrones: 'Drones Actifs',
      pollutedAreas: 'Zones Suivies',
      completedMissions: 'Missions Terminées',
      liveMonitoring: 'Aperçu de Surveillance',
      openFullMap: 'Carte Complète',
      aiInsights: 'Intelligence Environnementale IA',
      viewAllInsights: 'Explorer IA',
      fleetOverview: 'Aperçu de la Flotte',
      manageFleet: 'Gérer la Flotte',
      recentActivity: 'Activité Récente',
      smartMaintenance: 'Maintenance',
    },
    map: {
      title: 'Moniteur Géographique',
      searchLocation: 'Rechercher un port ou une zone...',
      filterAll: 'Tout',
      filterMarine: 'Marins',
      filterAerial: 'Aériens',
      filterPollution: 'Pollution',
      filterMissions: 'Missions',
      legend: 'Légende',
      marineDrone: 'Drone Marin',
      aerialDrone: 'Drone Aérien',
      pollutionZone: 'Zone Polluée',
      cleaningZone: 'Zone de Nettoyage',
      userLocation: 'Votre Position',
      coordinates: 'Coordonnées',
      lastUpdate: 'Dernière synchro',
      suggestedAction: 'Action suggérée',
      estimatedArea: 'Surface estimée',
      detectedAt: 'Détecté le',
      dispatchMission: 'Planifier une Mission',
    },
    operations: {
      title: 'Opérations de Nettoyage',
      active: 'Actives',
      scheduled: 'Planifiées',
      completed: 'Terminées',
      newMission: 'Nouvelle Mission',
      assignedDrone: 'Drone Assigné',
      progress: 'Progression',
      collectedWaste: 'Déchets Collectés',
      missionTimeline: 'Chronologie',
      targetZone: 'Zone Cible',
    },
    fleet: {
      title: 'Gestion de Flotte',
      marineDrones: 'Nettoyage Marin',
      aerialDrones: 'Détection Aérienne',
      battery: 'Batterie',
      health: 'Santé',
      missionHistory: 'Historique des Missions',
      maintenanceAlerts: 'Alertes Maintenance',
      operationalStats: 'Statistiques Opérationnelles',
      telemetryNotice: 'Télémétrie simulée — matériel non connecté',
    },
    reports: {
      title: 'Rapports Environnementaux',
      createReport: 'Nouveau Rapport',
      history: 'Historique',
      pending: 'En attente',
      underReview: 'En examen',
      confirmed: 'Confirmé',
      resolved: 'Résolu',
      category: 'Type de pollution',
      location: 'Localisation',
      description: 'Description',
      addPhoto: 'Ajouter une Photo',
      useCurrentLocation: 'Position GPS actuelle',
      submitReport: 'Envoyer le Rapport',
    },
    intelligence: {
      title: 'Intelligence IA',
      overallAssessment: 'Évaluation Globale',
      priorityRanking: 'Zones Prioritaires',
      recommendedActions: 'Actions Recommandées',
      whyRecommended: 'Justification & Preuves IA',
      demoBanner: 'Analyses IA de démonstration — données exemples',
    },
    maintenance: {
      title: 'Maintenance Intelligente',
      healthy: 'Sains',
      attention: 'Attention',
      critical: 'Critique',
      upcoming: 'Planifiée',
      recommendedAction: 'Action Recommandée',
      scheduleService: 'Planifier',
    },
    profile: {
      title: 'Profil & Paramètres',
      organization: 'Organisation',
      language: 'Langue',
      theme: 'Thème',
      notifications: 'Notifications',
      privacy: 'Confidentialité',
      about: 'À propos d’AQUACLEAR',
      logout: 'Déconnexion',
      light: 'Clair',
      dark: 'Sombre',
      system: 'Système',
    },
  },
  ar: {
    common: {
      appName: 'أكوا كلير',
      demoBadge: 'وضع العرض',
      simulatedTelemetry: 'بيانات محاكاة',
      demoAiAnalysis: 'تحليل ذكاء اصطناعي تجريبي',
      loading: 'جارٍ التحميل...',
      retry: 'إعادة المحاولة',
      cancel: 'إلغاء',
      confirm: 'تأكيد',
      save: 'حفظ',
      submit: 'إرسال',
      back: 'رجوع',
      seeAll: 'عرض الكل',
      all: 'الكل',
      searchPlaceholder: 'بحث...',
      noResults: 'لا توجد نتائج مطابقة',
      pullToRefresh: 'اسحب للتحديث',
    },
    tabs: {
      home: 'الرئيسية',
      map: 'الخريطة',
      operations: 'العمليات',
      reports: 'البلاغات',
      profile: 'الحساب',
    },
    auth: {
      welcomeBack: 'مرحباً بعودتك',
      signInSubtitle: 'سجّل الدخول لمراقبة الأسطول وتنسيق عمليات التنظيف',
      createAccount: 'إنشاء حساب',
      registerSubtitle: 'انضم إلى عمليات AQUACLEAR البيئية',
      forgotPasswordTitle: 'استعادة كلمة المرور',
      forgotPasswordSubtitle: 'أدخل بريدك الإلكتروني لاستلام رابط الاستعادة',
      email: 'البريد الإلكتروني',
      password: 'كلمة المرور',
      fullName: 'الاسم الكامل',
      organization: 'المنظمة',
      signIn: 'تسجيل الدخول',
      signUp: 'إنشاء حساب',
      sendResetLink: 'إرسال الرابط',
      forgotPassword: 'نسيت كلمة المرور؟',
      noAccount: 'ليس لديك حساب؟',
      haveAccount: 'لديك حساب بالفعل؟',
      demoSignIn: 'المتابعة بحساب تجريبي',
    },
    onboarding: {
      skip: 'تخطي',
      next: 'التالي',
      getStarted: 'ابدأ الآن',
      slide1Title: 'حماية مياهنا',
      slide1Desc: 'نشر طائرات ومراكب بحرية ذاتية القيادة لجمع البلاستيك العائم واستعادة نظافة السواحل.',
      slide2Title: 'مراقبة بيئية ذكية',
      slide2Desc: 'طائرات الاستطلاع الجوي والذكاء الاصطناعي تحدد بؤر التلوث وترتب أولويات التدخل.',
      slide3Title: 'عمليات تنظيف منسقة',
      slide3Desc: 'إدارة الأسطول ومتابعة المهام وتسهيل البلاغات البيئية الفورية.',
    },
    home: {
      greeting: 'مرحباً',
      overviewTitle: 'الملخص البيئي',
      wasteCollected: 'النفايات المجمعة',
      activeDrones: 'المركبات النشطة',
      pollutedAreas: 'المناطق المراقبة',
      completedMissions: 'المهام المنجزة',
      liveMonitoring: 'معاينة المراقبة المباشرة',
      openFullMap: 'الخريطة الكاملة',
      aiInsights: 'الذكاء البيئي الاصطناعي',
      viewAllInsights: 'استكشاف الذكاء',
      fleetOverview: 'نظرة على الأسطول',
      manageFleet: 'إدارة الأسطول',
      recentActivity: 'النشاط الأخير',
      smartMaintenance: 'الصيانة',
    },
    map: {
      title: 'الخريطة التفاعلية',
      searchLocation: 'ابحث عن ميناء أو منطقة...',
      filterAll: 'الكل',
      filterMarine: 'بحرية',
      filterAerial: 'جوية',
      filterPollution: 'تلوث',
      filterMissions: 'مهام',
      legend: 'دليل الخريطة',
      marineDrone: 'درون بحري',
      aerialDrone: 'درون جوي',
      pollutionZone: 'منطقة تلوث',
      cleaningZone: 'منطقة تنظيف',
      userLocation: 'موقعك',
      coordinates: 'الإحداثيات',
      lastUpdate: 'آخر تحديث',
      suggestedAction: 'الإجراء المقترح',
      estimatedArea: 'المساحة المقدرة',
      detectedAt: 'تاريخ الرصد',
      dispatchMission: 'تخطيط مهمة تنظيف',
    },
    operations: {
      title: 'عمليات التنظيف',
      active: 'نشطة',
      scheduled: 'مجدولة',
      completed: 'مكتملة',
      newMission: 'مهمة جديدة',
      assignedDrone: 'المركبة المعينة',
      progress: 'التقدم',
      collectedWaste: 'النفايات المجمعة',
      missionTimeline: 'الجدول الزمني',
      targetZone: 'المنطقة المستهدفة',
    },
    fleet: {
      title: 'إدارة الأسطول',
      marineDrones: 'التنظيف البحري',
      aerialDrones: 'الاستطلاع الجوي',
      battery: 'البطارية',
      health: 'الحالة الفنية',
      missionHistory: 'سجل المهام',
      maintenanceAlerts: 'تنبيهات الصيانة',
      operationalStats: 'إحصائيات التشغيل',
      telemetryNotice: 'بيانات محاكاة — الجهاز الفعلي غير متصل',
    },
    reports: {
      title: 'البلاغات البيئية',
      createReport: 'بلاغ جديد',
      history: 'سجل البلاغات',
      pending: 'قيد الانتظار',
      underReview: 'قيد المراجعة',
      confirmed: 'مؤكد',
      resolved: 'تم الحل',
      category: 'نوع التلوث',
      location: 'الموقع',
      description: 'الوصف',
      addPhoto: 'إضافة صورة',
      useCurrentLocation: 'استخدام الموقع الحالي',
      submitReport: 'إرسال البلاغ',
    },
    intelligence: {
      title: 'الذكاء الاصطناعي',
      overallAssessment: 'التقييم العام للتلوث',
      priorityRanking: 'ترتيب أولويات التنظيف',
      recommendedActions: 'الإجراءات الموصى بها',
      whyRecommended: 'تفسير الذكاء الاصطناعي',
      demoBanner: 'تحليلات تجريبية للعرض فقط',
    },
    maintenance: {
      title: 'الصيانة الذكية',
      healthy: 'سليمة',
      attention: 'تحتاج انتباه',
      critical: 'حرجة',
      upcoming: 'مجدولة',
      recommendedAction: 'الإجراء الموصى به',
      scheduleService: 'جدولة الصيانة',
    },
    profile: {
      title: 'الملف الشخصي والإعدادات',
      organization: 'المنظمة',
      language: 'اللغة',
      theme: 'المظهر',
      notifications: 'الإشعارات',
      privacy: 'الخصوصية والبيانات',
      about: 'حول AQUACLEAR',
      logout: 'تسجيل الخروج',
      light: 'فاتح',
      dark: 'داكن',
      system: 'النظام',
    },
  },
};

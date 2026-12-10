import type { Locale } from "@/context/LanguageContext";
import type { ProjectFilterCategory } from "@/data/projects";
import type { ClientProfile, ProjectType } from "@/lib/contactLinks";

export interface TrustMetricTranslation {
  index: string;
  headline: string;
  sublabel: string;
}

export interface CraftsmanshipPillarTranslation {
  index: string;
  title: string;
  description: string;
}

export interface WizardStepTranslation {
  number: 1 | 2 | 3 | 4;
  title: string;
  short: string;
}

export interface WizardZoneOptionTranslation {
  value: string;
  label: string;
  desc: string;
}

export interface WizardTimelineOptionTranslation {
  value: string;
  label: string;
  desc: string;
}

export interface SiteTranslations {
  header: {
    skipToMain: string;
    tagline: string;
    backToTopAria: string;
    navAria: string;
    mobileNavAria: string;
    whatsappAria: string;
    whatsappTitle: string;
    freeQuote: string;
    freeQuoteExpress: string;
    whatsappShort: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageToggleAria: string;
    switchToEn: string;
    switchToFr: string;
  };
  hero: {
    eyebrow: string;
    h1Before: string;
    h1Accent: string;
    h1After: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    directCallLabel: string;
    metaBadges: readonly [
      { label: string; sub: string },
      { label: string; sub: string },
      { label: string; sub: string },
    ];
    imageTopBadge: string;
    imageCaptionEyebrow: string;
    imageCaptionTitle: string;
    placeholderSubtitle: string;
    placeholderLocation: string;
  };
  trustMetrics: {
    sectionAria: string;
    items: readonly TrustMetricTranslation[];
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    idealForLabel: string;
    whatsappBtn: string;
    emailBtn: string;
    configureQuoteBtn: string;
  };
  beforeAfter: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    sliderAria: string;
    beforeDefault: string;
    afterDefault: string;
    valueTextBefore: string;
    valueTextAfter: string;
    cursorLabel: string;
    rangeAria: string;
    dragHint: string;
    locationCaption: string;
    placeholderEyebrow: string;
    placeholderTitle: string;
    placeholderBody: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    tablistAria: string;
    categoryLabels: Record<ProjectFilterCategory, string>;
    openProjectAriaPrefix: string;
    emptySyncTitle: string;
    emptySyncBody: string;
    emptyCategoryPrefix: string;
    emptyCategorySuffix: string;
    emptyCategoryBody: string;
    showAllBtn: string;
    askReferencesBtn: string;
    lightboxPreviewPrefix: string;
    closeLightboxAria: string;
    prevProjectAria: string;
    nextProjectAria: string;
    similarWhatsAppBtn: string;
    onlineQuoteBtn: string;
  };
  quoteWizard: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    asideEyebrow: string;
    asideHeading: string;
    asideBody: string;
    asideBullets: readonly [string, string, string];
    asideCallLabel: string;
    progressAria: string;
    stepOfPrefix: string;
    stepOfConnector: string;
    summaryReadyEyebrow: string;
    summaryReadyHeading: string;
    steps: readonly [
      WizardStepTranslation,
      WizardStepTranslation,
      WizardStepTranslation,
      WizardStepTranslation,
    ];
    step1Prompt: string;
    selectedSingular: string;
    selectedPlural: string;
    preselectedPrefix: string;
    preselectedSuffix: string;
    profileLabel: string;
    profiles: Record<ClientProfile, { label: string; desc: string }>;
    projectTypeLabel: string;
    projectTypes: Record<ProjectType, { label: string; desc: string }>;
    areaLabel: string;
    areaHint: string;
    areaSliderAria: string;
    areaMin: string;
    areaMid: string;
    areaMax: string;
    zoneLabel: string;
    zones: readonly WizardZoneOptionTranslation[];
    cityPostalLabel: string;
    cityPostalPlaceholder: string;
    timelineLabel: string;
    timelines: readonly WizardTimelineOptionTranslation[];
    summaryCardTitle: string;
    editBtn: string;
    summaryProfile: string;
    summaryProject: string;
    summaryLocation: string;
    summaryTimeline: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    optionalLabel: string;
    emailPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    whatsappSubmitBtn: string;
    emailSubmitBtn: string;
    emailSubmittingBtn: string;
    privacyNote: string;
    directMailtoLink: string;
    prevBtn: string;
    nextBtn: string;
    step1FooterHint: string;
    errors: {
      selectService: string;
      selectServiceShort: string;
      selectLocation: string;
      fullNameRequired: string;
      phoneRequired: string;
      emailInvalid: string;
      completeRequired: string;
      verifyFields: string;
    };
    confirmation: {
      whatsappEyebrow: string;
      whatsappTitle: string;
      whatsappBodyPrefix: string;
      openWhatsAppBtn: string;
      copySummaryBtn: string;
      copyMessageBtn: string;
      copiedBtn: string;
      summaryCopiedBtn: string;
      emailSentEyebrow: string;
      emailSentTitlePrefix: string;
      emailSentBodyThanks: string;
      emailSentBodyMiddle: string;
      emailMailtoEyebrow: string;
      emailMailtoTitlePrefix: string;
      emailMailtoTitleSuffix: string;
      emailMailtoBody: string;
      openMailClientBtn: string;
      crossEmailEyebrow: string;
      crossEmailPrompt: string;
      crossEmailBtn: string;
      directEmailLink: string;
      crossWhatsAppEyebrow: string;
      crossWhatsAppPrompt: string;
      crossWhatsAppBtn: string;
      editInfoBtn: string;
      newRequestBtn: string;
      subjectPrefix: string;
    };
  };
  about: {
    eyebrow: string;
    headingBefore: string;
    headingAccent: string;
    headingAfter: string;
    paragraph1Prefix: string;
    paragraph1Middle: string;
    paragraph1Suffix: string;
    paragraph2Prefix: string;
    paragraph2Highlight: string;
    paragraph2Suffix: string;
    founderCaptionPrefix: string;
    founderCaptionBy: string;
    yearsUnit: string;
    placeholderSince: string;
    placeholderLocation: string;
    pillars: readonly CraftsmanshipPillarTranslation[];
  };
  zone: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    departmentsTitle: string;
    departments: readonly [string, string, string];
    citiesTitle: string;
    cityQuoteTitlePrefix: string;
    hqEyebrow: string;
    openMapsBtn: string;
    mapIframeTitle: string;
    mapAccessTag: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    ctaTitle: string;
    ctaBody: string;
    ctaQuoteBtn: string;
    ctaWhatsAppBtn: string;
  };
  footer: {
    tagline: string;
    description: string;
    backToTopAria: string;
    navHeading: string;
    servicesHeading: string;
    contactHeading: string;
    whatsappDirect: string;
    copyright: string;
    legalNoticeBtn: string;
    footerNav: readonly { label: string; href: string }[];
  };
  legalModal: {
    eyebrow: string;
    title: string;
    closeAria: string;
    closeBtn: string;
    section1Title: string;
    companyNameLabel: string;
    legalFormValue: string;
    founderLabel: string;
    hqLabel: string;
    registrationLabel: string;
    registryActivityLabel: string;
    vatLabel: string;
    directContactLabel: string;
    phoneLabel: string;
    landlineLabel: string;
    emailLabel: string;
    section2Title: string;
    section2Body: string;
    section3Title: string;
    section3Body: string;
    section4Title: string;
    section4Body1: string;
    section4Body2Prefix: string;
    section5Title: string;
    section5Body: string;
  };
  dock: {
    panelAria: string;
    quickResponseTag: string;
    closeAria: string;
    whatsappTitle: string;
    whatsappSub: string;
    emailTitle: string;
    callTitle: string;
    onlineQuoteShortcut: string;
    closeBtn: string;
    quickContactBtn: string;
    mobileNavAria: string;
    mobileCall: string;
    mobileWhatsApp: string;
    mobileEmail: string;
  };
}

export const TRANSLATIONS: Record<Locale, SiteTranslations> = {
  fr: {
    header: {
      skipToMain: "Aller au contenu principal",
      tagline: "Annecy • Depuis 2008",
      backToTopAria: "SUBLIM' PEINTURE — Retour en haut de page",
      navAria: "Navigation principale",
      mobileNavAria: "Navigation mobile",
      whatsappAria: "Contacter SUBLIM' PEINTURE sur WhatsApp",
      whatsappTitle: "Échanger sur WhatsApp",
      freeQuote: "Devis Gratuit",
      freeQuoteExpress: "Devis Gratuit Express",
      whatsappShort: "WhatsApp",
      openMenuAria: "Ouvrir le menu",
      closeMenuAria: "Fermer le menu",
      languageToggleAria: "Changer la langue du site",
      switchToEn: "Passer le site en anglais",
      switchToFr: "Passer le site en français",
    },
    hero: {
      eyebrow: "ARTISAN PEINTRE & RÉNOVATION • ANNECY & HAUTE-SAVOIE",
      h1Before: "L'excellence de la ",
      h1Accent: "peinture & rénovation",
      h1After: " à Annecy depuis 2008.",
      subtitle:
        "Peinture intérieure & extérieure, ravalement de façade, I.T.E., lasure et pose de parquet — Neuf & Rénovation.",
      primaryCta: "Estimer mon projet (Devis Express)",
      secondaryCta: "Contacter sur WhatsApp",
      directCallLabel: "Appel direct :",
      metaBadges: [
        {
          label: "Devis gratuit sous 24h",
          sub: "Visite technique sur site",
        },
        {
          label: "Garantie décennale",
          sub: "RC Pro & finitions durables",
        },
        {
          label: "Argonay • Annecy",
          sub: "Haute-Savoie & Savoie",
        },
      ],
      imageTopBadge: "Depuis 2008 • Haute-Savoie",
      imageCaptionEyebrow: "Savoir-faire alpin",
      imageCaptionTitle: "Finitions tendues, façades & parquets nobles",
      placeholderSubtitle: "Architecture & Finitions",
      placeholderLocation: "Argonay • Bassin Annécien",
    },
    trustMetrics: {
      sectionAria: "Chiffres clés et engagements SUBLIM' PEINTURE",
      items: [
        {
          index: "01",
          headline: "Depuis 2008",
          sublabel: "18+ ans d'expertise",
        },
        {
          index: "02",
          headline: "10 à 19 Artisans",
          sublabel: "Équipe qualifiée",
        },
        {
          index: "03",
          headline: "Particuliers, Pros & Collectivités",
          sublabel: "Neuf & Rénovation",
        },
        {
          index: "04",
          headline: "Haute-Savoie • Savoie • Pays de Gex",
          sublabel: "Intervention régionale",
        },
      ],
    },
    services: {
      eyebrow: "Nos Prestations",
      heading: "Cinq métiers maîtrisés pour valoriser votre patrimoine.",
      subtitle:
        "Du préparatif d'enduit millimétré à l'isolation thermique extérieure, nos équipes salariées interviennent en neuf comme en rénovation sur l'ensemble du bassin annécien.",
      idealForLabel: "Idéal pour :",
      whatsappBtn: "WhatsApp",
      emailBtn: "E-mail",
      configureQuoteBtn: "Configurer dans le devis",
    },
    beforeAfter: {
      eyebrow: "Transformation",
      heading: "L'exigence du détail, avant et après intervention",
      subtitle:
        "Préparation rigoureuse des supports, lignes nettes et revêtements haute durabilité : faites glisser le curseur pour apprécier le soin apporté à chaque finition.",
      sliderAria: "Comparateur avant et après intervention",
      beforeDefault: "Avant",
      afterDefault: "Après",
      valueTextBefore: "avant",
      valueTextAfter: "après",
      cursorLabel: "Curseur",
      rangeAria: "Ajuster la comparaison avant et après intervention",
      dragHint: "Glissez le curseur pour comparer",
      locationCaption: "Résidence Jardin V — Haute-Savoie (74)",
      placeholderEyebrow: "Avant / Après",
      placeholderTitle: "Comparatif photographique de chantier",
      placeholderBody:
        "De la préparation complète des supports jusqu'à l'application finale, nos comparatifs photographiques d'interventions en Haute-Savoie sont en cours de sélection.",
    },
    gallery: {
      eyebrow: "Nos Réalisations",
      heading: "Chantiers réalisés en Haute-Savoie & région d'Annecy.",
      subtitle:
        "Découvrez un aperçu de nos interventions réelles chez nos clients particuliers, professionnels et copropriétés. Cliquez sur une photographie pour l'explorer en plein écran.",
      tablistAria: "Filtrer les réalisations par catégorie",
      categoryLabels: {
        Tous: "Tous",
        Intérieur: "Intérieur",
        "Façade & Extérieur": "Façade & Extérieur",
        Parquet: "Parquet",
        "I.T.E.": "I.T.E.",
        "Lasure & Boiseries": "Lasure & Boiseries",
      },
      openProjectAriaPrefix: "Ouvrir la réalisation :",
      emptySyncTitle: "Galerie de réalisations en cours de synchronisation.",
      emptySyncBody:
        "Nos photographies de chantiers à Annecy et en Haute-Savoie seront affichées ici dans un instant.",
      emptyCategoryPrefix: "Aucune réalisation publiée dans la catégorie « ",
      emptyCategorySuffix: " ».",
      emptyCategoryBody:
        "Consultez l'ensemble de nos chantiers ou demandez-nous des références ciblées par WhatsApp.",
      showAllBtn: "Voir toutes les réalisations",
      askReferencesBtn: "Demander des références sur WhatsApp",
      lightboxPreviewPrefix: "Aperçu de la réalisation :",
      closeLightboxAria: "Fermer la galerie plein écran",
      prevProjectAria: "Réalisation précédente",
      nextProjectAria: "Réalisation suivante",
      similarWhatsAppBtn: "Demander un devis similaire (WhatsApp)",
      onlineQuoteBtn: "Devis en ligne",
    },
    quoteWizard: {
      eyebrow: "Devis Express · Gratuit & Sans Engagement",
      heading: "Estimez votre projet en moins d'une minute",
      subtitle:
        "Décrivez vos travaux en 4 étapes simples. Votre récapitulatif est instantanément prêt à être envoyé sur WhatsApp ou par e-mail à notre équipe d'Annecy.",
      asideEyebrow: "Accompagnement Direct",
      asideHeading: "Un interlocuteur unique du diagnostic aux finitions",
      asideBody:
        "Fondée en 2008 par Ferdi Nayki, SUBLIM' PEINTURE réalise vos chantiers avec exigence dans tout le bassin annécien, la Haute-Savoie, la Savoie et le Pays de Gex.",
      asideBullets: [
        "Visite technique gratuite sur site et métré précis",
        "Devis détaillé transmis rapidement, sans frais cachés",
        "Garantie décennale & RC Professionnelle (ARÉAS DOMMAGES)",
      ],
      asideCallLabel: "Appeler",
      progressAria: "Progression du devis",
      stepOfPrefix: "Étape",
      stepOfConnector: "sur",
      summaryReadyEyebrow: "Récapitulatif prêt",
      summaryReadyHeading: "Votre demande de devis est préparée",
      steps: [
        { number: 1, title: "Prestations souhaitées", short: "Prestations" },
        { number: 2, title: "Détails du projet", short: "Projet" },
        { number: 3, title: "Localisation & Calendrier", short: "Secteur" },
        { number: 4, title: "Coordonnées & Envoi", short: "Envoi" },
      ],
      step1Prompt: "Sélectionnez une ou plusieurs prestations envisagées :",
      selectedSingular: "prestation sélectionnée",
      selectedPlural: "prestations sélectionnées",
      preselectedPrefix: "Prestation pré-sélectionnée :",
      preselectedSuffix: "Vous pouvez en ajouter d'autres ou poursuivre.",
      profileLabel: "Votre profil",
      profiles: {
        Particulier: {
          label: "Particulier",
          desc: "Appartement, villa, chalet ou résidence secondaire",
        },
        Entreprise: {
          label: "Entreprise",
          desc: "Bureaux, commerces, hôtellerie ou locaux professionnels",
        },
        Collectivité: {
          label: "Collectivité",
          desc: "Copropriétés, syndics, établissements ou bâtiments publics",
        },
      },
      projectTypeLabel: "Nature des travaux",
      projectTypes: {
        Rénovation: {
          label: "Rénovation",
          desc: "Remise en état, embellissement ou amélioration énergétique",
        },
        "Construction neuve": {
          label: "Construction neuve",
          desc: "Mise en peinture, finitions et pose de sols sur bâti neuf",
        },
      },
      areaLabel: "Surface estimée",
      areaHint: "Estimation indicative (murs, sols ou façades)",
      areaSliderAria: "Surface estimée en mètres carrés",
      areaMin: "10 m²",
      areaMid: "250 m²",
      areaMax: "500+ m²",
      zoneLabel: "Secteur d'intervention",
      zones: [
        {
          value: "Annecy & Agglomération",
          label: "Annecy & Agglomération",
          desc: "Annecy, Argonay, Meythet, Poisy, Seynod, Annecy-le-Vieux",
        },
        {
          value: "Haute-Savoie (74)",
          label: "Haute-Savoie (74)",
          desc: "Bassins annécien, genevois, Annemasse, Rumilly, Aravis",
        },
        {
          value: "Savoie (73)",
          label: "Savoie (73)",
          desc: "Aix-les-Bains, Chambéry et secteur du lac du Bourget",
        },
        {
          value: "Pays de Gex (01)",
          label: "Pays de Gex (01)",
          desc: "Ferney-Voltaire, Gex, Divonne-les-Bains et bassin frontalier",
        },
      ],
      cityPostalLabel: "Code postal / Ville du chantier",
      cityPostalPlaceholder: "Ex : 74000 Annecy, Argonay, Meythet...",
      timelineLabel: "Calendrier souhaité",
      timelines: [
        {
          value: "Urgent (< 1 mois)",
          label: "Urgent (< 1 mois)",
          desc: "Intervention souhaitée dans les plus brefs délais",
        },
        {
          value: "Dans 1 à 3 mois",
          label: "Dans 1 à 3 mois",
          desc: "Délai idéal pour planifier sereinement votre chantier",
        },
        {
          value: "Projet à planifier",
          label: "Projet à planifier",
          desc: "Étude budgétaire ou calendrier supérieur à 3 mois",
        },
      ],
      summaryCardTitle: "Récapitulatif de votre projet",
      editBtn: "Modifier",
      summaryProfile: "Profil",
      summaryProject: "Projet",
      summaryLocation: "Localisation",
      summaryTimeline: "Calendrier",
      fullNameLabel: "Nom & Prénom",
      fullNamePlaceholder: "Ex : Claire Moreau",
      phoneLabel: "Téléphone",
      phonePlaceholder: "Ex : 06 12 34 56 78",
      emailLabel: "E-mail",
      optionalLabel: "(optionnel)",
      emailPlaceholder: "Ex : claire.moreau@exemple.fr",
      notesLabel: "Précisions sur votre projet",
      notesPlaceholder:
        "Ex : nombre de pièces, état actuel des supports, hauteur sous plafond, accès façade...",
      whatsappSubmitBtn: "Envoyer mon devis via WhatsApp",
      emailSubmitBtn: "Envoyer mon devis par E-mail",
      emailSubmittingBtn: "Envoi en cours...",
      privacyNote: "Vos données servent uniquement à l'étude de votre projet.",
      directMailtoLink: "Ouvrir directement dans ma messagerie",
      prevBtn: "Précédent",
      nextBtn: "Étape suivante",
      step1FooterHint: "Étape 1/4 · Sélection multiple possible",
      errors: {
        selectService:
          "Veuillez sélectionner au moins une prestation pour poursuivre votre estimation.",
        selectServiceShort: "Veuillez sélectionner au moins une prestation.",
        selectLocation:
          "Veuillez indiquer votre secteur ou votre commune d'intervention.",
        fullNameRequired: "Veuillez renseigner votre nom et prénom.",
        phoneRequired:
          "Veuillez renseigner un numéro de téléphone valide (ex : 06 12 34 56 78).",
        emailInvalid: "Veuillez vérifier le format de votre adresse e-mail.",
        completeRequired:
          "Merci de compléter les informations requises avant l'envoi de votre demande.",
        verifyFields:
          "Certains champs de votre demande nécessitent une vérification.",
      },
      confirmation: {
        whatsappEyebrow: "WhatsApp prêt à l'envoi",
        whatsappTitle: "Votre message de devis est prêt sur WhatsApp",
        whatsappBodyPrefix:
          "Si la fenêtre WhatsApp ne s'est pas ouverte automatiquement, cliquez ci-dessous pour démarrer immédiatement l'échange avec",
        openWhatsAppBtn: "Ouvrir sur WhatsApp",
        copySummaryBtn: "Copier le récapitulatif",
        copyMessageBtn: "Copier le message",
        copiedBtn: "Copié !",
        summaryCopiedBtn: "Récapitulatif copié !",
        emailSentEyebrow: "Demande transmise avec succès",
        emailSentTitlePrefix: "Votre devis a bien été envoyé à",
        emailSentBodyThanks: "Merci",
        emailSentBodyMiddle:
          "Notre équipe à Argonay a reçu votre récapitulatif et vous recontactera très rapidement au",
        emailMailtoEyebrow: "Messagerie pré-remplie",
        emailMailtoTitlePrefix: "Votre e-mail pour",
        emailMailtoTitleSuffix: "est prêt",
        emailMailtoBody:
          "Votre application de messagerie devrait s'ouvrir avec le récapitulatif complet. Vous pouvez également l'ouvrir ci-dessous ou copier le message en un clic.",
        openMailClientBtn: "Ouvrir dans ma messagerie",
        crossEmailEyebrow: "Option complémentaire",
        crossEmailPrompt:
          "Vous préférez également conserver une trace par e-mail ?",
        crossEmailBtn: "Envoyer aussi une copie par E-mail",
        directEmailLink: "Lien messagerie direct",
        crossWhatsAppEyebrow: "Réponse encore plus rapide",
        crossWhatsAppPrompt:
          "Besoin d'un retour express ou de partager des photos du chantier ?",
        crossWhatsAppBtn: "Accélérer ma demande sur WhatsApp",
        editInfoBtn: "Modifier mes informations",
        newRequestBtn: "Nouvelle demande",
        subjectPrefix: "Objet :",
      },
    },
    about: {
      eyebrow: "Qui sommes-nous ?",
      headingBefore: "Une exigence artisanale ancrée dans le bassin annécien depuis ",
      headingAccent: "2008",
      headingAfter: ".",
      paragraph1Prefix: "Fondée en ",
      paragraph1Middle: " par ",
      paragraph1Suffix:
        " à Argonay, au cœur du bassin d'Annecy, SUBLIM' PEINTURE s'est forgé une réputation d'excellence auprès des particuliers exigeants, des architectes, des entreprises et des collectivités de Haute-Savoie.",
      paragraph2Prefix: "Portée par une équipe structurée de ",
      paragraph2Highlight: "10 à 19 artisans peintres et façadiers qualifiés",
      paragraph2Suffix:
        ", notre entreprise conjugue préparation minutieuse des supports, produits techniques haut de gamme et respect absolu des espaces qui nous sont confiés — en neuf comme en rénovation.",
      founderCaptionPrefix: "Fondée en",
      founderCaptionBy: "par",
      yearsUnit: "Ans",
      placeholderSince: "Depuis 2008",
      placeholderLocation: "Argonay • Bassin Annécien",
      pillars: [
        {
          index: "01",
          title: "Matériaux & Peintures Pro",
          description:
            "Peintures acryliques et matériaux professionnels haute durabilité (faibles COV, classement A+) adaptés au climat alpin.",
        },
        {
          index: "02",
          title: "Discipline de Chantier",
          description:
            "Discipline de chantier irréprochable : protection soignée des sols, menuiseries et mobilier, et restitution parfaitement propre.",
        },
        {
          index: "03",
          title: "Délais & Suivi Dédié",
          description:
            "Respect strict des délais annoncés et interlocuteur unique du premier métré technique jusqu'à la réception finale.",
        },
        {
          index: "04",
          title: "Garantie Décennale & RC Pro",
          description:
            "Finitions durables intégralement couvertes par la Garantie Décennale et la Responsabilité Civile Professionnelle (ARÉAS DOMMAGES).",
        },
      ],
    },
    zone: {
      eyebrow: "Zone d'intervention",
      heading:
        "Basés à Argonay, nos artisans interviennent dans tout l'arc alpin.",
      subtitle:
        "Depuis notre atelier et siège social situés en zone artisanale Dessus le Fier à Argonay, nous nous déplaçons gratuitement pour vos métrés et devis.",
      departmentsTitle: "Départements couverts",
      departments: [
        "Haute-Savoie (74)",
        "Savoie (73)",
        "Pays de Gex (01)",
      ],
      citiesTitle: "Communes & bassins principaux",
      cityQuoteTitlePrefix: "Demander un devis à",
      hqEyebrow: "Siège social & Atelier",
      openMapsBtn: "Ouvrir dans Google Maps",
      mapIframeTitle: "Localisation SUBLIM' PEINTURE Argonay Annecy",
      mapAccessTag: "Accès rapide A41 • Annecy Nord",
    },
    faq: {
      eyebrow: "Questions fréquentes",
      heading: "Réponses claires avant de lancer votre projet.",
      subtitle:
        "Devis gratuit sur site, choix des peintures professionnelles, garantie décennale ou protection de vos intérieurs : retrouvez l'essentiel de notre fonctionnement.",
      ctaTitle: "Une question spécifique ?",
      ctaBody:
        "Décrivez-nous votre chantier ou échangez directement avec notre équipe pour un conseil technique rapide.",
      ctaQuoteBtn: "Configurer mon devis gratuit",
      ctaWhatsAppBtn: "Poser une question sur WhatsApp",
    },
    footer: {
      tagline: "Annecy • Depuis 2008",
      description:
        "Entreprise de peinture intérieure & extérieure, ravalement de façade, isolation thermique extérieure (I.T.E.), lasure et pose de parquet à Argonay, Annecy et en Haute-Savoie.",
      backToTopAria: "SUBLIM' PEINTURE — Retour en haut de page",
      navHeading: "Navigation",
      servicesHeading: "Nos Prestations",
      contactHeading: "Contact direct",
      whatsappDirect: "WhatsApp Direct",
      copyright: "© 2008–2026 SUBLIM' PEINTURE — Tous droits réservés",
      legalNoticeBtn: "Mentions Légales",
      footerNav: [
        { label: "Prestations", href: "#prestations" },
        { label: "Avant / Après", href: "#avant-apres" },
        { label: "Réalisations", href: "#realisations" },
        { label: "Devis Express", href: "#devis" },
        { label: "À propos", href: "#a-propos" },
        { label: "Zone d'intervention", href: "#zone-intervention" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    legalModal: {
      eyebrow: "Conformité LCEN & RGPD",
      title: "Mentions Légales",
      closeAria: "Fermer les mentions légales",
      closeBtn: "Fermer",
      section1Title: "1. Éditeur du site",
      companyNameLabel: "Raison sociale",
      legalFormValue: "Société par Actions Simplifiée (SAS) au capital de 1 000 €",
      founderLabel: "Dirigeant & Fondateur",
      hqLabel: "Siège social",
      registrationLabel: "Immatriculation",
      registryActivityLabel: "Registre & Activité",
      vatLabel: "TVA intracommunautaire",
      directContactLabel: "Contact direct",
      phoneLabel: "Mobile :",
      landlineLabel: "Fixe :",
      emailLabel: "E-mail :",
      section2Title: "2. Assurances & Garantie Décennale",
      section2Body:
        "SAS SUBLIM'PEINTURE est détentrice de la carte professionnelle de la Chambre de Métiers et de l'Artisanat d'Annecy et dispose d'une assurance Responsabilité Civile Professionnelle (RC Pro) ainsi que d'une Garantie Décennale souscrites auprès d'ARÉAS DOMMAGES, couvrant ses activités de peinture bâtiment, ravalement de façade, imperméabilité et Isolation Thermique par l'Extérieur (I.T.E.) en Auvergne-Rhône-Alpes. Les attestations nominatives sont remises sur demande et jointes à chaque devis.",
      section3Title: "3. Propriété intellectuelle",
      section3Body:
        "L'ensemble des éléments présents sur ce site (textes, photographies de chantiers, identité graphique, logos, structure éditoriale) constitue la propriété exclusive de SAS SUBLIM'PEINTURE. Toute reproduction, représentation, modification ou diffusion, totale ou partielle, sans autorisation écrite préalable est strictement interdite conformément au Code de la propriété intellectuelle.",
      section4Title: "4. Protection des données personnelles (RGPD)",
      section4Body1:
        "Les informations transmises volontairement par l'utilisateur via l'assistant de devis express, par e-mail, par téléphone ou via WhatsApp (nom, coordonnées, description et localisation du chantier) sont traitées exclusivement par SAS SUBLIM'PEINTURE afin d'établir votre devis gratuit, planifier une visite technique et assurer le suivi commercial de votre projet. Ces données ne sont jamais vendues ni cédées à des tiers.",
      section4Body2Prefix:
        "Conformément au Règlement Général sur la Protection des Données (UE 2016/679) et à la loi « Informatique et Libertés », vous disposez d'un droit d'accès, de rectification, de limitation et de suppression de vos données en contactant",
      section5Title: "5. Hébergement & Sécurité",
      section5Body:
        "Ce site est hébergé sur une infrastructure cloud sécurisée (chiffrement HTTPS/TLS) respectant les exigences européennes de sécurité et de confidentialité. Aucun cookie publicitaire tiers n'est déposé lors de votre navigation.",
    },
    dock: {
      panelAria: "Contact rapide SUBLIM' PEINTURE",
      quickResponseTag: "Réponse rapide · Annecy & 74",
      closeAria: "Fermer le panneau de contact rapide",
      whatsappTitle: "WhatsApp Direct",
      whatsappSub: "Devis rapide & photos chantier",
      emailTitle: "E-mail Express",
      callTitle: "Appeler",
      onlineQuoteShortcut: "Devis en ligne en 4 étapes →",
      closeBtn: "Fermer",
      quickContactBtn: "Contact rapide",
      mobileNavAria: "Actions de contact rapide",
      mobileCall: "Appeler",
      mobileWhatsApp: "Devis WhatsApp",
      mobileEmail: "E-mail",
    },
  },

  en: {
    header: {
      skipToMain: "Skip to main content",
      tagline: "Annecy • Since 2008",
      backToTopAria: "SUBLIM' PEINTURE — Back to top",
      navAria: "Main navigation",
      mobileNavAria: "Mobile navigation",
      whatsappAria: "Contact SUBLIM' PEINTURE on WhatsApp",
      whatsappTitle: "Chat on WhatsApp",
      freeQuote: "Free Quote",
      freeQuoteExpress: "Express Free Quote",
      whatsappShort: "WhatsApp",
      openMenuAria: "Open navigation menu",
      closeMenuAria: "Close navigation menu",
      languageToggleAria: "Switch site language",
      switchToEn: "Switch language to English",
      switchToFr: "Switch language to French",
    },
    hero: {
      eyebrow: "MASTER PAINTERS & RENOVATION • ANNECY & HAUTE-SAVOIE",
      h1Before: "The excellence of ",
      h1Accent: "painting & renovation",
      h1After: " in Annecy since 2008.",
      subtitle:
        "Interior & exterior painting, facade restoration, exterior wall insulation (EWI), timber staining and hardwood parquet — New Builds & Renovations.",
      primaryCta: "Estimate My Project (Express Quote)",
      secondaryCta: "Contact on WhatsApp",
      directCallLabel: "Direct line:",
      metaBadges: [
        {
          label: "Free quote within 24h",
          sub: "On-site technical assessment",
        },
        {
          label: "10-year structural warranty",
          sub: "Liability cover & lasting finishes",
        },
        {
          label: "Argonay • Annecy",
          sub: "Haute-Savoie & Savoie",
        },
      ],
      imageTopBadge: "Since 2008 • Haute-Savoie",
      imageCaptionEyebrow: "Alpine craftsmanship",
      imageCaptionTitle: "Flawless walls, architectural facades & oak floors",
      placeholderSubtitle: "Architecture & Finishes",
      placeholderLocation: "Argonay • Lake Annecy Basin",
    },
    trustMetrics: {
      sectionAria: "Key figures and commitments of SUBLIM' PEINTURE",
      items: [
        {
          index: "01",
          headline: "Since 2008",
          sublabel: "18+ years of expertise",
        },
        {
          index: "02",
          headline: "10 to 19 Craftsmen",
          sublabel: "In-house skilled team",
        },
        {
          index: "03",
          headline: "Private, Commercial & Public",
          sublabel: "New Builds & Renovations",
        },
        {
          index: "04",
          headline: "Haute-Savoie • Savoie • Pays de Gex",
          sublabel: "Regional Alpine coverage",
        },
      ],
    },
    services: {
      eyebrow: "Our Services",
      heading: "Five mastered trades to elevate and protect your property.",
      subtitle:
        "From meticulous skim-coating to high-performance exterior thermal insulation, our permanent team of craftsmen serves both new builds and renovations across the Annecy region.",
      idealForLabel: "Ideal for:",
      whatsappBtn: "WhatsApp",
      emailBtn: "Email",
      configureQuoteBtn: "Configure in Quote",
    },
    beforeAfter: {
      eyebrow: "Transformation",
      heading: "Precision craftsmanship, before and after completion",
      subtitle:
        "Thorough surface preparation, razor-sharp edges, and weather-resistant architectural coatings: drag the handle to inspect the finished result.",
      sliderAria: "Before and after project comparison slider",
      beforeDefault: "Before",
      afterDefault: "After",
      valueTextBefore: "before",
      valueTextAfter: "after",
      cursorLabel: "Slider",
      rangeAria: "Adjust before and after comparison position",
      dragHint: "Drag slider to compare",
      locationCaption: "Résidence Jardin V — Haute-Savoie (74)",
      placeholderEyebrow: "Before / After",
      placeholderTitle: "Site transformation comparison",
      placeholderBody:
        "From complete substrate preparation to final architectural finish, our Haute-Savoie transformation comparisons are being prepared.",
    },
    gallery: {
      eyebrow: "Selected Works",
      heading: "Completed projects across Annecy & Haute-Savoie.",
      subtitle:
        "Explore a curated selection of real projects delivered for homeowners, architects, businesses, and residential developments. Select any photograph to view full screen.",
      tablistAria: "Filter completed projects by category",
      categoryLabels: {
        Tous: "All",
        Intérieur: "Interior",
        "Façade & Extérieur": "Facade & Exterior",
        Parquet: "Parquet Flooring",
        "I.T.E.": "Exterior Insulation (EWI)",
        "Lasure & Boiseries": "Wood Stain & Timber",
      },
      openProjectAriaPrefix: "Open project:",
      emptySyncTitle: "Project gallery synchronizing.",
      emptySyncBody:
        "Our completed project photography across Annecy and Haute-Savoie will appear here shortly.",
      emptyCategoryPrefix: "No projects currently listed under “",
      emptyCategorySuffix: "”.",
      emptyCategoryBody:
        "Browse all completed projects or request tailored references directly on WhatsApp.",
      showAllBtn: "View all projects",
      askReferencesBtn: "Request references on WhatsApp",
      lightboxPreviewPrefix: "Project preview:",
      closeLightboxAria: "Close full-screen gallery",
      prevProjectAria: "Previous project",
      nextProjectAria: "Next project",
      similarWhatsAppBtn: "Request a similar quote (WhatsApp)",
      onlineQuoteBtn: "Online Quote",
    },
    quoteWizard: {
      eyebrow: "Express Quote · Free & No Obligation",
      heading: "Estimate your project in under a minute",
      subtitle:
        "Outline your scope in 4 simple steps. Your structured brief is instantly ready to send via WhatsApp or email to our Annecy team.",
      asideEyebrow: "Direct Guidance",
      asideHeading: "One dedicated advisor from survey to handover",
      asideBody:
        "Founded in 2008 by Ferdi Nayki, SUBLIM' PEINTURE delivers exacting architectural finishes across the Annecy basin, Haute-Savoie, Savoie, and the Pays de Gex.",
      asideBullets: [
        "Complimentary on-site technical visit and exact measurements",
        "Itemized, transparent estimate delivered promptly",
        "10-Year Structural Warranty & Liability Cover (ARÉAS DOMMAGES)",
      ],
      asideCallLabel: "Call",
      progressAria: "Quote progress",
      stepOfPrefix: "Step",
      stepOfConnector: "of",
      summaryReadyEyebrow: "Summary Ready",
      summaryReadyHeading: "Your quote request is prepared",
      steps: [
        { number: 1, title: "Desired Services", short: "Services" },
        { number: 2, title: "Project Details", short: "Project" },
        { number: 3, title: "Location & Schedule", short: "Location" },
        { number: 4, title: "Contact & Send", short: "Send" },
      ],
      step1Prompt: "Select one or more services for your project:",
      selectedSingular: "service selected",
      selectedPlural: "services selected",
      preselectedPrefix: "Pre-selected service:",
      preselectedSuffix: "You may add additional services or continue.",
      profileLabel: "Client profile",
      profiles: {
        Particulier: {
          label: "Private Client",
          desc: "Apartment, villa, Alpine chalet, or holiday residence",
        },
        Entreprise: {
          label: "Business",
          desc: "Offices, retail boutiques, hospitality, or commercial spaces",
        },
        Collectivité: {
          label: "Public Sector",
          desc: "Condominiums, property managers, schools, or civic buildings",
        },
      },
      projectTypeLabel: "Project type",
      projectTypes: {
        Rénovation: {
          label: "Renovation",
          desc: "Restoration, interior refresh, or thermal performance upgrade",
        },
        "Construction neuve": {
          label: "New Build",
          desc: "Full painting, architectural coatings, and flooring for new structures",
        },
      },
      areaLabel: "Estimated area",
      areaHint: "Approximate area (walls, floors, or facade surface)",
      areaSliderAria: "Estimated area in square meters",
      areaMin: "10 m²",
      areaMid: "250 m²",
      areaMax: "500+ m²",
      zoneLabel: "Service area",
      zones: [
        {
          value: "Annecy & Agglomération",
          label: "Annecy & Lake Basin",
          desc: "Annecy, Argonay, Meythet, Poisy, Seynod, Annecy-le-Vieux",
        },
        {
          value: "Haute-Savoie (74)",
          label: "Haute-Savoie (74)",
          desc: "Annecy & Geneva border, Annemasse, Rumilly, Aravis",
        },
        {
          value: "Savoie (73)",
          label: "Savoie (73)",
          desc: "Aix-les-Bains, Chambéry, and Lac du Bourget area",
        },
        {
          value: "Pays de Gex (01)",
          label: "Pays de Gex (01)",
          desc: "Ferney-Voltaire, Gex, Divonne-les-Bains, Geneva border",
        },
      ],
      cityPostalLabel: "Postal Code / City",
      cityPostalPlaceholder: "e.g. 74000 Annecy, Argonay, Meythet...",
      timelineLabel: "Desired timeline",
      timelines: [
        {
          value: "Urgent (< 1 mois)",
          label: "Urgent (< 1 month)",
          desc: "Start desired as soon as possible",
        },
        {
          value: "Dans 1 à 3 mois",
          label: "Within 1 to 3 months",
          desc: "Ideal window to schedule and prepare your site smoothly",
        },
        {
          value: "Projet à planifier",
          label: "Planning ahead",
          desc: "Budgeting phase or schedule beyond 3 months",
        },
      ],
      summaryCardTitle: "Your Project Summary",
      editBtn: "Edit",
      summaryProfile: "Profile",
      summaryProject: "Project",
      summaryLocation: "Location",
      summaryTimeline: "Timeline",
      fullNameLabel: "Full Name",
      fullNamePlaceholder: "e.g. Claire Moreau",
      phoneLabel: "Phone Number",
      phonePlaceholder: "e.g. +33 6 12 34 56 78",
      emailLabel: "Email",
      optionalLabel: "(optional)",
      emailPlaceholder: "e.g. claire.moreau@example.com",
      notesLabel: "Project notes & specifications",
      notesPlaceholder:
        "e.g. number of rooms, current surface condition, ceiling height, facade access...",
      whatsappSubmitBtn: "Send my quote via WhatsApp",
      emailSubmitBtn: "Send my quote by Email",
      emailSubmittingBtn: "Sending...",
      privacyNote: "Your details are used solely to prepare your estimate.",
      directMailtoLink: "Open directly in my email app",
      prevBtn: "Previous",
      nextBtn: "Next step",
      step1FooterHint: "Step 1/4 · Multiple selections allowed",
      errors: {
        selectService:
          "Please select at least one service to continue your estimate.",
        selectServiceShort: "Please select at least one service.",
        selectLocation: "Please select your area or enter your town/city.",
        fullNameRequired: "Please enter your full name.",
        phoneRequired:
          "Please enter a valid phone number (e.g. +33 6 12 34 56 78).",
        emailInvalid: "Please check your email address format.",
        completeRequired:
          "Please complete the required contact fields before sending.",
        verifyFields: "Please verify the highlighted fields and try again.",
      },
      confirmation: {
        whatsappEyebrow: "WhatsApp Ready",
        whatsappTitle: "Your quote message is ready on WhatsApp",
        whatsappBodyPrefix:
          "If WhatsApp did not open automatically, click below to start chatting directly with",
        openWhatsAppBtn: "Open on WhatsApp",
        copySummaryBtn: "Copy summary",
        copyMessageBtn: "Copy message",
        copiedBtn: "Copied!",
        summaryCopiedBtn: "Summary copied!",
        emailSentEyebrow: "Request Delivered",
        emailSentTitlePrefix: "Your quote has been sent to",
        emailSentBodyThanks: "Thank you",
        emailSentBodyMiddle:
          "Our Argonay team has received your project brief and will reach out shortly at",
        emailMailtoEyebrow: "Pre-filled Email Ready",
        emailMailtoTitlePrefix: "Your email to",
        emailMailtoTitleSuffix: "is ready",
        emailMailtoBody:
          "Your email client should open with the complete project summary. You can also launch it below or copy the message in one click.",
        openMailClientBtn: "Open in my email app",
        crossEmailEyebrow: "Optional Copy",
        crossEmailPrompt: "Would you also like to keep a copy by email?",
        crossEmailBtn: "Also send a copy by Email",
        directEmailLink: "Direct email link",
        crossWhatsAppEyebrow: "Even Faster Response",
        crossWhatsAppPrompt:
          "Need an express reply or want to share photos of your property?",
        crossWhatsAppBtn: "Fast-track my request on WhatsApp",
        editInfoBtn: "Edit my details",
        newRequestBtn: "New request",
        subjectPrefix: "Subject:",
      },
    },
    about: {
      eyebrow: "About Us",
      headingBefore: "Artisanal craftsmanship rooted in the Annecy basin since ",
      headingAccent: "2008",
      headingAfter: ".",
      paragraph1Prefix: "Founded in ",
      paragraph1Middle: " by ",
      paragraph1Suffix:
        " in Argonay, in the heart of the Annecy basin, SUBLIM' PEINTURE has built an enduring reputation among discerning homeowners, architects, businesses, and public institutions across Haute-Savoie.",
      paragraph2Prefix: "Backed by a permanent team of ",
      paragraph2Highlight: "10 to 19 skilled painters and facade specialists",
      paragraph2Suffix:
        ", we pair meticulous substrate preparation with premium architectural coatings and utmost care for every space entrusted to us — across both new builds and renovations.",
      founderCaptionPrefix: "Founded in",
      founderCaptionBy: "by",
      yearsUnit: "Yrs",
      placeholderSince: "Since 2008",
      placeholderLocation: "Argonay • Annecy Basin",
      pillars: [
        {
          index: "01",
          title: "Pro-Grade Coatings",
          description:
            "Low-VOC (A+ rated) architectural acrylic paints and weather-resistant facade systems formulated for the Alpine climate.",
        },
        {
          index: "02",
          title: "Site Discipline",
          description:
            "Impeccable worksite protection for flooring, joinery, and furnishings, followed by a spotless handover upon completion.",
        },
        {
          index: "03",
          title: "Schedules & Single Contact",
          description:
            "Strict adherence to agreed timelines with a dedicated point of contact from the initial technical survey to final inspection.",
        },
        {
          index: "04",
          title: "10-Year Warranty & Cover",
          description:
            "Lasting craftsmanship backed by French Decennial Structural Warranty and Professional Liability insurance (ARÉAS DOMMAGES).",
        },
      ],
    },
    zone: {
      eyebrow: "Service Area",
      heading:
        "Based in Argonay, our craftsmen operate across the French Alps.",
      subtitle:
        "From our workshop and headquarters in the Dessus le Fier business park in Argonay, we travel free of charge for on-site measurements and estimates.",
      departmentsTitle: "Regions Covered",
      departments: [
        "Haute-Savoie (74)",
        "Savoie (73)",
        "Pays de Gex (01)",
      ],
      citiesTitle: "Key Towns & Basins",
      cityQuoteTitlePrefix: "Request a quote in",
      hqEyebrow: "Headquarters & Workshop",
      openMapsBtn: "Open in Google Maps",
      mapIframeTitle: "SUBLIM' PEINTURE location in Argonay near Annecy",
      mapAccessTag: "Direct A41 Access • North Annecy",
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      heading: "Clear answers before starting your project.",
      subtitle:
        "Free on-site estimates, architectural paint selection, 10-year structural warranty, and interior protection: everything you should know about working with us.",
      ctaTitle: "Have a specific question?",
      ctaBody:
        "Tell us about your property or chat directly with our team for prompt technical advice.",
      ctaQuoteBtn: "Configure my free quote",
      ctaWhatsAppBtn: "Ask a question on WhatsApp",
    },
    footer: {
      tagline: "Annecy • Since 2008",
      description:
        "Master interior & exterior painting, facade restoration, exterior wall insulation (EWI), timber staining, and hardwood parquet flooring in Argonay, Annecy, and Haute-Savoie.",
      backToTopAria: "SUBLIM' PEINTURE — Back to top",
      navHeading: "Navigation",
      servicesHeading: "Our Services",
      contactHeading: "Direct Contact",
      whatsappDirect: "Direct WhatsApp",
      copyright: "© 2008–2026 SUBLIM' PEINTURE — All rights reserved",
      legalNoticeBtn: "Legal Notice",
      footerNav: [
        { label: "Services", href: "#prestations" },
        { label: "Before / After", href: "#avant-apres" },
        { label: "Projects", href: "#realisations" },
        { label: "Express Quote", href: "#devis" },
        { label: "About", href: "#a-propos" },
        { label: "Service Area", href: "#zone-intervention" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    legalModal: {
      eyebrow: "French LCEN & GDPR Compliance",
      title: "Legal Notice",
      closeAria: "Close legal notice",
      closeBtn: "Close",
      section1Title: "1. Website Publisher",
      companyNameLabel: "Legal Entity",
      legalFormValue: "French Simplified Joint-Stock Company (SAS) — Share Capital €1,000",
      founderLabel: "Founder & Managing Director",
      hqLabel: "Registered Office",
      registrationLabel: "Company Registration",
      registryActivityLabel: "Trade Register & Activity",
      vatLabel: "EU VAT Number",
      directContactLabel: "Direct Contact",
      phoneLabel: "Mobile:",
      landlineLabel: "Office:",
      emailLabel: "Email:",
      section2Title: "2. Insurance & Decennial Structural Warranty",
      section2Body:
        "SAS SUBLIM'PEINTURE holds the official trade qualification card from the Chambre de Métiers et de l'Artisanat d'Annecy and carries both Professional Liability insurance (RC Pro) and French 10-Year Structural Warranty (Garantie Décennale) underwritten by ARÉAS DOMMAGES, covering building painting, facade restoration, waterproofing systems, and Exterior Thermal Insulation (I.T.E. / EWI) across Auvergne-Rhône-Alpes. Official insurance certificates are supplied upon request and included with every approved quote.",
      section3Title: "3. Intellectual Property",
      section3Body:
        "All content published on this website (copy, project photographs, visual identity, brand marks, and editorial structure) is the exclusive property of SAS SUBLIM'PEINTURE. Any full or partial reproduction, adaptation, or distribution without prior written consent is strictly prohibited under the French Intellectual Property Code.",
      section4Title: "4. Personal Data Protection (GDPR)",
      section4Body1:
        "Information voluntarily provided via the Express Quote wizard, email, phone, or WhatsApp (name, contact details, project scope, and location) is processed exclusively by SAS SUBLIM'PEINTURE to prepare your free quote, schedule a site survey, and follow up on your project. Personal data is never sold or disclosed to third parties.",
      section4Body2Prefix:
        "Under the EU General Data Protection Regulation (GDPR 2016/679) and the French Data Protection Act, you have the right to access, rectify, restrict, or erase your personal data by emailing",
      section5Title: "5. Hosting & Security",
      section5Body:
        "This website is hosted on secure HTTPS/TLS cloud infrastructure meeting European security and privacy standards. No third-party advertising cookies are placed during your visit.",
    },
    dock: {
      panelAria: "Quick Contact SUBLIM' PEINTURE",
      quickResponseTag: "Fast response · Annecy & 74",
      closeAria: "Close quick contact panel",
      whatsappTitle: "WhatsApp Direct",
      whatsappSub: "Express quote & site photos",
      emailTitle: "Express Email",
      callTitle: "Call",
      onlineQuoteShortcut: "4-step online quote →",
      closeBtn: "Close",
      quickContactBtn: "Quick Contact",
      mobileNavAria: "Quick contact actions",
      mobileCall: "Call",
      mobileWhatsApp: "WhatsApp Quote",
      mobileEmail: "Email",
    },
  },
};

export function getTranslations(locale: Locale): SiteTranslations {
  return TRANSLATIONS[locale] ?? TRANSLATIONS.fr;
}

export interface BilingualOption {
  value: string;
  ar: string;
  fr: string;
}

export const DOCTOR_SPECIALTIES: BilingualOption[] = [
  { value: 'general_medicine', ar: 'طب عام', fr: 'Médecine générale' },
  { value: 'dentistry', ar: 'طب وجراحة الأسنان', fr: 'Chirurgie dentaire' },
  { value: 'pediatrics', ar: 'طب الأطفال', fr: 'Pédiatrie' },
  { value: 'gynecology', ar: 'أمراض النساء والتوليد', fr: 'Gynécologie-obstétrique' },
  { value: 'cardiology', ar: 'أمراض القلب والأوعية', fr: 'Cardiologie' },
  { value: 'ophthalmology', ar: 'طب وجراحة العيون', fr: 'Ophtalmologie' },
  { value: 'dermatology', ar: 'الأمراض الجلدية', fr: 'Dermatologie' },
  { value: 'ent', ar: 'الأنف والأذن والحنجرة', fr: 'ORL' },
  { value: 'orthopedics', ar: 'جراحة العظام والمفاصل', fr: 'Orthopédie-traumatologie' },
  { value: 'internal_medicine', ar: 'الطب الباطني', fr: 'Médecine interne' },
  { value: 'radiology', ar: 'الأشعة والتصوير الطبي', fr: 'Radiologie et imagerie' },
  { value: 'laboratory', ar: 'مخبر تحاليل طبية', fr: 'Laboratoire d’analyses médicales' },
  { value: 'other', ar: 'تخصص آخر', fr: 'Autre spécialité' },
];

export const APPOINTMENT_ORG_OPTIONS: BilingualOption[] = [
  { value: 'walk_in_only', ar: 'بالحضور المباشر فقط (دون موعد مسبق)', fr: 'Sans rendez-vous uniquement (ordre d’arrivée)' },
  { value: 'phone_schedule', ar: 'حجز هاتفي مسبق مع السكرتارية', fr: 'Prise de rendez-vous par téléphone' },
  { value: 'mixed_hybrid', ar: 'نظام مختلط (مواعيد مسبقة وحضور مباشر)', fr: 'Système mixte (rendez-vous et sans rendez-vous)' },
  { value: 'whatsapp_social', ar: 'عبر رسائل واتساب أو الشبكات الاجتماعية', fr: 'Par WhatsApp ou réseaux sociaux' },
  { value: 'digital_system', ar: 'برنامج أو منصة رقمية متخصصة', fr: 'Logiciel ou plateforme numérique spécialisée' },
];

export const CURRENT_TOOLS_OPTIONS: BilingualOption[] = [
  { value: 'paper_notebook', ar: 'سجل ورقي', fr: 'Registre / cahier papier' },
  { value: 'phone_calls', ar: 'مكالمات هاتفية', fr: 'Appels téléphoniques' },
  { value: 'whatsapp_messenger', ar: 'واتساب / مسنجر', fr: 'WhatsApp / Messenger' },
  { value: 'excel_sheets', ar: 'جداول إكسل أو جداول عامة', fr: 'Excel ou tableurs' },
  { value: 'clinic_software', ar: 'برنامج لإدارة العيادة', fr: 'Logiciel de gestion de cabinet' },
  { value: 'no_structured_tool', ar: 'لا توجد أداة محددة', fr: 'Aucun outil structuré' },
];

export const DOCTOR_DIFFICULTIES_OPTIONS: BilingualOption[] = [
  { value: 'missed_appointments', ar: 'غياب المرضى عن مواعيدهم دون إشعار', fr: 'Rendez-vous manqués sans préavis' },
  { value: 'phone_overload', ar: 'ضغط المكالمات الهاتفية المتكررة', fr: 'Surcharge d’appels téléphoniques' },
  { value: 'waiting_room_crowding', ar: 'اكتظاظ قاعة الانتظار', fr: 'Encombrement de la salle d’attente' },
  { value: 'schedule_disruptions', ar: 'تأخر الحصص وصعوبة ضبط الجدول الزمني', fr: 'Retards et imprévus dans le planning' },
  { value: 'paper_records', ar: 'صعوبة متابعة وتنظيم السجلات الورقية', fr: 'Difficulté d’archivage des dossiers papier' },
  { value: 'multi_doctor_coord', ar: 'تنسيق الجداول بين عدة أطباء في العيادة', fr: 'Coordination multi-médecins' },
  { value: 'walkin_conflict', ar: 'الموازنة بين الحالات المستعجلة والمواعيد المسبقة', fr: 'Équilibre entre urgences et rendez-vous' },
];

export const MISSED_FREQ_OPTIONS: BilingualOption[] = [
  { value: 'rarely', ar: 'نادراً (أقل من 10%)', fr: 'Rarement (moins de 10 %)' },
  { value: 'sometimes', ar: 'أحياناً (10% - 25%)', fr: 'Parfois (10 % à 25 %)' },
  { value: 'frequently', ar: 'بشكل متكرر (25% - 40%)', fr: 'Fréquemment (25 % à 40 %)' },
  { value: 'very_frequently', ar: 'بشكل يومي ومؤثر جداً (أكثر من 40%)', fr: 'Très fréquemment (plus de 40 %)' },
  { value: 'not_tracked', ar: 'لا يتم تتبع ذلك حالياً', fr: 'Non suivi actuellement' },
];

export const WALKIN_POLICY_OPTIONS: BilingualOption[] = [
  { value: 'always', ar: 'نعم، نستقبل دائماً دون موعد', fr: 'Oui, toujours sans rendez-vous' },
  { value: 'emergencies_only', ar: 'نعم، للحالات المستعجلة فقط', fr: 'Oui, uniquement pour les urgences' },
  { value: 'limited_slots', ar: 'نعم، ضمن عدد محدود يومياً', fr: 'Oui, dans un quota quotidien limité' },
  { value: 'no', ar: 'لا، بالموعد المسبق فقط', fr: 'Non, sur rendez-vous uniquement' },
];

export const DASHBOARD_TOOLS_OPTIONS: BilingualOption[] = [
  { value: 'daily_calendar', ar: 'جدول المواعيد اليومي والأسبوعي', fr: 'Agenda quotidien et hebdomadaire' },
  { value: 'live_queue_screen', ar: 'لوحة متابعة قائمة الانتظار المباشرة', fr: 'Tableau de file d’attente en temps réel' },
  { value: 'patient_reminders', ar: 'تذكير آلي للمرضى لتقليل الغياب', fr: 'Rappels automatisés aux patients' },
  { value: 'noshow_analytics', ar: 'إحصائيات الحضور ونسب الغياب', fr: 'Indicateurs de présence et d’absence' },
  { value: 'multi_doctor_admin', ar: 'إدارة عدة أطباء وغرف استشارة', fr: 'Gestion multi-médecins et salles' },
  { value: 'compliant_emr', ar: 'ملفات مرضى رقمية مؤمنة وقانونية', fr: 'Dossiers médicaux numériques sécurisés' },
  { value: 'secretary_workspace', ar: 'واجهة مخصصة لعمل السكرتارية', fr: 'Interface dédiée au secrétariat' },
];

export const PATIENT_FIND_DOCTOR_OPTIONS: BilingualOption[] = [
  { value: 'word_of_mouth', ar: 'توصيات العائلة أو المعارف', fr: 'Recommandations (famille, proches)' },
  { value: 'google_maps', ar: 'البحث عبر خرائط غوغل', fr: 'Recherche via Google Maps' },
  { value: 'social_media', ar: 'مجموعات وصفحات التواصل الاجتماعي', fr: 'Groupes et réseaux sociaux' },
  { value: 'nearby_walk', ar: 'العيادات القريبة في الحي أو المدينة', fr: 'Cabinets de proximité dans le quartier' },
  { value: 'pharmacist_referral', ar: 'توجيه من الصيدلي أو طبيب آخر', fr: 'Orientation d’un pharmacien ou médecin' },
  { value: 'online_directory', ar: 'دليل طبي إلكتروني', fr: 'Annuaire médical en ligne' },
];

export const PATIENT_BOOKING_METHOD_OPTIONS: BilingualOption[] = [
  { value: 'go_in_person', ar: 'التوجه مباشرة إلى العيادة وأخذ رقم', fr: 'Se déplacer sur place pour prendre un numéro' },
  { value: 'phone_call', ar: 'الاتصال الهاتفي بالسكرتارية', fr: 'Appeler le secrétariat par téléphone' },
  { value: 'whatsapp_message', ar: 'إرسال رسالة عبر واتساب أو فيسبوك', fr: 'Envoyer un message WhatsApp / Facebook' },
  { value: 'relative_registers', ar: 'إرسال أحد الأقارب للتسجيل باكراً', fr: 'Envoyer un proche s’inscrire tôt' },
  { value: 'digital_booking', ar: 'الحجز عبر تطبيق أو موقع إلكتروني', fr: 'Réserver via une application ou un site web' },
];

export const PATIENT_WAITING_DIFFICULTIES: BilingualOption[] = [
  { value: 'long_unpredictable_wait', ar: 'انتظار طويل وغير متوقع المدة', fr: 'Attente longue et imprévisible' },
  { value: 'no_queue_visibility', ar: 'عدم معرفة ترتيبي في القائمة', fr: 'Absence de visibilité sur son tour' },
  { value: 'crowded_room', ar: 'اكتظاظ قاعة الانتظار وصعوبة الجلوس', fr: 'Salle d’attente saturée' },
  { value: 'lost_work_time', ar: 'ضياع نصف يوم أو ساعات عمل كاملة', fr: 'Perte d’heures de travail ou d’étude' },
  { value: 'travel_for_nothing', ar: 'التنقل للعيادة ثم اكتشاف امتلاء القائمة', fr: 'Se déplacer pour constater que la liste est complète' },
  { value: 'no_major_difficulty', ar: 'لا أواجه صعوبات كبيرة حالياً', fr: 'Aucune difficulté majeure' },
];

export const CANCELLATION_ISSUES_OPTIONS: BilingualOption[] = [
  { value: 'often', ar: 'كثيراً ما تحدث دون إشعار مسبق', fr: 'Souvent, sans préavis' },
  { value: 'sometimes', ar: 'أحياناً أتفاجأ بتأجيل أو غياب', fr: 'Parfois, retard ou report imprévu' },
  { value: 'rarely', ar: 'نادراً ما يحدث ذلك', fr: 'Rarement' },
  { value: 'not_applicable', ar: 'عادةً أذهب دون موعد مسبق', fr: 'Je consulte généralement sans rendez-vous' },
];

export const APPOINTMENT_PREFERENCE_OPTIONS: BilingualOption[] = [
  { value: 'scheduled_slot', ar: 'موعد مسبق بوقت محدد', fr: 'Un rendez-vous fixé à l’avance' },
  { value: 'remote_queue', ar: 'قائمة انتظار رقمية أتسجل فيها عن بُعد', fr: 'Une file d’attente à distance' },
  { value: 'walk_in', ar: 'الحضور المباشر التقليدي', fr: 'Le passage sans rendez-vous classique' },
  { value: 'depends_on_urgency', ar: 'حسب نوع الحالة ومدى الاستعجال', fr: 'Selon la nature et l’urgence du besoin' },
];

export const DIGITAL_USAGE_OPTIONS: BilingualOption[] = [
  { value: 'never_tried', ar: 'لم أستخدم أي منصة من قبل', fr: 'Jamais utilisé de plateforme' },
  { value: 'tried_once', ar: 'جربتها مرة أو مرتين فقط', fr: 'Essayé une ou deux fois' },
  { value: 'occasionally', ar: 'أستخدمها أحياناً عند توفرها', fr: 'Utilisé occasionnellement si disponible' },
  { value: 'regularly', ar: 'أستخدمها بانتظام عند وجودها', fr: 'Utilisé régulièrement' },
];

export const PATIENT_IMPROVEMENTS_OPTIONS: BilingualOption[] = [
  { value: 'verified_hours', ar: 'معرفة التخصصات وأوقات العمل الدقيقة', fr: 'Connaître les spécialités et horaires vérifiés' },
  { value: 'online_booking', ar: 'حجز الموعد بسهولة من الهاتف', fr: 'Réserver facilement depuis son téléphone' },
  { value: 'live_queue_position', ar: 'متابعة الترتيب ووقت الانتظار عن بُعد', fr: 'Suivre son tour et le temps d’attente à distance' },
  { value: 'delay_alerts', ar: 'تنبيهات فورية في حال التأخير أو الإلغاء', fr: 'Alertes immédiates en cas de retard ou d’annulation' },
  { value: 'location_search', ar: 'البحث عن الأطباء حسب البلدية والتخصص', fr: 'Rechercher par commune et spécialité' },
  { value: 'future_documents', ar: 'الاطلاع المستقبلي الآمن على الوثائق الطبية المتاحة', fr: 'Accès futur sécurisé aux documents médicaux disponibles' },
];

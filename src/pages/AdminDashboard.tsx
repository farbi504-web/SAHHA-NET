import { useEffect, useState, useCallback } from 'react';
import {
  Stethoscope,
  UserRound,
  MailCheck,
  MessageSquare,
  LogOut,
  RefreshCw,
  ShieldAlert,
  Download,
  BarChart3,
  Search,
  Phone,
  MessageCircle,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLang, t } from '../lib/i18n';
import * as O from '../lib/surveyOptions';
import { Bars, Trend, Records, type Field } from '../components/AdminWidgets';

interface DoctorRow {
  id: number;
  wilaya: string;
  municipality: string;
  specialty: string;
  practice_type: string;
  appointment_org: string;
  current_tools?: string[];
  important_dashboard_tools?: string[];
  difficulties: string[];
  missed_appointments_freq: string;
  accepts_walkins: string;
  queue_mgmt_interest: number;
  remote_queue_interest: number;
  pilot_willingness: string;
  suggestions: string | null;
  created_at: string;
}

interface PatientRow {
  id: number;
  wilaya: string;
  municipality: string;
  find_doctor_method?: string[];
  cancellation_issues?: string;
  digital_platform_usage?: string;
  booking_method: string;
  waiting_difficulties: string[];
  appointment_preference: string;
  remote_queue_interest: number;
  verified_profile_interest: number;
  desired_improvements: string[];
  suggestions: string | null;
  created_at: string;
}

interface PilotRow {
  id: number;
  role: string;
  full_name: string | null;
  clinic_name: string | null;
  wilaya: string;
  contact_info: string | null;
  consent_communication: boolean;
  created_at: string;
}

interface ContactRow {
  id: number;
  inquiry_type: string;
  sender_name: string;
  organization: string | null;
  reply_contact: string;
  subject: string;
  message: string;
  created_at: string;
}

interface AdminPayload {
  role: string;
  userEmail: string;
  doctorResponses: DoctorRow[];
  patientResponses: PatientRow[];
  pilotRegistrations: PilotRow[];
  contactInquiries: ContactRow[];
}

type TabKey = 'overview' | 'doctors' | 'patients' | 'pilot' | 'contacts';

export default function AdminDashboard() {
  const { session, signOut } = useAuth();
  const { lang } = useLang();

  const [tab, setTab] = useState<TabKey>('overview');
  const [data, setData] = useState<AdminPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [forbidden, setForbidden] = useState(false);
  const [query, setQuery] = useState('');
  const [town, setTown] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [days, setDays] = useState(0);
  const [status, setStatus] = useState<Record<string, string>>(() => {
    try {
      return JSON.parse(localStorage.getItem('sahha_pilot_status') || '{}');
    } catch {
      return {};
    }
  });
  const saveStatus = (id: number, value: string) => {
    const next = { ...status, [id]: value };
    setStatus(next);
    try {
      localStorage.setItem('sahha_pilot_status', JSON.stringify(next));
    } catch {
      // storage unavailable: keep it for this visit only
    }
  };

  const loadData = useCallback(async () => {
    if (!session?.access_token) return;
    setLoading(true);
    setError('');
    setForbidden(false);
    try {
      const res = await fetch('/api/admin-data', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (res.status === 403) {
        setForbidden(true);
        return;
      }
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to load data');
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load dashboard');
    } finally {
      setLoading(false);
    }
  }, [session?.access_token]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const exportCsv = (rows: object[], filename: string) => {
    if (!rows.length) return;
    const keys = Object.keys(rows[0]);
    const csv = [
      keys.join(','),
      ...rows.map((r) =>
        keys
          .map((k) => {
            const val = (r as Record<string, unknown>)[k];
            const raw = Array.isArray(val) ? val.join(' | ') : String(val ?? '');
            const str = /^[=+@\-\t\r]/.test(raw) ? `'${raw}` : raw;
            return `"${str.replace(/"/g, '""')}"`;
          })
          .join(',')
      ),
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#D5E2E2] border-t-[#102F38] animate-spin" />
      </div>
    );
  }

  if (forbidden) {
    return (
      <div className="py-20 px-4 max-w-lg mx-auto text-center space-y-4">
        <span className="w-14 h-14 rounded-2xl bg-red-50 text-red-700 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-7 h-7" />
        </span>
        <h1 className="text-xl font-bold text-[#102F38]">
          {t(lang, 'غير مصرح بالوصول', 'Accès non autorisé')}
        </h1>
        <p className="text-sm text-[#48636B] leading-relaxed">
          {t(
            lang,
            'هذا الحساب لا يملك صلاحية إدارة البحث (admin أو researcher). يرجى تسجيل الدخول بحساب مخول.',
            'Ce compte ne dispose pas du rôle requis (admin ou researcher) pour consulter les données.'
          )}
        </p>
        <button
          type="button"
          onClick={signOut}
          className="px-5 py-2.5 rounded-xl bg-[#102F38] text-white text-sm font-medium"
        >
          {t(lang, 'تسجيل الخروج', 'Se déconnecter')}
        </button>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="py-20 px-4 max-w-lg mx-auto text-center space-y-4">
        <p className="text-sm text-red-700">{error || 'Unable to load dashboard data.'}</p>
        <button
          type="button"
          onClick={loadData}
          className="px-5 py-2.5 rounded-xl bg-[#102F38] text-white text-sm font-medium"
        >
          {t(lang, 'إعادة المحاولة', 'Réessayer')}
        </button>
      </div>
    );
  }

  const avg = (arr: number[]) =>
    arr.length ? (arr.reduce((x, y) => x + y, 0) / arr.length).toFixed(1) : '—';

  const label = (options: O.BilingualOption[], val?: string) => {
    const found = options.find((o) => o.value === val);
    return found ? t(lang, found.ar, found.fr) : val || '—';
  };
  const labels = (options: O.BilingualOption[], vals?: string[]) =>
    vals?.length ? vals.map((v) => label(options, v)).join('، ') : '—';
  const tally = (values: (string | undefined)[], options?: O.BilingualOption[]) => {
    const map: Record<string, number> = {};
    values.forEach((v) => {
      if (v) map[v] = (map[v] || 0) + 1;
    });
    return Object.entries(map)
      .sort((x, y) => y[1] - x[1])
      .map(([k, n]) => [options ? label(options, k) : k, n] as [string, number]);
  };

  const since = days ? Date.now() - days * 86400000 : 0;
  const q = query.trim().toLowerCase();
  const keep = (row: object) => {
    const r = row as { created_at: string; municipality?: string; specialty?: string };
    if (since && new Date(r.created_at).getTime() < since) return false;
    if (town && r.municipality !== undefined && r.municipality !== town) return false;
    if (specialty && r.specialty !== undefined && r.specialty !== specialty) return false;
    return !q || Object.values(r).join(' ').toLowerCase().includes(q);
  };
  const doctors = data.doctorResponses.filter(keep);
  const patients = data.patientResponses.filter(keep);
  const pilots = data.pilotRegistrations.filter(keep);
  const contacts = data.contactInquiries.filter(keep);
  const towns = [
    ...new Set([...data.doctorResponses, ...data.patientResponses].map((r) => r.municipality)),
  ].sort();

  const doctorFields = (d: DoctorRow): Field[] => [
    [t(lang, 'الاختصاص', 'Spécialité'), label(O.DOCTOR_SPECIALTIES, d.specialty)],
    [t(lang, 'نمط الممارسة', 'Exercice'), d.practice_type === 'clinic' ? t(lang, 'عيادة متعددة', 'Clinique') : t(lang, 'طبيب خاص', 'Cabinet')],
    [t(lang, 'تنظيم المواعيد', 'Rendez-vous'), label(O.APPOINTMENT_ORG_OPTIONS, d.appointment_org)],
    [t(lang, 'الأدوات الحالية', 'Outils actuels'), labels(O.CURRENT_TOOLS_OPTIONS, d.current_tools)],
    [t(lang, 'الصعوبات', 'Difficultés'), labels(O.DOCTOR_DIFFICULTIES_OPTIONS, d.difficulties)],
    [t(lang, 'غياب المرضى', 'Absences'), label(O.MISSED_FREQ_OPTIONS, d.missed_appointments_freq)],
    [t(lang, 'بلا موعد', 'Sans rendez-vous'), label(O.WALKIN_POLICY_OPTIONS, d.accepts_walkins)],
    [t(lang, 'أدوات مهمة', 'Outils souhaités'), labels(O.DASHBOARD_TOOLS_OPTIONS, d.important_dashboard_tools)],
    [t(lang, 'الاهتمام: الطابور / عن بعد', 'Intérêt file / distance'), `${d.queue_mgmt_interest}/5 • ${d.remote_queue_interest}/5`],
    [t(lang, 'التجربة', 'Pilote'), { yes: t(lang, 'نعم', 'Oui'), maybe: t(lang, 'ممكن', 'Peut-être'), no: t(lang, 'لا', 'Non') }[d.pilot_willingness] || d.pilot_willingness],
    [t(lang, 'اقتراحات', 'Suggestions'), d.suggestions || '—'],
  ];
  const patientFields = (p: PatientRow): Field[] => [
    [t(lang, 'كيف يجد الطبيب', 'Recherche médecin'), labels(O.PATIENT_FIND_DOCTOR_OPTIONS, p.find_doctor_method)],
    [t(lang, 'طريقة الحجز', 'Réservation'), label(O.PATIENT_BOOKING_METHOD_OPTIONS, p.booking_method)],
    [t(lang, 'صعوبات الانتظار', 'Attente'), labels(O.PATIENT_WAITING_DIFFICULTIES, p.waiting_difficulties)],
    [t(lang, 'الإلغاء والتأخر', 'Annulations'), label(O.CANCELLATION_ISSUES_OPTIONS, p.cancellation_issues)],
    [t(lang, 'يفضل', 'Préférence'), label(O.APPOINTMENT_PREFERENCE_OPTIONS, p.appointment_preference)],
    [t(lang, 'استعمال المنصات', 'Usage numérique'), label(O.DIGITAL_USAGE_OPTIONS, p.digital_platform_usage)],
    [t(lang, 'يحتاج', 'Attentes'), labels(O.PATIENT_IMPROVEMENTS_OPTIONS, p.desired_improvements)],
    [t(lang, 'الاهتمام: الدور / الملفات', 'Intérêt file / profils'), `${p.remote_queue_interest}/5 • ${p.verified_profile_interest}/5`],
    [t(lang, 'اقتراحات', 'Suggestions'), p.suggestions || '—'],
  ];

  const willing = doctors.filter((d) => d.pilot_willingness === 'yes').length;
  const suggestions = [...doctors, ...patients].filter((r) => r.suggestions?.trim());
  const select = 'rounded-xl border border-[#D5E2E2] bg-white px-3 py-2.5 text-sm text-[#102F38] min-w-0';

  return (
    <div className="py-6 sm:py-12 bg-[#EAF2F2]/35 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#102F38]">
              {t(lang, 'لوحة متابعة الاستبيان', 'Suivi de l’enquête')}
            </h1>
            <p className="text-xs text-[#657F87] mt-1">{data.userEmail} • {data.role}</p>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={loadData} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#D5E2E2] bg-white text-sm font-medium text-[#102F38]">
              <RefreshCw className="w-4 h-4" /> {t(lang, 'تحديث', 'Actualiser')}
            </button>
            <button type="button" onClick={signOut} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#102F38] text-white text-sm font-medium">
              <LogOut className="w-4 h-4 text-[#75D8C8]" /> {t(lang, 'خروج', 'Déconnexion')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <label className="col-span-2 sm:col-span-1 relative">
            <Search className="w-4 h-4 absolute top-3 start-3 text-[#657F87]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t(lang, 'بحث...', 'Rechercher...')} className={`${select} w-full ps-9`} />
          </label>
          <select value={town} onChange={(e) => setTown(e.target.value)} className={select} aria-label="commune">
            <option value="">{t(lang, 'كل البلديات', 'Toutes les communes')}</option>
            {towns.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
          <select value={specialty} onChange={(e) => setSpecialty(e.target.value)} className={select} aria-label="specialty">
            <option value="">{t(lang, 'كل الاختصاصات', 'Toutes les spécialités')}</option>
            {O.DOCTOR_SPECIALTIES.map((sp) => <option key={sp.value} value={sp.value}>{t(lang, sp.ar, sp.fr)}</option>)}
          </select>
          <select value={days} onChange={(e) => setDays(Number(e.target.value))} className={`${select} col-span-2 sm:col-span-1`} aria-label="period">
            <option value={0}>{t(lang, 'كل الوقت', 'Toute la période')}</option>
            <option value={1}>{t(lang, 'آخر 24 ساعة', '24 dernières heures')}</option>
            <option value={7}>{t(lang, 'آخر 7 أيام', '7 derniers jours')}</option>
            <option value={30}>{t(lang, 'آخر 30 يوم', '30 derniers jours')}</option>
          </select>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { icon: Stethoscope, name: t(lang, 'ردود الأطباء', 'Médecins'), value: doctors.length, note: `${t(lang, 'مستعدين للتجربة', 'Prêts au pilote')}: ${willing}` },
            { icon: UserRound, name: t(lang, 'ردود المرضى', 'Patients'), value: patients.length, note: `${t(lang, 'الاهتمام بمتابعة الدور', 'Intérêt suivi')}: ${avg(patients.map((p) => p.remote_queue_interest))}/5` },
            { icon: MailCheck, name: t(lang, 'مسجلين في التجربة', 'Inscrits pilote'), value: pilots.length, note: `${t(lang, 'أطباء', 'Médecins')}: ${pilots.filter((p) => p.role === 'doctor').length}` },
            { icon: MessageSquare, name: t(lang, 'الرسائل', 'Messages'), value: contacts.length, note: `${t(lang, 'اقتراحات', 'Suggestions')}: ${suggestions.length}` },
          ].map((kpi) => (
            <div key={kpi.name} className="rounded-2xl border border-[#D5E2E2] bg-white p-4">
              <kpi.icon className="w-5 h-5 text-[#3FB3A1] mb-2" />
              <p className="text-3xl font-bold text-[#102F38] font-latin-display">{kpi.value}</p>
              <p className="text-sm font-medium text-[#102F38]">{kpi.name}</p>
              <p className="text-xs text-[#657F87] mt-1">{kpi.note}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {([
            { key: 'overview', name: t(lang, 'الملخص', 'Synthèse'), icon: BarChart3 },
            { key: 'doctors', name: t(lang, 'الأطباء', 'Médecins'), icon: Stethoscope },
            { key: 'patients', name: t(lang, 'المرضى', 'Patients'), icon: UserRound },
            { key: 'pilot', name: t(lang, 'التجربة', 'Pilote'), icon: MailCheck },
            { key: 'contacts', name: t(lang, 'الرسائل', 'Messages'), icon: MessageSquare },
          ] as const).map((tb) => (
            <button key={tb.key} type="button" onClick={() => setTab(tb.key)} className={`shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium ${tab === tb.key ? 'bg-[#102F38] text-white' : 'bg-white border border-[#D5E2E2] text-[#48636B]'}`}>
              <tb.icon className="w-4 h-4" /> {tb.name}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="lg:col-span-2">
              <Trend title={t(lang, 'الردود في آخر 14 يوم', 'Réponses sur 14 jours')} doctors={doctors.map((d) => d.created_at)} patients={patients.map((p) => p.created_at)} doctorName={t(lang, 'أطباء', 'Médecins')} patientName={t(lang, 'مرضى', 'Patients')} />
            </div>
            <Bars title={t(lang, 'واش يقلق المرضى', 'Difficultés des patients')} total={patients.length} data={tally(patients.flatMap((p) => p.waiting_difficulties || []), O.PATIENT_WAITING_DIFFICULTIES)} />
            <Bars title={t(lang, 'واش يقلق الأطباء', 'Difficultés des médecins')} total={doctors.length} data={tally(doctors.flatMap((d) => d.difficulties || []), O.DOCTOR_DIFFICULTIES_OPTIONS)} />
            <Bars title={t(lang, 'واش حابين المرضى', 'Attentes des patients')} total={patients.length} data={tally(patients.flatMap((p) => p.desired_improvements || []), O.PATIENT_IMPROVEMENTS_OPTIONS)} />
            <Bars title={t(lang, 'أدوات يحتاجها الأطباء', 'Outils souhaités')} total={doctors.length} data={tally(doctors.flatMap((d) => d.important_dashboard_tools || []), O.DASHBOARD_TOOLS_OPTIONS)} />
            <Bars title={t(lang, 'الردود حسب البلدية', 'Par commune')} total={doctors.length + patients.length} data={tally([...doctors, ...patients].map((r) => r.municipality))} />
            <Bars title={t(lang, 'الأطباء حسب الاختصاص', 'Par spécialité')} total={doctors.length} data={tally(doctors.map((d) => d.specialty), O.DOCTOR_SPECIALTIES)} />
            <Bars title={t(lang, 'كيفاش يحجزو دروك', 'Réservation actuelle')} total={patients.length} data={tally(patients.map((p) => p.booking_method), O.PATIENT_BOOKING_METHOD_OPTIONS)} />
            <div className="rounded-2xl border border-[#D5E2E2] bg-white p-5 space-y-3">
              <h2 className="text-base font-semibold text-[#102F38]">{t(lang, 'آخر الاقتراحات', 'Dernières suggestions')}</h2>
              {suggestions.length === 0 && <p className="text-sm text-[#657F87]">{t(lang, 'لا يوجد', 'Aucune')}</p>}
              {[...suggestions].sort((x, y) => y.created_at.localeCompare(x.created_at)).slice(0, 5).map((r) => (
                <p key={`${r.created_at}-${r.id}`} className="text-sm text-[#48636B] bg-[#EAF2F2]/50 rounded-xl p-3 break-words">{r.suggestions}</p>
              ))}
            </div>
          </div>
        )}

        {(tab === 'doctors' || tab === 'patients') && (
          <Records
            exportLabel={t(lang, 'تنزيل CSV', 'Exporter CSV')}
            emptyLabel={t(lang, 'لا توجد نتائج', 'Aucun résultat')}
            onExport={() => exportCsv(tab === 'doctors' ? doctors : patients, `sahha-net-${tab}.csv`)}
            items={
              tab === 'doctors'
                ? doctors.map((d) => ({ id: d.id, title: label(O.DOCTOR_SPECIALTIES, d.specialty), sub: `${d.municipality} • ${new Date(d.created_at).toLocaleDateString('fr-FR')}`, fields: doctorFields(d) }))
                : patients.map((p) => ({ id: p.id, title: p.municipality, sub: new Date(p.created_at).toLocaleDateString('fr-FR'), fields: patientFields(p) }))
            }
          />
        )}

        {tab === 'pilot' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-[#657F87]">{t(lang, 'حالة المتابعة محفوظة في هذا الجهاز فقط.', 'Le suivi est enregistré sur cet appareil uniquement.')}</p>
              <button type="button" onClick={() => exportCsv(pilots.map((p) => ({ ...p, follow_up: status[p.id] || 'new' })), 'sahha-net-pilot.csv')} className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-[#D5E2E2] bg-white">
                <Download className="w-3.5 h-3.5" /> CSV
              </button>
            </div>
            {pilots.length === 0 && <p className="p-8 text-center text-sm text-[#657F87]">{t(lang, 'لا توجد نتائج', 'Aucun résultat')}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {pilots.map((p) => {
                const digits = (p.contact_info || '').replace(/[^\d+]/g, '');
                const isPhone = digits.length >= 9 && !(p.contact_info || '').includes('@');
                const intl = digits.replace(/^\+|^00/, '').replace(/^0/, '213');
                return (
                  <div key={p.id} className="rounded-2xl border border-[#D5E2E2] bg-white p-4 space-y-3">
                    <div className="flex justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-[#102F38]">{p.full_name || t(lang, 'بلا اسم', 'Sans nom')}</p>
                        <p className="text-xs text-[#657F87]">{p.role === 'doctor' ? t(lang, 'طبيب', 'Médecin') : t(lang, 'مريض', 'Patient')}{p.clinic_name ? ` • ${p.clinic_name}` : ''} • {p.wilaya}</p>
                      </div>
                      <select value={status[p.id] || 'new'} onChange={(e) => saveStatus(p.id, e.target.value)} className="h-9 rounded-lg border border-[#D5E2E2] text-xs px-2" aria-label="follow-up">
                        <option value="new">{t(lang, 'جديد', 'Nouveau')}</option>
                        <option value="contacted">{t(lang, 'اتصلت بيه', 'Contacté')}</option>
                        <option value="accepted">{t(lang, 'قبل', 'Accepté')}</option>
                        <option value="declined">{t(lang, 'رفض', 'Refusé')}</option>
                      </select>
                    </div>
                    <p className="text-sm text-[#48636B] break-all" dir="ltr">{p.contact_info || '—'}</p>
                    {isPhone && (
                      <div className="flex gap-2">
                        <a href={`tel:${digits}`} className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg bg-[#102F38] text-white"><Phone className="w-3.5 h-3.5" /> {t(lang, 'اتصال', 'Appeler')}</a>
                        <a href={`https://wa.me/${intl}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg bg-[#E5F6F3] text-[#102F38]"><MessageCircle className="w-3.5 h-3.5" /> WhatsApp</a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'contacts' && (
          <div className="rounded-2xl border border-[#D5E2E2] bg-white divide-y divide-[#EAF2F2]">
            {contacts.length === 0 && <p className="p-8 text-center text-sm text-[#657F87]">{t(lang, 'لا توجد نتائج', 'Aucun résultat')}</p>}
            {contacts.map((inq) => (
              <div key={inq.id} className="p-5 space-y-1.5 break-words">
                <div className="flex flex-wrap justify-between gap-2">
                  <span className="text-sm font-semibold text-[#102F38]">{inq.subject}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#EAF2F2] text-[#48636B]">{inq.inquiry_type}</span>
                </div>
                <p className="text-xs text-[#657F87]">{inq.sender_name}{inq.organization ? ` • ${inq.organization}` : ''} • {inq.reply_contact} • {new Date(inq.created_at).toLocaleDateString('fr-FR')}</p>
                <p className="text-sm text-[#48636B] leading-relaxed">{inq.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

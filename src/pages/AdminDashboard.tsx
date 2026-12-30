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
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLang, t } from '../lib/i18n';
import { DOCTOR_SPECIALTIES } from '../lib/surveyOptions';

interface DoctorRow {
  id: number;
  wilaya: string;
  municipality: string;
  specialty: string;
  practice_type: string;
  appointment_org: string;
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
    arr.length ? (arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1) : '—';

  const countBy = (items: string[]) => {
    const map: Record<string, number> = {};
    items.forEach((it) => {
      if (!it) return;
      map[it] = (map[it] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  };

  const docSpecialties = countBy(data.doctorResponses.map((d) => d.specialty));
  const patDifficulties = countBy(data.patientResponses.flatMap((p) => p.waiting_difficulties || []));

  const labelForSpecialty = (val: string) => {
    const found = DOCTOR_SPECIALTIES.find((s) => s.value === val);
    return found ? t(lang, found.ar, found.fr) : val;
  };

  return (
    <div className="py-10 sm:py-14 bg-[#EAF2F2]/35 min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#3FB3A1] mb-1">
              {t(lang, 'لوحة متابعة البحث', 'Administration de la recherche')} •{' '}
              <span className="font-latin-display uppercase">{data.role}</span>
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#102F38]">
              SAHHA NET Research Hub
            </h1>
            <p className="text-xs text-[#657F87] mt-1 font-latin-display">{data.userEmail}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadData}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#D5E2E2] bg-white text-sm font-medium text-[#102F38] hover:bg-[#EAF2F2]/50"
            >
              <RefreshCw className="w-4 h-4" />
              {t(lang, 'تحديث', 'Actualiser')}
            </button>
            <button
              type="button"
              onClick={signOut}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#102F38] text-white text-sm font-medium hover:bg-[#1B434F]"
            >
              <LogOut className="w-4 h-4 text-[#75D8C8]" />
              {t(lang, 'خروج', 'Déconnexion')}
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Stethoscope,
              label: t(lang, 'ردود الأطباء (مجهولة)', 'Retours médecins (anonymes)'),
              value: data.doctorResponses.length,
            },
            {
              icon: UserRound,
              label: t(lang, 'ردود المرضى (مجهولة)', 'Retours patients (anonymes)'),
              value: data.patientResponses.length,
            },
            {
              icon: MailCheck,
              label: t(lang, 'تسجيلات تجريبية منفصلة', 'Contacts pilote séparés'),
              value: data.pilotRegistrations.length,
            },
            {
              icon: MessageSquare,
              label: t(lang, 'استفسارات التواصل', 'Messages de contact'),
              value: data.contactInquiries.length,
            },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-2xl border border-[#D5E2E2] bg-white p-5">
              <kpi.icon className="w-5 h-5 text-[#3FB3A1] mb-3" />
              <p className="text-3xl font-bold text-[#102F38] font-latin-display">{kpi.value}</p>
              <p className="text-xs text-[#657F87] mt-1">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#D5E2E2] pb-3">
          {(
            [
              { key: 'overview', label: t(lang, 'ملخص التحليل', 'Synthèse'), icon: BarChart3 },
              { key: 'doctors', label: t(lang, 'الأطباء', 'Médecins'), icon: Stethoscope },
              { key: 'patients', label: t(lang, 'المرضى', 'Patients'), icon: UserRound },
              { key: 'pilot', label: t(lang, 'التسجيل التجريبي', 'Pilote'), icon: MailCheck },
              { key: 'contacts', label: t(lang, 'الاستفسارات', 'Contacts'), icon: MessageSquare },
            ] as const
          ).map((tb) => (
            <button
              key={tb.key}
              type="button"
              onClick={() => setTab(tb.key)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                tab === tb.key
                  ? 'bg-[#102F38] text-white'
                  : 'bg-white border border-[#D5E2E2] text-[#48636B] hover:text-[#102F38]'
              }`}
            >
              <tb.icon className={`w-4 h-4 ${tab === tb.key ? 'text-[#75D8C8]' : ''}`} />
              {tb.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {tab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#D5E2E2] bg-white p-6 space-y-4">
              <h2 className="text-base font-semibold text-[#102F38]">
                {t(lang, 'متوسط مؤشرات الاهتمام (من 5)', 'Scores d’intérêt moyens (/5)')}
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#EAF2F2]/60 p-4">
                  <p className="text-2xl font-bold font-latin-display text-[#102F38]">
                    {avg(data.doctorResponses.map((d) => d.queue_mgmt_interest))}
                  </p>
                  <p className="text-xs text-[#48636B] mt-1">
                    {t(lang, 'إدارة الانتظار (الأطباء)', 'Gestion file (médecins)')}
                  </p>
                </div>
                <div className="rounded-xl bg-[#EAF2F2]/60 p-4">
                  <p className="text-2xl font-bold font-latin-display text-[#102F38]">
                    {avg(data.doctorResponses.map((d) => d.remote_queue_interest))}
                  </p>
                  <p className="text-xs text-[#48636B] mt-1">
                    {t(lang, 'قائمة عن بُعد (الأطباء)', 'File à distance (médecins)')}
                  </p>
                </div>
                <div className="rounded-xl bg-[#E5F6F3]/70 p-4">
                  <p className="text-2xl font-bold font-latin-display text-[#102F38]">
                    {avg(data.patientResponses.map((p) => p.remote_queue_interest))}
                  </p>
                  <p className="text-xs text-[#48636B] mt-1">
                    {t(lang, 'متابعة الدور (المرضى)', 'Suivi à distance (patients)')}
                  </p>
                </div>
                <div className="rounded-xl bg-[#E5F6F3]/70 p-4">
                  <p className="text-2xl font-bold font-latin-display text-[#102F38]">
                    {avg(data.patientResponses.map((p) => p.verified_profile_interest))}
                  </p>
                  <p className="text-xs text-[#48636B] mt-1">
                    {t(lang, 'ملفات الأطباء الموثقة', 'Profils vérifiés')}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#D5E2E2] bg-white p-6 space-y-4">
              <h2 className="text-base font-semibold text-[#102F38]">
                {t(lang, 'توزيع تخصصات الأطباء المشاركين', 'Spécialités représentées')}
              </h2>
              <div className="space-y-3">
                {docSpecialties.slice(0, 6).map(([sp, count]) => {
                  const pct = Math.round((count / Math.max(1, data.doctorResponses.length)) * 100);
                  return (
                    <div key={sp} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium text-[#102F38]">
                        <span>{labelForSpecialty(sp)}</span>
                        <span className="font-latin-display text-[#48636B]">
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#EAF2F2] overflow-hidden">
                        <div className="h-full bg-[#102F38] rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[#D5E2E2] bg-white p-6 space-y-4 lg:col-span-2">
              <h2 className="text-base font-semibold text-[#102F38]">
                {t(lang, 'أكثر صعوبات الانتظار ذكراً لدى المرضى', 'Difficultés d’attente les plus citées')}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {patDifficulties.slice(0, 6).map(([k, count]) => (
                  <div
                    key={k}
                    className="rounded-xl border border-[#EAF2F2] bg-[#EAF2F2]/40 p-3.5 flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-medium text-[#102F38] font-latin-display">{k}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#102F38] text-[#75D8C8] text-xs font-semibold font-latin-display">
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Doctor Responses Table */}
        {tab === 'doctors' && (
          <div className="rounded-2xl border border-[#D5E2E2] bg-white overflow-hidden">
            <div className="p-4 border-b border-[#EAF2F2] flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#102F38]">
                {t(lang, 'السجلات المجهولة للأطباء', 'Réponses anonymes — Médecins')} ({data.doctorResponses.length})
              </h2>
              <button
                type="button"
                onClick={() => exportCsv(data.doctorResponses, 'sahha-net-doctors.csv')}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#D5E2E2] hover:bg-[#EAF2F2]"
              >
                <Download className="w-3.5 h-3.5" /> CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-start">
                <thead className="bg-[#EAF2F2]/60 text-[#48636B]">
                  <tr>
                    <th className="p-3 text-start">Wilaya / Commune</th>
                    <th className="p-3 text-start">Specialty</th>
                    <th className="p-3 text-start">Type</th>
                    <th className="p-3 text-start">Org</th>
                    <th className="p-3 text-start">Queue / Remote</th>
                    <th className="p-3 text-start">Pilot</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAF2F2]">
                  {data.doctorResponses.map((row) => (
                    <tr key={row.id} className="hover:bg-[#EAF2F2]/25">
                      <td className="p-3 font-medium text-[#102F38]">
                        {row.wilaya} — {row.municipality}
                      </td>
                      <td className="p-3">{labelForSpecialty(row.specialty)}</td>
                      <td className="p-3">{row.practice_type}</td>
                      <td className="p-3">{row.appointment_org}</td>
                      <td className="p-3 font-latin-display">
                        {row.queue_mgmt_interest}/5 • {row.remote_queue_interest}/5
                      </td>
                      <td className="p-3">{row.pilot_willingness}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Patient Responses Table */}
        {tab === 'patients' && (
          <div className="rounded-2xl border border-[#D5E2E2] bg-white overflow-hidden">
            <div className="p-4 border-b border-[#EAF2F2] flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#102F38]">
                {t(lang, 'السجلات المجهولة للمرضى', 'Réponses anonymes — Patients')} ({data.patientResponses.length})
              </h2>
              <button
                type="button"
                onClick={() => exportCsv(data.patientResponses, 'sahha-net-patients.csv')}
                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#D5E2E2] hover:bg-[#EAF2F2]"
              >
                <Download className="w-3.5 h-3.5" /> CSV
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-start">
                <thead className="bg-[#EAF2F2]/60 text-[#48636B]">
                  <tr>
                    <th className="p-3 text-start">Wilaya / Commune</th>
                    <th className="p-3 text-start">Booking</th>
                    <th className="p-3 text-start">Preference</th>
                    <th className="p-3 text-start">Queue / Profile</th>
                    <th className="p-3 text-start">Suggestions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAF2F2]">
                  {data.patientResponses.map((row) => (
                    <tr key={row.id} className="hover:bg-[#EAF2F2]/25">
                      <td className="p-3 font-medium text-[#102F38]">
                        {row.wilaya} — {row.municipality}
                      </td>
                      <td className="p-3">{row.booking_method}</td>
                      <td className="p-3">{row.appointment_preference}</td>
                      <td className="p-3 font-latin-display">
                        {row.remote_queue_interest}/5 • {row.verified_profile_interest}/5
                      </td>
                      <td className="p-3 max-w-xs truncate">{row.suggestions || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Separate Pilot Registrations */}
        {tab === 'pilot' && (
          <div className="rounded-2xl border border-[#D5E2E2] bg-white overflow-hidden">
            <div className="p-4 border-b border-[#EAF2F2] flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#102F38]">
                {t(lang, 'بيانات التسجيل التجريبي المنفصلة', 'Inscriptions pilote (séparées)')} ({data.pilotRegistrations.length})
              </h2>
              {data.pilotRegistrations.length > 0 && (
                <button
                  type="button"
                  onClick={() => exportCsv(data.pilotRegistrations, 'sahha-net-pilot.csv')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#D5E2E2] hover:bg-[#EAF2F2]"
                >
                  <Download className="w-3.5 h-3.5" /> CSV
                </button>
              )}
            </div>
            {data.pilotRegistrations.length === 0 ? (
              <p className="p-8 text-center text-sm text-[#657F87]">
                {t(lang, 'لا توجد تسجيلات تجريبية حتى الآن.', 'Aucune inscription pilote pour le moment.')}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead className="bg-[#EAF2F2]/60 text-[#48636B]">
                    <tr>
                      <th className="p-3 text-start">Role</th>
                      <th className="p-3 text-start">Name</th>
                      <th className="p-3 text-start">Clinic</th>
                      <th className="p-3 text-start">Wilaya</th>
                      <th className="p-3 text-start">Contact</th>
                      <th className="p-3 text-start">Consent</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAF2F2]">
                    {data.pilotRegistrations.map((row) => (
                      <tr key={row.id}>
                        <td className="p-3 font-medium">{row.role}</td>
                        <td className="p-3">{row.full_name || '—'}</td>
                        <td className="p-3">{row.clinic_name || '—'}</td>
                        <td className="p-3">{row.wilaya}</td>
                        <td className="p-3 font-latin-display">{row.contact_info || '—'}</td>
                        <td className="p-3">{row.consent_communication ? 'Yes' : 'No'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Contact Inquiries */}
        {tab === 'contacts' && (
          <div className="rounded-2xl border border-[#D5E2E2] bg-white overflow-hidden">
            <div className="p-4 border-b border-[#EAF2F2]">
              <h2 className="text-sm font-semibold text-[#102F38]">
                {t(lang, 'استفسارات التواصل الواردة', 'Demandes de contact reçues')} ({data.contactInquiries.length})
              </h2>
            </div>
            {data.contactInquiries.length === 0 ? (
              <p className="p-8 text-center text-sm text-[#657F87]">
                {t(lang, 'لا توجد استفسارات واردة حتى الآن.', 'Aucune demande reçue pour le moment.')}
              </p>
            ) : (
              <div className="divide-y divide-[#EAF2F2]">
                {data.contactInquiries.map((inq) => (
                  <div key={inq.id} className="p-5 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#102F38]">{inq.subject}</span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#EAF2F2] text-[#48636B] uppercase">
                        {inq.inquiry_type}
                      </span>
                    </div>
                    <p className="text-xs text-[#657F87]">
                      {inq.sender_name}
                      {inq.organization ? ` • ${inq.organization}` : ''} • {inq.reply_contact}
                    </p>
                    <p className="text-sm text-[#48636B] leading-relaxed pt-1">{inq.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

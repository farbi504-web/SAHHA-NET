import { useState } from 'react';
import {
  Mail,
  FlaskConical,
  Handshake,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
  Info,
} from 'lucide-react';
import { useLang, t } from '../lib/i18n';
import { PrivacyNotice, SectionHeading, StatusPill } from '../components/UI';

type InquiryType = 'general' | 'research' | 'partnership';

export default function Contact() {
  const { lang } = useLang();

  const [inquiryType, setInquiryType] = useState<InquiryType>('general');
  const [honeypot, setHoneypot] = useState('');
  const [senderName, setSenderName] = useState('');
  const [organization, setOrganization] = useState('');
  const [replyContact, setReplyContact] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const channels = [
    {
      key: 'general' as InquiryType,
      icon: Mail,
      title: t(lang, 'تواصل عام حول المشروع', 'Contact général du projet'),
      desc: t(
        lang,
        'للأسئلة العامة حول رؤية صحة نت، أو المرحلة الحالية من البحث والتطوير.',
        'Pour toute question générale sur la vision SAHHA NET et son avancement.'
      ),
    },
    {
      key: 'research' as InquiryType,
      icon: FlaskConical,
      title: t(lang, 'استفسارات المشاركة في البحث', 'Questions sur la recherche'),
      desc: t(
        lang,
        'للممارسين والمواطنين الراغبين في الاستفسار عن الدراسة الميدانية في تيبازة.',
        'Pour les praticiens ou patients souhaitant en savoir plus sur l’étude terrain à Tipaza.'
      ),
    },
    {
      key: 'partnership' as InquiryType,
      icon: Handshake,
      title: t(lang, 'استفسارات الشراكات المستقبلية', 'Partenariats futurs'),
      desc: t(
        lang,
        'للعيادات، والمؤسسات الصحية، والحاضنات، والشركاء التقنيين المهتمين بالتعاون.',
        'Pour les cliniques, acteurs de santé, incubateurs ou partenaires institutionnels.'
      ),
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!senderName.trim())
      nextErrors.senderName = t(lang, 'يرجى إدخال الاسم.', 'Veuillez saisir votre nom.');
    if (!replyContact.trim())
      nextErrors.replyContact = t(lang, 'يرجى إدخال وسيلة رد.', 'Veuillez saisir un moyen de réponse.');
    if (!subject.trim())
      nextErrors.subject = t(lang, 'يرجى إدخال موضوع الرسالة.', 'Veuillez préciser l’objet.');
    if (message.trim().length < 10)
      nextErrors.message = t(lang, 'يرجى كتابة رسالة لا تقل عن 10 أحرف.', 'Le message doit contenir au moins 10 caractères.');

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiry_type: inquiryType,
          sender_name: senderName,
          organization,
          reply_contact: replyContact,
          subject,
          message,
          language: lang,
          website: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || t(lang, 'تعذر إرسال الرسالة.', 'Échec de l’envoi.'));
      }
      setSubmitted(true);
      setSenderName('');
      setOrganization('');
      setReplyContact('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : t(lang, 'حدث خطأ أثناء الإرسال.', 'Une erreur est survenue.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-12 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <StatusPill label={t(lang, 'تواصل رسمي • مرحلة التطوير', 'Contact • Phase R&D')} />
          <SectionHeading
            title={t(lang, 'تواصل مع فريق صحة نت', 'Contacter l’équipe SAHHA NET')}
            subtitle={t(
              lang,
              'نظراً لكون المشروع في مرحلته الأولى من البحث والتطوير، نعتمد حالياً على هذه البوابة لاستقبال الاستفسارات وتوثيقها بأمان.',
              'Le projet étant en phase initiale de recherche et développement, ce portail sécurisé est actuellement notre canal officiel de réception.'
            )}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Channels + Honest Social Placeholders */}
          <div className="lg:col-span-5 space-y-4">
            {channels.map((ch) => {
              const active = inquiryType === ch.key;
              return (
                <button
                  key={ch.key}
                  type="button"
                  onClick={() => {
                    setInquiryType(ch.key);
                    setSubmitted(false);
                  }}
                  className={`w-full text-start p-5 rounded-2xl border transition-all ${
                    active
                      ? 'border-[#102F38] bg-[#E5F6F3]/60 shadow-xs'
                      : 'border-[#D5E2E2] bg-white hover:border-[#75D8C8]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        active ? 'bg-[#102F38] text-[#75D8C8]' : 'bg-[#EAF2F2] text-[#102F38]'
                      }`}
                    >
                      <ch.icon className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#102F38] mb-1">{ch.title}</h3>
                      <p className="text-xs sm:text-sm text-[#48636B] leading-relaxed">{ch.desc}</p>
                    </div>
                  </div>
                </button>
              );
            })}

            {/* Location & Official Channels Placeholder */}
            <div className="rounded-2xl border border-[#D5E2E2] bg-[#EAF2F2]/55 p-5 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#102F38]">
                <MapPin className="w-4 h-4 text-[#3FB3A1]" />
                <span>{t(lang, 'النطاق الحالي', 'Périmètre actuel')}</span>
              </div>
              <p className="text-sm text-[#48636B]">
                {t(lang, 'ولاية تيبازة، الجزائر (المرحلة الأولية)', 'Tipaza, Algérie (marché initial)')}
              </p>

              <div className="pt-3 border-t border-[#D5E2E2] space-y-2.5">
                <p className="text-xs font-semibold text-[#102F38]">
                  {t(lang, 'القنوات الرسمية ومنصات التواصل', 'Canaux officiels & réseaux sociaux')}
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {['LinkedIn', 'Facebook', 'Instagram', 'X / Twitter'].map((platform) => (
                    <div
                      key={platform}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-white border border-dashed border-[#B9CCCC] text-[#657F87]"
                    >
                      <span className="font-latin-display font-medium text-[#48636B]">
                        {platform}
                      </span>
                      <span>{t(lang, 'قريباً', 'Bientôt')}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-start gap-2 text-[11px] text-[#657F87] leading-relaxed pt-1">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>
                    {t(
                      lang,
                      'سيتم نشر البريد الإلكتروني الرسمي والحسابات الاجتماعية الموثقة وعنوان المقر فور استكمال الإطلاق الرسمي.',
                      'Les coordonnées officielles (email, téléphone, adresse et réseaux vérifiés) seront publiées dès l’ouverture officielle.'
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#D5E2E2] bg-white p-6 sm:p-8 shadow-xs">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#E5F6F3] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8 text-[#3FB3A1]" />
                  </div>
                  <h2 className="text-xl font-bold text-[#102F38]">
                    {t(lang, 'تم استلام رسالتك بنجاح', 'Message bien enregistré')}
                  </h2>
                  <p className="text-sm text-[#48636B] max-w-md mx-auto leading-relaxed">
                    {t(
                      lang,
                      'حُفظ استفسارك بأمان في نظام المشروع، وسيطلع عليه الفريق المعني.',
                      'Votre demande a été enregistrée de manière sécurisée pour examen par l’équipe.'
                    )}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-xl bg-[#102F38] text-white text-sm font-medium hover:bg-[#1B434F]"
                  >
                    {t(lang, 'إرسال رسالة أخرى', 'Envoyer un autre message')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input aria-hidden="true" tabIndex={-1} autoComplete="off" name="website" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" />
                  <div className="flex items-center justify-between border-b border-[#EAF2F2] pb-4">
                    <h2 className="text-lg font-semibold text-[#102F38]">
                      {channels.find((c) => c.key === inquiryType)?.title}
                    </h2>
                  </div>

                  {submitError && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                        {t(lang, 'الاسم الكامل *', 'Nom complet *')}
                      </label>
                      <input
                        type="text"
                        maxLength={140}
                        value={senderName}
                        onChange={(e) => {
                          setSenderName(e.target.value);
                          setErrors((p) => ({ ...p, senderName: '' }));
                        }}
                        className="w-full h-11 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                      />
                      {errors.senderName && (
                        <p className="text-xs text-red-600 mt-1">{errors.senderName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                        {t(lang, 'الجهة / العيادة / المؤسسة (اختياري)', 'Organisation / Cabinet (facultatif)')}
                      </label>
                      <input
                        type="text"
                        maxLength={160}
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        className="w-full h-11 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                      {t(lang, 'وسيلة التواصل للرد (بريد إلكتروني أو هاتف) *', 'Moyen de réponse (email ou téléphone) *')}
                    </label>
                    <input
                      type="text"
                      maxLength={180}
                      value={replyContact}
                      onChange={(e) => {
                        setReplyContact(e.target.value);
                        setErrors((p) => ({ ...p, replyContact: '' }));
                      }}
                      className="w-full h-11 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                    />
                    {errors.replyContact && (
                      <p className="text-xs text-red-600 mt-1">{errors.replyContact}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                      {t(lang, 'موضوع الرسالة *', 'Objet *')}
                    </label>
                    <input
                      type="text"
                      maxLength={180}
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        setErrors((p) => ({ ...p, subject: '' }));
                      }}
                      className="w-full h-11 rounded-xl border border-[#D5E2E2] px-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                    />
                    {errors.subject && (
                      <p className="text-xs text-red-600 mt-1">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#102F38] mb-1.5">
                      {t(lang, 'الرسالة *', 'Message *')}
                    </label>
                    <textarea
                      rows={5}
                      maxLength={2500}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setErrors((p) => ({ ...p, message: '' }));
                      }}
                      placeholder={t(
                        lang,
                        'اكتب استفسارك هنا (يرجى عدم إرسال أي معلومات أو تقارير طبية خاصة).',
                        'Écrivez votre demande ici (merci de ne pas inclure de données médicales).'
                      )}
                      className="w-full rounded-xl border border-[#D5E2E2] p-3.5 text-sm text-[#102F38] focus:outline-none focus:border-[#102F38]"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#102F38] text-white text-sm font-semibold hover:bg-[#1B434F] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-[#75D8C8]" />
                        {t(lang, 'جارٍ الإرسال...', 'Envoi en cours...')}
                      </>
                    ) : (
                      t(lang, 'إرسال الاستفسار', 'Envoyer le message')
                    )}
                  </button>
                </form>
              )}
            </div>

            <div className="mt-5">
              <PrivacyNotice compact />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

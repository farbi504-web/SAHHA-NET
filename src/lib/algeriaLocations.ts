export interface LocationOption {
  code: string;
  ar: string;
  fr: string;
  value: string;
  municipalities?: { ar: string; fr: string }[];
}

export const WILAYAS: LocationOption[] = [
  {
    code: '42',
    value: '42 - Tipaza',
    ar: '42 - تيبازة (المرحلة الأولية)',
    fr: '42 - Tipaza (Marché initial)',
    municipalities: [
      { ar: 'تيبازة', fr: 'Tipaza' },
      { ar: 'القليعة', fr: 'Koléa' },
      { ar: 'بوسماعيل', fr: 'Bou Ismaïl' },
      { ar: 'شرشال', fr: 'Cherchell' },
      { ar: 'حجوط', fr: 'Hadjout' },
      { ar: 'فوكة', fr: 'Fouka' },
      { ar: 'الشعيبة', fr: 'Chaïba' },
      { ar: 'دواودة', fr: 'Douaouda' },
      { ar: 'بو هارون', fr: 'Bou Haroun' },
      { ar: 'خميستي', fr: 'Khémisti' },
      { ar: 'عين تقورايت', fr: 'Aïn Tagourait' },
      { ar: 'سيدي راشد', fr: 'Sidi Rached' },
      { ar: 'أحمر العين', fr: 'Ahmar El Aïn' },
      { ar: 'قوراية', fr: 'Gouraya' },
      { ar: 'الداموس', fr: 'Damous' },
      { ar: 'مناصر', fr: 'Menaceur' },
      { ar: 'الناظور', fr: 'Nador' },
      { ar: 'سيدي عمار', fr: 'Sidi Amar' },
      { ar: 'مراد', fr: 'Meurad' },
      { ar: 'بورقيقة', fr: 'Bourkika' },
      { ar: 'مسلمون', fr: 'Messelmoun' },
      { ar: 'الأرهاط', fr: 'Larhat' },
      { ar: 'أغبال', fr: 'Aghbal' },
      { ar: 'بني ميلك', fr: 'Beni Milleuk' },
      { ar: 'سيدي غيلاس', fr: 'Sidi Ghiles' },
      { ar: 'سيدي سميان', fr: 'Sidi Semiane' },
      { ar: 'حجرة النص', fr: 'Hadjret Ennous' },
      { ar: 'الحطاطبة', fr: 'Attatba' },
    ],
  },
  { code: '16', value: '16 - Alger', ar: '16 - الجزائر', fr: '16 - Alger' },
  { code: '09', value: '09 - Blida', ar: '09 - البليدة', fr: '09 - Blida' },
  { code: '44', value: '44 - Aïn Defla', ar: '44 - عين الدفلى', fr: '44 - Aïn Defla' },
  { code: '02', value: '02 - Chlef', ar: '02 - الشلف', fr: '02 - Chlef' },
  { code: '35', value: '35 - Boumerdès', ar: '35 - بومرداس', fr: '35 - Boumerdès' },
  { code: '31', value: '31 - Oran', ar: '31 - وهران', fr: '31 - Oran' },
  { code: '25', value: '25 - Constantine', ar: '25 - قسنطينة', fr: '25 - Constantine' },
  { code: '19', value: '19 - Sétif', ar: '19 - سطيف', fr: '19 - Sétif' },
  { code: '23', value: '23 - Annaba', ar: '23 - عنابة', fr: '23 - Annaba' },
  { code: '06', value: '06 - Béjaïa', ar: '06 - بجاية', fr: '06 - Béjaïa' },
  { code: '15', value: '15 - Tizi Ouzou', ar: '15 - تيزي وزو', fr: '15 - Tizi Ouzou' },
  { code: '13', value: '13 - Tlemcen', ar: '13 - تلمسان', fr: '13 - Tlemcen' },
  { code: '05', value: '05 - Batna', ar: '05 - باتنة', fr: '05 - Batna' },
  { code: '26', value: '26 - Médéa', ar: '26 - المدية', fr: '26 - Médéa' },
  { code: '27', value: '27 - Mostaganem', ar: '27 - مستغانم', fr: '27 - Mostaganem' },
  { code: '00', value: 'Other wilaya', ar: 'ولاية أخرى في الجزائر', fr: 'Autre wilaya en Algérie' },
];

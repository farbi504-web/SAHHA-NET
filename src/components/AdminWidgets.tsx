import { Download } from 'lucide-react';

export type Field = [string, string];

export function Bars({ title, data, total }: { title: string; data: [string, number][]; total: number }) {
  return (
    <div className="rounded-2xl border border-[#D5E2E2] bg-white p-5 space-y-3">
      <h2 className="text-base font-semibold text-[#102F38]">{title}</h2>
      {data.length === 0 && <p className="text-sm text-[#657F87]">—</p>}
      {data.slice(0, 7).map(([name, count]) => {
        const pct = Math.round((count / Math.max(1, total)) * 100);
        return (
          <div key={name} className="space-y-1">
            <div className="flex justify-between gap-3 text-xs text-[#102F38]">
              <span>{name}</span>
              <span className="shrink-0 text-[#48636B]">{count} ({pct}%)</span>
            </div>
            <div className="h-2.5 rounded-full bg-[#EAF2F2] overflow-hidden">
              <div className="h-full rounded-full bg-[#102F38]" style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Trend(props: { title: string; doctors: string[]; patients: string[]; doctorName: string; patientName: string }) {
  const key = (d: Date) => d.toLocaleDateString('fr-CA');
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    const k = key(d);
    return {
      k,
      day: d.getDate(),
      doc: props.doctors.filter((x) => key(new Date(x)) === k).length,
      pat: props.patients.filter((x) => key(new Date(x)) === k).length,
    };
  });
  const max = Math.max(1, ...days.map((d) => d.doc + d.pat));
  return (
    <div className="rounded-2xl border border-[#D5E2E2] bg-white p-5 space-y-3">
      <div className="flex flex-wrap justify-between gap-2">
        <h2 className="text-base font-semibold text-[#102F38]">{props.title}</h2>
        <p className="text-xs text-[#48636B] flex gap-3">
          <span><i className="inline-block w-2.5 h-2.5 rounded-sm bg-[#102F38] me-1" />{props.doctorName}</span>
          <span><i className="inline-block w-2.5 h-2.5 rounded-sm bg-[#3FB3A1] me-1" />{props.patientName}</span>
        </p>
      </div>
      <div className="flex items-end gap-1 h-36" dir="ltr">
        {days.map((d) => (
          <div key={d.k} className="flex-1 h-full flex flex-col justify-end items-center gap-1" title={`${d.k}: ${d.doc} + ${d.pat}`}>
            <span className="text-[10px] text-[#48636B]">{d.doc + d.pat || ''}</span>
            <div className="w-full bg-[#3FB3A1] rounded-t" style={{ height: `${(d.pat / max) * 70}%` }} />
            <div className="w-full bg-[#102F38]" style={{ height: `${(d.doc / max) * 70}%` }} />
            <span className="text-[10px] text-[#657F87]">{d.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Records(props: {
  items: { id: number; title: string; sub: string; fields: Field[] }[];
  onExport: () => void;
  exportLabel: string;
  emptyLabel: string;
}) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <span className="text-sm font-semibold text-[#102F38]">{props.items.length}</span>
        <button type="button" onClick={props.onExport} className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-lg border border-[#D5E2E2] bg-white">
          <Download className="w-3.5 h-3.5" /> {props.exportLabel}
        </button>
      </div>
      {props.items.length === 0 && <p className="p-8 text-center text-sm text-[#657F87]">{props.emptyLabel}</p>}
      {props.items.map((item) => (
        <details key={item.id} className="rounded-2xl border border-[#D5E2E2] bg-white">
          <summary className="cursor-pointer p-4">
            <span className="font-semibold text-sm text-[#102F38]">{item.title}</span>
            <span className="text-xs text-[#657F87] ms-2">{item.sub}</span>
          </summary>
          <dl className="px-4 pb-4 grid sm:grid-cols-2 gap-3">
            {item.fields.map(([name, value]) => (
              <div key={name} className="bg-[#EAF2F2]/45 rounded-xl p-3 break-words">
                <dt className="text-[11px] text-[#657F87]">{name}</dt>
                <dd className="text-sm text-[#102F38]">{value}</dd>
              </div>
            ))}
          </dl>
        </details>
      ))}
    </div>
  );
}

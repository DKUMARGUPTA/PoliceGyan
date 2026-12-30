import { FormatBody } from "@/components/Blocks";
import formatsData from "@/data/formats.json";

interface FormatRec {
  qid: string;
  title: string;
  head: string;
  tag: string;
  x: string;
}

const FS = formatsData as unknown as FormatRec[];

export const metadata = { title: "नमूना प्रारूप" };

export default function FormatsPage() {
  return (
    <div className="container-page py-10">
      <h1 className="section-title">नमूना प्रारूप (Sample Formats)</h1>
      <div className="divider mt-3" />
      <p className="mt-3 max-w-3xl text-sm text-brand-muted">
        वास्तविक पुलिस दस्तावेज की तरह तैयार अध्ययन-प्रारूप — परीक्षा में लिखने का अभ्यास करें।
        ये केवल अध्ययन हेतु नमूने हैं; वास्तविक प्रारूप राज्य/विभागीय नियमों के अनुसार होंगे।
      </p>

      <div className="mt-8 space-y-8">
        {FS.map((f) => (
          <div key={f.head} className="overflow-hidden rounded-2xl border-[1.5px] border-brand-mid bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 bg-brand-mid px-5 py-3 text-white">
              <span className="text-[14px] font-bold tracking-wide">{f.head}</span>
              {f.tag && (
                <span className="rounded-full border border-white/40 px-3 py-0.5 text-[11px] font-semibold text-white/85">
                  {f.tag}
                </span>
              )}
            </div>
            <div className="px-6 py-5">
              <FormatBody html={f.x} />
            </div>
            <div className="border-t border-brand-line bg-brand-stripe px-5 py-2 text-[11.5px] font-semibold text-brand-muted">
              स्रोत प्रश्न: {f.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

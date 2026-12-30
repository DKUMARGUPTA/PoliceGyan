import Link from "next/link";
import { SITE } from "@/config";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-brand-line bg-brand text-white">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <div className="text-lg font-extrabold">{SITE.name} <span className="font-semibold text-brand-accentl">({SITE.nameHi})</span></div>
          <p className="mt-2 text-sm leading-relaxed text-white/70">{SITE.taglineFull}</p>
          <a
            href="https://www.docopdf.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-bold text-brand-accentl hover:text-white"
          >
            www.docopdf.com ↗
          </a>
          <a href={"mailto:" + SITE.contactEmail} className="mt-1 block text-sm text-white/70 hover:text-white">
            {SITE.contactEmail}
          </a>
        </div>
        <div>
          <div className="text-sm font-bold text-brand-accentl">आधिकारिक स्रोत</div>
          <ul className="mt-2 space-y-1.5 text-sm text-white/70">
            <li>India Code — BNSS, BNS, BSA आधिकारिक ग्रंथ</li>
            <li>NCRB — अपराध रिकॉर्ड एवं आँकड़े</li>
            <li>BPR&amp;D — पुलिस प्रशिक्षण एवं कार्यप्रणाली</li>
            <li>गृह मंत्रालय (MHA)</li>
          </ul>
        </div>
        <div>
          <div className="text-sm font-bold text-brand-accentl">महत्वपूर्ण अस्वीकरण</div>
          <p className="mt-2 text-xs leading-relaxed text-white/60">
            यह एक अध्ययन/संदर्भ सामग्री है — आधिकारिक पुलिस प्रशिक्षण पुस्तिका या विभागीय SOP का विकल्प नहीं।
            धाराओं की सटीक भाषा, अपवाद एवं संशोधन हेतु सदैव India Code पर उपलब्ध अद्यतन ग्रंथ देखें।
            किसी वास्तविक मामले में संबंधित कानून एवं विभागीय निर्देशों का पालन अनिवार्य है।
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-4 text-xs text-white/50">
          <span>© {SITE.year} {SITE.name} • {SITE.url.replace("https://", "")}</span>
          <span>पुलिस अनुसंधान — व्यापक अध्ययन सामग्री</span>
        </div>
      </div>
    </footer>
  );
}

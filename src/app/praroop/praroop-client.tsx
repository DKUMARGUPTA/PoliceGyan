"use client";

import { useState } from "react";
import Ico from "@/components/Ico";
import { PageHead, LawTag, Alert, CopyBox } from "@/components/Blocks";
import FORMATS from "@/data/formats.json";

type Fmt = (typeof FORMATS)[number];

function FormatView({ f }: { f: Fmt }) {
  const [open, setOpen] = useState(false);

  const print = () => {
    setOpen(true);
    document.body.classList.add("printing");
    setTimeout(() => {
      window.print();
      document.body.classList.remove("printing");
    }, 100);
  };

  return (
    <article className={`card overflow-hidden ${open ? "doc-print" : ""}`} id={f.id}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-start p-4 md:p-5 flex items-center gap-3 hover:bg-[var(--surface-2)] transition-colors"
        aria-expanded={open}
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Ico n="fileText" s={20} />
        </span>
        <span className="flex-1 min-w-0 text-start">
          <span className="block font-bold text-[0.98rem] leading-snug">{f.title}</span>
          <span className="flex flex-wrap items-center gap-1.5 mt-1.5">
            {f.law && f.sec && f.sec !== "—" ? (
              <LawTag law={f.law} />
            ) : (
              <span className="law law-old">{f.law}</span>
            )}
            {f.law && f.sec && f.sec !== "—" && <span className="text-[0.72rem] text-muted">धारा {f.sec}</span>}
          </span>
        </span>
        <Ico n="chevronDown" s={18} className={`text-muted transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="px-4 md:px-5 pb-5 fade-up">
          <div className="rounded-xl bg-[var(--warn-soft)] p-3 text-[0.8rem] leading-relaxed mb-3">
            <b>कब उपयोग करें:</b> {f.when}
          </div>

          <div className="doc-paper">
            {f.body.split("\n").map((line, i) => {
              if (!line.trim()) return <div key={i} className="h-2" />;
              if (/^(①|②|③|④|⑤|⑥|⑦|⑧|⑨|⑩)/.test(line))
                return (
                  <p key={i} className="flex gap-2">
                    <span className="font-bold shrink-0">{line.slice(0, 1)}</span>
                    <span className="flex-1">{line.slice(1).trim()}</span>
                  </p>
                );
              if (/^\d\./.test(line))
                return (
                  <p key={i} className="pl-4 -indent-4">
                    {line}
                  </p>
                );
              if (line.startsWith("|"))
                return <p key={i} className="text-center text-muted text-[0.78rem]">{line.replace(/\|/g, " ")}</p>;
              if (line === line.toUpperCase() && line.length > 8 && !/[०-९]/.test(line))
                return (
                  <p key={i} className="text-center font-extrabold text-[1.05rem] my-1">
                    {line}
                  </p>
                );
              return <p key={i}>{line}</p>;
            })}
          </div>

          {f.note && <Alert tone="info" title="नोट">{f.note}</Alert>}

          <div className="mt-3 flex flex-wrap gap-2 no-print">
            <button onClick={print} className="btn btn-primary">
              <Ico n="print" s={15} /> प्रिंट / PDF सुरक्षित करें
            </button>
            <CopyBox text={f.body} label="" />
          </div>
        </div>
      )}
    </article>
  );
}

export default function PraroopClient() {
  return (
    <>
      <PageHead
        icon="fileText"
        title="नमूना प्रारूप (Legal Formats)"
        sub="FIR से ज़मानत-बंध तक — अनुसंधान में प्रयुक्त मुख्य दस्तावेज़ों के भरने-योग्य नमूने। किसी भी प्रारूप को प्रिंट/PDF करें।"
      />
      <div className="wrap py-8">
        <Alert tone="warn" title="ये केवल अध्ययन-नमूने हैं">
          राज्य-विशेष की अधिसूचित प्रपत्र-शैलियाँ भिन्न हो सकती हैं — कार्यालयी प्रयोग से पूर्व संबंधित थाने/अदालत की प्रारूप-पुस्तिका देखें।
        </Alert>

        <div className="mt-6 space-y-3">
          {FORMATS.map((f) => (
            <FormatView key={f.id} f={f} />
          ))}
        </div>
      </div>
    </>
  );
}

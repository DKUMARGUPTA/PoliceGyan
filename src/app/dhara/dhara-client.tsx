"use client";

import { useMemo, useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Ico from "@/components/Ico";
import { PageHead, Empty, Alert, LawTag } from "@/components/Blocks";
import { SECTIONS, IPC_TO_NEW, LAWS, type Law } from "@/data/sections";
import { tokens } from "@/lib/search";

function DharaInner() {
  const params = useSearchParams();
  const [q, setQ] = useState("");
  const [law, setLaw] = useState<"सभी" | Law>("सभी");
  const [convertMode, setConvertMode] = useState(false);
  const [copied, setCopied] = useState("");
  const [convInput, setConvInput] = useState("");

  useEffect(() => {
    const initial = params.get("q");
    const map = params.get("map");
    if (initial) setQ(initial);
    if (map === "convert") setConvertMode(true);
  }, [params]);

  const filtered = useMemo(() => {
    let list = SECTIONS;
    if (law !== "सभी") list = list.filter((s) => s.law === law);
    const ts = tokens(q);
    if (ts.length) {
      list = list
        .map((s) => {
          const hay = `${s.law} ${s.sec} ${s.title} ${s.gist} ${s.punishment ?? ""} ${s.old ?? ""} ${s.tags.join(" ")} ${s.cat}`.toLowerCase();
          let score = 0;
          for (const t of ts) if (hay.includes(t)) score += hay.split(t).length;
          return { s, score };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((r) => r.s);
    }
    return list;
  }, [q, law]);

  const convResult = useMemo(() => {
    const num = convInput.replace(/[^0-9A-Za-z()]/g, "");
    if (!num) return null;
    const hit = IPC_TO_NEW[num.toUpperCase()];
    if (!hit) return "notfound";
    return SECTIONS.find((s) => s.law === hit.law && s.sec === hit.sec) ?? "notfound";
  }, [convInput]);

  return (
    <div className="wrap py-8">
      {/* कन्वर्टर */}
      <div className="card p-5 mb-5 bg-gradient-to-br from-[var(--accent-soft)] to-transparent">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="font-extrabold flex items-center gap-2">
            <Ico n="layers" s={19} className="text-[var(--accent)]" /> IPC → नया कानून कन्वर्टर
          </h2>
          <button onClick={() => setConvertMode(!convertMode)} className="chip">
            {convertMode ? "धारा-सूची देखें" : "कन्वर्टर खोलें"}
          </button>
        </div>
        {convertMode && (
          <div className="mt-4 fade-up">
            <div className="flex gap-2">
              <input
                value={convInput}
                onChange={(e) => setConvInput(e.target.value)}
                placeholder="पुरानी IPC धारा लिखें — जैसे 302, 376, 420…"
                className="input flex-1"
                inputMode="numeric"
                aria-label="IPC धारा संख्या"
              />
            </div>
            {convResult === "notfound" && (
              <p className="mt-3 text-sm text-[var(--warn)] flex items-center gap-1.5">
                <Ico n="info" s={15} /> यह धारा ज्ञानकोश के मुख्य संग्रह में नहीं है — पूरा मैप देखने के लिए नीचे सूची देखें।
              </p>
            )}
            {convResult && convResult !== "notfound" && (
              <div className="mt-3 p-4 rounded-xl bg-[var(--surface)] border border-[var(--accent)] fade-up">
                <p className="text-sm text-muted">IPC {convInput} अब →</p>
                <p className="text-xl font-extrabold text-[var(--accent)] mt-0.5">
                  {convResult.law} धारा {convResult.sec} — {convResult.title}
                </p>
                <p className="text-[0.86rem] mt-2 leading-relaxed">{convResult.gist}</p>
                {convResult.punishment && <p className="text-[0.82rem] mt-2 text-muted">दंड: {convResult.punishment}</p>}
              </div>
            )}
          </div>
        )}
        {!convertMode && (
          <p className="mt-2 text-[0.82rem] text-muted">
            1 जुलाई 2024 से IPC का स्थान BNS ने लिया — पुरानी धारा लिखकर नया रूप तुरंत देखें।
          </p>
        )}
      </div>

      {/* खोज + फ़िल्टर */}
      <div className="card p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center sticky top-[4.2rem] z-20">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            <Ico n="search" s={17} />
          </span>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="धारा खोजें — 302, हत्या, चोरी, ज़मानत, FIR…"
            className="input !pl-10"
            aria-label="धारा खोजें"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-0.5">
          {(["सभी", ...Object.keys(LAWS)] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLaw(l as Law | "सभी")}
              className={`chip ${law === l ? "chip-on" : ""}`}
            >
              {l === "सभी" ? "सभी" : l}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-muted">
        {filtered.length} धाराएँ {q && <>— "{q}" के लिए</>}
      </p>

      {!filtered.length && (
        <div className="mt-4">
          <Empty text="कोई धारा नहीं मिली — संख्या (302) या शब्द (हत्या) से खोजें।" />
        </div>
      )}

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {filtered.map((s) => (
          <article key={`${s.law}-${s.sec}`} className="card card-lift p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <LawTag law={s.law} />
                <span className="text-lg font-extrabold tracking-tight">{s.sec}</span>
              </div>
              {s.old && <span className="law law-old text-[0.6rem]">{s.old} →</span>}
            </div>
            <h2 className="font-bold text-[0.95rem] mt-1.5 leading-snug">{s.title}</h2>
            <p className="text-[0.83rem] leading-relaxed text-muted mt-1.5">{s.gist}</p>
            {s.punishment && (
              <p className="mt-2.5 text-[0.78rem] rounded-lg bg-[var(--surface-2)] px-2.5 py-1.5 leading-relaxed">
                <b>दंड:</b> {s.punishment}
              </p>
            )}
            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-[0.68rem] text-muted">{s.cat}</span>
              <span className="flex items-center gap-3">
                <button
                  onClick={() => {
                    const txt = `${s.law} ${s.sec} — ${s.title}\n${s.gist}${s.punishment ? `\nदंड: ${s.punishment}` : ""}${s.old ? `\n(${s.old})` : ""}`;
                    navigator.clipboard?.writeText(txt);
                    setCopied(`${s.law}-${s.sec}`);
                    setTimeout(() => setCopied(""), 1400);
                  }}
                  className="text-[0.7rem] font-bold text-muted inline-flex items-center gap-1 hover:text-[var(--accent)]"
                  aria-label="धारा कॉपी करें"
                >
                  <Ico n="copy" s={12} /> {copied === `${s.law}-${s.sec}` ? "कॉपी ✓" : "कॉपी"}
                </button>
                <Link href={`/sahayak?q=${encodeURIComponent(`${s.law} धारा ${s.sec}`)}`} className="text-[0.7rem] font-bold text-[var(--accent)] inline-flex items-center gap-1 hover:underline">
                  <Ico n="chat" s={12} /> चैट में पूछें
                </Link>
              </span>
            </div>
          </article>
        ))}
      </div>

      <Alert tone="warn" title="सटीकता की ओर">
        धाराओं का यह संक्षिप्त अध्ययन-सार है — मूल पाठ, अपवाद व नवीनतम संशोधन हेतु{" "}
        <a href="https://www.indiacode.nic.in" target="_blank" rel="noopener noreferrer" className="underline font-semibold">
          indiacode.nic.in
        </a>{" "}
        देखें। विधिक कार्यवाही हेतु वकील से परामर्श अनिवार्य।
      </Alert>
    </div>
  );
}

export default function DharaClient() {
  return (
    <>
      <PageHead
        icon="scale"
        title="धाराएँ — BNS · BNSS · BSA व विशेष कानून"
        sub="नए फ़ौजदारी कानूनों और POCSO, NDPS, IT, MV जैसे विशेष कानूनों की मुख्य धाराएँ — सज़ा, पुराना मैपिंग व श्रेणी सहित।"
      />
      <Suspense fallback={<div className="wrap py-10 text-muted">लोड हो रहा है…</div>}>
        <DharaInner />
      </Suspense>
    </>
  );
}

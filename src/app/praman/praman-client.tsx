"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Ico from "@/components/Ico";
import { SITE } from "@/config";
import {
  getSet,
  setLevelLabel,
  setLevelOf,
  setNoInTopic,
  makeCertId,
  verifyCertId,
  getAttempts,
} from "@/lib/exam-sets";
import type { Attempt } from "@/lib/exam-sets";

const HI_MONTHS = ["जनवरी","फ़रवरी","मार्च","अप्रैल","मई","जून","जुलाई","अगस्त","सितंबर","अक्टूबर","नवंबर","दिसंबर"];
const hiDate = (iso: string) => {
  const d = new Date(iso);
  return `${d.getDate()} ${HI_MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

interface SavedCert {
  certId: string;
  name: string;
  score: number;
  date: string;
}
const CERTS_KEY = "pg-certs-v1";
const NAME_KEY = "pg-exam-name";

function getSavedCerts(): Record<number, SavedCert> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(CERTS_KEY) || "{}");
  } catch {
    return {};
  }
}

type Tab = "make" | "verify" | "mine";

export default function PramanClient() {
  const sp = useSearchParams();
  const qSet = Number(sp.get("set") || 0);
  const qScore = Number(sp.get("score") || 0);
  const qDate = sp.get("date") || "";

  const [tab, setTab] = useState<Tab>("make");
  const [mounted, setMounted] = useState(false);
  const [name, setName] = useState("");
  const [pick, setPick] = useState<number>(qSet || 0); // चुना हुआ सेट-आईडी
  const [passed, setPassed] = useState<Record<number, Attempt>>({});
  const [certs, setCerts] = useState<Record<number, SavedCert>>({});

  useEffect(() => {
    const at = getAttempts();
    const p: Record<number, Attempt> = {};
    for (const [k, v] of Object.entries(at)) if (v.passed) p[Number(k)] = v;
    setPassed(p);
    setCerts(getSavedCerts());
    setName(localStorage.getItem(NAME_KEY) || "");
    // यदि क्वेरी से नहीं आए तो पिछला चुना सेट बहाल करें
    if (!qSet) {
      const last = Number(localStorage.getItem("pg-last-cert-set") || 0);
      if (last && p[last]) setPick(last);
    }
    setMounted(true);
  }, [qSet]);

  // उपलब्ध विकल्प: क्वेरी-सेट (हाल का) + पास किए सेट + सहेजे प्रमाणपत्र
  const options = useMemo(() => {
    const m = new Map<number, { score: number; date: string }>();
    for (const [k, v] of Object.entries(passed)) m.set(Number(k), { score: v.score, date: v.date });
    for (const [k, v] of Object.entries(certs)) if (!m.has(Number(k))) m.set(Number(k), { score: v.score, date: v.date });
    if (qSet) m.set(qSet, { score: qScore, date: qDate || new Date().toISOString().slice(0, 10) });
    return [...m.entries()].sort((a, b) => a[0] - b[0]);
  }, [passed, certs, qSet, qScore, qDate]);

  const [selScore, selDate] = useMemo<[number, string]>(() => {
    const found = options.find(([id]) => id === pick);
    if (found) return [found[1].score, found[1].date];
    if (qSet) return [qScore, qDate || new Date().toISOString().slice(0, 10)];
    return [0, ""];
  }, [options, pick, qSet, qScore, qDate]);

  const set = pick ? getSet(pick) : null;
  const nameOk = name.trim().length >= 3;
  const ready = !!set && nameOk && selScore > 0;
  const certId = ready ? makeCertId(set!.id, selDate, selScore, name.trim()) : "";

  const viewCert = () => {
    if (!ready) return;
    const all = getSavedCerts();
    all[set!.id] = { certId, name: name.trim(), score: selScore, date: selDate };
    localStorage.setItem(CERTS_KEY, JSON.stringify(all));
    localStorage.setItem(NAME_KEY, name.trim());
    localStorage.setItem("pg-last-cert-set", String(set!.id));
    setCerts(all);
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="wrap py-10 max-w-4xl">
      <style>{`@page { size: A4 landscape; margin: 8mm; }`}</style>

      {/* शीर्षक */}
      <div className="no-print mb-8">
        <p className="text-sm font-semibold text-[#3290bf] mb-2 flex items-center gap-1.5">
          <Ico n="award" s={15} /> प्रमाणपत्र केंद्र
        </p>
        <h1 className="display text-3xl sm:text-4xl font-bold">अपना प्रमाणपत्र बनाएँ, सत्यापित करें</h1>
        <p className="text-muted mt-3 max-w-2xl leading-relaxed">
          कोई भी परीक्षा-सेट पास करने पर यूनिक-आईडी प्रमाणपत्र निःशुल्क मिलता है — न खाता, न साइनअप।
          प्रिंट/PDF बटन से सुरक्षित रखें, और आईडी से कोई भी इसकी प्रामाणिकता जाँच सकता है।
        </p>
      </div>

      {/* टैब */}
      <div className="no-print flex gap-1.5 mb-6 flex-wrap">
        {([["make", "प्रमाणपत्र बनाएँ", "award"], ["verify", "सत्यापन करें", "fingerprint"], ["mine", "मेरे प्रमाणपत्र", "list"]] as [Tab, string, string][]).map(([v, l, ic]) => (
          <button key={v} onClick={() => setTab(v)} className={`chip ${tab === v ? "chip-on" : ""}`}>
            <Ico n={ic} s={14} /> {l}
          </button>
        ))}
      </div>

      {tab === "make" && (
        mounted ? (
          options.length === 0 ? (
            <div className="no-print card p-8 text-center">
              <span className="grid h-14 w-14 mx-auto place-items-center rounded-2xl bg-[#c07f2b]/10 text-[#c07f2b] mb-4">
                <Ico n="alert" s={26} />
              </span>
              <h2 className="text-lg font-bold mb-2">अभी कोई उत्तीर्ण सेट नहीं मिला</h2>
              <p className="text-sm text-muted mb-6 max-w-md mx-auto leading-relaxed">
                प्रमाणपत्र पाने के लिए पहले कोई परीक्षा-सेट पास करें — 8 में से 6 अंक लाने होंगे।
              </p>
              <Link href="/pariksha" className="btn btn-primary">
                परीक्षा केंद्र खोलें <Ico n="arrowRight" s={15} />
              </Link>
            </div>
          ) : (
            <>
              <div className="no-print card p-5 sm:p-6 mb-7">
                <div className="grid sm:grid-cols-2 gap-4">
                  <label>
                    <span className="block text-xs font-semibold mb-1.5">आपका पूरा नाम (जैसा प्रमाणपत्र पर आएगा)</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="जैसे: राम कुमार यादव"
                      className="input !py-2.5 w-full"
                      maxLength={48}
                    />
                    {name.trim().length > 0 && !nameOk && (
                      <span className="block text-xs text-[#b3372f] mt-1.5">कम-से-कम 3 अक्षर लिखें</span>
                    )}
                  </label>
                  <label>
                    <span className="block text-xs font-semibold mb-1.5">उत्तीर्ण परीक्षा-सेट</span>
                    <select
                      value={pick || ""}
                      onChange={(e) => setPick(Number(e.target.value))}
                      className="input !py-2.5 w-full"
                    >
                      {options.map(([id, info]) => {
                        const s = getSet(id);
                        return (
                          <option key={id} value={id}>
                            {s ? s.title : "सेट"} — सेट {setNoInTopic(id)} · {info.score}/8 · {hiDate(info.date)}
                          </option>
                        );
                      })}
                    </select>
                    <span className="block text-xs text-muted mt-1.5">
                      सूची में केवल आपके उत्तीर्ण सेट दिखते हैं
                    </span>
                  </label>
                </div>
                <button onClick={viewCert} disabled={!ready} className="btn btn-primary mt-5 disabled:opacity-50">
                  <Ico n="award" s={16} /> प्रमाणपत्र देखें व सहेजें
                </button>
              </div>

              {ready && (
                <>
                  <div className="no-print flex flex-wrap items-center gap-3 mb-4">
                    <button onClick={() => window.print()} className="btn btn-primary">
                      <Ico n="print" s={15} /> प्रिंट / PDF सुरक्षित करें
                    </button>
                    <p className="text-xs text-muted flex items-center gap-1.5">
                      <Ico n="info" s={13} /> प्रिंट-संवाद में "Save as PDF" चुनकर PDF बनाएँ।
                    </p>
                  </div>
                  <CertSheet
                    name={name.trim()}
                    certId={certId}
                    setId={set!.id}
                    score={selScore}
                    date={selDate}
                  />
                  <p className="no-print text-xs text-muted mt-4 leading-relaxed">
                    ध्यान रखें: सत्यापन हेतु <b>आईडी के साथ यही नाम</b> चाहिए — नाम बदलने पर आईडी बदल जाएगी।
                    यह प्रमाणपत्र आत्म-मूल्यांकित अभ्यास-परीक्षा का अभिलेख है, कोई सरकारी दस्तावेज़ नहीं।
                  </p>
                </>
              )}
            </>
          )
        ) : (
          <p className="text-muted text-center py-12 no-print">लोड हो रहा…</p>
        )
      )}

      {tab === "verify" && <VerifyTab />}
      {tab === "mine" && (
        <MineTab certs={certs} onOpen={(id) => { setPick(id); setTab("make"); }} />
      )}
    </div>
  );
}

/* ── प्रमाणपत्र-शीट ── */
function CertSheet({ name, certId, setId, score, date }: { name: string; certId: string; setId: number; score: number; date: string }) {
  const set = getSet(setId);
  const topic = set ? set.title : "—";
  return (
    <div className="cert-sheet">
      <div className="cert-watermark">
        <Ico n="shieldCheck" s={220} strokeWidth={1} />
      </div>
      <div className="relative text-center">
        {/* शीर्ष */}
        <div className="flex items-center justify-center gap-2.5 mb-5">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#2c3f49] text-[#e0b64a]">
            <Ico n="shieldCheck" s={22} />
          </span>
          <span className="text-left leading-tight">
            <span className="block font-extrabold text-[#2c3f49] tracking-tight">PoliceGyan</span>
            <span className="block text-[0.6rem] font-semibold text-[#8a671a]">पुलिस-कानून ज्ञानकोश · समाज सेवा</span>
          </span>
        </div>
        <p className="text-[0.68rem] font-bold tracking-[0.35em] text-[#8a671a] uppercase">Certificate of Achievement</p>
        <h2 className="serif font-bold text-[#2c3f49] text-3xl sm:text-4xl mt-2 mb-1">प्रशिक्षण प्रमाणपत्र</h2>
        <p className="text-xs text-[#6b675e]">PoliceGyan ऑनलाइन अभ्यास-परीक्षा · सेट #{setId}</p>

        {/* नाम */}
        <p className="text-sm text-[#6b675e] mt-7 mb-2">यह प्रमाणित किया जाता है कि</p>
        <p className="cert-name-line serif text-3xl sm:text-[2.6rem] font-bold text-[#2c3f49] leading-tight">{name}</p>
        <p className="text-sm text-[#44403a] leading-relaxed mt-4 max-w-xl mx-auto">
          ने <b>{topic}</b> — सेट {setNoInTopic(setId)} (कठिनाई: {setLevelLabel(setLevelOf(setId))}) में
          दिनांक <b>{hiDate(date)}</b> को <b>{score}/8 अंक ({Math.round((score / 8) * 100)}%)</b> प्राप्त कर
          उत्तीर्णता-स्तर (6/8) प्राप्त किया है। परीक्षा में नए फ़ौजदारी कानूनों — BNS, BNSS व BSA — तथा
          संविधान के प्रश्न सम्मिलित थे।
        </p>

        {/* अंक-पट्टी */}
        <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto mt-6 text-[#2c3f49]">
          <div className="rounded-lg border border-[#b9891f]/40 bg-[#fdf8ea] py-2.5">
            <p className="text-[0.62rem] font-bold text-[#8a671a]">प्राप्तांक</p>
            <p className="text-xl font-extrabold">{score}/8</p>
          </div>
          <div className="rounded-lg border border-[#b9891f]/40 bg-[#fdf8ea] py-2.5">
            <p className="text-[0.62rem] font-bold text-[#8a671a]">परिणाम</p>
            <p className="text-xl font-extrabold text-[#1a7f4b]">उत्तीर्ण</p>
          </div>
          <div className="rounded-lg border border-[#b9891f]/40 bg-[#fdf8ea] py-2.5">
            <p className="text-[0.62rem] font-bold text-[#8a671a]">दिनांक</p>
            <p className="text-sm font-extrabold leading-6">{hiDate(date)}</p>
          </div>
        </div>

        {/* पाद */}
        <div className="flex items-end justify-between max-w-xl mx-auto mt-9 text-[#44403a]">
          <div className="text-left">
            <p className="border-t border-[#b9891f]/60 pt-1.5 text-[0.68rem] font-semibold">दिनांक: {hiDate(date)}</p>
            <p className="text-[0.6rem] text-[#6b675e] mt-1">स्वचालित जारी — PoliceGyan</p>
          </div>
          <div className="cert-seal">
            <span>
              POLICEGYAN
              <br />
              <Ico n="shieldCheck" s={26} className="mx-auto my-1" />
              सत्यापित
              <br />
              ऑनलाइन परीक्षा
            </span>
          </div>
        </div>

        {/* आईडी */}
        <div className="max-w-xl mx-auto mt-6 rounded-lg bg-[#2c3f49] text-[#e7edf1] px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-1.5">
          <p className="text-xs">
            <span className="text-[#e0b64a] font-bold">प्रमाणपत्र आईडी:</span>{" "}
            <span className="font-mono font-bold tracking-wider">{certId}</span>
          </p>
          <p className="text-[0.62rem] text-[#93a1aa]">
            सत्यापन: {SITE.url}/praman पर "सत्यापन करें" में आईडी व नाम दर्ज करें
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── सत्यापन-टैब ── */
function VerifyTab() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [res, setRes] = useState<ReturnType<typeof verifyCertId> | null>(null);

  const go = () => {
    if (!id.trim() || !name.trim()) return;
    setRes(verifyCertId(id, name));
  };

  return (
    <div>
      <div className="card p-5 sm:p-6">
        <p className="text-sm text-muted mb-5 leading-relaxed">
          प्रमाणपत्र पर छपा <b>आईडी (PG-…)</b> और <b>नाम</b> दर्ज करें — प्रामाणिकता तुरंत बता दी जाएगी।
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <label>
            <span className="block text-xs font-semibold mb-1.5">प्रमाणपत्र आईडी</span>
            <input
              value={id}
              onChange={(e) => setId(e.target.value.toUpperCase())}
              placeholder="PG-XXX-XXX-XXX"
              className="input !py-2.5 w-full font-mono tracking-wider"
              maxLength={16}
            />
          </label>
          <label>
            <span className="block text-xs font-semibold mb-1.5">नाम (जो प्रमाणपत्र पर है)</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="जैसे: राम कुमार यादव"
              className="input !py-2.5 w-full"
              maxLength={48}
              onKeyDown={(e) => e.key === "Enter" && go()}
            />
          </label>
        </div>
        <button onClick={go} disabled={!id.trim() || !name.trim()} className="btn btn-primary mt-5 disabled:opacity-50">
          <Ico n="fingerprint" s={16} /> सत्यापित करें
        </button>
      </div>

      {res && (
        res.ok && res.info ? (
          <div className="card p-5 sm:p-6 mt-5 ring-1 ring-[#2e7d4f]/40">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#2e7d4f] text-white">
                <Ico n="check" s={22} strokeWidth={2.6} />
              </span>
              <div>
                <h3 className="font-bold text-lg text-[#2e7d4f]">प्रमाणपत्र सत्यापित ✓</h3>
                <p className="text-sm text-muted mt-1">यह आईडी PoliceGyan प्रमाणपत्र-प्रणाली से निर्गत वैध आईडी है।</p>
                <div className="grid sm:grid-cols-3 gap-3 mt-4 text-sm">
                  <div className="rounded-lg bg-[#2e7d4f]/10 px-3 py-2.5">
                    <p className="text-[0.62rem] font-bold text-[#2e7d4b]">परीक्षा</p>
                    <p className="font-semibold leading-snug mt-0.5">{getSet(res.info.setId)?.title ?? "—"} · सेट {setNoInTopic(res.info.setId)}</p>
                  </div>
                  <div className="rounded-lg bg-[#2e7d4f]/10 px-3 py-2.5">
                    <p className="text-[0.62rem] font-bold text-[#2e7d4b]">दिनांक</p>
                    <p className="font-semibold mt-0.5">{hiDate(res.info.date)}</p>
                  </div>
                  <div className="rounded-lg bg-[#2e7d4f]/10 px-3 py-2.5">
                    <p className="text-[0.62rem] font-bold text-[#2e7d4b]">अंक</p>
                    <p className="font-semibold mt-0.5">{res.info.score}/8 (उत्तीर्ण)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="card p-5 sm:p-6 mt-5 ring-1 ring-[#b3372f]/40">
            <div className="flex items-start gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#b3372f] text-white">
                <Ico n="x" s={22} strokeWidth={2.6} />
              </span>
              <div>
                <h3 className="font-bold text-lg text-[#b3372f]">सत्यापन असफल</h3>
                <p className="text-sm text-muted mt-1">{res.reason}</p>
                <p className="text-xs text-muted mt-3">
                  आईडी या नाम में अंतर हो सकता है — दोनों ठीक-वैसे लिखें जैसे प्रमाणपत्र पर हैं।
                </p>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}

/* ── मेरे प्रमाणपत्र ── */
function MineTab({ certs, onOpen }: { certs: Record<number, SavedCert>; onOpen: (setId: number) => void }) {
  const list = Object.entries(certs).sort((a, b) => Number(a[0]) - Number(b[0]));
  if (list.length === 0)
    return (
      <div className="card p-8 text-center">
        <span className="grid h-14 w-14 mx-auto place-items-center rounded-2xl bg-[#c07f2b]/10 text-[#c07f2b] mb-4">
          <Ico n="fileText" s={26} />
        </span>
        <h2 className="text-lg font-bold mb-2">अभी कोई प्रमाणपत्र सहेजा नहीं गया</h2>
        <p className="text-sm text-muted mb-6">
          "प्रमाणपत्र बनाएँ" टैब से नाम डालकर पहला प्रमाणपत्र बनाएँ — वह यहाँ सूची में आ जाएगा।
        </p>
        <Link href="/pariksha" className="btn btn-primary">
          परीक्षा केंद्र खोलें <Ico n="arrowRight" s={15} />
        </Link>
      </div>
    );
  return (
    <div className="space-y-3">
      {list.map(([k, c]) => {
        const id = Number(k);
        const s = getSet(id);
        return (
          <div key={id} className="card p-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#b9891f]/10 text-[#b9891f]">
              <Ico n="award" s={21} />
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-sm leading-snug">{s?.title ?? "सेट"} · सेट {setNoInTopic(id)}</p>
              <p className="text-xs text-muted mt-1 font-mono">{c.certId}</p>
              <p className="text-xs text-muted mt-0.5">{c.name} · {c.score}/8 · {hiDate(c.date)}</p>
            </div>
            <button onClick={() => onOpen(id)} className="btn btn-ghost-light !py-2 text-sm shrink-0">
              <Ico n="eye" s={15} /> देखें
            </button>
          </div>
        );
      })}
    </div>
  );
}

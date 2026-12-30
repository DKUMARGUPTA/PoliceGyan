# PoliceGyan — पुलिस अनुसंधान ज्ञानकोश 🛡️

> पुलिस अधिकारियों, प्रशिक्षुओं एवं परीक्षार्थियों हेतु **सामाजिक सेवा परियोजना** —
> 30 विस्तृत प्रश्नोत्तर, 80+ सत्यापित कानूनी धाराएँ (BNSS/BNS/BSA/MV/IT),
> **IPC↔BNS कनवर्टर**, नमूना प्रारूप, अभ्यास क्विज़ और **बिना इंटरनेट चलने वाली सहायक चैट**।

## ✨ विशेषताएँ

| पेज | विवरण |
|---|---|
| `/questions` | 30 विस्तृत प्रश्नोत्तर — परिभाषा, कानूनी प्रावधान, Step-by-Step प्रक्रिया, उदाहरण, निष्कर्ष |
| `/sections` | 80+ धारा-कार्ड — पुराना संदर्भ (IPC/CrPC/IEA) बैज सहित |
| `/converter` | **IPC↔BNS/BNSS/BSA कनवर्टर** — 100+ सत्यापित मैपिंग, दोनों दिशाओं में खोज |
| `/chat` | **ऑफ़लाइन सहायक** — धारा-नंबर पहचान (304A, 103(1)), पुराना→नया मैपिंग, समानार्थी-खोज, स्रोत-लिंक |
| `/formats` | FIR (BNSS 173), जब्ती सूची, निरोधात्मक कार्रवाई (BNSS 126) के दस्तावेज-शैली प्रारूप |
| `/quiz` | 15 MCQ — विकल्पों का क्रम हर बार शफ़ल, उत्तर का कानूनी आधार |
| `/glossary` | 34 शब्दावली + महत्वपूर्ण अंतर-तालिका |

**तकनीकी:** Next.js 14 (App Router) • TypeScript • Tailwind • PWA (service worker) •
स्व-होस्टेड वैरिएबल फ़ॉन्ट (कोई बाहरी Google Fonts कॉल नहीं) • 100% स्टैटिक (SEO ready: sitemap, robots, OG)।

## 🚀 चलाने का तरीका

```bash
npm install     # एक बार (इंटरनेट चाहिए)
npm run dev     # http://localhost:3000
```

**प्रोडक्शन:**

```bash
npm run build && npm start
```

> Node.js 18.17+ आवश्यक (Node 20/22/24 बेहतर)।
> **Deploy:** [Vercel](https://vercel.com) पर repo import करें — शून्य-कॉन्फ़िग, स्वचालित।

## ⚖️ कानूनी सटीकता (Legal Accuracy)

- सभी धारा-मैपिंग **सत्यापित** हैं: India Code ग्रंथ + खुली तुलना-सारणियाँ
  (PRS India, eCourts India, crpc2bnss.in, Tripura Police BSA comparison)।
- विशेष सुधार (v2): CrPC 436→**BNSS 478** (437→480, 438→482, 439→483),
  CrPC 232→**BNSS 255**, Culpable Homicide = **आपराधिक मानव वध** (BNS 100),
  **BSA 23** = IEA 25+26+27 का सम्मिलित रूप।
- ⚠️ अपराध **1 जुलाई 2024 से पूर्व** हुए हों तो IPC/CrPC/IEA ही लागू रहते हैं।
- ⚠️ वास्तविक कार्रवाई से पहले India Code का अद्यतन ग्रंथ सदैव देखें — यह अध्ययन/संदर्भ सामग्री है।

## 📁 संरचना

```
src/
├── config.ts                  ← नाम, टैगलाइन, वेबसाइट, संपर्क-ईमेल — एक जगह
├── data/
│   ├── questions/             ← 30 प्रश्न (हर प्रश्न अलग JSON) + index.ts
│   ├── sections.ts            ← 80+ धारा-कार्ड + MAPPING_TABLE (कनवर्टर का आधार)
│   ├── glossary.ts            ← शब्दावली + महत्वपूर्ण अंतर
│   ├── formats.json           ← 3 नमूना प्रारूप
│   └── quiz.json              ← 15 MCQ
├── fonts/                     ← स्व-होस्टेड Noto Sans Devanagari + Inter (variable TTF)
├── lib/
│   ├── chat-engine.ts         ← ऑफ़लाइन चैट इंजिन (धारा-regex v2, मैपिंग, समानार्थी)
│   └── search.ts              ← सामान्य खोज सहायक
└── app/                       ← 9 routes + robots.ts + sitemap.ts + not-found
public/                        ← PWA manifest, service worker (runtime caching), icons
.github/workflows/ci.yml       ← हर push पर build-check
```

## 🤖 ऑफ़लाइन चैट कैसे काम करता है?

- पूरा ज्ञानकोश वेबसाइट के साथ **बंडल** — कोई क्लाउड/सर्वर/की नहीं।
- इंजिन `src/lib/chat-engine.ts`: धारा-नंबर पहचान (`"धारा 103(1)"`, `"BNS 304A"` सहित),
  पुराना→नया मैपिंग (`"IPC 302"`, `"CrPC 154"`), ग्रीटिंग/हेल्प आशय, स्रोत-लिंक, चिप्स।
- **LLM जोड़ना हो तो:** `ask()` के fallback में API प्रदाता को `sources` संदर्भ के साथ prompt भेजें।

## 📝 सामग्री बदलें/बढ़ाएँ

| क्या | कहाँ |
|---|---|
| साइट नाम/ईमेल | `src/config.ts` |
| नई धारा/मैपिंग | `src/data/sections.ts` — `SECTIONS`/`EXTRA_MAPPINGS` में जोड़ें |
| नया प्रश्न | `src/data/questions/` में नया JSON + `index.ts` में जोड़ें |
| नया क्विज़ प्रश्न | `src/data/quiz.json` |
| शब्दावली | `src/data/glossary.ts` |
| चैट समानार्थी | `chat-engine.ts` का `SYNONYMS` मैप |

## 🤝 योगदान

नई धाराएँ/मैपिंग जोड़ते समय स्रोत (India Code संख्या) का उल्लेख अवश्य करें। PR से पहले `npm run build` चलाएँ।

## 📧 संपर्क

`src/config.ts` में निर्धारित ईमेल देखें। साझेदार: [www.docopdf.com](https://www.docopdf.com)

## ⚠️ अस्वीकरण

यह **अध्ययन/संदर्भ सामग्री** है — आधिकारिक पुलिस प्रशिक्षण पुस्तिका या विभागीय SOP का विकल्प नहीं।
किसी वास्तविक मामले में लागू कानून एवं विभागीय निर्देशों का पालन अनिवार्य है।

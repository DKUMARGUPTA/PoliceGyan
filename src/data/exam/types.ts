/** परीक्षा बैंक — प्रश्नों के प्रकार व सहायक */
export interface MCQ {
  t: string;      // विषय-कोड
  d: 1 | 2 | 3;   // कठिनाई
  type: "m";      // छोटा प्रश्न
  q: string;
  o: [string, string, string, string];
  a: 0 | 1 | 2 | 3;
  w: string;      // व्याख्या
}
export interface LONG {
  t: string;
  d: 1 | 2 | 3;
  type: "l";      // दीर्घ/वर्णनात्मक प्रश्न
  q: string;
  m: string;      // मॉडल उत्तर
}
export type ExamItem = MCQ | LONG;

export const TOPICS: { code: string; name: string; desc: string }[] = [
  { code: "bns-hatya", name: "BNS — हत्या व शारीरिक अपराध", desc: "हत्या, क़त्ल-ए-आम, आपराधिक हत्या, मारपीट" },
  { code: "bns-balatkar", name: "BNS — यौन अपराध", desc: "बलात्कार, छेड़छाड़, वीडियोग्राफ़ी" },
  { code: "bns-mahila", name: "BNS — महिला व विवाह", desc: "दहेज, घरेलू हिंसा, विवाह-संबंधी धाराएँ" },
  { code: "bns-sampatti", name: "BNS — संपत्ति अपराध", desc: "चोरी, स्नैचिंग, डकैती, ऐठना" },
  { code: "bns-dhokha", name: "BNS — धोखाधड़ी व भ्रष्टाचार", desc: "छल, रिश्वत, जालसाज़ी" },
  { code: "bns-rajya", name: "BNS — राज्य व सार्वजनिक शांति", desc: "राजद्रोह, आतंक, संगठित अपराध" },
  { code: "bnss-fir", name: "BNSS — FIR व शिकायत", desc: "FIR, ज़ीरो FIR, गैर-संज्ञेय" },
  { code: "bnss-giraftar", name: "BNSS — गिरफ़्तारी व अधिकार", desc: "गिरफ़्तारी-प्रक्रिया, अधिकार, उपस्थिति-नोटिस" },
  { code: "bnss-janch", name: "BNSS — अन्वेषण", desc: "तलाशी, फॉरेंसिक, चार्जशीट" },
  { code: "bnss-zamanat", name: "BNSS — ज़मानत व न्याय-प्रक्रिया", desc: "ज़मानत के प्रकार, रिमांड, ट्रायल" },
  { code: "bsa-sakshya", name: "BSA — साक्ष्य अधिनियम", desc: "साक्ष्य के प्रकार, ई-साक्ष्य, क़बूलनामा" },
  { code: "samvidhan", name: "संविधान — मौलिक अधिकार", desc: "अनुच्छेद 12-35, कर्तव्य" },
  { code: "sanshodhan", name: "संविधान संशोधन", desc: "प्रमुख संशोधन व वर्ष" },
  { code: "nyayadansh", name: "महत्वपूर्ण न्यायदंश", desc: "सुप्रीम कोर्ट के निर्णय" },
  { code: "ipc-map", name: "पुराना कानून → नया कानून", desc: "IPC→BNS, CrPC→BNSS मैपिंग" },
  { code: "special-pocso", name: "विशेष कानून — POCSO व बाल", desc: "बाल-सुरक्षा, जूवेनाइल" },
  { code: "special-ndps", name: "विशेष कानून — NDPS", desc: "नशा, तलाशी, सज़ा" },
  { code: "special-cyber", name: "विशेष कानून — साइबर", desc: "IT अधिनियम, ऑनलाइन ठगी" },
  { code: "special-mv", name: "विशेष कानून — मोटर वाहन", desc: "MV अधिनियम, दुर्घटना" },
  { code: "special-scst", name: "SC-ST व मानवाधिकार", desc: "SC/ST अधिनियम, मानवाधिकार" },
  { code: "helpline", name: "हेल्पलाइन व नागरिक कर्तव्य", desc: "आपातकालीन नंबर, नागरिक-सेवाएँ" },
  { code: "basics", name: "परिभाषाएँ व प्रक्रिया-मूल", desc: "संज्ञेय, ज़मानती, पंच, कोर्ट" },
];

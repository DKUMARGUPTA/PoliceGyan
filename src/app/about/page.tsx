import { SITE } from "@/config";

export const metadata = { title: "हमारे बारे में" };

export default function AboutPage() {
  return (
    <div className="container-page py-10">
      <h1 className="section-title">हमारे बारे में</h1>
      <div className="divider mt-3" />

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="text-lg font-extrabold text-brand">उद्देश्य</h3>
          <p className="mt-2 text-[14px] leading-[1.85] text-brand-ink text-justify">
            <b>{SITE.name}</b> पुलिस अधिकारियों, प्रशिक्षुओं एवं परीक्षार्थियों हेतु अनुसंधान (Investigation)
            की सम्पूर्ण अध्ययन सामग्री एक ही जगह उपलब्ध कराने का प्रयास है — लघु/दीर्घ प्रश्नोत्तर,
            कानूनी धाराओं का ज्ञानकोश, नमूना प्रारूप, अभ्यास क्विज़ और ऐसी सहायक चैट जो
            इंटरनेट के बिना भी काम करे।
          </p>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-extrabold text-brand">सामग्री का स्रोत</h3>
          <ul className="mt-2 space-y-2 text-[14px] leading-relaxed text-brand-ink">
            <li className="flex gap-2"><span className="text-brand-accent">▸</span> अनुसंधान परीक्षा प्रश्नपत्र (30 प्रश्न) पर आधारित विस्तृत उत्तर</li>
            <li className="flex gap-2"><span className="text-brand-accent">▸</span> नए कानून — <b>BNSS, BNS, BSA 2023</b> (CrPC/IPC/IEA के स्थान पर)</li>
            <li className="flex gap-2"><span className="text-brand-accent">▸</span> आधिकारिक पोर्टल — India Code, NCRB, BPR&amp;D, गृह मंत्रालय</li>
          </ul>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-extrabold text-brand">ऑफ़लाइन सहायक कैसे काम करता है?</h3>
          <p className="mt-2 text-[14px] leading-[1.85] text-brand-ink text-justify">
            चैट सहायक कोई क्लाउड सेवा नहीं है — पूरा ज्ञानकोश (प्रश्न, धाराएँ, शब्दावली, प्रारूप)
            आपके डिवाइस पर ही बंडल रहता है और इंजिन स्थानीय स्तर पर खोज/मिलान करके उत्तर देता है।
            इसलिए नेटवर्क-रहित क्षेत्रों में भी यह काम करता है और कोई भी डेटा बाहर नहीं जाता।
            वेबसाइट एक बार खोलने के बाद साइट-शेल भी कैश हो जाता है (PWA)।
          </p>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-extrabold text-brand">अस्वीकरण</h3>
          <p className="mt-2 text-[14px] leading-[1.85] text-brand-ink text-justify">
            यह <b>अध्ययन/संदर्भ सामग्री</b> है — आधिकारिक पुलिस प्रशिक्षण पुस्तिका या विभागीय SOP का विकल्प नहीं।
            धाराओं की पूरी भाषा, अपवाद एवं संशोधन हेतु <b>India Code</b> पर उपलब्ध अद्यतन ग्रंथ देखें।
            वास्तविक कार्रवाई में लागू नियमों एवं विभागीय निर्देशों का पालन अनिवार्य है।
          </p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-brand px-6 py-6 text-white sm:px-8">
        <p className="text-sm leading-relaxed text-white/80">
          यह परियोजना <a href="https://www.docopdf.com" className="font-bold text-brand-accentl hover:text-white">www.docopdf.com</a> के
          अध्ययन-दस्तावेजों का डिजिटल विस्तार है। सुझाव/सुधार के लिए सामग्री फ़ाइलों को आसानी से संपादित किया जा सकता है — README देखें।
        </p>
      </div>
    </div>
  );
}

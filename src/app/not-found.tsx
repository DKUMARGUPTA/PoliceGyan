import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-20 text-center">
      <div className="text-7xl font-black text-brand-accentl">404</div>
      <h1 className="mt-4 text-2xl font-extrabold text-brand">पृष्ठ नहीं मिला</h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-brand-muted">
        आप जो पृष्ठ खोज रहे हैं वह उपलब्ध नहीं है। नीचे मुख्य पेजों पर जाएँ।
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link href="/" className="btn-primary">होम</Link>
        <Link href="/questions" className="btn-ghost">प्रश्नोत्तरी</Link>
        <Link href="/sections" className="btn-ghost">धाराएँ</Link>
        <Link href="/chat" className="btn-ghost">सहायक चैट</Link>
      </div>
    </div>
  );
}

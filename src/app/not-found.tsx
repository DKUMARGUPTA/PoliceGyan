import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="text-6xl font-extrabold text-[var(--accent)]">४०४</p>
      <h1 className="text-2xl font-extrabold mt-3">यह पृष्ठ नहीं मिला</h1>
      <p className="text-sm text-muted mt-2">शायद पता बदल गया हो — नीचे से सही विकल्प चुनें।</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        <Link href="/" className="btn btn-primary">
          होम पृष्ठ
        </Link>
        <Link href="/dhara" className="btn">
          धाराएँ
        </Link>
        <Link href="/sahayak" className="btn">
          सहायक चैट
        </Link>
      </div>
    </div>
  );
}

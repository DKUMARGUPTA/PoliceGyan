import type { Metadata } from "next";
import { SITE } from "@/config";
import BookmarksClient from "@/app/bookmarks/bookmarks-client";

export const metadata: Metadata = {
  title: "मेरे बुकमार्क — सहेजे गए धारा, लेख व संशोधन",
  description: "आपके डिवाइस से सहेजे गए धारा-कार्ड, संविधान-लेख और संशोधन — बिना साइन-इन, एक जगह।",
  alternates: { canonical: "/bookmarks" },
  robots: { index: false },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: `मेरे बुकमार्क — ${SITE.name}`,
            inLanguage: "hi-IN",
          }),
        }}
      />
      <BookmarksClient />
    </>
  );
}

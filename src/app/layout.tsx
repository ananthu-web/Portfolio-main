import type { Metadata } from "next";
import type { ReactNode } from "react";
import Providers from "./providers";
import "./globals.css";

const title = "Ananthu Vinod NM - Full Stack Software Developer | Next.js, React, Node.js, PostgreSQL";
const description =
  "Full Stack Software Developer building production ERPs with Next.js, React Native, Node.js and PostgreSQL. 8,000+ students managed, 416 passing API tests.";
const url = "https://portfolio-main-5qok.onrender.com";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  authors: [{ name: "Ananthu Vinod NM" }],
  alternates: { canonical: "/" },
  icons: { icon: "data:," },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/",
    images: ["/images/profile-photo.jpg"],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/images/profile-photo.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ananthu Vinod NM",
  jobTitle: "Full Stack Software Developer",
  url: `${url}/`,
  email: "mailto:ananthuvinodjr11@gmail.com",
  telephone: "+91 9656121945",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Calicut (Kozhikode)",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  worksFor: { "@type": "Organization", name: "D-AIDE Global Careers LLP" },
  alumniOf: [{ "@type": "CollegeOrUniversity", name: "Peekay CICS, Mathara, Calicut" }],
  knowsAbout: [
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "TypeScript",
    "ERP systems",
    "Razorpay payments",
    "Double-entry accounting",
  ],
  sameAs: [
    "https://www.linkedin.com/in/ananthu-vinod-a35063335",
    "https://github.com/ananthu-web",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Unbounded:wght@400;600;700;800&family=Krona+One&family=Syne:wght@800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

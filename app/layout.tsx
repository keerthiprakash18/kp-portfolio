import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080b10" },
    { media: "(prefers-color-scheme: light)", color: "#f7f6f2" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://keerthiprakashportfolio.vercel.app"),
  title: "Keerthi Prakash T — Data Analyst & AI Product Developer",
  description:
    "B.Tech AI & Data Science graduate (CGPA 7.29) specializing in SQL, PostgreSQL, Python, Power BI, and Advanced Excel. Builder of FC Arena (200+ players), MatchMind Hybrid, FairFlow AI, and Smart Expense Tracker V3. Published researcher in IJFMR.",
  keywords: [
    "Keerthi Prakash T",
    "Data Analyst",
    "Business Analyst",
    "BI Analyst",
    "SQL",
    "PostgreSQL",
    "Python",
    "Power BI",
    "FC Arena",
    "MatchMind Hybrid",
    "FairFlow AI",
    "CARE College of Engineering",
  ],
  authors: [{ name: "Keerthi Prakash T", url: "https://keerthiprakashportfolio.vercel.app" }],
  creator: "Keerthi Prakash T",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://keerthiprakashportfolio.vercel.app",
    siteName: "Keerthi Prakash T",
    title: "Keerthi Prakash T — Data Analyst & AI Product Developer",
    description:
      "Turning raw data into decisions and ideas into production products. Explore interactive SQL Data Studio, 6 shipped projects with live previews, and published IJFMR research.",
    images: [
      {
        url: "/profile.jpg",
        width: 800,
        height: 1000,
        alt: "Keerthi Prakash T — Data Analyst & AI Product Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Keerthi Prakash T — Data Analyst & AI Product Developer",
    description:
      "Interactive SQL Data Studio, FC Arena (200+ players), MatchMind Hybrid, FairFlow AI, Smart Expense Tracker V3, and IJFMR research.",
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('kp-theme');
    if (t !== 'light' && t !== 'dark') t = 'dark';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Keerthi Prakash T",
    jobTitle: "Data Analyst & AI Product Developer",
    email: "mailto:keerthiprakash.kp33@gmail.com",
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "CARE College of Engineering",
    },
    knowsAbout: [
      "Data Analytics",
      "Business Intelligence",
      "SQL",
      "PostgreSQL",
      "Python",
      "Pandas",
      "Power BI",
      "Advanced Excel",
      "AI-Assisted Engineering",
      "Full-Stack Development",
    ],
    url: "https://keerthiprakashportfolio.vercel.app",
    sameAs: [
      "https://github.com/keerthiprakash18",
      "https://linkedin.com/in/keerthiprakasht",
    ],
  };

  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

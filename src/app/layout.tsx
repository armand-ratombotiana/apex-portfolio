import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/portfolio/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://enterprise-architect.dev";
const profileName = "RATOMBOTIANA Armand Judicael";
const profileRole =
  "Senior Oracle APEX Developer & Technical Lead | Oracle Database Engineer | Enterprise Application Architect";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profileName} — ${profileRole}`,
    template: `%s | ${profileName}`,
  },
  description:
    "Senior Oracle APEX Developer and Technical Lead architecting secure, scalable enterprise business systems on Oracle technology — PL/SQL, ORDS/REST, and DevOps (Kubernetes, Docker, CI/CD). Enterprise applications serving 3,500+ users.",
  keywords: [
    "Oracle APEX Developer",
    "Oracle Database Engineer",
    "Oracle PL/SQL Developer",
    "Enterprise Application Architect",
    "Oracle Technical Lead",
    "ORDS REST API",
    "Enterprise Software Engineer",
    "Oracle APEX",
    "PL/SQL",
    "ORDS",
    "Kubernetes",
    "Docker",
    "CI/CD",
    "Enterprise Architecture",
  ],
  authors: [{ name: profileName }],
  creator: profileName,
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: `${profileName} — Enterprise Application Architect`,
    description:
      "Architecting enterprise applications powered by Oracle technology. Senior Oracle APEX Developer & Technical Lead designing secure, scalable business systems used by 3,500+ enterprise users.",
    url: siteUrl,
    siteName: `${profileName} — Enterprise Architect`,
    type: "profile",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileName} — Enterprise Application Architect`,
    description:
      "Senior Oracle APEX Developer & Technical Lead. Enterprise systems serving 3,500+ users on Oracle, PL/SQL, ORDS, and Kubernetes.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profileName,
  jobTitle: "Senior Oracle APEX Developer & Technical Lead",
  description:
    "Enterprise Application Architect specializing in Oracle ecosystems, business-critical applications, database engineering, integration architecture, and digital transformation.",
  url: siteUrl,
  knowsAbout: [
    "Oracle APEX",
    "Oracle Database",
    "PL/SQL",
    "ORDS",
    "REST API Design",
    "Enterprise Architecture",
    "Kubernetes",
    "Docker",
    "CI/CD",
    "System Design",
    "Database Engineering",
    "Integration Architecture",
  ],
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Computer Science & Engineering",
  },
  worksFor: {
    "@type": "Organization",
    name: "Enterprise Technology",
  },
  sameAs: ["https://www.linkedin.com/", "https://github.com/"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${profileName} — Enterprise Architect Portfolio`,
  url: siteUrl,
  author: { "@type": "Person", name: profileName },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

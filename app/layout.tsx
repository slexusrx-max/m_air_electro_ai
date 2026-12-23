import { AnalyticsConsent } from "@/components/analytics-consent";
import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";

import { PageBackground } from "@/components/page-background";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl, siteConfig, websiteStructuredData } from "@/lib/site";
import "./globals.css";
import { getRequestLocale } from "@/lib/i18n/request";
import { PublicLocaleProvider } from "@/components/localized-link";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return {
    ...buildMetadata({
      locale,
      title: siteConfig.name,
      description: locale === "pl" ? "Poradnik wyboru stacji zasilania w Polsce." : locale === "uk" ? "Незалежний довідник з резервного живлення, сонячних панелей і очищення води." : locale === "ro"
        ? siteConfig.description
        : "Independent energy equipment discovery, comparison and sizing for Romania and the EU.",
      path: "/",
    }),
    metadataBase: new URL(absoluteUrl()),
    applicationName: siteConfig.name,
    title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
    },
    keywords: [...siteConfig.keywords],
    category: "technology",
    publisher: siteConfig.operatorName,
    formatDetection: {
      address: false,
      email: false,
      telephone: false,
    },
    icons: {
      icon: "/icon",
      apple: "/apple-icon",
    },
  };
}

export const viewport = {
  colorScheme: "light",
  themeColor: "#f3fbff",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();
  const deploymentCommit = process.env.VERCEL_GIT_COMMIT_SHA;
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <head>
        {deploymentCommit && /^[a-f0-9]{40}$/i.test(deploymentCommit) && <meta name="deployment-commit" content={deploymentCommit} />}
        {/* Impact requires its custom value attribute in addition to content. */}
        <meta
          name="impact-site-verification"
          content="0c0c0a69-4b9a-4b7d-837d-fc89a9040abe"
          {...{ value: "0c0c0a69-4b9a-4b7d-837d-fc89a9040abe" }}
        />
      </head>
      <body className="relative isolate flex min-h-full flex-col">
        <PublicLocaleProvider locale={locale === "ro" ? "ro" : "en"}>
        <PageBackground />
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(websiteStructuredData()).replace(/</g,"\\u003c")}} />
        <div className="relative z-10 flex min-h-full flex-1 flex-col">{children}<AnalyticsConsent ro={locale === "ro"} uk={locale === "uk"} pl={locale === "pl"} /></div>
        </PublicLocaleProvider>
      </body>
    </html>
  );
}

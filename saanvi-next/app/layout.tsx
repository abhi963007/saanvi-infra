import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { LenisProvider } from "@/components/motion/LenisProvider";
import { EnquiryProvider } from "@/components/layout/EnquiryContext";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { EnquiryDrawer } from "@/components/layout/EnquiryDrawer";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Saanvi Infra Properties | 2 & 3 BHK Apartments in Kokapet, Narsingi & Manikonda",
    template: "%s | Saanvi Infra Properties",
  },
  description:
    "West Hyderabad residential developer since 2012. Low-density boutique 3 BHK apartments and gated communities across Kokapet, Narsingi, Manchirevula, and Manikonda.",
  icons: {
    icon: siteConfig.favicon,
    apple: siteConfig.favicon,
  },
  openGraph: {
    title: "Saanvi Infra Properties — Building Inspiring Spaces",
    description:
      "HMDA & TG-RERA compliant residential apartments across Kokapet, Narsingi, Manchirevula, and Manikonda, Hyderabad.",
    images: [siteConfig.ogImage],
    type: "website",
  },
};

const themeInitScript = `
(function(){
  try {
    var k = 'saanvi-theme-mode';
    var s = localStorage.getItem(k);
    var d = s ? s === 'night' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (d) document.documentElement.classList.add('dark');
  } catch(e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-ink">
        <ThemeProvider>
          <LenisProvider>
            <EnquiryProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <EnquiryDrawer />
            </EnquiryProvider>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

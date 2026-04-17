import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { AuthProvider } from "@/contexts/AuthContext";
import SupportChatWidget from "@/components/SupportChatWidget";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Midas Way | Nationwide Transport & Shipping Services USA",
  description:
      "Midas Way provides reliable nationwide transport services across the USA. Safe, fast, and affordable shipping for vehicles, freight, and more.",
  keywords: [
    "Midas Way",
    "nationwide transport company USA",
    "shipping USA",
    "freight shipping USA",
    "transport nationwide",
    "logistics services USA",
    "truck transport USA",
    "shipping company USA",
  ],
  openGraph: {
    title: "Midas Way | Nationwide Transport & Shipping Services USA",
    description:
        "Reliable nationwide transport services across the USA. Vehicle, freight, and auto shipping made easy with Midas Way.",
    url: "https://midaswaylogistics.com",
    siteName: "Midas Way",
    images: [
      {
        url: "https://midaswaylogistics.com/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon/favicon.ico",      // default favicon
    apple: "favicon/apple-touch-icon.png", // apple touch icon
  },
};


export default function RootLayout({ children }) {
  return (
      <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta
            name="viewport"
            content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />
        {/* iOS Safari / PWA: status bar tint (updated by ThemeContext + script below) */}
        <meta name="theme-color" content="#fbfbfe" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var LIGHT = '#fbfbfe';
                var DARK = '#0f172a';
                function setThemeColor(hex) {
                  var m = document.querySelector('meta[name="theme-color"]');
                  if (m) m.setAttribute('content', hex);
                }
                function setAppleStatusBar(isDark) {
                  var m = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
                  if (m) m.setAttribute('content', isDark ? 'black' : 'default');
                }
                try {
                  var t = localStorage.getItem('theme');
                  if (t !== 'dark' && t !== 'light') t = 'light';
                  document.documentElement.setAttribute('data-theme', t);
                  var isDark = t === 'dark';
                  setThemeColor(isDark ? DARK : LIGHT);
                  setAppleStatusBar(isDark);
                } catch(e) {
                  document.documentElement.setAttribute('data-theme', 'light');
                  setThemeColor(LIGHT);
                  setAppleStatusBar(false);
                }
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon/favicon.ico"/>
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon/favicon.ico"/>
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon/favicon-96x96.png"/>
        <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg"/>
        <link rel="shortcut icon" href="/favicon/favicon.ico"/>
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png"/>
        <link rel="manifest" href="/favicon/site.webmanifest"/>
      </head>
      <body className={`${inter.variable} ${plusJakarta.variable}`}>
      <ThemeProvider>
      <AuthProvider>
        <Script
            src="https://maps.googleapis.com/maps/api/js?key=AIzaSyC5YK7fEcUyWSyjeMq_VKcgqF2THj2NMiQ&callback=initMap&libraries=places"
            strategy="beforeInteractive"
        />
        <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-077RQE453D"
            strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-077RQE453D');
            `}
        </Script>
        {children}
        <SupportChatWidget />
      </AuthProvider>
      </ThemeProvider>
      </body>
      </html>
  );
}



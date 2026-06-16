import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import MobileCallButton from "@/components/MobileCallButton";
import CursorTrail from "@/components/CursorTrail";

export const metadata: Metadata = {
  title: "Volt Masters Electric | Licensed Electricians in Austin, TX — 24/7 Emergency Service",
  description:
    "Austin's most trusted licensed & insured electricians. Panel upgrades, EV charger installation, rewiring, generators & more. 24/7 emergency dispatch. Free estimates. TX License #EC-0012345.",
  keywords:
    "electrician Austin TX, licensed electrician Austin, 24/7 emergency electrician, panel upgrade Austin, EV charger installation Austin, electrical contractor Austin Texas",
  openGraph: {
    title: "Volt Masters Electric | Austin, TX Licensed Electricians",
    description:
      "24/7 emergency electricians in Austin, TX. Licensed & insured. Free estimates on all electrical work.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <CursorTrail />
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
        <MobileCallButton />
      </body>
    </html>
  );
}

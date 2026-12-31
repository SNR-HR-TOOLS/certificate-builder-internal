import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/montserrat/wght.css";
import "@fontsource/great-vibes/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SNR EDATAS CERTIFICATE STUDIO",
  description:
    "Enterprise certificate builder and verification portal for SNR Edatas Private Limited. Generate CMMI Level 5, Recognition of Completion, Participation, Internship, and custom certificates.",
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "SNR EDATAS CERTIFICATE STUDIO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}

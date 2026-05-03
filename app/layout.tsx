import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DomainSearchSpy – Monitor Domain Searches & Prevent Registrar Sniping",
  description: "Get real-time alerts when someone searches for your target domains on major registrars. Protect your domain investments from sniping."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="8e5cd8a8-6abf-4422-80ec-8a055d115e2b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}

import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import {
  Caveat,
  Geist,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import { Navigation } from "@/components/navigation";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Contest Coach",
  description:
    "Hints, explanations and practice advice for competitive programmers",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${geistSans.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} ${caveat.variable} h-full antialiased`}
        suppressHydrationWarning
      >
        <head>
          {/* Default to light ("paper") theme; only apply dark ("blueprint") when explicitly saved */}
          <script
            // biome-ignore lint/security/noDangerouslySetInnerHtml: fixed string, no user input; runs before paint as the Next guide recommends
            dangerouslySetInnerHTML={{
              __html: `(function(){try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}})()`,
            }}
          />
        </head>
        <body className="min-h-full flex flex-col">
          <Navigation />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}

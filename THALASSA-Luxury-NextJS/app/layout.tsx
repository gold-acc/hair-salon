
import type { Metadata } from "next";
import "./globals.css";
import SplashScreen from "./components/SplashScreen";

export const metadata: Metadata = {
  title: "THALASSA — Beauty Studio",
 description: "وجهتك للجمال والعناية الفاخرة.",
  applicationName: "THALASSA Beauty Studio",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}

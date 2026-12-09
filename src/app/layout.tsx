
import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { CoursesProvider } from "@/components/providers/CoursesProvider";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "SkyFitnessPro",
  description: "Онлайн-тренировки для занятий дома",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={roboto.variable}>
      <body>
        <CoursesProvider>{children}</CoursesProvider>
      </body>
    </html>
  );
}

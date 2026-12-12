import type { Metadata } from "next";
import { Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Netbook LMS — Complete Product Walkthrough",
  description:
    "One link, every flow: the Netbook learning-management system end to end — learner app, classroom, calendar, results, course playground, and the full admin course-management flow.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${openSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-white font-sans text-body">{children}</body>
    </html>
  );
}

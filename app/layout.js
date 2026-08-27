import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import { university } from "@/lib/siteData";

export const metadata = {
  title: `${university.name} (${university.shortName}) | ${university.tagline}`,
  description: `${university.name} is a premier research-oriented religious minority university in Kalaburagi, Karnataka, offering 50+ degree programs across 9 faculties including Medicine, Engineering, Nursing, Law, Education, and Sciences.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body bg-stone-50 text-slate-900 antialiased selection:bg-amber-400 selection:text-slate-900">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-emerald-700 focus:text-white focus:px-4 focus:py-2 focus:rounded-lg font-bold shadow-xl">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  );
}

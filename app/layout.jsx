import { Inter, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import PlaylistWidget from "../src/components/PlaylistWidget";
import Sidebar from "../src/components/Sidebar";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Menara Podcast",
  description: "Menangkap Arah, Frekuensi Sinyal Semesta",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className={`${inter.className} min-h-screen bg-brand-black text-white selection:bg-brand-red/30 overflow-x-hidden`}>
        <Sidebar />
        <main className="flex-1 md:pl-64 xl:pr-[400px] pt-16 md:pt-0 min-h-screen transition-all">
          {children}
        </main>
        <PlaylistWidget />
      </body>
    </html>
  );
}

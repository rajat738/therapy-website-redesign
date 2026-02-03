import "./globals.css";
import { Playfair_Display, Inter } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500"] });
const inter = Inter({ subsets: ["latin"], weight: ["300", "400", "500"] });

export const metadata = {
  title: "Dr. Maya Reynolds, PsyD",
  description: "Anxiety & Trauma Therapy in Santa Monica, CA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#F5F7F6] text-[#1F2937]`}>
        {children}
      </body>
    </html>
  );
}

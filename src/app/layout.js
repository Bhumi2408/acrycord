import { DM_Serif_Display, DM_Sans, Source_Sans_3 } from "next/font/google";
import "./site.css";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

// Humanist sans closest to the logo wordmark — used wherever "acrycord" is written.
const brandFont = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Acrycord | Premium Acrylic & Polypropylene Ropes",
  description:
    "Premium acrylic and polypropylene ropes crafted for lasting colour, strength and all-weather performance.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${dmSerif.variable} ${dmSans.variable} ${brandFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

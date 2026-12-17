import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import { getSiteData } from "@/lib/site-data";

export default async function SiteLayout({ children }) {
  const { products, weaves } = await getSiteData();
  const productLinks = [
    ...products.map((p) => ({ label: `${p.size} ${p.name}`, href: `/products#${p.id}` })),
    ...(weaves.length ? [{ label: "Synthetic Wicker", href: "/products#wicker" }] : []),
  ];
  return (
    <>
      <Header productLinks={productLinks} />
      {children}
      <Footer />
      <RevealObserver />
    </>
  );
}

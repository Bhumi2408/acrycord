import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import ColourExperience from "@/components/home/ColourExperience";
import ProductRange from "@/components/home/ProductRange";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import WeaveExplorer from "@/components/WeaveExplorer";
import Applications from "@/components/home/Applications";
import Testimonials from "@/components/home/Testimonials";
import { getSiteData } from "@/lib/site-data";

export default async function Home() {
  const { colours, products, weaves } = await getSiteData();
  return (
    <main>
      <Hero />
      <About />
      <ProductRange products={products} />
      <ColourExperience colours={colours} />
      <WeaveExplorer weaves={weaves} />
      <WhyChooseUs />
      <Applications />
      <Testimonials />
    </main>
  );
}

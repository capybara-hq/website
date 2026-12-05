import { Architecture } from "@/components/Architecture";
import { Demo } from "@/components/demo/Demo";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { IconSprite } from "@/components/icons";
import { Contact, Deploy, Features, Overview, Plugins } from "@/components/Sections";
import { SiteProvider } from "@/components/site";

export default function Home() {
  return (
    <SiteProvider>
      <IconSprite />
      <Header />
      <main>
        <Hero />
        <Demo />
        <Highlights />
        <Architecture />
        <Features />
        <Overview />
        <Plugins />
        <Deploy />
        <Contact />
      </main>
      <Footer />
    </SiteProvider>
  );
}
